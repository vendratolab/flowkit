// Offline checks of the actual deployable files. Do not execute downloaded workflows.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { unzipSync } from 'fflate';

const site = 'https://flowkit.live';
function inventory(root) {
  return readdirSync(root, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => relative(root, join(entry.parentPath, entry.name)).split(sep).join('/'));
}

const files = new Set(inventory('dist'));
function read(path) {
  assert(files.has(path), 'Missing build artifact: ' + path);
  return readFileSync('dist/' + path);
}
const text = path => read(path).toString('utf8');
const json = path => JSON.parse(text(path));
const page = route => assert(files.has(route.slice(1) + 'index.html'), 'Missing page: ' + route);
function copy(path) {
  assert(read(path).equals(readFileSync(path)), 'Published copy differs from source: ' + path);
}

for (const path of inventory('src/pages')) {
  if (path.endsWith('.astro') && !path.includes('[') && path !== '404.astro') {
    page(('/' + path).replace(/\.astro$/, '/').replace(/\/index\/$/, '/'));
  }
}
assert(files.has('404.html') || files.has('404/index.html'), 'Missing error page');

const nodes = json('nodes.json');
const { apps, totalNodes } = json('catalog/index.json');
const sourceNodes = new Set(inventory('nodes'));
const paths = [...sourceNodes].filter(p => p.endsWith('/meta.json')).map(p => p.slice(0, -'/meta.json'.length));
assert(nodes.length && nodes.length === totalNodes, 'Incorrect node count');
assert.deepEqual(nodes.map(n => n.nodePath).sort(), paths.sort(), 'Missing or duplicate node folders');
assert.deepEqual(apps.map(a => a.app).sort(), [...new Set(nodes.map(n => n.app))].sort());
for (const app of apps) {
  page('/apps/' + app.app + '/');
  const catalog = json(app.catalogFile);
  assert.equal(catalog.nodes.length, app.nodeCount);
  assert.deepEqual(catalog.nodes, nodes.filter(n => n.app === app.app), 'Catalog mismatch: ' + app.app);
}
for (const category of new Set(nodes.map(n => n.category))) page('/category/' + category + '/');
const redirects = new Map(text('_redirects').trim().split(/\r?\n/).map(rule => rule.split(/\s+/)));
for (const target of redirects.values()) if (target.startsWith('/') && target.endsWith('/')) page(target);
let downloads = 0;
for (const node of nodes) {
  const base = 'nodes/' + node.nodePath + '/';
  page('/' + base);
  const legacy = '/nodes/' + node.app + '/' + node.id + '/';
  if (legacy !== '/' + base) assert.equal(redirects.get(legacy), '/' + base, 'Missing redirect: ' + legacy);
  assert.equal(json(base + 'meta.json').id, node.id);
  assert.equal(node.dataFile, base + 'node.json');
  for (const [platform, filename] of Object.entries({ n8n: 'node.json', make: 'make.json', buildship: 'buildship.json' })) {
    const available = sourceNodes.has(node.nodePath + '/' + filename);
    assert.equal(node.downloads[platform], available ? '/' + base + filename : undefined, base + filename);
    if (!available) continue;
    copy(base + filename);
    downloads++;
    if (node.nodePath === 'highlevel/get-opportunities') {
      for (const key of ['LOCATION_ID', 'PIPELINE_ID', 'PIPELINE_STAGE_ID']) {
        assert(text(base + filename).includes('YOUR_' + key), 'Missing account placeholder: ' + base + filename);
      }
    }
  }
}

copy('workflows.json');
const { workflows } = json('workflows.json');
assert(workflows.length, 'Empty workflows catalog');
const workflowFiles = new Set();
for (const workflow of workflows) {
  page('/workflows/' + workflow.id + '/');
  for (const path of Object.values(workflow.files).filter(Boolean)) {
    copy(path);
    workflowFiles.add(path.slice('workflows/'.length));
  }
}
assert.deepEqual([...workflowFiles].sort(), inventory('workflows').filter(p => p.endsWith('.json')).sort());

const skills = json('skills.json');
const entries = skills.map(s => s.name + '/SKILL.md').sort();
assert(entries.length, 'Empty skills catalog');
assert.deepEqual(entries, inventory('skills').filter(p => p.endsWith('/SKILL.md')).sort());
function checkArchive(path, expected) {
  const archive = unzipSync(read(path));
  assert.deepEqual(Object.keys(archive).sort(), expected, 'Unexpected archive entries in ' + path);
  for (const entry of expected) {
    assert(readFileSync('skills/' + entry).equals(archive[entry]), 'Incorrect ZIP contents: ' + path);
  }
}
checkArchive('skills/all.zip', entries);
for (const skill of skills) {
  const base = '/skills/' + skill.name;
  assert.equal(skill.url, base + '/');
  assert.equal(skill.file, base + '/SKILL.md');
  assert.equal(skill.zip, base + '.zip');
  page(skill.url);
  copy(skill.file.slice(1));
  checkArchive(skill.zip.slice(1), [skill.name + '/SKILL.md']);
}

let links = 0;
function checkLink(href, from) {
  const url = new URL(href.replaceAll('&amp;', '&'), site + from);
  if (url.hostname !== 'flowkit.live') return;
  assert.equal(url.origin, site, 'Incorrect origin in ' + from);
  const path = decodeURIComponent(url.pathname.slice(1));
  assert(files.has(path) || files.has(path + 'index.html'), 'Broken link in ' + from + ' to ' + url.pathname);
  links++;
}

const pages = new Set();
const sitemap = new Set();
assert(text('robots.txt').includes(site + '/sitemap-index.xml'), 'Missing canonical sitemap in robots.txt');
assert(files.has('sitemap-index.xml'), 'Missing sitemap index');
for (const path of files) {
  if (!/\.(html|xml|json|md|js|css|txt)$/i.test(path)) continue;
  const content = text(path);
  assert(!/flowkit\.directory/i.test(content), 'Old domain in ' + path);
  assert(!/\binstanceId\b/i.test(content), 'Service instance ID in ' + path);
  if (path.endsWith('.json')) {
    const payload = JSON.parse(content);
    if (Array.isArray(payload?.nodes)) {
      for (const node of payload.nodes) {
        for (const credential of Object.values(node.credentials || {})) {
          assert(!credential?.id, 'Account credential ID in ' + path);
        }
      }
    }
  }
  if (/^sitemap.*\.xml$/.test(path)) {
    for (const [, loc] of content.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      assert(loc.startsWith(site + '/'), 'Invalid sitemap domain in ' + path);
      checkLink(loc, '/' + path);
      sitemap.add(loc);
    }
  }
  if (!path.endsWith('.html')) continue;
  const route = '/' + path.replace(/index\.html$/, '');
  const errorPage = route === '/404.html' || route === '/404/';
  const canonicals = [];
  // Only parse URL-bearing tags, not strings or HTML examples in scripts and code blocks.
  for (const [tag] of content.matchAll(/<(?:a|link|img|script|source|form|video|audio|meta)\b[^>]*>/gi)) {
    const attrs = Object.fromEntries([...tag.matchAll(/\s(href|src|action|rel|property|content)=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)]
      .map(([, key, double, single, bare]) => [key.toLowerCase(), double ?? single ?? bare]));
    if (attrs.rel === 'canonical') canonicals.push(attrs.href);
    if (attrs.rel === 'canonical' && errorPage) continue;
    const href = attrs.href ?? attrs.src ?? attrs.action ?? (attrs.property === 'og:image' ? attrs.content : null);
    if (href != null) checkLink(href, route);
  }
  if (!errorPage) {
    assert.deepEqual(canonicals, [site + route], 'Incorrect canonical for ' + route);
    pages.add(site + route);
  }
}
for (const url of pages) assert(sitemap.has(url), 'Missing from sitemap: ' + url);
console.log(`Verified ${pages.size} pages, ${links} links, ${nodes.length} nodes (${downloads} downloads), ${workflows.length} workflows and ${skills.length} skills with ZIPs.`);
