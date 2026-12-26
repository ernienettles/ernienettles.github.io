// Draws the clip fronts. Each painter fills a color canvas and a height canvas (dark = cut deeper).
import { PATTERNS, tile, read, setShapes } from '../../editor/patterns.js';
export { setShapes };
const W = 2048, SHORT = 656; let H = SHORT;
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const canvas = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function blob(c, x, y, r, R, wob = .35, n = 8, sx = 1, sy = 1) {
  const a0 = R() * 6.28, p = Array.from({ length: n }, (_, i) => { const a = a0 + i / n * Math.PI * 2, k = r * (1 - wob + R() * wob * 2); return [x + Math.cos(a) * k * sx, y + Math.sin(a) * k * sy]; });
  c.beginPath(); const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.moveTo(...m(p[n - 1], p[0]));
  for (let i = 0; i < n; i++) c.quadraticCurveTo(...p[i], ...m(p[i], p[(i + 1) % n])); c.closePath();
}
export function grain(c, w, h, base, dark, light, R, density = 1) {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) { const g = c.createLinearGradient(0, R() * h, 0, R() * h); g.addColorStop(0, 'transparent'); g.addColorStop(.5, i % 2 ? light : dark); g.addColorStop(1, 'transparent'); c.globalAlpha = .08; c.fillStyle = g; c.fillRect(0, 0, w, h); }
  const kx = w * (.2 + R() * .6), ky = h * (.2 + R() * .6);
  for (let y = -20; y < h + 20; y += (3 + R() * 6) / density) {
    c.globalAlpha = .05 + R() * .22; c.strokeStyle = R() > .3 ? dark : light; c.lineWidth = .6 + R() * 1.8; c.beginPath();
    const f = .002 + R() * .001, ph = R() * .5;
    for (let x = 0; x <= w; x += 32) { const d = (y - ky) / 90, bulge = Math.exp(-((x - kx) ** 2) / 90000) * Math.exp(-d * d) * Math.sign(d || 1) * 26; const yy = y + Math.sin(x * f + y * .012 + ph) * 9 + bulge; x ? c.lineTo(x, yy) : c.moveTo(x, yy); }
    c.stroke();
  }
  c.globalAlpha = .22; c.fillStyle = dark; for (let i = 0; i < w * h / 5200; i++) c.fillRect(R() * w, R() * h, 7 + R() * 22, 1); c.globalAlpha = 1;
}
function brushed(c, base, R, a = .035) { c.fillStyle = base; c.fillRect(0, 0, W, H); for (let i = 0; i < 900; i++) { c.globalAlpha = R() * a; c.fillStyle = R() > .5 ? '#fff' : '#6b5a4a'; c.fillRect(R() * W - 100, R() * H, 80 + R() * 420, 1 + R() * 2); } c.globalAlpha = 1; }
/* Every pattern wraps around at the edges, so it repeats on big signs without a seam. */
function around(x, y, r, fn) { for (const a of [-W, 0, W]) for (const b of [-H, 0, H]) if (x + a > -r && x + a < W + r && y + b > -r && y + b < H + r) fn(x + a, y + b); }
/* fade a wood or brushed background into itself, so its edges meet */
function endless(c, w = W, h = H) {
  const me = c.canvas, k = me.width / w; for (const [gx, gy, l] of [[1, 0, .16], [0, 1, .22]]) {
    const q = canvas(me.width, me.height), x = q.getContext('2d'), m = canvas(q.width, q.height), y = m.getContext('2d'); for (const a of [-.5, .5]) x.drawImage(me, a * gx * q.width, a * gy * q.height);
    for (const e of [0, 1]) { const at = e ? 1 - l : l, g = y.createLinearGradient(e * gx * m.width, e * gy * m.height, at * gx * m.width, at * gy * m.height); g.addColorStop(0, '#000'); g.addColorStop(.1, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); y.fillStyle = g; y.fillRect(0, 0, m.width, m.height); }
    x.globalCompositeOperation = 'destination-in'; x.drawImage(m, 0, 0); c.drawImage(q, 0, 0, q.width, q.height, 0, 0, w, h);
  }
}
/* Spots land at random, each with its own size, then nudge their neighbors away until nothing crowds or leaves a hole.
   `keep` holds places that are already taken. */
const near = (d, s) => d - s * Math.round(d / s), apart = (p, q) => Math.hypot(near(p.x - q.x, W), near(p.y - q.y, H));
/* `r` is how big one is. Any two that would still touch are made a little smaller, so every one stays whole. */
function even(n, R, vary = 0, r = 0, keep = [], gap = 8) {
  n = Math.round(n * H / SHORT);
  const P = Array.from({ length: n }, () => ({ x: R() * W, y: R() * H, k: 1 + (R() * 2 - 1) * vary, seed: R() * 1e9 | 0 })), all = [...P, ...keep], D = Math.sqrt(W * H / (n + keep.reduce((a, q) => a + q.k * q.k, 0))) * 1.26;
  for (let t = 0; t < 110; t++) for (const p of P) { let a = 0, b = 0; for (const q of all) { if (q === p) continue; const x = near(p.x - q.x, W), y = near(p.y - q.y, H), d = Math.hypot(x, y) || 1, m = D * (p.k + q.k) / 2; if (d < m) { const f = (m - d) / d; a += x * f; b += y * f; } } p.x = (p.x + a * .16 + W) % W; p.y = (p.y + b * .16 + H) % H; }
  if (r) for (let t = 0; t < 4; t++) for (const p of P) for (const q of all) if (q !== p) { const d = apart(p, q) - gap, o = q.r || r * q.k; if (d < p.k * r + o) { if (q.r) p.k = Math.max(0, (d - o) / r); else { const f = d / (p.k * r + o); p.k *= f; q.k *= f; } } }
  return P.filter(p => p.k > .25);
}
function rosettes(R, n, size, ring, middle, dot) {
  const put = []; for (const p of even(n, R, .3, size * 1.34, [], 4)) { const s0 = size * p.k; put.push(p); around(p.x, p.y, size * 1.6, (x, y) => { const Q = rng(p.seed), a0 = Q() * 6.28, parts = 2 + (Q() * 2.4 | 0), s = s0, sx = .86 + Q() * .34; if (middle) middle(x, y, s, rng(p.seed + 9));
    for (let i = 0; i < parts; i++) { const a = a0 + i * 6.28 / parts, len = 6.28 / parts * (.52 + Q() * .3), pts = []; for (let t = 0; t <= 9; t++) { const q = a + len * t / 9, k = s * (.96 + Q() * .08); pts.push([x + Math.cos(q) * k * sx, y + Math.sin(q) * k / Math.sqrt(sx), s * (.3 + .26 * Math.sin(Math.PI * t / 9) + Q() * .05)]); } ring(pts); } }); }
  for (const p of even(n * .55, R, .4, 12, put.map(p => ({ ...p, k: p.k * 1.5, r: p.k * size * 1.36 })), 5)) around(p.x, p.y, 40, (x, y) => dot(x, y, 12 * p.k, rng(p.seed)));
}
const fat = c => pts => pts.forEach((p, i) => { if (!i) return; const q = pts[i - 1]; c.lineWidth = (p[2] + q[2]) / 2; c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(p[0], p[1]); c.stroke(); });
function leaf(c, x, y, a, l, w, col, vein = 'rgba(60,85,66,.35)') {
  c.save(); c.translate(x, y); c.rotate(a); const g = c.createLinearGradient(0, -w, 0, w); g.addColorStop(0, col[0]); g.addColorStop(.5, col[1]); g.addColorStop(.52, col[2]); g.addColorStop(1, col[1]);
  c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * .2, -w * 1.25, l * .85, -w * 1.1, l, 0); c.bezierCurveTo(l * .85, w * 1.1, l * .2, w * 1.25, 0, 0); c.fill();
  c.strokeStyle = vein; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(l * .93, 0); c.stroke(); c.lineWidth = 1; for (let i = 1; i < 5; i++) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(l * i * .18, 0); c.lineTo(l * (i * .18 + .16), s * w * .62); c.stroke(); } c.restore();
}
function branch(c, x, y, a, n, R, size = 1) {
  const greens = [['#A9C0AE', '#8FAC97', '#7C9A86'], ['#C2D2C4', '#A8BEAE', '#93AC9B'], ['#8CA795', '#738F7E', '#64806F']]; let px = x, py = y, q = a; c.lineCap = 'round';
  const L = []; for (let i = 0; i < n; i++) { const nx = px + Math.cos(q) * 46 * size, ny = py + Math.sin(q) * 46 * size; c.strokeStyle = '#7E8B6E'; c.lineWidth = (5 - 3 * i / n) * size; c.beginPath(); c.moveTo(px, py); c.lineTo(nx, ny); c.stroke(); for (const s of [-1, 1]) L.push([nx, ny, q + s * (.85 + R() * .35), (76 - i * 3) * size * (.85 + R() * .3), (30 - i) * size, greens[R() * 3 | 0]]); px = nx; py = ny; q += (R() - .5) * .1; }
  L.push([px, py, q, 66 * size, 25 * size, greens[1]]); L.forEach(l => leaf(c, ...l));
}
function flower(c, x, y, r, n, col, mid, R, line = 'rgba(120,60,60,.25)') {
  const a0 = R() * 6; for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { c.save(); c.translate(x, y); c.rotate(a0 + (i + k * .5) * 6.283 / n); const l = r * (k ? .78 : 1), g = c.createLinearGradient(0, 0, l, 0); g.addColorStop(0, col[1]); g.addColorStop(1, col[0]); c.fillStyle = g; c.strokeStyle = line; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * .3, -l * .42, l * 1.05, -l * .34, l, 0); c.bezierCurveTo(l * 1.05, l * .34, l * .3, l * .42, 0, 0); c.fill(); c.stroke(); c.restore(); }
  c.fillStyle = mid; c.beginPath(); c.arc(x, y, r * .23, 0, 7); c.fill(); c.fillStyle = 'rgba(80,45,10,.45)'; for (let i = 0; i < 16; i++) { const a = R() * 7, d = R() * r * .19; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, r * .022 + .6, 0, 7); c.fill(); }
}
function sunflower(c, x, y, r, R) {
  for (let k = 0; k < 3; k++) { const n = 17; for (let i = 0; i < n; i++) { c.save(); c.translate(x, y); c.rotate((i + k * .37) * 6.283 / n + (R() - .5) * .1); const l = r * (1 - k * .13) * (.92 + R() * .13), w = r * .15, g = c.createLinearGradient(r * .25, 0, l, 0); g.addColorStop(0, ['#C77C10', '#DB9214', '#E5A11B'][k]); g.addColorStop(1, ['#F0B326', '#F9C534', '#FFD24A'][k]); c.fillStyle = g; c.strokeStyle = '#6B3D0B'; c.lineWidth = 2; c.beginPath(); c.moveTo(r * .2, 0); c.quadraticCurveTo(l * .6, -w * 1.5, l, 0); c.quadraticCurveTo(l * .6, w * 1.5, r * .2, 0); c.fill(); c.stroke(); c.lineWidth = 1; c.beginPath(); c.moveTo(r * .3, 0); c.lineTo(l * .82, 0); c.stroke(); c.restore(); } }
  const g = c.createRadialGradient(x, y, 0, x, y, r * .36); g.addColorStop(0, '#2C1A10'); g.addColorStop(.6, '#4B2C16'); g.addColorStop(1, '#6E431D'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * .35, 0, 7); c.fill();
  for (let i = 0; i < 170; i++) { const a = i * 2.39996, d = Math.sqrt(i / 170) * r * .33; c.fillStyle = i % 3 ? '#8A5A28' : '#2A180E'; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, r * .013, 0, 7); c.fill(); }
}
/* Hide patches and camouflage: wavy noise that wraps around, cut off at a level so it covers just the share asked for.
   The edges are real curves, so they stay sharp at any print size. nx and ny say how many bumps fit across and down. */
function patches(c, R, nx, ny, share, rough = .45, step = 14) {
  const lay = (a, b) => { const g = Array.from({ length: a * b }, () => { const t = R() * 6.283; return [Math.cos(t), Math.sin(t)]; }), ease = t => t * t * t * (t * (t * 6 - 15) + 10); return (x, y) => { const X = x / W * a, Y = y / H * b, i = Math.floor(X), j = Math.floor(Y), u = X - i, v = Y - j, at = (p, q) => { const [m, n] = g[((j + q) % b + b) % b * a + ((i + p) % a + a) % a]; return m * (u - p) + n * (v - q); }, s = ease(u), t = ease(v); return (at(0, 0) * (1 - s) + at(1, 0) * s) * (1 - t) + (at(0, 1) * (1 - s) + at(1, 1) * s) * t; }; };
  const A = lay(nx, ny), B = lay(nx * 2, ny * 2), C = lay(nx * 4, ny * 4), wx = lay(nx, ny), wy = lay(nx, ny), f = (x, y) => { const a = x + wx(x, y) * W / nx * .7, b = y + wy(x, y) * H / ny * .7; return A(a, b) + B(a, b) * rough + C(a, b) * rough * .28; };
  const m = 5, w = Math.ceil(W / step) + m * 2, h = Math.ceil(H / step) + m * 2, F = new Float32Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) F[j * w + i] = f((i - m) * step, (j - m) * step);
  const cut = [...F].sort((a, b) => b - a)[Math.floor(F.length * share)]; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!i || !j || i === w - 1 || j === h - 1) F[j * w + i] = cut - .01;
  /* walk around every patch */
  const next = new Map(), pt = {}, V = (i, j) => F[j * w + i] - cut, edge = (i, j, d) => { const k = `${i},${j},${d}`; if (!pt[k]) { const a = V(i, j), b = d ? V(i, j + 1) : V(i + 1, j), t = a / (a - b); pt[k] = [((d ? i : i + t) - m) * step, ((d ? j + t : j) - m) * step]; } return k; };
  for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const a = V(i, j) > 0, b = V(i + 1, j) > 0, d = V(i + 1, j + 1) > 0, e = V(i, j + 1) > 0, T = () => edge(i, j, 0), Q = () => edge(i + 1, j, 1), Z = () => edge(i, j + 1, 0), L = () => edge(i, j, 1), go = (p, q) => next.set(p, q); switch (a + b * 2 + d * 4 + e * 8) { case 1: go(T(), L()); break; case 2: go(Q(), T()); break; case 3: go(Q(), L()); break; case 4: go(Z(), Q()); break; case 5: go(T(), L()); go(Z(), Q()); break; case 6: go(Z(), T()); break; case 7: go(Z(), L()); break; case 8: go(L(), Z()); break; case 9: go(T(), Z()); break; case 10: go(Q(), T()); go(L(), Z()); break; case 11: go(Q(), Z()); break; case 12: go(L(), Q()); break; case 13: go(T(), Q()); break; case 14: go(L(), T()); } }
  c.beginPath(); while (next.size) { const loop = []; let k = next.keys().next().value; while (next.has(k)) { loop.push(pt[k]); const n = next.get(k); next.delete(k); k = n; } if (loop.length < 9) continue; const o = loop.map((q, n) => { const a = loop.at(n - 1), b = loop[(n + 1) % loop.length]; return [(a[0] + q[0] * 2 + b[0]) / 4, (a[1] + q[1] * 2 + b[1]) / 4]; }), mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.moveTo(...mid(o.at(-1), o[0])); o.forEach((q, n) => c.quadraticCurveTo(...q, ...mid(q, o[(n + 1) % o.length]))); c.closePath(); } c.fill('evenodd');
}
const tall = () => H / SHORT;
const LEAVES = [['#A9BFAB', '#8FAA93', '#7D9A83'], ['#BFCDB5', '#A5B89B', '#93A88A']];
const PAINT = {
  leopard(c, h, R) { brushed(c, '#F6EEE2', R); endless(c); h.strokeStyle = '#5a5a5a'; h.lineCap = c.lineCap = 'round'; rosettes(R, 92, 40, p => { c.strokeStyle = '#4C3020'; fat(c)(p); fat(h)(p); }, (x, y, s, Q) => { c.fillStyle = '#D3AE86'; blob(c, x, y, s * .8, Q, .16, 8); c.fill(); }, (x, y, s, Q) => { c.fillStyle = '#4C3020'; h.fillStyle = '#5a5a5a'; const q = Q(); for (const k of [c, h]) { blob(k, x, y, s, rng(q * 1e9 | 0), .22, 7, 1.15, .9); k.fill(); } }); },
  cow(c, h, R) { brushed(c, '#FCFAF6', R, .03); endless(c); c.fillStyle = '#1D1A19'; patches(c, R, 12, 4 * tall(), .4, .32); },
  eucalyptus(c, h, R) { brushed(c, '#FBFAF6', R, .03); endless(c); const put = [], n = 5, k = .94, step = 46 * k; for (let t = 0; t < 1500; t++) { const p = { x: R() * W, y: R() * H, seed: R() * 1e9 | 0 }, a = -Math.PI / 2 + (R() - .5) * 1.3, line = Array.from({ length: 7 }, (_, i) => ({ x: p.x + Math.cos(a) * step * (i - 2.6), y: p.y + Math.sin(a) * step * (i - 2.6) })); if (put.some(l => l.some(u => line.some(v => apart(u, v) < 114)))) continue; put.push(line); around(p.x, p.y, 260, (x, y) => branch(c, x - Math.cos(a) * step * 2.8, y - Math.sin(a) * step * 2.8, a, n, rng(p.seed), k)); }
    for (let t = 0; t < 2500; t++) { const p = { x: R() * W, y: R() * H }, a = R() * 6.28, line = [0, 30, 60].map(d => ({ x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d })); if (put.some(l => l.some(u => line.some(v => apart(u, v) < (l.length > 3 ? 88 : 64))))) continue; put.push(line); const g = LEAVES[t % 2]; around(p.x, p.y, 90, (x, y) => leaf(c, x, y, a, 62, 22, g)); }
  },
  wildflower(c, h, R) {
    brushed(c, '#F8DED8', R, .03); endless(c); const cols = [[['#FFFFFF', '#F3E4DE'], '#E3B04B'], [['#E58E9B', '#C96477'], '#F1C75B'], [['#C3A7D3', '#9A7BB3'], '#F1C75B'], [['#F6C25B', '#E29B2E'], '#7A4A20'], [['#8FB9C4', '#6596A5'], '#F4E3B0']], S = even(44, R, .24, 64, [], 10).map((p, i) => ({ ...p, i }));
    for (const p of S) around(p.x, p.y, 130, (x, y) => { const a = rng(p.seed)() * 6.28; for (const t of [0, 2.1, 4.2]) leaf(c, x + Math.cos(a + t) * 40, y + Math.sin(a + t) * 40, a + t, 58, 17, LEAVES[p.i % 2]); });
    for (const p of S) { const [q, m] = cols[p.i % 5]; around(p.x, p.y, 80, (x, y) => flower(c, x, y, 62 * p.k, 6 + p.i % 3, q, m, rng(p.seed))); }
    for (const p of even(34, R, .2, 21, S.map(p => ({ ...p, k: p.k * 1.7, r: p.k * 64 })))) around(p.x, p.y, 40, (x, y) => flower(c, x, y, 20 * p.k, 5, ['#fff', '#F7D9D3'], '#E3B04B', rng(p.seed)));
  },
  sunflower(c, h, R) { grain(c, W, H, '#E3C79A', '#A67C48', '#F6E6C8', R); endless(c); c.globalAlpha = .93; c.fillStyle = '#4A3230'; const S = even(12, R, .16, 130, [], 14); for (const p of even(34, R, .3, 56, S.map(p => ({ ...p, k: p.k * 1.75, r: p.k * 130 })), 10)) around(p.x, p.y, 120, (x, y) => { blob(c, x, y, 44 * p.k, rng(p.seed), .26, 9, 1.1, .9); c.fill(); }); c.globalAlpha = 1; for (const p of S) around(p.x, p.y, 160, (x, y) => sunflower(c, x, y, 126 * p.k, rng(p.seed))); },
  camo(c, h, R) { grain(c, W, H, '#B98A4C', '#7A5427', '#DDB67C', R); endless(c); for (const [col, share, nx, ny] of [['#8E6632', .42, 7, 4], ['#5A3C1C', .3, 7, 4], ['#D3A96C', .22, 8, 5]]) { c.globalAlpha = .9; c.fillStyle = col; patches(c, R, nx, ny * tall(), share, .6); } c.globalAlpha = 1; },
  engraved(c, h, R) { grain(c, W, H, '#C28D4B', '#7C4F20', '#E3B777', R); endless(c); h.strokeStyle = '#222'; h.lineCap = c.lineCap = 'round'; rosettes(R, 92, 38, p => { c.strokeStyle = 'rgba(74,43,17,.92)'; fat(c)(p); fat(h)(p); }, null, (x, y, s, Q) => { c.fillStyle = 'rgba(74,43,17,.92)'; h.fillStyle = '#222'; const q = Q(); for (const k of [c, h]) { blob(k, x, y, s, rng(q * 1e9 | 0), .22, 7, 1.15, .9); k.fill(); } }); },
  gingham(c, h, R) { c.fillStyle = '#FCFAF6'; c.fillRect(0, 0, W, H); const s = 82, t = W / 24; c.fillStyle = 'rgba(126,155,136,.5)'; for (let i = 0; i < 24; i += 2) c.fillRect(i * t, 0, t, H); for (let y = 0; y < H; y += s * 2) c.fillRect(0, y, W, s); c.globalAlpha = .09; c.strokeStyle = '#4d6455'; c.lineWidth = 1; for (let i = -H; i < W; i += 7) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + H, H); c.stroke(); } c.globalAlpha = 1; },
  white(c, h, R) { brushed(c, '#FCF9F5', R, .05); endless(c); }, blush(c, h, R) { brushed(c, '#F2C3BB', R, .05); endless(c); }, sage(c, h, R) { brushed(c, '#ACBEB2', R, .05); endless(c); },
  wood(c, h, R) { grain(c, W, H, '#DDB47A', '#A8783F', '#F3D9AE', R); endless(c); }
};
/* `big` draws a piece twice as tall, for signs and pictures, so the repeat is harder to spot */
/* patterns made from her own pictures */
const hers = new Map(), whole = new Map();
export const addFront = (id, im) => { if (hers.get(id) !== im) { hers.set(id, im); whole.delete(id); } };
function herFront(id, big) {
  const k = id + !!big; if (whole.get(id)?.[k]) return whole.get(id)[k]; const im = hers.get(id), color = canvas(W, big ? SHORT * 2 : SHORT), h = color.height, z = Math.max(W / im.width, h / im.height), x = color.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, h); x.drawImage(im, (W - im.width * z) / 2, (h - im.height * z) / 2, im.width * z, im.height * z);
  const o = { color, height: canvas(2, 2), cut: false }; whole.set(id, { ...whole.get(id), [k]: o }); return o;
}
export function front(id, big) {
  if (hers.has(id)) return herFront(id, big);
  H = big ? SHORT * 2 : SHORT; const color = canvas(W, H), height = canvas(big === true || big === 1 ? 2 : W / 2, big === true || big === 1 ? 2 : H / 2), c = color.getContext('2d'), h = height.getContext('2d'); h.fillStyle = '#fff'; h.fillRect(0, 0, W, H); h.scale(.5, .5);
  if (!PAINT[id] && PATTERNS[id]) { const n = 3, s = W / n, t = tile(read(`p:${id}|||`), s), m = Math.max(1, Math.round(H / s)); H = SHORT; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) c.drawImage(t, i * s, j * color.height / m, s, color.height / m); return { color, height, cut: false }; }
  try { (PAINT[id] || PAINT.white)(c, h, rng(id.length * 97 + id.charCodeAt(0) * 7)); } finally { H = SHORT; } return { color, height, cut: id === 'leopard' || id === 'engraved' };
}
export function woodTile(tone) { const t = { light: ['#E0B77D', '#A8783F', '#F5DDB4'], walnut: ['#6A452B', '#3B2314', '#8D6240'] }[tone], c = canvas(1024, 512); grain(c.getContext('2d'), 1024, 512, ...t, rng(tone.length * 31), 1.1); endless(c.getContext('2d'), 1024, 512); return c; }
export function tortoise() { const c = canvas(1024, 512), x = c.getContext('2d'), R = rng(5); x.fillStyle = '#B4681F'; x.fillRect(0, 0, 1024, 512); for (let i = 0; i < 90; i++) { x.globalAlpha = .28 + R() * .3; x.fillStyle = ['#3A1B0A', '#5B2B0E', '#D98A33'][i % 3]; blob(x, R() * 1024, R() * 512, 26 + R() * 60, R, .45, 8, 1.3, .8); x.fill(); } return c; }

export function paintGrain() { const c = canvas(512, 512), x = c.getContext('2d'), R = rng(23); x.fillStyle = '#FAFAFA'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 1500; i++) { x.globalAlpha = .05 + R() * .1; x.strokeStyle = i % 2 ? '#fff' : '#C9C4C0'; x.lineWidth = .6 + R() * 1.6; const a = R() * 512, b = R() * 512, l = 40 + R() * 120; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + l / 2, b + R() * 8 - 4, a + l, b + R() * 6 - 3); x.stroke(); } return c; }
