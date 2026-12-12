const storageKey = 'flowkit-saved-v1';
export function saved(): string[] {
  try {
    const list = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(list) ? list.filter(id => typeof id === 'string') : [];
  } catch { return []; }
}
export function toggleSaved(id: string) {
  const ids = new Set(saved());
  if (ids.has(id)) ids.delete(id);
  else ids.add(id);
  localStorage.setItem(storageKey, JSON.stringify([...ids]));
  document.dispatchEvent(new Event('savedchange'));
  return ids.has(id);
}
let timer: number;
export function announce(message: string) {
  const el = document.querySelector<HTMLElement>('.toast')!;
  el.textContent = message;
  clearTimeout(timer);
  timer = window.setTimeout(() => el.textContent = '', 2500);
}
