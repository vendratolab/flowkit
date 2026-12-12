import { saved, toggleSaved, announce } from './saved';
function updateSaved() {
  const ids = new Set(saved());
  document.querySelectorAll<HTMLButtonElement>('[data-save]').forEach(button => {
    const active = ids.has(button.dataset.save!);
    button.setAttribute('aria-pressed', String(active));
    button.title = active ? 'Remove from saved' : 'Save for later';
    button.setAttribute('aria-label', button.title + ' · ' + button.dataset.title);
    const label = button.querySelector('span');
    if (label) label.textContent = active ? 'Saved' : 'Save';
  });
}
updateSaved();
document.addEventListener('savedchange', updateSaved);
document.addEventListener('cardschange', updateSaved);
window.addEventListener('pageshow', updateSaved);
window.addEventListener('storage', () => document.dispatchEvent(new Event('savedchange')));
document.addEventListener('click', async event => {
  const button = (event.target as Element).closest<HTMLButtonElement>('button');
  if (!button) return;
  if (button.dataset.save) {
    try { announce(toggleSaved(button.dataset.save) ? 'Saved to this browser' : 'Removed from saved'); }
    catch { announce('Allow site storage to save items.'); }
  }
  if (button.dataset.copy) {
    const target = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(target?.textContent || location.href);
      announce(target ? 'Copied to clipboard' : 'Link copied');
    } catch {
      if (target) {
        const range = document.createRange();
        range.selectNodeContents(target);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
      }
      announce(target ? 'Text selected. Use your device’s copy command.' : 'Copy the link from your address bar.');
    }
  }
});
