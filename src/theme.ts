// Direzioni visive in prova: si scelgono con ?theme=scatto | nube | nube-scuro | nube-chiaro | volt (e ?theme=attuale per tornare indietro).
// La scelta resta nel telefono. Nessuna logica dell'app dipende dal tema: cambiano solo i token CSS (src/themes.css).
const KEY = 'fitness-coach:theme';
const THEMES = ['scatto', 'nube', 'volt'];

export function applyTheme(): void {
  try {
    const q = new URLSearchParams(location.search).get('theme');
    if (q !== null) {
      if (THEMES.includes(q.split('-')[0] ?? '')) localStorage.setItem(KEY, q);
      else localStorage.removeItem(KEY);
    }
    const [name, scheme] = (localStorage.getItem(KEY) ?? '').split('-');
    const root = document.documentElement;
    if (name && THEMES.includes(name)) {
      root.dataset.theme = name;
      if (scheme === 'scuro') root.dataset.scheme = 'dark';
      else if (scheme === 'chiaro') root.dataset.scheme = 'light';
      else delete root.dataset.scheme;
    } else {
      delete root.dataset.theme;
      delete root.dataset.scheme;
    }
    // il colore della barra di stato segue lo sfondo del tema
    requestAnimationFrame(() => {
      if (!root.dataset.theme) return;
      const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
      document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
        m.removeAttribute('media');
        m.setAttribute('content', bg);
      });
    });
  } catch {
    /* storage non disponibile: resta lo stile attuale */
  }
}
