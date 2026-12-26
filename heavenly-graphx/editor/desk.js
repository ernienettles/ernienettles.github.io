/* The computer side of the editor: exact sizes, rulers, guides, a grid, and layers that stay open beside the design. */
import { ed, change, choose, paint, again, item, sel, free, one, nameOf, fill, layerRows, layersOn } from './editor.js';
import { boxOf, fitText, BASIC } from './draw.js';
const $e = q => $(q, ed.root), pressed = v => `aria-pressed="${!!v}"`;
export const view = () => S.peView ||= { big: 1, rulers: 1, grid: 0, snap: 1, unit: '' };
export const R = () => view().rulers && innerWidth >= 860 ? 28 : 0;
/* how many dots of the design one inch, millimeter or pixel is */
export const unit = () => view().unit || (ed.d.dpi > 150 ? 'in' : 'px'), per = (u = unit()) => u === 'in' ? ed.d.dpi : u === 'mm' ? ed.d.dpi / 25.4 : 1;
export const show = (v, u = unit()) => String(+(v / per(u)).toFixed(u === 'in' ? 3 : u === 'mm' ? 1 : 0));
/* 3.5, 3 1/2, 3-1/2", 10 mm and 2 cm all work, whichever unit she's in */
export function measure(t) { t = String(t).trim().toLowerCase().replace(/[”“″]/g, '"').replace('½', ' 1/2').replace('¼', ' 1/4').replace('¾', ' 3/4'); const m = t.match(/^(-?)\s*(\d*\.?\d+)?(?:[\s-]+)?(?:(\d+)\s*\/\s*(\d+))?\s*(in|inch|inches|"|mm|cm|px)?$/), f = t.match(/^(-?)(\d+)\s*\/\s*(\d+)\s*(in|inch|inches|"|mm|cm|px)?$/); let v, u; if (f) { v = f[2] / f[3] * (f[1] ? -1 : 1); u = f[4]; } else if (m && (m[2] || m[3])) { v = ((+m[2] || 0) + (m[3] ? m[3] / m[4] : 0)) * (m[1] ? -1 : 1); u = m[5]; } else return NaN; if (u === 'cm') { v *= 10; u = 'mm'; } return v * per(!u ? unit() : /^(in|")/.test(u) ? 'in' : u); }

/* ---------- size and place ---------- */
const UN = { in: 'inches', mm: 'millimeters', px: 'pixels' };
export function geoHtml() {
  const S1 = sel(); if (!S1.length) return `<p class="pe-hint">Pick something on your design to see its exact size.</p>`; const f = (k, n) => `<label><span>${n}</span><input data-ch="geo" data-k="${k}" inputmode="decimal" autocomplete="off" spellcheck="false"></label>`;
  return `<div class="pe-geo">${f('w', 'Width')}${f('h', 'Height')}${f('x', 'From left')}${f('y', 'From top')}${f('r', 'Angle')}<label><span>Measured in</span><select data-ch="unit">${Object.entries(UN).map(([k, n]) => `<option value="${k}" ${unit() === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div><label class="pe-check"><input type="checkbox" data-ch="keepk" ${view().free ? '' : 'checked'}> Keep its shape when I change the size</label>`;
}
const nums = () => { const l = sel(), i = l.length === 1 && l[0], b = boxOf(l); return { w: i ? i.w : b[2] - b[0], h: i ? i.h : b[3] - b[1], x: b[0], y: b[1], r: i ? i.r || 0 : 0 }; };
export function geoFill() { if (!ed || !ed.sel.length) return; const l = $$('[data-ch=geo]', ed.root); if (!l.length) return; const v = nums(); for (const e of l) if (document.activeElement !== e) { const t = e.dataset.k === 'r' ? `${+v.r.toFixed(1)}°` : show(v[e.dataset.k]); if (e.value !== t) e.value = t; } }
export function geoSet(el) {
  const k = el.dataset.k, l = free(); if (!l.length) { geoFill(); return toast('That’s locked. Unlock it first.'); } const v = k === 'r' ? parseFloat(el.value) : measure(el.value), now = nums(); if (!Number.isFinite(v) || ((k === 'w' || k === 'h') && v <= 0)) { el.value = k === 'r' ? `${+now.r.toFixed(1)}°` : show(now[k]); return toast('Type a number, like 3.5 or 3 1/2.'); }
  if (Math.abs(v - now[k]) < 1e-4) return; change(() => {
    if (k === 'x' || k === 'y') l.forEach(i => { i[k] += v - now[k]; }); else if (k === 'r') l.forEach(i => { i.r = ((v + 180) % 360 + 360) % 360 - 180; });
    else { const b = boxOf(l), f = v / now[k], one1 = l.length === 1, keep = !view().free || !one1 || l[0].t === 'text' || l[0].t === 'draw', c = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; for (const i of l) { const fx = keep || k === 'w' ? f : 1, fy = keep || k === 'h' ? f : 1; if (!one1) { i.x = c[0] + (i.x - c[0]) * fx; i.y = c[1] + (i.y - c[1]) * fy; } i.w *= fx; i.h *= fy; if (i.t === 'text') { i.size *= fx; fitText(i); } else if (i.t === 'pic' && i.src && !keep) fill(i, 1); }
      /* it grows from its top left corner, the way typing a size does in a drawing program */
      const a = boxOf(l), dx = b[0] - a[0], dy = b[1] - a[1]; l.forEach(i => { i.x += dx; i.y += dy; }); }
  }); geoFill();
}

/* ---------- the side that stays open ---------- */
export const docked = () => innerWidth / ZOOM() >= 1200;
export const ZOOM = () => innerWidth < 860 ? 1 : [1, 1.12, 1.27][view().big ?? 1] || 1;
let sig = '', wait;
export function dock(force) {
  if (!ed) return; const d = $e('.pe-dock'), on = docked(); if (d.hidden === on) { d.hidden = !on; ed.root.classList.toggle('has-dock', on); sig = ''; if (on && ed.tab === 'layers') { ed.root.querySelector('.pe-head [data-v=""]')?.click(); } } if (!on) return;
  if (!d.firstChild) d.innerHTML = `<section class="pe-dg"><h2>Position and size</h2><div></div></section><section class="pe-dl"><h2>Layers</h2><div class="pe-ltools"></div><div class="pe-lbox"></div></section>`;
  const n = `${ed.sel.length ? 1 : 0}|${unit()}|${view().free || 0}`; if (d.dataset.g !== n || force) { d.dataset.g = n; $('.pe-dg div', d).innerHTML = geoHtml(); } geoFill();
  const s = ed.sel.join() + '#' + ed.base.length + '#' + ed.d.items.map(i => `${i.id}${i.hide ? 'h' : ''}${i.lock ? 'l' : ''}${nameOf(i)}`).join(); if (s === sig && !force) return; sig = s; clearTimeout(wait); wait = setTimeout(rows, force ? 0 : 60);
}
function rows() { if (!ed || ed.drag?.live) { if (ed) sig = ''; return; } const d = $e('.pe-dock'), b = $('.pe-lbox', d); if (!b || b.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return; const y = b.scrollTop, n = sel().length, t = (a, v, i, s, off) => `<button data-do="${a}" data-v="${v}" title="${s}" ${off ? 'disabled' : ''}>${icon(i)}<span>${s}</span></button>`; $('.pe-ltools', d).innerHTML = t('addlayer', '', 'plus', 'Add') + t('twin', '', 'copy', 'Copy', !n) + t('group', '', 'box', sel()[0]?.g ? 'Ungroup' : 'Group', n < 2) + t('gone', '', 'bin', 'Delete', !n); b.innerHTML = layerRows(); layersOn(b); b.scrollTop = y; if (n === 1) $('li.on', b)?.scrollIntoView({ block: 'nearest' }); }

/* ---------- rulers, grid and guides, drawn over the design ---------- */
const STEPS = { in: [1 / 16, 1 / 8, 1 / 4, 1 / 2, 1, 2, 5, 10], mm: [1, 2, 5, 10, 20, 50, 100], px: [1, 5, 10, 25, 50, 100, 250, 500, 1000, 2500] };
const step = min => { const u = unit(), k = per(u) * ed.z; return (STEPS[u].find(s => s * k >= min) || STEPS[u].at(-1)) * per(u); };
export const gridStep = () => step(13);
export function overlay(x) {
  const { z, k, d } = ed, g = d.guides || []; x.setTransform(k, 0, 0, k, 0, 0);
  if (view().grid) { const s = gridStep(), big = unit() === 'in' ? per('in') : s * 5, x0 = ed.ox, y0 = ed.oy, w = d.w * z, h = d.h * z; for (const [w1, c] of [[s, 'rgba(56,80,110,.17)'], [big, 'rgba(56,80,110,.42)']]) { x.strokeStyle = c; x.lineWidth = 1; x.beginPath(); for (let a = w1; a < d.w - .5; a += w1) { const p = Math.round(x0 + a * z) + .5; if (p > 0 && p < ed.sw) { x.moveTo(p, Math.max(0, y0)); x.lineTo(p, Math.min(ed.sh, y0 + h)); } } for (let a = w1; a < d.h - .5; a += w1) { const p = Math.round(y0 + a * z) + .5; if (p > 0 && p < ed.sh) { x.moveTo(Math.max(0, x0), p); x.lineTo(Math.min(ed.sw, x0 + w), p); } } x.stroke(); } }
  if (R()) { x.strokeStyle = '#0E7FA8'; x.lineWidth = 1; x.beginPath(); for (const q of g) if (q.v) { const p = Math.round(ed.ox + q.p * z) + .5; x.moveTo(p, 0); x.lineTo(p, ed.sh); } else { const p = Math.round(ed.oy + q.p * z) + .5; x.moveTo(0, p); x.lineTo(ed.sw, p); } x.stroke(); rulers(x); }
}
function rulers(x) {
  const r = R(), { z, sw, sh } = ed, big = step(54), u = unit(), parts = u === 'in' ? (big >= per('in') ? 8 : big / per('in') >= .25 ? 4 : 2) : 5, b = ed.sel.length ? boxOf(sel()) : null; x.fillStyle = '#FFFDFB'; x.fillRect(0, 0, sw, r); x.fillRect(0, 0, r, sh); if (b) { x.fillStyle = '#CFDDC9'; x.fillRect(ed.ox + b[0] * z, 0, (b[2] - b[0]) * z, r); x.fillRect(0, ed.oy + b[1] * z, r, (b[3] - b[1]) * z); }
  x.strokeStyle = '#4A5140'; x.fillStyle = '#23291A'; x.lineWidth = 1; x.font = `600 12px Mulish, system-ui, sans-serif`; x.textBaseline = 'top'; x.beginPath(); const s = big / parts;
  for (let n = Math.ceil((r - ed.ox) / z / s), p; (p = ed.ox + n * s * z) < sw; n++) { const main = n % parts === 0, half = n * 2 % parts === 0; p = Math.round(p) + .5; x.moveTo(p, r); x.lineTo(p, main ? 4 : r - (half ? 10 : 6)); if (main) x.fillText(show(n * s), p + 3, 3); }
  for (let n = Math.ceil((r - ed.oy) / z / s), p; (p = ed.oy + n * s * z) < sh; n++) { const main = n % parts === 0, half = n * 2 % parts === 0; p = Math.round(p) + .5; x.moveTo(r, p); x.lineTo(main ? 4 : r - (half ? 10 : 6), p); if (main) { x.save(); x.translate(3, p - 3); x.rotate(-Math.PI / 2); x.fillText(show(n * s), 0, 0); x.restore(); } }
  x.stroke();
  x.fillStyle = '#FFFDFB'; x.fillRect(0, 0, r, r); x.fillStyle = '#23291A'; x.font = '700 11px Mulish, system-ui, sans-serif'; x.fillText(u, u === 'mm' ? 4 : 8, 8); x.strokeStyle = '#B9AFA3'; x.beginPath(); x.moveTo(0, r - .5); x.lineTo(sw, r - .5); x.moveTo(r - .5, 0); x.lineTo(r - .5, sh); x.stroke();
}
/* pull a line out of a ruler, or move one that's there */
export function guideAt(e) { const r = R(); if (!r) return null; const b = ed.cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; if (x < r && y < r) return null; if (y < r || x < r) return { v: x < r && y >= r ? 1 : 0, p: 0, fresh: 1 }; return null; }
export const guideNear = p => (R() && ed.d.guides || []).find(g => Math.abs(p[g.v ? 0 : 1] - g.p) * ed.z < 5);
export function guideMove(g, e, p) { const at = p[g.v ? 0 : 1], s = gridStep() / (unit() === 'px' ? 1 : 2), n = view().snap && !e.ctrlKey ? Math.round(at / s) * s : at; g.p = Math.abs(n - at) * ed.z < 6 ? n : at; const b = ed.cv.getBoundingClientRect(); ed.tip = [`${show(g.p)} ${unit()}`, e.clientX - b.left + 16, e.clientY - b.top + 16]; }
export function guideDrop(g, e) { const b = ed.cv.getBoundingClientRect(), r = R(), x = e.clientX - b.left, y = e.clientY - b.top; if ((g.v ? x : y) < r || x < 0 || y < 0 || x > ed.sw || y > ed.sh) ed.d.guides = ed.d.guides.filter(q => q !== g); }
/* the lines and grid that edges stick to */
export function sticky() { const o = { 1: [], 0: [] }; if (R()) for (const g of ed.d.guides || []) o[g.v ? 1 : 0].push([g.p, 0, g.v ? ed.d.h : ed.d.w]); return o; }

/* ---------- how the editor looks ---------- */
export function viewHtml() { const v = view(), seg = (k, l, now) => `<div class="pe-seg">${l.map(([a, n]) => `<button data-do="view" data-v="${k}|${a}" ${pressed(String(now) === String(a))}>${n}</button>`).join('')}</div>`, tick = (k, n) => `<label class="pe-check"><input type="checkbox" data-ch="view" data-k="${k}" ${v[k] ? 'checked' : ''}> ${n}</label>`; return ['View', `<h3>Words and buttons</h3>${seg('big', [[0, 'Regular'], [1, 'Large'], [2, 'Extra large']], v.big ?? 1)}<h3>Measured in</h3>${seg('unit', Object.entries(UN).map(([k, n]) => [k, n[0].toUpperCase() + n.slice(1)]), unit())}<h3>Helpers</h3>${tick('rulers', 'Rulers')}<p class="pe-hint">Drag down or across from a ruler to pull out a guide line. Drag it back to the ruler to take it away.</p>${ed.d.guides?.length ? `<button class="pe-line" data-do="noguides" data-v="">Take away all the guide lines</button>` : ''}${tick('grid', 'Grid')}${tick('snap', 'Snap to guides, grid and other pieces')}<h3>Keys</h3><dl class="pe-keys">${[['Mouse wheel', 'Zoom in and out'], ['Hold the wheel down, or Space', 'Slide the page around'], ['Ctrl + 0', 'See the whole page'], ['Shift + 2', 'Zoom to what’s picked'], ['Arrow keys', `Nudge by ${{ in: '0.01 inch', mm: '0.5 mm', px: '1 pixel' }[unit()]}`], ['Shift + arrows', `Nudge by ${{ in: '0.1 inch', mm: '5 mm', px: '10 pixels' }[unit()]}`], ['Ctrl + C, X, V, D', 'Copy, cut, paste, make another'], ['Ctrl + Z, Y', 'Undo, redo'], ['Ctrl + A', 'Pick everything'], ['Ctrl + G, Ctrl + U', 'Group, ungroup'], ['Page Up, Page Down', 'Forward one, back one'], ['[ and ]', 'All the way behind, all the way in front'], ['Alt + drag', 'Drag out a copy'], ['Hold Ctrl while dragging', 'Don’t snap'], ['L, R, T, B', 'Line up left, right, top, bottom'], ['C and E', 'Line up the middles'], ['P', 'Center it on the page'], [', and .', 'Turn a quarter turn'], ['Alt + W', 'Weld'], ['Alt with +, − or *', 'Union, subtract, intersect'], ['Ctrl + B', 'All the union choices']].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`]; }
export const nudge = big => (unit() === 'in' ? .01 : unit() === 'mm' ? .5 : 1) * (big ? 10 : 1) * per();
