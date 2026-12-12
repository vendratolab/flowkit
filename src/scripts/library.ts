import type { Item } from '../lib/library';
import { saved } from './saved';
const root = document.querySelector<HTMLElement>('.library')!;
const get = <T extends HTMLElement = HTMLElement>(selector:string) => root.querySelector<T>(selector)!;
const all = <T extends HTMLElement = HTMLElement>(selector:string) => Array.from(root.querySelectorAll<T>(selector));
const box = get<HTMLInputElement>('#search');
const collection = root.classList.contains('collection');
const exportButton = get<HTMLButtonElement>('#export');
const cards = get('#cards');
const types = all<HTMLButtonElement>('.types button');
const filters = get('.filters');
const selects = all<HTMLSelectElement>('select');
const options = get('#filter-options');

// Only mount cards that have actually been requested. The initial page is server-rendered.
const { catalog, labels, platforms } = JSON.parse(get('#index').textContent!);
const cardsByPath = new Map<string, HTMLElement>();
const icons = new Map(all<HTMLTemplateElement>('template[data-icon]').map(t => [t.dataset.icon,t]));
const prototype = get('article').cloneNode(true) as HTMLElement;
const entries = (catalog as Item[]).map((item,index) => {
  const { kind, title, icon, id, formats, topic, summary, tags, url } = item;
  if (cards.children[index]) cardsByPath.set(url,cards.children[index] as HTMLElement);
  const text = [title,summary,kind,id,icon,...formats,topic,...tags,kind === 'skill' ? 'AI skills' : ''].join(' ').toLowerCase();
  return { ...item, href: url, app: icon, text };
});
function cardFor(item:Item) {
  const cached = cardsByPath.get(item.url);
  if (cached) return cached;
  const card = prototype.cloneNode(true) as HTMLElement;
  const link = card.querySelector('a')!;
  link.href = item.url;
  link.textContent = item.title;
  card.querySelector('p')!.textContent = item.summary;
  card.querySelector('.icon-slot')!.replaceChildren(icons.get(item.icon)!.content.cloneNode(true));
  card.querySelector('.resource-tag')!.textContent = labels[item.kind];
  const save = card.querySelector('button')!;
  save.dataset.save = item.url;
  save.dataset.title = item.title;
  card.querySelector('.resource-bottom span')!.textContent = item.kind === 'node'
    ? item.formats.map(k => platforms[k]).join('  ·  ') : item.topic;
  cardsByPath.set(item.url,card);
  return card;
}
const params = new URLSearchParams(location.search);
let type = types.find(b => b.dataset.kind === params.get('type'))?.dataset.kind || root.dataset.initial!;
let limit = 12;
box.value = params.get('q') || '';
for (const select of selects) {
  const value = params.get(select.id);
  if (value && [...select.options].some(o => o.value === value)) select.value = value;
}
function toggleFilters(show:boolean) {
  options.hidden = !show;
  filters.setAttribute('aria-expanded', String(show));
}
filters.onclick = () => toggleFilters(options.hidden);
if (selects.some(el => el.value)) toggleFilters(true);
const value = (id:string) => selects.find(el => el.id === id)?.value || '';
function render() {
  const bookmarks = new Set(saved());
  const words = box.value.trim().toLowerCase().split(/\s+/);
  const platform = value('platform'), app = value('app'), topic = value('topic');
  const matches = entries.filter(i => (!collection || bookmarks.has(i.href))
    && (!platform || i.formats.includes(platform)) && (!app || i.app === app)
    && (!topic || i.topic === topic && i.kind === 'skill') && words.every(w => i.text.includes(w)));
  for (const button of types) {
    const key = button.dataset.kind;
    button.setAttribute('aria-pressed', String(key === type));
    button.querySelector('span')!.textContent = String(key === 'all' ? matches.length : matches.filter(i => i.kind === key).length);
  }
  const filtered = type === 'all' ? matches : matches.filter(i => i.kind === type);
  if (value('sort') === 'name') filtered.sort((a,b) => a.title.localeCompare(b.title, 'en'));
  const visible = filtered.slice(0,limit);
  const mounted = visible.map(cardFor);
  for (const card of mounted) card.hidden = false;
  cards.replaceChildren(...mounted);
  document.dispatchEvent(new Event('cardschange'));
  const noSaved = collection && !entries.some(item => bookmarks.has(item.href));
  if (collection) { get('#not-saved').hidden = !noSaved; exportButton.disabled = noSaved; }
  get('#empty').hidden = filtered.length > 0 || noSaved;
  get('.more').hidden = filtered.length <= limit;
  get('.more span').textContent = visible.length + ' of ' + filtered.length;
  get('#feedback').textContent = filtered.length + (filtered.length === 1 ? ' result' : ' results');
  const count = selects.filter(el => el.value).length;
  get('.filters span').textContent = count ? String(count) : '';
  const url = new URL(location.href);
  for (const [key,v] of [['q',box.value],['type',type === 'all' || !types.length ? '' : type],...selects.map(s => [s.id,s.value])]) {
    if (v) url.searchParams.set(key,v); else url.searchParams.delete(key);
  }
  if (url.href !== location.href) history.replaceState(null,'',url);
}
function refresh() { limit = 12; render() }
for (const button of types) button.onclick = () => {
  type = button.dataset.kind!;
  for (const select of selects) if (select.id !== 'sort') select.value = '';
  refresh();
};
for (const select of selects) select.onchange = () => {
  if (select.value && select.id !== 'sort') {
    for (const other of selects) {
      if (other.id !== 'sort' && (select.id === 'topic') !== (other.id === 'topic')) other.value = '';
    }
    if (types.length && (select.id === 'app' || select.id === 'topic' || type === 'skill')) {
      type = select.id === 'app' ? 'node' : select.id === 'topic' ? 'skill' : 'all';
    }
  }
  refresh();
};
function setView(view:string) {
  cards.classList.toggle('list', view === 'list');
  all('[data-view]').forEach(el => el.setAttribute('aria-pressed',String(el.dataset.view === view)));
}
try { setView(localStorage.getItem('flowkit-view') || 'grid') } catch {}
all('[data-view]').forEach(el => el.onclick = () => {
  setView(el.dataset.view!);
  try { localStorage.setItem('flowkit-view',el.dataset.view!) } catch {}
});
all('[data-clear]').forEach(el => el.onclick = () => {
  box.value = ''; type = root.dataset.initial!;
  for (const select of selects) select.value = '';
  refresh(); box.focus();
});
get('#show-more').onclick = () => {
  const firstNew = limit;
  limit += 12; render();
  all('article:not([hidden]) h2 a')[firstNew]?.focus({preventScroll:true});
};
box.oninput = refresh;
document.addEventListener('keydown', e => {
  if (e.key === '/' && !e.metaKey && !e.altKey && !e.ctrlKey && !['INPUT','SELECT','TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
    e.preventDefault(); box.focus(); box.select();
  }
});
if (collection) {
  document.addEventListener('savedchange',render);
  window.addEventListener('pageshow',render);
  exportButton.onclick = () => {
    const ids = new Set(saved());
    const links = entries.filter(i => ids.has(i.href)).map(i => ({ title: i.title, url: new URL(i.href, location.origin).href }));
    const anchor = document.createElement('a');
    anchor.href = URL.createObjectURL(new Blob([JSON.stringify(links,null,2)], { type: 'application/json' }));
    anchor.download = 'flowkit-saved.json'; anchor.click();
    setTimeout(() => URL.revokeObjectURL(anchor.href),1000);
  };
}
render();
