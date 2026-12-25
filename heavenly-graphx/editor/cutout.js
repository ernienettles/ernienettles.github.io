/* Taking the background off a picture. Plain backgrounds (logos, drawings, clip art) come off by color, which keeps edges sharp.
   Photos go to a small model that finds the subject, and then the edge is matched to the real picture. */
import { sheet } from './draw.js';
let worker, n = 0; const waits = new Map();
function find(px) {
  if (!worker) { worker = new Worker(new URL('./cutout-worker.js', import.meta.url), { type: 'module' }); worker.onmessage = ({ data }) => { const w = waits.get(data.id); waits.delete(data.id); data.error ? w?.no(Error(data.error)) : w?.ok(data); }; worker.onerror = e => { waits.forEach(w => w.no(Error(e.message || 'worker'))); waits.clear(); worker = null; }; }
  return new Promise((ok, no) => { const id = ++n, t = setTimeout(() => { waits.delete(id); worker?.terminate(); worker = null; no(Error('slow')); }, 90000); waits.set(id, { ok: v => { clearTimeout(t); ok(v); }, no: e => { clearTimeout(t); no(e); } }); worker.postMessage({ id, px }); });
}
const read = c => c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height);
const copyOf = (bmp, w, h) => { const c = sheet(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(bmp, 0, 0, w, h); return c; };

/* is the rim one flat color? Then there's no guessing to do. */
export function flatRim(bmp) {
  const w = Math.min(200, bmp.width), h = Math.max(1, Math.round(w * bmp.height / bmp.width)), d = read(copyOf(bmp, w, h)).data, l = []; for (let x = 0; x < w; x++) l.push(x, (h - 1) * w + x); for (let y = 0; y < h; y++) l.push(y * w, y * w + w - 1);
  const mid = [0, 1, 2].map(c => l.map(i => d[i * 4 + c]).sort((a, b) => a - b)[l.length >> 1]), near = l.filter(i => d[i * 4 + 3] < 20 || Math.hypot(d[i * 4] - mid[0], d[i * 4 + 1] - mid[1], d[i * 4 + 2] - mid[2]) < 22).length / l.length; return near > .93 ? mid : null;
}
/* clear a color, working in from a spot. start: list of pixel numbers. everywhere: clear it inside letters and loops too. */
export function clearColor(c, col, soft, start, everywhere) {
  const x = c.getContext('2d', { willReadFrequently: true }), im = x.getImageData(0, 0, c.width, c.height), d = im.data, w = c.width, h = c.height, N = w * h, lo = soft, hi = soft * 1.9 + 14, far = i => Math.hypot(d[i * 4] - col[0], d[i * 4 + 1] - col[1], d[i * 4 + 2] - col[2]);
  const hit = new Uint8Array(N); if (everywhere) { for (let i = 0; i < N; i++) if (far(i) < lo) hit[i] = 1; } else { const q = new Int32Array(N); let a = 0, b = 0; for (const i of start) if (!hit[i] && (d[i * 4 + 3] < 8 || far(i) < lo)) { hit[i] = 1; q[b++] = i; } while (a < b) { const i = q[a++], X = i % w; for (const j of [X ? i - 1 : -1, X < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < N && !hit[j] && (d[j * 4 + 3] < 8 || far(j) < lo)) { hit[j] = 1; q[b++] = j; } } }
  let gone = 0; for (let i = 0; i < N; i++) if (hit[i]) { d[i * 4 + 3] = 0; gone++; }
  /* the pixels along the edge are part background: fade them and take the old color back out */
  for (let ring = 0; ring < 2; ring++) { const edge = []; for (let i = 0; i < N; i++) { if (hit[i]) continue; const X = i % w; if ((X && hit[i - 1]) || (X < w - 1 && hit[i + 1]) || (i >= w && hit[i - w]) || (i < N - w && hit[i + w])) edge.push(i); } for (const i of edge) { const f = far(i); if (f >= hi) continue; const a = Math.max(.04, (f - lo * .4) / (hi - lo * .4)); for (let k = 0; k < 3; k++) d[i * 4 + k] = Math.max(0, Math.min(255, col[k] + (d[i * 4 + k] - col[k]) / a)); d[i * 4 + 3] *= a; hit[i] = 1; } }
  x.putImageData(im, 0, 0); return gone / N;
}
export const rim = c => { const l = [], w = c.width, h = c.height; for (let x = 0; x < w; x++) l.push(x, (h - 1) * w + x); for (let y = 0; y < h; y++) l.push(y * w, y * w + w - 1); return l; };

/* ---- matching a rough mask to the real edges (a guided filter) ---- */
function blur(a, w, h, r) { const o = new Float32Array(a.length), t = new Float32Array(a.length); for (let y = 0; y < h; y++) { let s = 0, n = 0; for (let x = -r; x < w; x++) { if (x + r < w) { s += a[y * w + x + r]; n++; } if (x - r - 1 >= 0) { s -= a[y * w + x - r - 1]; n--; } if (x >= 0) t[y * w + x] = s / n; } } for (let x = 0; x < w; x++) { let s = 0, n = 0; for (let y = -r; y < h; y++) { if (y + r < h) { s += t[(y + r) * w + x]; n++; } if (y - r - 1 >= 0) { s -= t[(y - r - 1) * w + x]; n--; } if (y >= 0) o[y * w + x] = s / n; } } return o; }
function guide(I, p, w, h, r, eps) { const N = w * h, mul = (a, b) => { const o = new Float32Array(N); for (let i = 0; i < N; i++) o[i] = a[i] * b[i]; return o; }, mI = blur(I, w, h, r), mp = blur(p, w, h, r), c = blur(mul(I, p), w, h, r), v = blur(mul(I, I), w, h, r), a = new Float32Array(N), b = new Float32Array(N); for (let i = 0; i < N; i++) { a[i] = (c[i] - mI[i] * mp[i]) / (v[i] - mI[i] * mI[i] + eps); b[i] = mp[i] - a[i] * mI[i]; } return [blur(a, w, h, r), blur(b, w, h, r)]; }

/* bmp in, a canvas with a clear background out, the same size */
export async function cutOut(bmp, way) {
  const W = bmp.width, H = bmp.height, out = copyOf(bmp, W, H), flat = way === 'photo' ? null : flatRim(bmp) || (way === 'color' ? [255, 255, 255] : null);
  /* if being a little stricter changes the answer a lot, the color is running into the subject, so let the model do it */
  if (flat) { const k = Math.min(1, 500 / Math.max(W, H)), try1 = copyOf(bmp, W * k, H * k), try2 = copyOf(bmp, W * k, H * k), leak = clearColor(try1, flat, 26, rim(try1)) - clearColor(try2, flat, 13, rim(try2)), gone = leak < .03 || way === 'color' ? clearColor(out, flat, 26, rim(out)) : 0; if (gone > .02 && gone < .985) return { canvas: out, how: 'color' }; out.getContext('2d').clearRect(0, 0, W, H); out.getContext('2d').drawImage(bmp, 0, 0); }
  const small = read(copyOf(bmp, 320, 320)).data, { mask } = await find(small);
  /* the biggest spots stay, stray specks go */
  const on = new Uint8Array(102400), size = [0], lab = new Int32Array(102400); for (let i = 0; i < 102400; i++) on[i] = mask[i] > .35 ? 1 : 0; for (let s = 0; s < 102400; s++) if (on[s] && !lab[s]) { const id = size.length, q = [s]; let c = 0; lab[s] = id; while (q.length) { const i = q.pop(), x = i % 320; c++; for (const j of [x ? i - 1 : -1, x < 319 ? i + 1 : -1, i - 320, i + 320]) if (j >= 0 && j < 102400 && on[j] && !lab[j]) { lab[j] = id; q.push(j); } } size.push(c); }
  const most = Math.max(...size); if (most < 300) throw Error('nothing'); for (let i = 0; i < 102400; i++) if (on[i] && size[lab[i]] < most * .04) mask[i] = 0;
  const k = Math.min(1, 1100 / Math.max(W, H)), w = Math.max(1, Math.round(W * k)), h = Math.max(1, Math.round(H * k)), px = read(copyOf(bmp, w, h)).data, m = sheet(320, 320), y = m.getContext('2d'), im = y.createImageData(320, 320); for (let i = 0; i < 102400; i++) { im.data[i * 4 + 3] = mask[i] * 255; } y.putImageData(im, 0, 0);
  const up = read(copyOf(m, w, h)).data, p = new Float32Array(w * h), a = new Float32Array(w * h); const r = Math.max(3, Math.round(Math.max(w, h) / 90)); for (let i = 0; i < p.length; i++) p[i] = up[i * 4 + 3] / 255;
  const L = [0, 1, 2].map(c => { const g = new Float32Array(p.length); for (let i = 0; i < p.length; i++) g[i] = px[i * 4 + c] / 255; const [A, B] = guide(g, p, w, h, r, .0008); return g.map((v, i) => A[i] * v + B[i]); });
  for (let i = 0; i < p.length; i++) { const g = (L[0][i] + L[1][i] + L[2][i]) / 3, t = p[i] > .97 ? Math.max(g, .97) : p[i] < .03 ? Math.min(g, .02) : g; a[i] = Math.max(0, Math.min(1, (t - .3) / .42)); }
  const q = sheet(w, h), z = q.getContext('2d'), am = z.createImageData(w, h); for (let i = 0; i < a.length; i++) { const s = a[i]; am.data[i * 4 + 3] = s * s * (3 - 2 * s) * 255; } z.putImageData(am, 0, 0); const x = out.getContext('2d'); x.globalCompositeOperation = 'destination-in'; x.imageSmoothingQuality = 'high'; x.drawImage(q, 0, 0, W, H); x.globalCompositeOperation = 'source-over'; return { canvas: out, how: 'photo' };
}
