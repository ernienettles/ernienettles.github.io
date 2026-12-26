/* A list of names at once: the same design made over for every name, laid out on as few sheets as it takes.
   Each sheet saves as a picture to print and a cut file that measure exactly the same, like everything else here. */
import { ed, item, one, again, paint, choose, panel } from './editor.js';
import { sheet, fitText, boxOf } from './draw.js';
import { knocks } from './slice.js';
import { follows, FOL } from './follow.js';
import { cutPair, getReady } from './svg.js';
import { cutOpts } from './job.js';

const MOST = 100, DOT = 25.4 / 300, btn = (act, v, t, cls = 'pe-line', on) => `<button data-do="${act}" data-v="${esc(v)}" class="${cls}" ${on == null ? '' : `aria-pressed="${!!on}"`}>${t}</button>`;
/* how much room there is: printed pieces have to fit where the M2 prints, pieces that only get cut can use the whole bed */
const ROOM = { print: [300, 284], cut: [426, 312] };
const texts = () => ed.d.items.filter(i => i.t === 'text' && !i.hide), L = () => ed.d.list ||= { names: '', mode: 'same', gap: 3, way: 'print' };
const target = () => { const l = texts(); return l.find(i => i.id === L().at) || (one()?.t === 'text' ? one() : 0) || l.slice().sort((a, b) => b.size - a.size)[0]; };
/* one name on each line. "Emma x3" or "Emma, 3" makes three of them */
export function readNames(t) { const out = []; for (const s of String(t || '').split(/\r?\n/)) { const line = s.replace(/\s+/g, ' ').trim(); if (!line) continue; const m = line.match(/^(.*\S)(?:\s*[,\t]\s*|\s+[x×]\s*)(\d{1,2})$/i), n = m ? Math.max(1, +m[2]) : 1, name = (m ? m[1] : line).slice(0, 60); for (let i = 0; i < n; i++) out.push(name); } return out; }
let made = null, busy = 0;
const keyOf = () => { const q = L(); return JSON.stringify([ed.d.items, ed.d.w, ed.d.h, ed.d.dpi, ed.d.bg, cutOpts(ed), q.names, q.mode, q.gap, q.way, q.wide, target()?.id]); };

/* the whole design again with a different name in it */
function madeFor(name, t) {
  const d = JSON.parse(JSON.stringify(ed.d)), same = L().mode === 'same', was = t.text; let more = 0;
  for (const i of d.items) { if (i.t !== 'text' || i.id !== t.id && i.text !== was) continue; const o = item(i.id), [a, , b] = boxOf([{ ...o, r: 0 }]), old = o.auto || o.curve || o.road ? o.w : Math.min(o.w, fitText({ ...o, auto: 1 }).w); i.text = name; i.auto = 1; fitText(i); if (same) for (let n = 0; n < 4 && i.w > old * 1.004; n++) { i.size *= Math.max(.2, old / i.w); fitText(i); } const push = (i.w - old) / 2; if (!same) more = Math.max(more, push * 2); if ((o.align === 'left' || o.align === 'right') && !o.curve) { const r = (o.r || 0) * Math.PI / 180, s = o.align === 'left' ? 1 : -1, edge = o.w / 2 - i.w / 2; i.x -= s * edge * Math.cos(r); i.y -= s * edge * Math.sin(r); } }
  /* a longer name gets a wider page, so nothing is cut off */
  if (more > 0) { d.w += more * 2; for (const i of d.items) i.x += more; for (const i of d.items) { const F = i.fol; if (F?.from) F.from = [F.from[0] + more, F.from[1]]; if (F?.at) F.at.x += more; } }
  /* outlines, backings and knockouts follow the new letters */
  const mine = ed.d; try { ed.d = d; knocks(); follows(); } finally { ed.d = mine; } return d;
}
const shift = (p, x, y) => p.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${+(+a + x).toFixed(3)} ${+(+b + y).toFixed(3)}`);
/* fill rows from the left, tallest pieces first, and start another sheet when one is full */
function layOut(l, [W, H], gap) {
  const S = [], order = l.map((p, n) => ({ p, n })).sort((a, b) => Math.abs(b.p.h - a.p.h) > 1 ? b.p.h - a.p.h : a.n - b.n); let rows = [];
  for (const { p } of order) { let put = 0; for (const r of rows) if (p.h <= r.h + .01 && r.x + p.w <= W + .05) { r.s.l.push({ p, x: r.x, y: r.y }); r.x += p.w + gap; put = 1; break; } if (put) continue; let s = S.find(s => s.y + p.h <= H + .05); if (!s) S.push(s = { l: [], y: 0 }); const r = { s, x: 0, y: s.y, h: p.h }; s.l.push({ p, x: 0, y: r.y }); r.x = p.w + gap; s.y += p.h + gap; rows.push(r); }
  for (const s of S) { s.w = Math.max(...s.l.map(q => q.x + q.p.w)); s.h = Math.max(...s.l.map(q => q.y + q.p.h)); } return S;
}
const snap = v => Math.ceil(v / DOT - .01) * DOT;
export async function makeMany(tell) {
  const t = target(), names = readNames(L().names); if (!t || !names.length) return null; if (names.length > MOST) throw Object.assign(Error('many'), { plain: `That’s ${names.length} pieces. Do up to ${MOST} at a time.` });
  const key = keyOf(), q = L(), room = ROOM[q.way], done = new Map(), l = []; await getReady(ed.d); let k = 1; if (q.wide > 0) { const a = await cutPair(ed.d, cutOpts(ed), 1); k = q.wide * 25.4 / a.w; }
  for (const [n, name] of names.entries()) { if (!done.has(name)) { tell(n + 1, names.length); await new Promise(r => setTimeout(r)); if (!ed || keyOf() !== key) return null; const d = madeFor(name, t); d.dpi /= k; const c = await cutPair(d, cutOpts(ed)), bmp = await createImageBitmap(c.print), P = { name, w: snap(c.w), h: snap(c.h), rw: c.w, rh: c.h, bmp, pieces: c.pieces, cut: [...c.cut.split('</g>')[0].matchAll(/<path d="([^"]+)"/g)].map(m => m[1]), also: c.also }; if (!(P.w <= room[0] && P.h <= room[1])) throw Object.assign(Error('big'), { plain: `“${name}” comes out ${sizeWords(c.w, c.h)}. That’s too big for one sheet, so ${q.mode === 'grow' ? 'pick “Shrink to fit” or ' : ''}make them smaller.` }); done.set(name, P); } l.push(done.get(name)); }
  return { key, sheets: layOut(l, room, snap(+q.gap || 3)), n: l.length, loose: [...done.values()].filter(p => p.pieces > 1).map(p => p.name) };
}
/* both files are exactly as big as what's on the sheet */
function picture(s, dots = 300) { const k = dots / 25.4, c = sheet(s.w * k, s.h * k), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; for (const q of s.l) x.drawImage(q.p.bmp, Math.round(q.x * k), Math.round(q.y * k), dots === 300 ? q.p.bmp.width : q.p.rw * k, dots === 300 ? q.p.bmp.height : q.p.rh * k); return c; }
const cutFile = s => svgSheet(+s.w.toFixed(3), +s.h.toFixed(3), `<g id="Cut" fill="none" stroke="#FF0000" stroke-width="0.1">${s.l.map(q => q.p.cut.map(p => `<path d="${shift(p, q.x, q.y)}"/>`).join('')).join('')}</g>${[['score', 'id="Score" fill="none" stroke="#0000FF" stroke-width="0.1"'], ['engrave', 'id="Engrave" fill="#000000" fill-rule="evenodd"']].map(([k, a]) => s.l.some(q => q.p.also[k].length) ? `<g ${a}>${s.l.map(q => q.p.also[k].length ? `<path d="${shift(q.p.also[k].join(''), q.x, q.y)}"/>` : '').join('')}</g>` : '').join('')}`);
const sheetName = n => `heavenly-graphx-${slugOf(ed.d.name)}-names${made.sheets.length > 1 ? `-sheet-${n + 1}` : ''}-${sizeTag(made.sheets[n].w, made.sheets[n].h)}`;

export const MANYPANELS = {
  list: () => {
    const q = L(), l = texts(), t = target(), n = readNames(q.names).length; if (!l.length) return ['A list of names', '<p class="pe-hint">Put a name on your design first, just like you want it to look. Then come back here and every other name gets made to match.</p>' + btn('panel', 'words', `${icon('words')} Add a name`, 'pe-main')];
    const ok = made?.key === keyOf() ? made : null;
    return ['A list of names', `<p class="pe-hint">Every name gets its own copy of this design. Outlines and backings change to fit.</p>
      ${l.length > 1 ? `<label class="pe-kind">Change<select data-ch="many" data-n="at">${l.map(i => `<option value="${i.id}" ${i === t ? 'selected' : ''}>${esc(i.text.replace(/\s+/g, ' ').slice(0, 28))}</option>`).join('')}</select></label>` : ''}
      ${ed.d.items.some(i => i.fol?.of.includes(t.id)) ? '' : `${btn('manyback', '', 'Add a backing so it’s one piece')}`}
      <label class="pe-names">Names, one on each line<textarea data-ch="many" data-n="names" rows="7" spellcheck="false" placeholder="Emma&#10;Olivia x2&#10;Grace">${esc(q.names)}</textarea></label><p class="pe-hint" id="many-n">${n ? `${plural(n, 'piece')}.` : 'Need two of one? Type the name, then x2.'}</p>
      <h3>Long names</h3><div class="pe-seg">${btn('manyset', 'mode|same', 'Shrink to fit', '', q.mode === 'same')}${btn('manyset', 'mode|grow', 'Make it wider', '', q.mode !== 'same')}</div>
      <div class="pe-two"><label>First one’s width, inches<input data-ch="many" data-n="wide" inputmode="decimal" value="${q.wide || ''}" placeholder="Same as now"></label><label>Space between<select data-ch="many" data-n="gap">${[[1.6, '1/16 inch'], [3, '1/8 inch'], [6.35, '1/4 inch']].map(([v, s]) => `<option value="${v}" ${+q.gap === v ? 'selected' : ''}>${s}</option>`).join('')}</select></label></div>
      <h3>How will you make them?</h3><div class="pe-seg">${btn('manyset', 'way|print', 'Print, then cut', '', q.way === 'print')}${btn('manyset', 'way|cut', 'Only cut', '', q.way === 'cut')}</div>
      ${ok ? '' : btn('manygo', '', busy ? 'Making them…' : `${icon('spark')} Lay them out`, 'pe-main')}<p class="pe-hint" id="many-say" role="status"></p>
      ${ok ? `${ok.loose.length ? `<p class="pe-hint"><b>${ok.loose.slice(0, 3).map(esc).join(', ')}${ok.loose.length > 3 ? ` and ${ok.loose.length - 3} more` : ''} will cut into separate pieces.</b> ${ed.d.items.some(i => i.fol) ? 'Click the backing on your design and make it wider to keep each name in one piece.' : 'Add a backing to keep each name in one piece.'}</p>` : ''}${ok.sheets.map((s, k) => `<div class="pe-sheet"><b>${ok.sheets.length > 1 ? `Sheet ${k + 1} of ${ok.sheets.length}` : 'Your sheet'}</b><canvas data-sheet="${k}"></canvas><span>${plural(s.l.length, 'piece')}, ${sizeWords(s.w, s.h)}</span>${q.way === 'print' ? btn('manysave', `${k}|print`, `${icon('down')} 1. Get the picture to print`) : ''}${btn('manysave', `${k}|cut`, `${icon('down')} ${q.way === 'print' ? '2. ' : ''}Get the cut lines`)}</div>`).join('')}` : ''}`,
    b => { for (const c of b.querySelectorAll('canvas[data-sheet]')) { const s = made.sheets[c.dataset.sheet], p = picture(s, Math.min(100, 25.4 * 900 / Math.max(s.w, s.h))), x = c.getContext('2d'); c.width = p.width; c.height = p.height; if (q.way === 'print') x.drawImage(p, 0, 0); x.strokeStyle = '#E0392B'; const z = p.width / s.w; x.scale(z, z); x.lineWidth = 1.6 / z; for (const o of s.l) x.stroke(new Path2D(o.p.cut.map(v => shift(v, o.x, o.y)).join(''))); } }];
  }
};
const say = t => { const p = $('#many-say'); if (p) p.textContent = t; };
export const MANY = {
  manyset: el => { const [k, v] = el.dataset.v.split('|'); L()[k] = v; ed.dirty = 1; again(); },
  manyback: () => { const t = target(); if (!t) return again(); choose([t.id]); FOL.foladd({ dataset: { v: 'solid' } }); choose([]); panel('list'); },
  manygo: async el => { if (busy) return; if (!readNames(L().names).length) return say('Type or paste the names first.'); busy = 1; el.disabled = true; const me = ed; let bad = ''; try { const r = await makeMany((a, b) => { el.textContent = `Making ${a} of ${b}…`; }); if (ed !== me) return; if (r) made = r; } catch (e) { if (!e.plain) console.error(e); bad = e.plain || 'Those couldn’t be made. Close some other tabs and try again.'; } finally { busy = 0; } if (ed !== me) return; import('./editor.js').then(m => m.saveNow()); if (ed.tab === 'list') await again(); say(bad); if (!bad) $('.pe-sheet', ed.root)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); paint(); },
  manysave: async el => { const [n, k] = el.dataset.v.split('|'), s = made.sheets[n]; el.disabled = true; try { if (k === 'cut') saveFile(new Blob([cutFile(s)], { type: 'image/svg+xml' }), sheetName(+n) + (L().way === 'print' ? '-2-cut.svg' : '-cut.svg')); else saveFile(await sizedPng(picture(s), 300), sheetName(+n) + '-1-print.png'); toast(`Saved. In xTool it should measure ${sizeWords(s.w, s.h)}.`); } catch (e) { console.error(e); toast('That file couldn’t be made. Close some other tabs and try again.'); } finally { el.disabled = false; } }
};
export function manyTyped(t) { const k = t.dataset.n, v = t.value; L()[k] = k === 'wide' ? Math.max(0, Math.min(16, parseFloat(v) || 0)) : k === 'gap' ? +v : v; ed.dirty = 1; if (k === 'names') { const n = readNames(v).length, p = $('#many-n'); if (p) p.textContent = n ? `${plural(n, 'piece')}.` : 'Need two of one? Type the name, then x2.'; } }
/* back in the box once she's done typing, so an old layout doesn't sit there looking current */
export const manySettled = t => { manyTyped(t); if (made && made.key !== keyOf()) { made = null; if (ed.tab === 'list') again(); } };
