// Draws the clip fronts. Each painter fills a color canvas and a height canvas (dark = cut deeper).
export const W = 2048, H = 656;
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const canvas = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function blob(c, x, y, r, R, wob = .35, n = 8, sx = 1, sy = 1) {
  const a0 = R() * 6.28, p = Array.from({ length: n }, (_, i) => { const a = a0 + i / n * Math.PI * 2, k = r * (1 - wob + R() * wob * 2); return [x + Math.cos(a) * k * sx, y + Math.sin(a) * k * sy]; });
  c.beginPath(); const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.moveTo(...m(p[n - 1], p[0]));
  for (let i = 0; i < n; i++) c.quadraticCurveTo(...p[i], ...m(p[i], p[(i + 1) % n])); c.closePath();
}
export function grain(c, w, h, base, dark, light, R, density = 1) {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) { const g = c.createLinearGradient(0, R() * h, 0, R() * h); g.addColorStop(0, 'transparent'); g.addColorStop(.5, i % 2 ? light : dark); g.addColorStop(1, 'transparent'); c.globalAlpha = .16; c.fillStyle = g; c.fillRect(0, 0, w, h); }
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
function scatter(R, d, fn, tries = 2600) { const pts = []; for (let i = 0; i < tries; i++) { const x = R() * (W + 80) - 40, y = R() * (H + 80) - 40, r = d * (.82 + R() * .36); if (pts.every(p => Math.hypot(p[0] - x, p[1] - y) > (p[2] + r) / 2)) { pts.push([x, y, r]); } } pts.forEach((p, i) => fn(...p, i)); }
function rosettes(R, d, ring, middle) {
  scatter(R, d, (x, y, r) => {
    const s = r * .37, a0 = R() * 6.28, parts = 2 + (R() * 2 | 0); if (middle) middle(x, y, s);
    for (let i = 0; i < parts; i++) { const a = a0 + i * 6.28 / parts, len = 6.28 / parts * (.55 + R() * .22), pts = []; for (let t = 0; t <= 7; t++) { const q = a + len * t / 7, k = s * (.93 + R() * .16); pts.push([x + Math.cos(q) * k * 1.12, y + Math.sin(q) * k, s * (.34 + .24 * Math.sin(Math.PI * t / 7) + R() * .08)]); } ring(pts); }
  });
}
const fat = c => pts => pts.forEach((p, i) => { if (!i) return; const q = pts[i - 1]; c.lineWidth = (p[2] + q[2]) / 2; c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(p[0], p[1]); c.stroke(); });
function leaf(c, x, y, a, l, w, col, vein = 'rgba(60,85,66,.35)') {
  c.save(); c.translate(x, y); c.rotate(a); const g = c.createLinearGradient(0, -w, 0, w); g.addColorStop(0, col[0]); g.addColorStop(.5, col[1]); g.addColorStop(.52, col[2]); g.addColorStop(1, col[1]);
  c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * .2, -w * 1.25, l * .85, -w * 1.1, l, 0); c.bezierCurveTo(l * .85, w * 1.1, l * .2, w * 1.25, 0, 0); c.fill();
  c.strokeStyle = vein; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(l * .93, 0); c.stroke(); c.lineWidth = 1; for (let i = 1; i < 5; i++) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(l * i * .18, 0); c.lineTo(l * (i * .18 + .16), s * w * .62); c.stroke(); } c.restore();
}
function branch(c, x, y, a, n, R, size = 1) {
  const greens = [['#A9C0AE', '#8FAC97', '#7C9A86'], ['#C2D2C4', '#A8BEAE', '#93AC9B'], ['#8CA795', '#738F7E', '#64806F']]; let px = x, py = y, q = a; c.lineCap = 'round';
  const L = []; for (let i = 0; i < n; i++) { const nx = px + Math.cos(q) * 46 * size, ny = py + Math.sin(q) * 46 * size; c.strokeStyle = '#7E8B6E'; c.lineWidth = (5 - 3 * i / n) * size; c.beginPath(); c.moveTo(px, py); c.lineTo(nx, ny); c.stroke(); for (const s of [-1, 1]) L.push([nx, ny, q + s * (.85 + R() * .35), (76 - i * 3) * size * (.85 + R() * .3), (30 - i) * size, greens[R() * 3 | 0]]); px = nx; py = ny; q += (R() - .5) * .28; }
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
function cowhide(c, R, col) { c.fillStyle = col; const s = []; scatter(R, 175, (x, y, r) => s.push([x, y, r]), 900); s.forEach(([x, y, r]) => { blob(c, x, y, r * .44, R, .34, 9, 1.18, .82); c.fill(); if (R() > .55) { blob(c, x + r * .56, y + r * .3, r * .1, R, .3, 6); c.fill(); } }); }
const PAINT = {
  leopard(c, h, R) { brushed(c, '#F6EEE2', R); h.strokeStyle = '#5a5a5a'; h.lineCap = c.lineCap = 'round'; rosettes(R, 118, p => { c.strokeStyle = '#4C3020'; fat(c)(p); fat(h)(p); }, (x, y, s) => { c.fillStyle = '#D3AE86'; blob(c, x, y, s * .78, R, .2, 8); c.fill(); }); scatter(R, 150, (x, y) => { if (R() > .62) { c.fillStyle = '#4C3020'; blob(c, x, y, 7, R, .3, 6); c.fill(); } }, 500); },
  cow(c, h, R) { brushed(c, '#FCFAF6', R, .03); cowhide(c, R, '#1D1A19'); },
  eucalyptus(c, h, R) { brushed(c, '#FBFAF6', R, .03); [[-40, 600, -.5, 7], [640, 720, -1.2, 6], [1010, -60, .7, 6], [2100, 60, 2.6, 7], [1480, 720, -.75, 6], [330, -60, .95, 5], [1650, -50, 1.3, 4]].forEach(b => branch(c, ...b, R, 1.95)); },
  wildflower(c, h, R) {
    brushed(c, '#F8DED8', R, .03); for (let i = 0; i < 46; i++) leaf(c, R() * W, R() * H, R() * 6.3, 62 + R() * 26, 17, [['#A9BFAB', '#8FAA93', '#7D9A83'], ['#BFCDB5', '#A5B89B', '#93A88A']][i % 2]);
    const cols = [[['#FFFFFF', '#F3E4DE'], '#E3B04B'], [['#E58E9B', '#C96477'], '#F1C75B'], [['#C3A7D3', '#9A7BB3'], '#F1C75B'], [['#F6C25B', '#E29B2E'], '#7A4A20'], [['#8FB9C4', '#6596A5'], '#F4E3B0']];
    scatter(R, 170, (x, y, r, i) => { const [a, m] = cols[i % 5]; flower(c, x, y, r * .5, 6 + i % 3, a, m, R); }); scatter(R, 120, (x, y, r) => { if (R() > .72) flower(c, x, y, 21, 5, ['#fff', '#F7D9D3'], '#E3B04B', R); }, 700);
  },
  sunflower(c, h, R) { grain(c, W, H, '#E3C79A', '#A67C48', '#F6E6C8', R); c.globalAlpha = .93; cowhide(c, R, '#4A3230'); c.globalAlpha = 1;[[120, 520, 225], [610, 110, 200], [1010, 560, 215], [1420, 90, 210], [1900, 500, 235], [1690, 700, 130], [330, -20, 130]].forEach(s => sunflower(c, ...s, R)); },
  camo(c, h, R) { grain(c, W, H, '#B98A4C', '#7A5427', '#DDB67C', R); h.globalAlpha = .55;['#8B622F', '#5E3F1D', '#A5773B'].forEach((col, k) => { c.globalAlpha = .82; c.fillStyle = col; scatter(R, 330 - k * 30, (x, y, r) => { const st = R; blob(c, x, y, r * .4, st, .5, 10, 1.5, .62); c.fill(); }, 260); }); c.globalAlpha = 1; },
  engraved(c, h, R) { grain(c, W, H, '#C28D4B', '#7C4F20', '#E3B777', R); h.strokeStyle = '#222'; h.lineCap = c.lineCap = 'round'; rosettes(R, 108, p => { c.strokeStyle = 'rgba(74,43,17,.82)'; fat(c)(p); fat(h)(p); }); },
  gingham(c, h, R) { c.fillStyle = '#FCFAF6'; c.fillRect(0, 0, W, H); const s = 82; c.fillStyle = 'rgba(126,155,136,.5)'; for (let x = 0; x < W; x += s * 2) c.fillRect(x, 0, s, H); for (let y = 0; y < H; y += s * 2) c.fillRect(0, y, W, s); c.globalAlpha = .09; c.strokeStyle = '#4d6455'; c.lineWidth = 1; for (let i = -H; i < W; i += 7) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + H, H); c.stroke(); } c.globalAlpha = 1; },
  white(c, h, R) { brushed(c, '#FCF9F5', R, .05); }, blush(c, h, R) { brushed(c, '#F2C3BB', R, .05); }, sage(c, h, R) { brushed(c, '#ACBEB2', R, .05); },
  wood(c, h, R) { grain(c, W, H, '#DDB47A', '#A8783F', '#F3D9AE', R); }
};
export function front(id) { const color = canvas(), height = canvas(W / 2, H / 2), c = color.getContext('2d'), h = height.getContext('2d'); h.fillStyle = '#fff'; h.fillRect(0, 0, W, H); h.scale(.5, .5); (PAINT[id] || PAINT.white)(c, h, rng(id.length * 97 + id.charCodeAt(0) * 7)); return { color, height, cut: id === 'leopard' || id === 'engraved' }; }
export function woodTile(tone) { const t = { light: ['#E0B77D', '#A8783F', '#F5DDB4'], walnut: ['#6A452B', '#3B2314', '#8D6240'] }[tone], c = canvas(1024, 512); grain(c.getContext('2d'), 1024, 512, ...t, rng(tone.length * 31), 1.1); return c; }
export function tortoise() { const c = canvas(1024, 512), x = c.getContext('2d'), R = rng(5); x.fillStyle = '#B4681F'; x.fillRect(0, 0, 1024, 512); for (let i = 0; i < 90; i++) { x.globalAlpha = .28 + R() * .3; x.fillStyle = ['#3A1B0A', '#5B2B0E', '#D98A33'][i % 3]; blob(x, R() * 1024, R() * 512, 26 + R() * 60, R, .45, 8, 1.3, .8); x.fill(); } return c; }

export function paintGrain() { const c = canvas(512, 512), x = c.getContext('2d'), R = rng(23); x.fillStyle = '#FAFAFA'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 1500; i++) { x.globalAlpha = .05 + R() * .1; x.strokeStyle = i % 2 ? '#fff' : '#C9C4C0'; x.lineWidth = .6 + R() * 1.6; const a = R() * 512, b = R() * 512, l = 40 + R() * 120; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + l / 2, b + R() * 8 - 4, a + l, b + R() * 6 - 3); x.stroke(); } return c; }
