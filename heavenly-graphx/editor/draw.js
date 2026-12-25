/* Drawing a design: the same code makes the picture on the screen, the little previews and the files she downloads.
   A design: { id, name, w, h, dpi, bg, items }. Items sit at their middle (x, y), with w, h, r in degrees, o for how solid they are. */
export const pics = new Map(), PI = Math.PI;          /* pictures that are open: id -> { bmp, w, h, alpha } */
let kit = null, touch = 0; export const setKit = m => kit = m;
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
const shapeBox = new Map();
/* any shape as { path, w, h }. The ones from GraphX It come out of its own cutter, so holes are holes. */
export function shapeOf(id) {
  if (shapeBox.has(id)) return shapeBox.get(id); let s;
  if (BASIC[id]) s = { d: BASIC[id][1], w: 100, h: 100, basic: 1 };
  else { const q = kit && GXS.shapes[id] ? kit.flatParts({ blank: 'sign', base: 'circle', fill: 'white', pieces: [{ type: 'shape', shape: id, x: 0, y: 0, r: 0, s: 1, fill: 'black', edge: 'none' }] }, LIB(), true) : null; s = q ? { d: q.list[0].d, w: q.w, h: q.h } : { d: BASIC.heart[1], w: 100, h: 100 }; }
  s.path = s.d === 'round' ? null : new Path2D(s.d); shapeBox.set(id, s); return s;
}
/* a shape stretched to w by h, with its middle at 0, 0 */
export function shapePath(id, w, h, round = 0) {
  const p = new Path2D(), s = shapeOf(id); if (id === 'round' || (id === 'rect' && round)) { const r = Math.min(w, h) / 2 * (id === 'round' ? (round || 30) / 100 : round / 100); p.roundRect ? p.roundRect(-w / 2, -h / 2, w, h, r) : p.rect(-w / 2, -h / 2, w, h); return p; }
  p.addPath(s.path || new Path2D(BASIC.rect[1]), new DOMMatrix([w / s.w, 0, 0, h / s.h, -w / 2, -h / 2])); return p;
}

/* ---------- colors, patterns and blends ---------- */
/* '#aabbcc', 'p-leopard' for a pattern, or 'g:#aaa,#bbb,45' for a blend */
export const cssInk = f => !f || f === 'none' ? 'transparent' : f[0] === 'p' ? `url(img/fronts/${f.slice(2)}.webp) center/90px` : f[0] === 'g' ? (() => { const [a, b, t] = f.slice(2).split(','); return `linear-gradient(${+t || 0}deg,${a},${b})`; })() : f;
/* a pattern that repeats without a seam showing. Gingham is drawn fresh; the others are flipped back and forth. */
const tiles = {}; export function tileOf(id) {
  if (tiles[id]) return tiles[id]; if (id === 'gingham') { const c = sheet(240, 240), x = c.getContext('2d'); x.fillStyle = '#FBF9F4'; x.fillRect(0, 0, 240, 240); x.fillStyle = 'rgba(122,154,132,.5)'; for (let i = 0; i < 4; i++) { x.fillRect(i * 60, 0, 30, 240); x.fillRect(0, i * 60, 240, 30); } return tiles[id] = c; }
  const s = kit.front(id).color, c = sheet(s.width * 2, s.height * 2), x = c.getContext('2d'); for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { x.save(); x.translate(a ? c.width : 0, b ? c.height : 0); x.scale(a ? -1 : 1, b ? -1 : 1); x.drawImage(s, 0, 0); x.restore(); } return tiles[id] = c;
}
function ink(x, f, w, h, unit) {
  if (f[0] === 'p' && kit) { let c = null; try { c = tileOf(f.slice(2)); } catch { } if (c) { const p = x.createPattern(c, 'repeat'), k = unit * (f === 'p-gingham' ? .4 : 1.24) / c.width; p.setTransform(new DOMMatrix([k, 0, 0, k, -w / 2, -h / 2])); return p; } return '#C9A27A'; }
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
  for (const para of say.split('\n')) { if (it.auto || it.curve) { lines.push(run(font, para, size, ls)); continue; } let now = ''; for (const word of para.split(/(?<=\s)/)) { if (now && run(font, (now + word).trimEnd(), size, ls).w > it.w + .5) { lines.push(run(font, now.trimEnd(), size, ls)); now = ''; } now += word; while (run(font, now.trimEnd(), size, ls).w > it.w + .5 && splitText(now).length > 1) { const q = splitText(now); let n = q.length - 1; while (n > 1 && run(font, q.slice(0, n).join(''), size, ls).w > it.w) n--; lines.push(run(font, q.slice(0, n).join(''), size, ls)); now = q.slice(n).join(''); } } lines.push(run(font, now.trimEnd(), size, ls)); }
  const W = Math.max(size * .3, ...lines.map(l => l.w)), out = [];
  if (it.curve) {
    const l = lines.length > 1 ? run(font, say.replace(/\n/g, ' '), size, ls) : lines[0], turn = it.curve / 100 * PI * 1.9, R = l.w / Math.abs(turn), up = turn > 0 ? 1 : -1; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const q of l.out) { const a = ((q.x + q.a / 2) - l.w / 2) / R * up, x = R * Math.sin(a) * up, y = up * (R - R * Math.cos(a)); out.push({ ...q, x, y, r: a, mid: 1 }); for (const [dx, dy] of [[-q.a / 2, .3 * size], [q.a / 2, .3 * size], [-q.a / 2, -.85 * size], [q.a / 2, -.85 * size]]) { const X = x + dx * Math.cos(a) - dy * Math.sin(a), Y = y + dx * Math.sin(a) + dy * Math.cos(a); x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); } }
    if (!out.length) return { w: size, h: lh, out }; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; out.forEach(q => { q.x -= cx; q.y -= cy; }); return { w: x1 - x0, h: y1 - y0, out };
  }
  const w = it.auto ? W : it.w, h = lines.length * lh; lines.forEach((l, i) => { const x = it.align === 'left' ? -w / 2 : it.align === 'right' ? w / 2 - l.w : -l.w / 2, y = -h / 2 + lh * (i + .5) + size * .32; l.out.forEach(q => out.push({ ...q, x: x + q.x, y, r: 0 })); }); return { w, h, out };
}
/* keep a text box the right size after its words or lettering change */
export const fitText = it => { if (it.t !== 'text') return it; const q = setText(it); if (it.auto || it.curve) it.w = q.w; it.h = q.h; return it; };
function letters(x, it, f) { const q = setText(it), k = it.size / 1000; for (const g of q.out) { if (!g.g && /\s/.test(g.c)) continue; x.save(); x.translate(g.x, g.y); if (g.r) x.rotate(g.r); if (g.mid) x.translate(-g.a / 2, 0); if (g.g) { x.scale(k, -k); f(x, glyphPath(g.g), k); } else { x.font = `${it.size * .8}px ${other}`; f(x, null, 1, g.c); } x.restore(); } }
function drawText(x, it, unit) {
  const { w, h } = it; if (it.box) { const p = it.size * .32; x.fillStyle = ink(x, it.box, w + p * 2, h + p, unit); x.fill(shapePath('rect', w + p * 2, h + p * .6, it.boxr ?? 30)); }
  const line = (c, n) => { x.lineJoin = x.lineCap = 'round'; letters(x, it, (y, p, k, s) => { y.strokeStyle = y.fillStyle = c; y.lineWidth = n * 2 / k; p ? y.stroke(p) : y.strokeText(s, 0, 0); }); };
  if (it.line2) line(it.line2.c, it.size * ((it.line?.w || 0) + it.line2.w) / 100); if (it.line) line(it.line.c, it.size * it.line.w / 100);
  if (it.hollow) return; const f = it.fill || '#38402B';
  if (/^#/.test(f)) { letters(x, it, (y, p, k, s) => { y.fillStyle = f; p ? y.fill(p) : y.fillText(s, 0, 0); }); return; }
  /* a pattern runs across the whole word instead of starting over on each letter */
  const m = x.getTransform(), z = Math.hypot(m.a, m.b), pad = it.size * .5, c = sheet(Math.min(6000, (w + pad * 2) * z), Math.min(6000, (h + pad * 2) * z)), y = c.getContext('2d'), kx = c.width / (w + pad * 2), ky = c.height / (h + pad * 2); y.scale(kx, ky); y.translate(w / 2 + pad, h / 2 + pad); letters(y, it, (q, p, k, s) => { q.fillStyle = '#000'; p ? q.fill(p) : q.fillText(s, 0, 0); }); y.globalCompositeOperation = 'source-in'; y.fillStyle = ink(y, f, w, h, unit); y.fillRect(-w, -h, w * 2 + pad * 2, h * 2 + pad * 2); x.drawImage(c, -w / 2 - pad, -h / 2 - pad, w + pad * 2, h + pad * 2);
}

/* ---------- pictures ---------- */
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
  if (Object.keys(look).some(k => k !== 'blur' && look[k])) { const M = matrix(look), im = y.getImageData(0, 0, W, H), d = im.data; for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const r = d[i], g = d[i + 1], b = d[i + 2]; d[i] = M[0][0] * r + M[0][1] * g + M[0][2] * b + M[0][3]; d[i + 1] = M[1][0] * r + M[1][1] * g + M[1][2] * b + M[1][3]; d[i + 2] = M[2][0] * r + M[2][1] * g + M[2][2] * b + M[2][3]; } y.putImageData(im, 0, 0); }
  let pad = 0; if (it.edge) { const r = it.edge.w / 100 * Math.min(W, H) * .25; pad = Math.ceil(r + 2); const cut = sheet(W, H), z = cut.getContext('2d'); if (it.mask || it.round) { z.save(); z.translate(W / 2, H / 2); z.clip(shapePath(it.mask || 'rect', W, H, it.round), 'evenodd'); z.drawImage(o, -W / 2, -H / 2); z.restore(); } else z.drawImage(o, 0, 0); const flat = sheet(W, H), f = flat.getContext('2d'); f.drawImage(cut, 0, 0); f.globalCompositeOperation = 'source-in'; f.fillStyle = it.edge.c; f.fillRect(0, 0, W, H); const all = sheet(W + pad * 2, H + pad * 2), q = all.getContext('2d'); for (const k of [1, .55]) for (let i = 0; i < 40; i++) q.drawImage(flat, pad + Math.cos(i / 40 * PI * 2) * r * k, pad + Math.sin(i / 40 * PI * 2) * r * k); q.drawImage(cut, pad, pad); o = all; }
  hit = { c: o, sx: 0, sy: 0, sw: o.width, sh: o.height, pad, W, H }; ready.set(key, hit); let sum = 0; const l = [...ready].reverse(); for (const [k, v] of l) { sum += v.c.width * v.c.height; if (sum > 4e7 && v !== hit) ready.delete(k); } return hit;
}
function drawPic(x, it, z) {
  const { w, h } = it, p = it.src && picReady(it, Math.max(w, h) * z); if (!p) { const id = it.mask || (it.round ? 'rect' : ''), q = shapePath(id || 'rect', w, h, it.round); x.fillStyle = it.src ? '#E9E2DA' : '#DFE8E1'; x.fill(q, 'evenodd'); if (!it.src) { const s = Math.min(w, h) * .16; x.strokeStyle = '#777F72'; x.lineWidth = s * .16; x.lineCap = 'round'; x.beginPath(); x.moveTo(-s, 0); x.lineTo(s, 0); x.moveTo(0, -s); x.lineTo(0, s); x.stroke(); } return; }
  x.imageSmoothingQuality = 'high'; if (p.pad) { const kx = w / p.W, ky = h / p.H; x.drawImage(p.c, -w / 2 - p.pad * kx, -h / 2 - p.pad * ky, p.c.width * kx, p.c.height * ky); return; }
  if (it.mask || it.round) x.clip(shapePath(it.mask || 'rect', w, h, it.round), 'evenodd'); x.drawImage(p.c, p.sx, p.sy, p.sw, p.sh, -w / 2, -h / 2, w, h);
}

/* ---------- one item, then the whole design ---------- */
function body(x, it, z, unit) {
  x.scale(it.fx ? -1 : 1, it.fy ? -1 : 1); if (it.t === 'text') return drawText(x, it, unit); if (it.t === 'pic') return drawPic(x, it, z); if (it.t === 'draw') { x.lineJoin = x.lineCap = 'round'; x.strokeStyle = it.fill; x.lineWidth = it.pen * Math.min(it.w / it.w0, it.h / it.h0); const p = new Path2D(); p.addPath(new Path2D(it.d), new DOMMatrix([it.w / it.w0, 0, 0, it.h / it.h0, 0, 0])); x.stroke(p); return; }
  const p = shapePath(it.sh, it.w, it.h, it.round); if (it.fill && it.fill !== 'none') { x.fillStyle = ink(x, it.fill, it.w, it.h, unit); x.fill(p, 'evenodd'); }
  if (it.line) { x.save(); x.lineJoin = 'round'; x.strokeStyle = it.line.c; x.lineWidth = it.line.w / 100 * Math.min(it.w, it.h) * .5; if (it.dash) x.setLineDash([x.lineWidth * 2.2, x.lineWidth * 1.8]); x.stroke(p); x.restore(); }
}
export function drawItem(x, it, z, unit) {
  if (it.hide) return; const o = (it.o ?? 100) / 100; if (!o) return; x.save(); x.translate(it.x, it.y); x.rotate((it.r || 0) * PI / 180);
  if (o === 1 && !it.shade) { body(x, it, z, unit); x.restore(); return; }
  const e = it.shade, S = Math.min(it.w, it.h), more = Math.max(it.t === 'text' ? it.size : S * .3, S * .12) + 4, W = it.w + more * 2, H = it.h + more * 2, k = Math.min(z, 5000 / Math.max(W, H)), c = sheet(W * k, H * k), y = c.getContext('2d'); y.scale(c.width / W, c.height / H); y.translate(W / 2, H / 2); body(y, it, k, unit); x.globalAlpha = o;
  if (e) { const u = it.t === 'text' ? it.size : S, a = (e.a ?? 45) * PI / 180 - (it.r || 0) * PI / 180, f = sheet(c.width, c.height), q = f.getContext('2d'); q.drawImage(c, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = e.c; q.fillRect(0, 0, f.width, f.height); let s = f; if (e.b) { const n = Math.max(1, e.b / 100 * u * k * .16), t = sheet(f.width / n + 4, f.height / n + 4), v = t.getContext('2d'); v.imageSmoothingQuality = 'high'; v.drawImage(f, 2, 2, t.width - 4, t.height - 4); s = t; const m = sheet(t.width, t.height), g = m.getContext('2d'); g.globalAlpha = .2; for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { g.globalAlpha = 1 / (1 + [0, 1, 2, 3, 4][[0, 1, -1].includes(dx) && !dy ? dx === 0 ? 0 : dx === 1 ? 1 : 2 : dy === 1 ? 3 : 4]); g.drawImage(t, dx, dy); } s = m; } x.save(); x.globalAlpha = o * (e.o ?? 45) / 100; const d = e.d / 100 * u * .5; x.imageSmoothingQuality = 'high'; x.drawImage(s, -W / 2 + Math.cos(a) * d, -H / 2 + Math.sin(a) * d, W, H); x.restore(); }
  x.drawImage(c, -W / 2, -H / 2, W, H); x.restore();
}
export function drawBack(x, d, z) {
  const b = d.bg; if (!b || b === 'none') return; if (typeof b === 'object') { const p = pics.get(b.src); x.save(); x.translate(d.w / 2, d.h / 2); if (p) { const k = Math.max(d.w / p.w, d.h / p.h), it = { t: 'pic', src: b.src, w: d.w, h: d.h, look: b.look, adj: b.adj, crop: { w: d.w / k / p.w, h: d.h / k / p.h, x: (1 - d.w / k / p.w) * (b.px ?? .5), y: (1 - d.h / k / p.h) * (b.py ?? .5) } }; drawPic(x, it, z); if (b.o != null && b.o < 100) { x.fillStyle = `rgba(255,255,255,${1 - b.o / 100})`; x.fillRect(-d.w / 2, -d.h / 2, d.w, d.h); } } x.restore(); return; }
  x.save(); x.translate(d.w / 2, d.h / 2); x.fillStyle = ink(x, b, d.w, d.h, Math.min(d.w, d.h) * (d.bgk || 1)); x.fillRect(-d.w / 2, -d.h / 2, d.w, d.h); x.restore();
}
export function drawAll(x, d, z, { back = true, skip } = {}) { if (back) drawBack(x, d, z); const unit = Math.min(d.w, d.h); for (const it of d.items) if (!skip || it.id !== skip) try { drawItem(x, it, z, unit); } catch (e) { if (!touch++) console.warn('one piece could not be drawn', e); x.restore(); } }
/* the finished picture. Browsers have a biggest size they can handle, so it steps down instead of failing. */
export function render(d, k, o = {}) { const most = /iP(hone|ad|od)|Macintosh.*Mobile/.test(navigator.userAgent) ? 16e6 : 9e7; k = Math.min(k, 12000 / Math.max(d.w, d.h), Math.sqrt(most / (d.w * d.h))); const c = sheet(d.w * k, d.h * k), x = c.getContext('2d'); if (!x) throw Error('no room'); if (o.paper) { x.fillStyle = o.paper; x.fillRect(0, 0, c.width, c.height); } x.scale(c.width / d.w, c.height / d.h); drawAll(x, d, k, o); return c; }
/* corners of an item after it's turned */
export const corners = it => { const a = (it.r || 0) * PI / 180, c = Math.cos(a), s = Math.sin(a); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [it.x + i * it.w / 2 * c - j * it.h / 2 * s, it.y + i * it.w / 2 * s + j * it.h / 2 * c]); };
export const boxOf = l => { const p = l.flatMap(corners), X = p.map(q => q[0]), Y = p.map(q => q[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; };
