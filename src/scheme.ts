// Aspetto chiaro / scuro: di default segue il telefono; la scelta (Impostazioni › Preferenze) resta sul telefono.
export type Scheme = 'auto' | 'light' | 'dark';
const KEY = 'fitness-coach:scheme';

export function getScheme(): Scheme {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : 'auto';
  } catch {
    return 'auto';
  }
}

export function applyScheme(scheme: Scheme = getScheme()): void {
  const root = document.documentElement;
  if (scheme === 'auto') delete root.dataset.scheme;
  else root.dataset.scheme = scheme;
  // il colore della barra di stato segue lo sfondo
  requestAnimationFrame(() => {
    const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      m.removeAttribute('media');
      m.setAttribute('content', bg);
    });
  });
}

export function setScheme(scheme: Scheme): void {
  try {
    if (scheme === 'auto') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, scheme);
  } catch {
    /* storage non disponibile */
  }
  applyScheme(scheme);
}
