/* Drawing a design: the same code makes the picture on the screen, the little previews and the files she downloads.
   A design: { id, name, w, h, dpi, bg, items }. Items sit at their middle (x, y), with w, h, r in degrees, o for how solid they are. */
export const pics = new Map(), PI = Math.PI;          /* pictures that are open: id -> { bmp, w, h, alpha } */
import { BLANKS } from './blanks.js';
import { CUTOUTS } from './cutouts.js';
import { patternInk, peekUrl, newer, setShapes } from './patterns.js';
import { roadRun, bendMap, bendLoop, spill, stencil } from './bend.js';
let kit = null, touch = 0; export const setKit = m => kit = m, theKit = () => kit;
export const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };

/* ---------- shapes ---------- */
const poly = (n, r = 50, turn = -90) => 'M' + Array.from({ length: n }, (_, i) => { const a = (turn + i * 360 / n) * PI / 180; return `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`; }).join('L') + 'Z';
const burst = (n, inr) => 'M' + Array.from({ length: n * 2 }, (_, i) => { const a = (-90 + i * 180 / n) * PI / 180, r = i % 2 ? inr : 50; return `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`; }).join('L') + 'Z';
const scal = n => { let d = ''; const R = 43; for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = R * Math.sin(PI / n) * 1.02; d += `${i ? '' : `M${50 + R * Math.cos(a)} ${50 + R * Math.sin(a)}`}A${q} ${q} 0 0 1 ${50 + R * Math.cos(b)} ${50 + R * Math.sin(b)}`; } return d + 'Z'; };
/* drawn in a 100 by 100 box and stretched to fit */
export const BASIC = {
  rect: ['Square', 'M0 0H100V100H0Z'], round: ['Rounded square', 'round'], circle: ['Circle', 'M50 0A50 50 0 0 1 50 100A50 50 0 0 1 50 0Z'], tri: ['Triangle', 'M50 0L100 100H0Z'], dia: ['Diamond', 'M50 0L100 50L50 100L0 50Z'], hex: ['Hexagon', poly(6)], star: ['Star', burst(5, 20)], burst: ['Burst', burst(16, 40)], scallop: ['Scallop', scal(12)],
  heart: ['Heart', 'M50 96C8 64 0 44 0 28C0 10 13 2 26 2C38 2 46 9 50 18C54 9 62 2 74 2C87 2 100 10 100 28C100 44 92 64 50 96Z'], arch: ['Arch', 'M0 100V50A50 50 0 0 1 100 50V100Z'], blob: ['Blob', 'M52 2C78 0 99 20 98 47C97 74 80 99 50 98C22 97 2 80 2 52C2 26 25 4 52 2Z'], cloud: ['Cloud', 'M24 86A22 22 0 0 1 18 44A24 24 0 0 1 60 26A22 22 0 0 1 86 48A19.500 19.500 0 0 1 80 86Z'],
  tag: ['Tag', 'M22 0H78L100 22V100H0V22ZM50 9A7 7 0 0 0 50 23A7 7 0 0 0 50 9Z'], ribbon: ['Ribbon', 'M0 12H100L88 50L100 88H0L12 50Z'], flag: ['Banner', 'M0 0H100V100L50 74L0 100Z'], ring: ['Ring', 'M50 0A50 50 0 0 1 50 100A50 50 0 0 1 50 0ZM50 9A41 41 0 0 0 50 91A41 41 0 0 0 50 9Z'], frame: ['Frame', 'M0 0H100V100H0ZM7 7V93H93V7Z'], line: ['Line', 'M0 0H100V100H0Z'], arrow: ['Arrow', 'M0 34H62V6L100 50L62 94V66H0Z'], bubble: ['Speech bubble', 'M12 0H88A12 12 0 0 1 100 12V66A12 12 0 0 1 88 78H44L22 100V78H12A12 12 0 0 1 0 66V12A12 12 0 0 1 12 0Z'], plus: ['Plus', 'M34 0H66V34H100V66H66V100H34V66H0V34H34Z'], check: ['Check mark', 'M0 54L14 40L38 64L86 12L100 26L38 92Z'], half: ['Half circle', 'M0 100A50 100 0 0 1 100 100Z']
};
Object.assign(BASIC, BLANKS, CUTOUTS);
const shapeBox = new Map();
/* any shape as { path, w, h }. The ones from GraphX It come out of its own cutter, so holes are holes. */
/* fetch the extra art if anything here is drawn with it */
let art = null, cuts = null; const getArt = () => art ||= import('./designs/art.js').then(() => 1, e => { art = null; throw e; });
/* the laser cutouts, frames and name plates are big, so they come only when she looks through the shapes or a design has one */
export const needCuts = () => cuts ||= Promise.all([import('./cutouts-more.js'), import('./frames.js')]).then(([c, f]) => { Object.assign(BASIC, c.MORE_CUTOUTS, f.FRAMES); return 1; }, e => { cuts = null; throw e; });
export const needArt = d => { if (!d) return getArt(); const t = JSON.stringify(d); return Promise.all([/"p:|"p-|"fl-|"(sh|mask)":"h[a-z]+"/.test(t) ? getArt() : null, /"(sh|mask)":"(n|sg)-/.test(t) ? needCuts() : null]); };
export function shapeOf(id) {
  if (shapeBox.has(id)) return shapeBox.get(id); let s;
  if (BASIC[id]) s = { d: BASIC[id][1], w: 100, h: 100, basic: 1 };
  else { const q = kit && GXS.shapes[id] ? kit.flatParts({ blank: 'sign', base: 'circle', fill: 'white', pieces: [{ type: 'shape', shape: id, x: 0, y: 0, r: 0, s: 1, fill: 'black', edge: 'none' }] }, LIB(), true) : null; s = q ? { d: q.list[0].d, w: q.w, h: q.h } : { d: BASIC.heart[1], w: 100, h: 100, lost: 1 }; }
  s.path = s.d === 'round' ? null : new Path2D(s.d); if (!s.lost) shapeBox.set(id, s); return s;
}
/* a shape stretched to w by h, with its middle at 0, 0 */
export function shapePath(id, w, h, round = 0) {
  const p = new Path2D(), s = shapeOf(id); if (id === 'round' || (id === 'rect' && round)) { const r = Math.min(w, h) / 2 * (id === 'round' ? (round || 30) / 100 : round / 100); p.roundRect ? p.roundRect(-w / 2, -h / 2, w, h, r) : p.rect(-w / 2, -h / 2, w, h); return p; }
  p.addPath(s.path || new Path2D(BASIC.rect[1]), new DOMMatrix([w / s.w, 0, 0, h / s.h, -w / 2, -h / 2])); return p;
}

setShapes(shapePath, k => { const s = shapeOf(k); return BASIC[k]?.[2] || s.w / s.h; });

/* a shape of her own: cut from an upload, or made out of others. Drawn in its own w0 by h0 box. */
const ownBox = new Map(), own2D = d => { let p = ownBox.get(d); if (!p) { ownBox.set(d, p = new Path2D(d)); if (ownBox.size > 600) ownBox.delete(ownBox.keys().next().value); } return p; };
export function ownPath(it, d = it.d) { const p = new Path2D(); p.addPath(own2D(d), new DOMMatrix([it.w / it.w0, 0, 0, it.h / it.h0, -it.w / 2, -it.h / 2])); return p; }
export function ownShape(l, more = {}) { const X = l.flatMap(q => q.o.map(p => p[0])), Y = l.flatMap(q => q.o.map(p => p[1])), mn = a => a.reduce((m, v) => Math.min(m, v), 1e9), mx = a => a.reduce((m, v) => Math.max(m, v), -1e9), x = mn(X), y = mn(Y), w = Math.max(.5, mx(X) - x), h = Math.max(.5, mx(Y) - y), f = o => o.map(p => [p[0] - x, p[1] - y]); return { t: 'shape', sh: 'own', d: loopsPath(l.map(q => ({ o: f(q.o), h: q.h.map(f) }))), w0: w, h0: h, x: x + w / 2, y: y + h / 2, w, h, r: 0, ...more }; }

/* ---------- colors, patterns and blends ---------- */
/* '#aabbcc', 'p-leopard' for a pattern, or 'g:#aaa,#bbb,45' for a blend */
export const cssInk = f => !f || f === 'none' ? 'transparent' : (f = newer(f)).startsWith('p:') ? `url(${peekUrl(f)}) center/cover` : f[0] === 'p' ? `url(img/fronts/${f.slice(2)}.webp) center/90px` : f[0] === 'g' ? (() => { const [a, b, t] = f.slice(2).split(','); return `linear-gradient(${+t || 0}deg,${a},${b})`; })() : f;
/* a pattern that repeats without a seam showing */
const tiles = {}; export function tileOf(id) {
  if (tiles[id]) return tiles[id]; if (id === 'gingham') { const c = sheet(240, 240), x = c.getContext('2d'); x.fillStyle = '#FBF9F4'; x.fillRect(0, 0, 240, 240); x.fillStyle = 'rgba(122,154,132,.5)'; for (let i = 0; i < 4; i++) { x.fillRect(i * 60, 0, 30, 240); x.fillRect(0, i * 60, 240, 30); } return tiles[id] = c; }
  return tiles[id] = kit.front(id, 1).color;
}
function ink(x, f, w, h, unit, whole) {
  if (f[0] === 'p') { f = newer(f); if (f[1] === ':') return patternInk(x, f, w, h, unit, whole) || '#C9A27A'; }
  if (f[0] === 'p' && kit) { let c = null; try { c = tileOf(f.slice(2)); } catch { } if (c) { const p = x.createPattern(c, 'repeat'), k = unit * (f === 'p-gingham' ? .4 : .62 * (c.width / 2048)) / c.width; p.setTransform(new DOMMatrix([k, 0, 0, k, -w / 2, -h / 2])); return p; } return '#C9A27A'; }
  if (f[0] === 'g') { const [a, b, t] = f.slice(2).split(','), r = ((+t || 0) - 90) * PI / 180, L = (Math.abs(w * Math.cos(r)) + Math.abs(h * Math.sin(r))) / 2, g = x.createLinearGradient(-L * Math.cos(r), -L * Math.sin(r), L * Math.cos(r), L * Math.sin(r)); try { g.addColorStop(0, a); g.addColorStop(1, b); } catch { return '#888'; } return g; }
  return f;
}

/* ---------- words ---------- */
const glyphPaths = new WeakMap(), glyphPath = g => { let p = glyphPaths.get(g); if (!p) glyphPaths.set(g, p = new Path2D(g.p || '')); return p; };
const meter = sheet(1, 1).getContext('2d'), other = 'Mulish, system-ui, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
const styleOf = it => GLYPHS?.[it.font] || GLYPHS?.brush || {};
const splitText = t => typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter().segment(t)].map(s => s.segment) : [...t];
function run(font, text, size, ls) { let x = 0, last = ''; const k = size / 1000, out = []; for (const c of splitText(text)) { let g = font[c], a; if (g) { if (last && font.kern) x += font.kern(last, c) * k; a = g.a * k; last = c; } else if (/\s/.test(c)) { a = size * .28; last = ''; } else { meter.font = `${size * .8}px ${other}`; a = meter.measureText(c).width; last = ''; } out.push({ c, g, x, a }); x += a + ls * size; } return { w: Math.max(0, x - ls * size), out }; }
/* letters in place, relative to the middle of the box */
export function setText(it) {
  const font = styleOf(it), size = it.size, ls = it.ls || 0, lh = size * (it.lh || 1.2), say = it.caps ? it.text.toUpperCase() : it.text, lines = [];
  for (const para of say.split('\n')) { if (it.auto || it.curve || it.road) { lines.push(Object.assign(run(font, para, size, ls), { end: say.split('\n').length < 2 })); continue; } let now = ''; for (const word of para.split(/(?<=\s)/)) { if (now && run(font, (now + word).trimEnd(), size, ls).w > it.w + .5) { lines.push(run(font, now.trimEnd(), size, ls)); now = ''; } now += word; while (run(font, now.trimEnd(), size, ls).w > it.w + .5 && splitText(now).length > 1) { const q = splitText(now); let n = q.length - 1; while (n > 1 && run(font, q.slice(0, n).join(''), size, ls).w > it.w) n--; lines.push(run(font, q.slice(0, n).join(''), size, ls)); now = q.slice(n).join(''); } } lines.push(Object.assign(run(font, now.trimEnd(), size, ls), { end: 1 })); }
  const W = Math.max(size * .3, ...lines.map(l => l.w)), out = [];
  if (it.road) return roadRun(lines.length > 1 ? run(font, say.replace(/\n/g, ' '), size, ls) : lines[0], it);
  if (it.curve) {
    const l = lines.length > 1 ? run(font, say.replace(/\n/g, ' '), size, ls) : lines[0], turn = it.curve / 100 * PI * 1.9, R = l.w / Math.abs(turn), up = turn > 0 ? 1 : -1; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const q of l.out) { const a = ((q.x + q.a / 2) - l.w / 2) / R * up, x = R * Math.sin(a) * up, y = up * (R - R * Math.cos(a)); out.push({ ...q, x, y, r: a, mid: 1 }); for (const [dx, dy] of [[-q.a / 2, .3 * size], [q.a / 2, .3 * size], [-q.a / 2, -.85 * size], [q.a / 2, -.85 * size]]) { const X = x + dx * Math.cos(a) - dy * Math.sin(a), Y = y + dx * Math.sin(a) + dy * Math.cos(a); x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); } }
    if (!out.length) return { w: size, h: lh, out }; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; out.forEach(q => { q.x -= cx; q.y -= cy; }); return { w: x1 - x0, h: y1 - y0, out };
  }
  const w = it.auto ? W : it.w, h = lines.length * lh; if (it.align === 'justify') for (const l of lines) { if (l.end || l.w >= w) continue; const at = l.out.map((q, i) => /\s/.test(q.c) && i < l.out.length - 1 ? i : -1).filter(i => i >= 0), n = at.length || l.out.length - 1; if (n < 1) continue; const more = (w - l.w) / n; let add = 0; l.out.forEach((q, i) => { q.x += add; if (at.length ? at.includes(i) : i < l.out.length - 1) add += more; }); l.w = w; } lines.forEach((l, i) => { const x = it.align === 'left' || (it.align === 'justify' && l.w < w - .01) ? -w / 2 : it.align === 'right' ? w / 2 - l.w : -l.w / 2, y = -h / 2 + lh * (i + .5) + size * .32; l.out.forEach(q => out.push({ ...q, x: x + q.x, y, r: 0 })); }); return { w, h, out };
}
/* keep a text box the right size after its words or lettering change */
export const fitText = it => { if (it.t !== 'text') return it; const q = setText(it); if (it.auto || it.curve || it.road) it.w = q.w; it.h = q.h; return it; };
function letters(x, it, f) { const q = setText(it), k = it.size / 1000; for (const g of q.out) { if (!g.g && /\s/.test(g.c)) continue; x.save(); x.translate(g.x, g.y); if (g.r) x.rotate(g.r); if (g.mid) x.translate(-g.a / 2, 0); if (g.g) { x.scale(k, -k); f(x, glyphPath(g.g), k); } else { x.font = `${it.size * .8}px ${other}`; f(x, null, 1, g.c); } x.restore(); } }
/* ---------- welding: letters that overlap become one shape, so the laser never cuts through a join ---------- */
const flatGlyph = (p, n) => { const out = [], t = p.split(' '); let o = null, x = 0, y = 0; for (let i = 0; i < t.length;) { const c = t[i++], g = () => +t[i++]; if (c === 'M') { x = g(); y = g(); out.push(o = [[x, y]]); } else if (c === 'L') { x = g(); y = g(); o.push([x, y]); } else if (c === 'Q' || c === 'C') { const v = c === 'C' ? [g(), g(), g(), g(), g(), g()] : [g(), g(), g(), g()], X = v.at(-2), Y = v.at(-1); for (let k = 1; k <= n; k++) { const s = k / n, q = 1 - s; o.push(c === 'C' ? [q ** 3 * x + 3 * q * q * s * v[0] + 3 * q * s * s * v[2] + s ** 3 * X, q ** 3 * y + 3 * q * q * s * v[1] + 3 * q * s * s * v[3] + s ** 3 * Y] : [q * q * x + 2 * q * s * v[0] + s * s * X, q * q * y + 2 * q * s * v[1] + s * s * Y]); } x = X; y = Y; } } return out.filter(l => l.length > 2); };
const welds = new Map(), ring = l => 'M' + l.map(p => `${+p[0].toFixed(2)} ${+p[1].toFixed(2)}`).join('L') + 'Z'; export const loopsPath = l => l.map(q => ring(q.o) + q.h.map(ring).join('')).join('');
/* { d: the melted outline (null when nothing overlaps), apart: pairs of letters with a gap between them, n: how many pieces it cuts into } */
export function weldText(it) {
  if (!kit?.weldLoops) return null; const key = JSON.stringify([it.text, it.font, it.size, it.ls, it.lh, it.caps, it.curve, it.align, it.auto || it.w, it.road]), hit = welds.get(key); if (hit) return hit;
  const k = it.size / 1000, n = Math.max(6, Math.min(16, Math.round(it.size / 14))), G = setText(it).out.map(g => { const c = Math.cos(g.r), s = Math.sin(g.r); return { c: g.c, y: g.y, x: g.x, r: g.r, l: g.g?.p ? flatGlyph(g.g.p, n).map(l => l.map(([a, b]) => { const u = a * k - (g.mid ? g.a / 2 : 0), v = -b * k; return [g.x + u * c - v * s, g.y + u * s + v * c]; })) : null }; });
  let melt = 0; const apart = []; for (let i = 0; i < G.length; i++) { const a = G[i]; if (!a.l) continue; a.w = kit.weldLoops(a.l); if (a.w.reduce((s, q) => s + 1 + q.h.length, 0) !== a.l.length) melt = 1; const b = G[i + 1]; if (!b?.l || (!it.curve && !it.road && b.y !== a.y)) continue; const both = kit.weldLoops([...a.l, ...b.l]).length, one = a.w.length + kit.weldLoops(b.l).length; if (both < one) melt = 1; else apart.push([a.c, b.c]); }
  const all = kit.weldLoops(G.flatMap(g => g.l || [])), v = { d: melt ? loopsPath(all) : null, all, apart, n: all.length }; welds.set(key, v); if (welds.size > 80) welds.delete(welds.keys().next().value); return v;
}
/* the letter spacing where every letter reaches the next one, or null if it would take squashing them */
export function closeUp(it) { for (let ls = Math.min(0, it.ls || 0); ls >= -.3; ls = +(ls - .01).toFixed(3)) if (!weldText({ ...it, ls })?.apart.length) return ls; return null; }
/* a word or shape after it's been bent, tilted or given stencil tabs: { d: one outline, all: the pieces, bits: one outline for each color }, or null when it's plain */
let outline = null; export const setOutline = f => outline = f; const bent = new Map(); export const isShaped = it => (it.t === 'text' || it.t === 'shape') && !!(it.stencil || it.warp || it.spin);
export function shaped(it) {
  if (!isShaped(it) || !kit?.weldLoops) return null; const key = JSON.stringify(it.t === 'text' ? [it.text, it.font, it.size, it.ls, it.lh, it.caps, it.curve, it.align, it.auto || it.w, it.road, it.warp, it.spin, it.stencil] : [it.sh, it.d, it.bits?.map(b => b.d), it.w, it.h, it.w0, it.h0, it.round, it.nz, it.warp, it.spin, it.stencil]); let v = bent.get(key); if (v) return v;
  const f = bendMap(it), step = Math.max(it.w, it.h) / 70, bend = l => f ? l.map(q => ({ o: bendLoop(q.o, f, step), h: q.h.map(h => bendLoop(h, f, step)) })) : l, tabs = l => it.stencil ? stencil(l, { ...it.stencil, w: it.stencil.w * (it.t === 'text' ? it.size : Math.min(it.w, it.h)) }, (a, b) => kit.boolLoops(a, b, 'sub')) : l;
  if (it.t === 'text') { const q = weldText(it); if (!q) return null; const all = tabs(bend(q.all)); v = { all, d: loopsPath(all) }; } else { if (!outline) return null; const all = tabs(bend(outline(it))); v = { all, d: loopsPath(all), bits: it.bits?.map(b => loopsPath(bend(outline(it, b.d)))) }; } bent.set(key, v); if (bent.size > 60) bent.delete(bent.keys().next().value); return v;
}
export const reach = it => isShaped(it) || it.t === 'pic' ? spill(it) : 0;
function drawText(x, it, unit) {
  const { w, h } = it; if (it.box) { const p = it.size * .32; x.fillStyle = ink(x, it.box, w + p * 2, h + p, unit); x.fill(shapePath('rect', w + p * 2, h + p * .6, it.boxr ?? 30)); }
  const sh = shaped(it), one = sh?.d || it.hollow && it.weld !== 0 && weldText(it)?.d;
  const line = (c, n) => { x.lineJoin = x.lineCap = 'round'; if (one) { x.strokeStyle = c; x.lineWidth = n * 2; x.stroke(new Path2D(one)); return; } letters(x, it, (y, p, k, s) => { y.strokeStyle = y.fillStyle = c; y.lineWidth = n * 2 / k; p ? y.stroke(p) : y.strokeText(s, 0, 0); }); };
  if (it.line2) line(it.line2.c, it.size * ((it.line?.w || 0) + it.line2.w) / 100); if (it.line) line(it.line.c, it.size * it.line.w / 100);
  if (it.hollow) return; const f = it.fill || '#38402B'; if (sh) { x.fillStyle = ink(x, f, w, h, unit); x.fill(new Path2D(sh.d)); return; }
  if (/^#/.test(f)) { letters(x, it, (y, p, k, s) => { y.fillStyle = f; p ? y.fill(p) : y.fillText(s, 0, 0); }); return; }
  /* a pattern runs across the whole word instead of starting over on each letter */
  const m = x.getTransform(), z = Math.hypot(m.a, m.b), pad = it.size * .5, c = sheet(Math.min(6000, (w + pad * 2) * z), Math.min(6000, (h + pad * 2) * z)), y = c.getContext('2d'), kx = c.width / (w + pad * 2), ky = c.height / (h + pad * 2); y.scale(kx, ky); y.translate(w / 2 + pad, h / 2 + pad); letters(y, it, (q, p, k, s) => { q.fillStyle = '#000'; p ? q.fill(p) : q.fillText(s, 0, 0); }); y.globalCompositeOperation = 'source-in'; y.fillStyle = ink(y, f, w, h, unit); y.fillRect(-w, -h, w * 2 + pad * 2, h * 2 + pad * 2); x.drawImage(c, -w / 2 - pad, -h / 2 - pad, w + pad * 2, h + pad * 2);
}

/* ---------- pictures ---------- */
/* how a dashed line is spaced, and whether its ends are round */
export const dashOf = (d, w) => ({ 2: [[.01, w * 2.1], 'round'], 3: [[w * 5, w * 2.6], 'butt'], 4: [[w * 4.5, w * 2.2, .01, w * 2.2], 'round'] }[d] || [[w * 2.2, w * 1.8], 'butt']);
export const LOOKS = { none: ['As it is', {}], bright: ['Bright', { b: 14, c: 6, s: 8 }], warm: ['Warm', { t: 26, b: 4 }], cool: ['Cool', { t: -24, b: 4 }], soft: ['Soft', { c: -16, b: 8, s: -10, f: 14 }], film: ['Faded', { f: 30, c: -6, t: 10, s: -14 }], pop: ['Pop', { c: 18, s: 34 }], cozy: ['Cozy', { t: 34, s: -8, c: -6, b: -2 }], bw: ['Black and white', { s: -100, c: 8 }], old: ['Old photo', { s: -100, sep: 60, c: -4, f: 10 }], blush: ['Blush', { pink: 22, b: 6, c: -4 }], bold: ['Bold', { c: 34, s: 14, b: -4 }] };
function matrix(a) {
  const n = k => a[k] || 0, c = 1 + n('c') / 100, off = n('b') * 1.6 + 128 * (1 - c) + n('f') * .9, fade = 1 - n('f') / 260, s = 1 + n('s') / 100, L = [.299, .587, .114], M = []; for (let i = 0; i < 3; i++) { M[i] = L.map((l, j) => ((1 - s) * l + (i === j ? s : 0)) * c * fade); M[i][3] = off + [n('t') * .7 + n('pink') * .9, n('pink') * .1, -n('t') * .8 + n('pink') * .35][i]; }
  if (n('sep')) { const q = n('sep') / 100, S = [[.393, .769, .189], [.349, .686, .168], [.272, .534, .131]]; const N = S.map((r, i) => r.map((v, j) => v * q + (i === j ? 1 - q : 0))); return M.map((_, i) => [0, 1, 2, 3].map(j => N[i].reduce((t, v, k) => t + v * M[k][j], 0))); } return M;
}
const ready = new Map(); export const forget = id => { for (const k of ready.keys()) if (k.startsWith(id + '|')) ready.delete(k); };
/* a picture with its crop, colors and sticker edge done, remembered until something changes */
function picReady(it, px) {
  const p = pics.get(it.src); if (!p) return null; const c = it.crop || { x: 0, y: 0, w: 1, h: 1 }, look = { ...(LOOKS[it.look]?.[1] || {}) }, mix = it.lookk ?? 100; for (const k in look) look[k] = look[k] * mix / 100; for (const k in it.adj || {}) look[k] = (look[k] || 0) + it.adj[k];
  const plain = !Object.values(look).some(Boolean) && !it.edge; if (plain) return { c: p.bmp, sx: c.x * p.w, sy: c.y * p.h, sw: c.w * p.w, sh: c.h * p.h, pad: 0 };
  const sw = c.w * p.w, sh = c.h * p.h, step = Math.min(1, Math.max(120, Math.pow(2, Math.ceil(Math.log2(Math.max(8, px))))) / Math.max(sw, sh)), W = Math.max(1, Math.round(sw * step)), H = Math.max(1, Math.round(sh * step)), key = `${it.src}|${JSON.stringify([c, look, it.edge, it.mask, it.round, W, H, it.edge && Math.round(it.w / it.h * 100)])}`; let hit = ready.get(key); if (hit) { ready.delete(key); ready.set(key, hit); return hit; }
  let o = sheet(W, H), y = o.getContext('2d', { willReadFrequently: true }); y.imageSmoothingQuality = 'high'; y.drawImage(p.bmp, c.x * p.w, c.y * p.h, sw, sh, 0, 0, W, H);
  if (look.blur) { const k = Math.max(1, look.blur / 100 * Math.max(W, H) / 14), t = sheet(W / k, H / k), z = t.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(o, 0, 0, t.width, t.height); y.clearRect(0, 0, W, H); y.imageSmoothingQuality = 'high'; y.drawImage(t, 0, 0, W, H); }
  if (Object.keys(look).some(k => !['blur', 'sharp', 'vig'].includes(k) && look[k])) { const M = matrix(look), im = y.getImageData(0, 0, W, H), d = im.data; for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const r = d[i], g = d[i + 1], b = d[i + 2]; d[i] = M[0][0] * r + M[0][1] * g + M[0][2] * b + M[0][3]; d[i + 1] = M[1][0] * r + M[1][1] * g + M[1][2] * b + M[1][3]; d[i + 2] = M[2][0] * r + M[2][1] * g + M[2][2] * b + M[2][3]; } y.putImageData(im, 0, 0); }
  if (look.sharp > 0) { const im = y.getImageData(0, 0, W, H), d = im.data, s = d.slice(), r = Math.max(1, Math.round(Math.max(W, H) / 1100)), a = Math.min(100, look.sharp) / 100 * .55, X = r * 4, Y = r * W * 4; for (let j = r; j < H - r; j++) for (let i = (j * W + r) * 4, e = (j * W + W - r) * 4; i < e; i += 4) { if (!s[i + 3]) continue; for (let c = i; c < i + 3; c++) d[c] = s[c] + (4 * s[c] - s[c - X] - s[c + X] - s[c - Y] - s[c + Y]) * a; } y.putImageData(im, 0, 0); }
  if (look.vig > 0) { const g = y.createRadialGradient(0, 0, .55, 0, 0, 1.42), v = Math.min(100, look.vig) / 100; g.addColorStop(0, 'rgba(20,12,8,0)'); g.addColorStop(.5, `rgba(20,12,8,${v * .32})`); g.addColorStop(1, `rgba(20,12,8,${v * .9})`); y.save(); y.globalCompositeOperation = 'source-atop'; y.translate(W / 2, H / 2); y.scale(W / 2, H / 2); y.fillStyle = g; y.fillRect(-1, -1, 2, 2); y.restore(); }
  let pad = 0; if (it.edge) { const r = it.edge.w / 100 * Math.min(W, H) * .25; pad = Math.ceil(r + 2); const cut = sheet(W, H), z = cut.getContext('2d'); if (it.mask || it.round) { z.save(); z.translate(W / 2, H / 2); z.clip(shapePath(it.mask || 'rect', W, H, it.round), 'evenodd'); z.drawImage(o, -W / 2, -H / 2); z.restore(); } else z.drawImage(o, 0, 0); const flat = sheet(W, H), f = flat.getContext('2d'); f.drawImage(cut, 0, 0); f.globalCompositeOperation = 'source-in'; f.fillStyle = it.edge.c; f.fillRect(0, 0, W, H); const all = sheet(W + pad * 2, H + pad * 2), q = all.getContext('2d'); for (const k of [1, .55]) for (let i = 0; i < 40; i++) q.drawImage(flat, pad + Math.cos(i / 40 * PI * 2) * r * k, pad + Math.sin(i / 40 * PI * 2) * r * k); q.drawImage(cut, pad, pad); o = all; }
  hit = { c: o, sx: 0, sy: 0, sw: o.width, sh: o.height, pad, W, H }; ready.set(key, hit); let sum = 0; const l = [...ready].reverse(); for (const [k, v] of l) { sum += v.c.width * v.c.height; if (sum > 4e7 && v !== hit) ready.delete(k); } return hit;
}
/* a bent picture is drawn as a net of small triangles, each one stretched into place */
function drawPic(x, it, z) {
  const f = bendMap(it); if (!f) return drawFlat(x, it, z); const pad = it.edge ? it.edge.w / 100 * Math.min(it.w, it.h) * .25 + 4 : 1, W = it.w + pad * 2, H = it.h + pad * 2, k = Math.min(z, 3000 / Math.max(W, H)), c = sheet(W * k, H * k), y = c.getContext('2d'); y.scale(c.width / W, c.height / H); y.translate(W / 2, H / 2); drawFlat(y, it, k); const n = 22, P = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const a = (i / n - .5) * W, b = (j / n - .5) * H; P.push([...f(a, b), i / n * c.width, j / n * c.height]); }
  x.imageSmoothingQuality = 'high'; const grow = .7 / z, tri = (a, b, d) => { const mx = (a[0] + b[0] + d[0]) / 3, my = (a[1] + b[1] + d[1]) / 3, out = p => { const l = Math.hypot(p[0] - mx, p[1] - my) || 1; return [p[0] + (p[0] - mx) / l * grow * 1.6, p[1] + (p[1] - my) / l * grow * 1.6]; }, t = (b[2] - a[2]) * (d[3] - a[3]) - (d[2] - a[2]) * (b[3] - a[3]); if (Math.abs(t) < 1e-6) return; const m = k => [((b[k] - a[k]) * (d[3] - a[3]) - (d[k] - a[k]) * (b[3] - a[3])) / t, ((d[k] - a[k]) * (b[2] - a[2]) - (b[k] - a[k]) * (d[2] - a[2])) / t], [p, q] = m(0), [r, s] = m(1); x.save(); x.beginPath(); for (const v of [a, b, d]) x.lineTo(...out(v)); x.closePath(); x.clip(); x.transform(p, r, q, s, a[0] - p * a[2] - q * a[3], a[1] - r * a[2] - s * a[3]); x.drawImage(c, 0, 0); x.restore(); };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const q = j * (n + 1) + i; tri(P[q], P[q + 1], P[q + n + 1]); tri(P[q + 1], P[q + n + 2], P[q + n + 1]); }
}
function drawFlat(x, it, z) {
  const { w, h } = it, p = it.src && picReady(it, Math.max(w, h) * z); if (!p) { const id = it.mask || (it.round ? 'rect' : ''), q = shapePath(id || 'rect', w, h, it.round); x.fillStyle = it.src ? '#E9E2DA' : '#DFE8E1'; x.fill(q, 'evenodd'); if (!it.src) { const s = Math.min(w, h) * .16; x.strokeStyle = '#777F72'; x.lineWidth = s * .16; x.lineCap = 'round'; x.beginPath(); x.moveTo(-s, 0); x.lineTo(s, 0); x.moveTo(0, -s); x.lineTo(0, s); x.stroke(); } return; }
  x.imageSmoothingQuality = 'high'; if (p.pad) { const kx = w / p.W, ky = h / p.H; x.drawImage(p.c, -w / 2 - p.pad * kx, -h / 2 - p.pad * ky, p.c.width * kx, p.c.height * ky); return; }
  if (it.mask || it.round) x.clip(shapePath(it.mask || 'rect', w, h, it.round), 'evenodd'); x.drawImage(p.c, p.sx, p.sy, p.sw, p.sh, -w / 2, -h / 2, w, h);
}

/* ---------- one item, then the whole design ---------- */
function body(x, it, z, unit) {
  x.scale(it.fx ? -1 : 1, it.fy ? -1 : 1); if (it.t === 'text') return drawText(x, it, unit); if (it.t === 'pic') return drawPic(x, it, z); if (it.t === 'draw') { x.lineJoin = x.lineCap = 'round'; x.strokeStyle = it.fill; x.lineWidth = it.pen * Math.min(it.w / it.w0, it.h / it.h0); const p = new Path2D(); p.addPath(new Path2D(it.d), new DOMMatrix([it.w / it.w0, 0, 0, it.h / it.h0, 0, 0])); x.stroke(p); return; }
  const sh = shaped(it); if (it.bits) { x.lineJoin = x.lineCap = 'round'; for (const [n, b] of it.bits.entries()) { const q = sh ? new Path2D(sh.bits[n]) : ownPath(it, b.d); if (b.c != null) { x.fillStyle = ink(x, it.cs[b.c], it.w, it.h, unit); x.fill(q, b.nz ? 'nonzero' : 'evenodd'); } if (b.s != null) { x.strokeStyle = ink(x, it.cs[b.s], it.w, it.h, unit); x.lineWidth = b.sw * (it.w / it.w0 + it.h / it.h0) / 2; x.stroke(q); } } return; }
  const p = sh ? new Path2D(sh.d) : it.sh === 'own' ? ownPath(it) : shapePath(it.sh, it.w, it.h, it.round); if (it.under && it.line) { x.lineJoin = 'round'; x.strokeStyle = it.line.c; x.lineWidth = it.line.w / 100 * Math.min(it.w, it.h) * .5; x.stroke(p); } if (it.fill && it.fill !== 'none') { x.fillStyle = ink(x, it.fill, it.w, it.h, unit, it.sh === 'rect'); x.fill(p, it.nz ? 'nonzero' : 'evenodd'); }
  if (it.line && !it.under) { x.save(); x.lineJoin = 'round'; x.strokeStyle = it.line.c; x.lineWidth = it.line.w / 100 * Math.min(it.w, it.h) * .5; if (it.dash) { const [l, e] = dashOf(it.dash, x.lineWidth); x.setLineDash(l); x.lineCap = e; } x.stroke(p); x.restore(); }
}
export function drawItem(x, it, z, unit) {
  if (it.hide) return; const o = (it.o ?? 100) / 100; if (!o) return; x.save(); x.translate(it.x, it.y); x.rotate((it.r || 0) * PI / 180);
  if (o === 1 && !it.shade) { body(x, it, z, unit); x.restore(); return; }
  const e = it.shade, S = Math.min(it.w, it.h), more = Math.max(it.t === 'text' ? it.size : S * .3, S * .12) + 4 + reach(it), W = it.w + more * 2, H = it.h + more * 2, k = Math.min(z, 5000 / Math.max(W, H)), c = sheet(W * k, H * k), y = c.getContext('2d'); y.scale(c.width / W, c.height / H); y.translate(W / 2, H / 2); body(y, it, k, unit); x.globalAlpha = o;
  if (e) { const u = it.t === 'text' ? it.size : S, a = (e.a ?? 45) * PI / 180 - (it.r || 0) * PI / 180, f = sheet(c.width, c.height), q = f.getContext('2d'); q.drawImage(c, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = e.c; q.fillRect(0, 0, f.width, f.height); let s = f; if (e.b) { const n = Math.max(1, e.b / 100 * u * k * .16), t = sheet(f.width / n + 4, f.height / n + 4), v = t.getContext('2d'); v.imageSmoothingQuality = 'high'; v.drawImage(f, 2, 2, t.width - 4, t.height - 4); s = t; const m = sheet(t.width, t.height), g = m.getContext('2d'); g.globalAlpha = .2; for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { g.globalAlpha = 1 / (1 + [0, 1, 2, 3, 4][[0, 1, -1].includes(dx) && !dy ? dx === 0 ? 0 : dx === 1 ? 1 : 2 : dy === 1 ? 3 : 4]); g.drawImage(t, dx, dy); } s = m; } x.save(); x.globalAlpha = o * (e.o ?? 45) / 100; const d = e.d / 100 * u * .5; x.imageSmoothingQuality = 'high'; x.drawImage(s, -W / 2 + Math.cos(a) * d, -H / 2 + Math.sin(a) * d, W, H); x.restore(); }
  x.drawImage(c, -W / 2, -H / 2, W, H); x.restore();
}
export function drawBack(x, d, z) {
  const b = d.bg; if (!b || b === 'none') return; if (typeof b === 'object') { const p = pics.get(b.src); x.save(); x.translate(d.w / 2, d.h / 2); if (p) { const k = Math.max(d.w / p.w, d.h / p.h), it = { t: 'pic', src: b.src, w: d.w, h: d.h, look: b.look, adj: b.adj, crop: { w: d.w / k / p.w, h: d.h / k / p.h, x: (1 - d.w / k / p.w) * (b.px ?? .5), y: (1 - d.h / k / p.h) * (b.py ?? .5) } }; drawPic(x, it, z); if (b.o != null && b.o < 100) { x.fillStyle = `rgba(255,255,255,${1 - b.o / 100})`; x.fillRect(-d.w / 2, -d.h / 2, d.w, d.h); } } x.restore(); return; }
  x.save(); x.translate(d.w / 2, d.h / 2); x.fillStyle = ink(x, b, d.w, d.h, Math.min(d.w, d.h) * (d.bgk || 1), 1); x.fillRect(-d.w / 2, -d.h / 2, d.w, d.h); x.restore();
}
/* pieces joined with Weld, Subtract and the rest act like one shape while each one can still be changed.
   svg.js knows how to work the shape out and hands the way to do it over here. */
let melt = null; export const setMelt = f => melt = f; const melts = new Map();
export function melded(l) {
  const a = l[0], op = l.find(i => i.wop)?.wop || 'unite', key = op + JSON.stringify(l.map(i => ({ ...i, x: +(i.x - a.x).toFixed(2), y: +(i.y - a.y).toFixed(2), fill: 0, line: 0, line2: 0, shade: 0, o: 0, id: 0, g: 0, wid: 0, name: 0, lock: 0 }))); let q = melts.get(key);
  if (!q) { const s = melt(l.map(i => ({ ...i, x: i.x - a.x, y: i.y - a.y })), op); q = s.length ? ownShape(s) : { none: 1 }; melts.set(key, q); if (melts.size > 60) melts.delete(melts.keys().next().value); } if (q.none) return null;
  const ln = l.find(i => i.line && (i.t === 'text' || i.t === 'shape')), px = !ln ? 0 : ln.t === 'text' ? ln.size * ln.line.w / 50 : ln.line.w / 100 * Math.min(ln.w, ln.h); return { ...q, x: q.x + a.x, y: q.y + a.y, fill: a.fill || '#38402B', shade: l.find(i => i.shade)?.shade, o: a.o, ...(ln ? { under: 1, line: { c: ln.line.c, w: px * 200 / Math.min(q.w, q.h) } } : {}) };
}
function drawWeld(x, l, z, unit) { if (!l.length) return; if (!melt || !kit?.weldLoops) return l.forEach(i => drawItem(x, i, z, unit)); const q = melded(l); if (q) drawItem(x, q, z, unit); }
export function drawAll(x, d, z, { back = true, skip } = {}) { if (back) drawBack(x, d, z); drawList(x, d.items, z, Math.min(d.w, d.h), skip); }
export function drawList(x, items, z, unit, skip) { const done = new Set(); for (const it of items) if ((!skip || it.id !== skip) && !done.has(it.wid)) try { if (it.wid) { done.add(it.wid); drawWeld(x, items.filter(i => i.wid === it.wid && !i.hide && i.id !== skip), z, unit); } else drawItem(x, it, z, unit); } catch (e) { if (!touch++) console.warn('one piece could not be drawn', e); x.restore(); } }
/* the finished picture. Browsers have a biggest size they can handle, so it steps down instead of failing. */
export function render(d, k, o = {}) { if (!o.lines && d.items.some(i => i.cutline || i.job)) { /* lines for the laser aren't part of the picture, unless they're all there is */ const l = d.items.filter(i => !i.cutline && !i.job); if (l.some(i => !i.hide) || !d.items.some(i => i.job)) d = { ...d, items: l }; } const most = /iP(hone|ad|od)|Macintosh.*Mobile/.test(navigator.userAgent) ? 16e6 : 9e7; k = Math.min(k, 12000 / Math.max(d.w, d.h), Math.sqrt(most / (d.w * d.h))); const c = sheet(d.w * k, d.h * k), x = c.getContext('2d'); if (!x) throw Error('no room'); if (o.paper) { x.fillStyle = o.paper; x.fillRect(0, 0, c.width, c.height); } x.scale(c.width / d.w, c.height / d.h); drawAll(x, d, k, o); return c; }
/* corners of an item after it's turned */
export const corners = it => { const a = (it.r || 0) * PI / 180, c = Math.cos(a), s = Math.sin(a); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [it.x + i * it.w / 2 * c - j * it.h / 2 * s, it.y + i * it.w / 2 * s + j * it.h / 2 * c]); };
export const boxOf = l => { const p = l.flatMap(corners), X = p.map(q => q[0]), Y = p.map(q => q[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; };
