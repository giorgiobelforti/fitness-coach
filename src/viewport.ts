// Altezza reale dello schermo con la tastiera aperta (iOS Safari / PWA standalone).
//
// Su iOS la tastiera NON riduce il layout viewport (né 100vh/100dvh né `interactive-widget`, che Safari
// ignora): restringe solo il visual viewport e, per mostrare il campo attivo, lo sposta in basso
// (visualViewport.offsetTop > 0). Gli elementi `position: fixed` restano agganciati al layout viewport,
// quindi finiscono dietro la tastiera o a metà schermo. Qui si espongono in CSS:
//   --vvh     altezza visibile (px), da usare al posto di 100vh/100dvh
//   --vv-top  spostamento del visual viewport (px), per seguire la parte visibile
//   html[data-kb]  tastiera aperta: la barra di navigazione si nasconde

const TEXT_INPUTS = new Set(['text', 'search', 'email', 'url', 'tel', 'password', 'number', '']);

/** Un campo che apre la tastiera ha il fuoco. */
export function isEditing(el: Element | null): boolean {
  if (!el) return false;
  if (el instanceof HTMLTextAreaElement) return !el.readOnly && !el.disabled;
  if (el instanceof HTMLInputElement) return TEXT_INPUTS.has(el.type) && !el.readOnly && !el.disabled;
  return el instanceof HTMLElement && el.isContentEditable;
}

/**
 * Tastiera aperta se il visual viewport è più basso del layout viewport di oltre 120 px (iOS), oppure se su un
 * dispositivo touch un campo di testo ha il fuoco (Android con `resizes-content`, dove le due altezze coincidono).
 */
export function keyboardOpen(layoutH: number, visualH: number, editing: boolean, coarse: boolean): boolean {
  return layoutH - visualH > 120 || (editing && coarse);
}

export function startViewportTracking(win: Window = window): () => void {
  const root = win.document.documentElement;
  const vv = win.visualViewport;
  const coarse = win.matchMedia?.('(pointer: coarse)');
  let raf = 0;
  const update = () => {
    raf = 0;
    const layoutH = root.clientHeight || win.innerHeight;
    const h = vv ? vv.height : win.innerHeight;
    const top = vv ? Math.max(0, vv.offsetTop) : 0;
    root.style.setProperty('--vvh', `${Math.round(h)}px`);
    root.style.setProperty('--vv-top', `${Math.round(top)}px`);
    root.toggleAttribute('data-kb', keyboardOpen(layoutH, h, isEditing(win.document.activeElement), !!coarse?.matches));
  };
  const schedule = () => {
    if (!raf) raf = win.requestAnimationFrame(update);
  };
  update();
  vv?.addEventListener('resize', schedule);
  vv?.addEventListener('scroll', schedule);
  win.addEventListener('resize', schedule);
  win.document.addEventListener('focusin', schedule);
  win.document.addEventListener('focusout', schedule);
  return () => {
    vv?.removeEventListener('resize', schedule);
    vv?.removeEventListener('scroll', schedule);
    win.removeEventListener('resize', schedule);
    win.document.removeEventListener('focusin', schedule);
    win.document.removeEventListener('focusout', schedule);
    if (raf) win.cancelAnimationFrame(raf);
  };
}
