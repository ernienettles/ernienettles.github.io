/* Turns a photo of a drawing or handwriting into clean outlines a laser can cut. */
import { K, weld, grow } from './studio.js';

export function trace(src, { mode = 'lines', level = .14, bold = .03 } = {}) {
  const k = Math.min(1, 720 / Math.max(src.width, src.height)), w = Math.max(8, Math.round(src.width * k)), h = Math.max(8, Math.round(src.height * k)), c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(src, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data, N = w * h, g = new Float32Array(N), hist = new Uint32Array(256);
  /* the darkest channel, so yellow crayon counts as much as black pen */
  for (let i = 0; i < N; i++) { g[i] = Math.min(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]); hist[g[i] | 0]++; }
  let paper = 255; for (let s = 0; paper > 0 && s < N * .12; paper--) s += hist[paper];
  /* compare with the paper around each spot, so a shadow across the page doesn't count as ink */
  const I = new Float64Array((w + 1) * (h + 1)); for (let j = 0; j < h; j++) { let r = 0; for (let i = 0; i < w; i++) { r += g[j * w + i]; I[(j + 1) * (w + 1) + i + 1] = I[j * (w + 1) + i + 1] + r; } }
  const R = Math.round(Math.max(w, h) / 9), ink = new Uint8Array(N);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = Math.max(0, i - R), b = Math.min(w, i + R + 1), e = Math.max(0, j - R), f = Math.min(h, j + R + 1), m = (I[f * (w + 1) + b] - I[e * (w + 1) + b] - I[f * (w + 1) + a] + I[e * (w + 1) + a]) / ((b - a) * (f - e)); if (g[j * w + i] < m * (1 - level) || g[j * w + i] < paper * (.62 - level)) ink[j * w + i] = 1; }
  /* sort the marks: drop specks, and the edge of the table */
  const lab = new Int32Array(N), marks = []; for (let s = 0; s < N; s++) if (ink[s] && !lab[s]) { const id = marks.length + 1, q = [s]; let n = 0, rim = 0; lab[s] = id; while (q.length) { const p = q.pop(), i = p % w, j = p / w | 0; n++; if (!i || !j || i === w - 1 || j === h - 1) rim++; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const u = i + a, v = j + b; if (u < 0 || v < 0 || u >= w || v >= h) continue; const t = v * w + u; if (ink[t] && !lab[t]) { lab[t] = id; q.push(t); } } } marks.push({ n, rim }); }
  /* long marks along the border are the table or a shadow. A letter that only brushes the border stays. */
  const edge = m => m.rim > 2 && m.rim * m.rim > m.n * 1.5; const most = Math.max(0, ...marks.filter(m => !edge(m)).map(m => m.n)), good = marks.map(m => m.n > Math.max(22, most * .012) && (!edge(m) || !most)); const at = (i, j) => i >= 0 && j >= 0 && i < w && j < h && lab[j * w + i] > 0 && good[lab[j * w + i] - 1];
  /* walk around each mark */
  const next = new Map(), key = (i, j) => j * (w + 1) + i, put = (a, b) => { const l = next.get(a); l ? l.push(b) : next.set(a, [b]); };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (at(i, j)) { if (!at(i, j - 1)) put(key(i, j), key(i + 1, j)); if (!at(i + 1, j)) put(key(i + 1, j), key(i + 1, j + 1)); if (!at(i, j + 1)) put(key(i + 1, j + 1), key(i, j + 1)); if (!at(i - 1, j)) put(key(i, j + 1), key(i, j)); }
  const loops = []; for (const [s, l] of next) while (l.length) { const o = []; let p = s; do { o.push([p % (w + 1), p / (w + 1) | 0]); const m = next.get(p); if (!m?.length) break; p = m.pop(); } while (p !== s); if (o.length > 7) loops.push(o); }
  const soft = o => { const n = o.length, r = Math.min(4, n / 6 | 0); return o.map((_, i) => { let a = 0, b = 0, t = 0; for (let q = -r; q <= r; q++) { const p = o[(i + q + n) % n], z = r + 1 - Math.abs(q); a += p[0] * z; b += p[1] * z; t += z; } return [a / t, b / t]; }); };
  const thin = (o, e) => { const keep = new Uint8Array(o.length), S = [[0, o.length - 1]]; keep[0] = keep[o.length - 1] = 1; while (S.length) { const [a, b] = S.pop(); let m = 0, at = 0; const [ax, ay] = o[a], dx = o[b][0] - ax, dy = o[b][1] - ay, L = Math.hypot(dx, dy) || 1e-6; for (let i = a + 1; i < b; i++) { const q = L < .01 ? Math.hypot(o[i][0] - ax, o[i][1] - ay) : Math.abs(dy * (o[i][0] - ax) - dx * (o[i][1] - ay)) / L; if (q > m) { m = q; at = i; } } if (m > e) { keep[at] = 1; S.push([a, at], [at, b]); } } return o.filter((_, i) => keep[i]); };
  const area = o => o.reduce((s, p, i) => { const q = o[(i + 1) % o.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
  let out = loops.map(o => thin(soft(o), .5)).filter(o => o.length > 3); if (mode === 'solid') out = out.filter(o => area(o) > 0); if (!out.length) return null;
  const xs = out.flat().map(p => p[0]), ys = out.flat().map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), s = 3.6 / Math.max(x1 - x0, y1 - y0);
  let P = weld(out.map(o => o.map(p => ({ X: Math.round((p[0] - (x0 + x1) / 2) * s * K), Y: Math.round(((y0 + y1) / 2 - p[1]) * s * K) })).reverse())); if (bold) P = grow(P, bold * Math.max(.3, Math.min(1, 1.6 * Math.min(x1 - x0, y1 - y0) / Math.max(x1 - x0, y1 - y0))));
  return P.map(o => o.flatMap(p => [Math.round(p.X / 10), Math.round(p.Y / 10)]));
}
