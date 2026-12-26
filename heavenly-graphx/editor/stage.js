/* A big view that opens over the editor, for looking at something closely. Escape or the X closes it. */
import { ed } from './editor.js';
export function stage(title, side = '') {
  const back = document.activeElement, el = document.createElement('div'); el.className = 'pe-view'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', title); el.tabIndex = -1;
  el.innerHTML = `<header><h2>${title}</h2><button class="pe-b" data-b="shut" aria-label="Close">${icon('close')}</button></header><div class="pe-vmain"><canvas></canvas></div><aside>${side}</aside>`;
  $('.pe-view', ed.root)?.remove(); ed.root.append(el); el.focus({ preventScroll: true });
  const v = { el, canvas: $('canvas', el), side: $('aside', el), on: {}, close() { el.remove(); v.off?.(); if (back?.isConnected) back.focus({ preventScroll: true }); }, get open() { return el.isConnected; } };
  /* nothing done in here should reach the design underneath */
  for (const t of ['pointerdown', 'pointermove', 'pointerup', 'wheel', 'dblclick', 'contextmenu', 'paste', 'dragover', 'drop']) el.addEventListener(t, e => e.stopPropagation());
  el.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') return v.close(); if (e.key !== 'Tab') return; const l = $$('button:not([disabled]),input,select,a', el).filter(q => q.offsetParent), a = document.activeElement; if (e.shiftKey ? a === l[0] || a === el : a === l.at(-1)) { e.preventDefault(); (e.shiftKey ? l.at(-1) : l[0]).focus(); } });
  el.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-b]'); if (!b || b.disabled) return; if (b.dataset.b === 'shut') v.close(); else v.on[b.dataset.b]?.(b, e); });
  for (const t of ['input', 'change']) el.addEventListener(t, e => { e.stopPropagation(); v.on[t + '-' + e.target.dataset.n]?.(e.target); });
  return v;
}
/* as big as fits the space, sharp on any screen */
export function sized(v, w, h) { const b = $('.pe-vmain', v.el), r = b.getBoundingClientRect(), z = b.offsetWidth ? r.width / b.offsetWidth : 1, k = Math.max(.05, Math.min((b.clientWidth - 24) / w, (b.clientHeight - 24) / h)), d = Math.min(2, devicePixelRatio || 1) * z, c = v.canvas; c.style.width = w * k + 'px'; c.style.height = h * k + 'px'; c.width = Math.round(w * k * d); c.height = Math.round(h * k * d); return c.width / w; }
