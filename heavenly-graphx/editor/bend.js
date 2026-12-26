/* Bending things: words along a line, the 16 point grid, tilting in 3D, and the little tabs that hold a stencil together.
   Nothing here touches the page. It takes outlines (lists of points around the middle of a piece) and gives new ones back. */
const PI = Math.PI, near = (a, b, t) => a + (b - a) * t;

/* ---------- words along a line ---------- */
/* a line is { n: points, shut: goes all the way around }, measured in letter sizes so it grows with the words */
const lines = new WeakMap();
export function lineOf(road) {
  if (lines.has(road)) return lines.get(road); const P = road.n, N = P.length, at = i => road.shut ? P[(i % N + N) % N] : i < 0 ? [2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]] : i >= N ? [2 * P[N - 1][0] - P[N - 2][0], 2 * P[N - 1][1] - P[N - 2][1]] : P[i], pts = [P[0]], M = road.shut ? N : N - 1, S = 24;
  for (let i = 0; i < M; i++) { const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; for (let k = 1; k <= S; k++) { const t = k / S, f = j => N < 3 ? near(b[j], c[j], t) : .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3); pts.push([f(0), f(1)]); } }
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const v = { pts, L, long: L.at(-1) || 1e-6 }; lines.set(road, v); return v;
}
const spotAt = ({ pts, L, long }, s, shut) => { if (shut) s = (s % long + long) % long; let a = 0, b = L.length - 1; if (s <= 0) b = 1; else if (s >= long) a = b - 1; else while (b - a > 1) { const m = a + b >> 1; L[m] <= s ? a = m : b = m; } const d = L[b] - L[a] || 1e-6, t = (s - L[a]) / d; return [near(pts[a][0], pts[b][0], t), near(pts[a][1], pts[b][1], t), Math.atan2(pts[b][1] - pts[a][1], pts[b][0] - pts[a][0])]; };
/* letters set one by one along it. `l` is the row of letters, already spaced. */
export function roadRun(l, it) {
  const R = it.road, z = it.size, q = lineOf(R), long = q.long * z, last = l.out.length - 1, gaps = R.shut ? last + 1 : last, more = it.align === 'justify' && gaps > 0 ? Math.max(0, (long - l.w) / gaps) : 0, from = it.align === 'left' || it.align === 'justify' ? 0 : it.align === 'right' ? long - l.w : (long - l.w) / 2, out = [];
  l.out.forEach((g, i) => { let s = from + g.x + g.a / 2 + more * i + (R.at || 0) / 100 * long; if (R.flip) s = long - s; let [x, y, a] = spotAt(q, s / z, R.shut); if (R.flip) a += PI; const up = R.up || 0; out.push({ ...g, x: (x + Math.sin(a) * up) * z, y: (y - Math.cos(a) * up) * z, r: a, mid: 1 }); });
  let w = 1, h = 1; for (const [x, y] of q.pts) { w = Math.max(w, Math.abs(x)); h = Math.max(h, Math.abs(y)); } return { w: (w + .8) * 2 * z, h: (h + .8) * 2 * z, out, over: l.w > long + z * .05 };
}
/* put the middle of the line back in the middle of the box. Gives how far it moved. */
export function settle(road) { const p = lineOf(road).pts, X = p.map(q => q[0]), Y = p.map(q => q[1]), x = (Math.min(...X) + Math.max(...X)) / 2, y = (Math.min(...Y) + Math.max(...Y)) / 2; return { road: { ...road, n: road.n.map(q => [q[0] - x, q[1] - y]) }, x, y }; }
/* a hand-drawn line down to a few points she can drag */
export function fewer(p, most = 8) { const size = Math.max(...[0, 1].map(k => Math.max(...p.map(q => q[k])) - Math.min(...p.map(q => q[k])))) || 1; let e = size * .012, out = p; for (let n = 0; n < 30; n++) { const keep = new Set([0, p.length - 1]), S = [[0, p.length - 1]]; while (S.length) { const [a, b] = S.pop(); let m = 0, at = 0; const [ax, ay] = p[a], dx = p[b][0] - ax, dy = p[b][1] - ay, L = Math.hypot(dx, dy) || 1e-6; for (let i = a + 1; i < b; i++) { const d = L < 1e-3 ? Math.hypot(p[i][0] - ax, p[i][1] - ay) : Math.abs(dy * (p[i][0] - ax) - dx * (p[i][1] - ay)) / L; if (d > m) { m = d; at = i; } } if (m > e) { keep.add(at); S.push([a, at], [at, b]); } } out = [...keep].sort((a, b) => a - b).map(i => p[i]); if (out.length <= most) break; e *= 1.3; } return out; }
/* the same shape with its points spread out evenly */
export function evenly(p, n, shut) { const L = [0], q = shut ? [...p, p[0]] : p; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); const o = { pts: q, L, long: L.at(-1) }; return Array.from({ length: n }, (_, i) => spotAt(o, o.long * i / (shut ? n : n - 1), 0).slice(0, 2)); }
export const ROADS = { wave: ['Wave', [[-1, 0], [-.75, -.16], [-.5, -.22], [-.25, -.12], [0, 0], [.25, .12], [.5, .22], [.75, .16], [1, 0]]], hill: ['Hill', [[-1, .3], [-.5, .06], [0, -.12], [.5, .06], [1, .3]]], dip: ['Dip', [[-1, -.2], [-.5, .05], [0, .16], [.5, .05], [1, -.2]]], climb: ['Climb', [[-1, .3], [-.4, .24], [.3, -.06], [1, -.42]]], swirl: ['Swirl', Array.from({ length: 16 }, (_, i) => { const a = i * PI / 4 + PI / 2, r = .2 + i * .056; return [Math.cos(a) * r, Math.sin(a) * r]; })] };

/* ---------- the 16 points ---------- */
export const flatGrid = () => Array.from({ length: 16 }, (_, i) => [(i % 4) / 3 - .5, Math.floor(i / 4) / 3 - .5]);
const T = [0, 1 / 3, 2 / 3, 1], /* how much each of the four points pulls at t. A point mostly moves what's near it, so the far side stays put. */
cubic = t => { const o = [0, 0, 0, 0], k = Math.max(0, Math.min(2, Math.floor(t * 3))), q = t * 3 - k; if (q < 0 || q > 1) { const e = q < 0 ? 0 : 3, n = q < 0 ? 1 : 2, d = q < 0 ? q : q - 1; o[e] += 1 + Math.abs(d) * 1; o[n] -= Math.abs(d); return o; } const w = [-.5 * q + q * q - .5 * q ** 3, 1 - 2.5 * q * q + 1.5 * q ** 3, .5 * q + 2 * q * q - 1.5 * q ** 3, -.5 * q * q + .5 * q ** 3]; w.forEach((v, j) => { const i = k + j - 1; if (i < 0) { o[0] += 2 * v; o[1] -= v; } else if (i > 3) { o[3] += 2 * v; o[2] -= v; } else o[i] += v; }); return o; }, hump = u => 4 * u * (1 - u);
/* ready-made bends. u and v go from 0 to 1 across and down, s is how much, r is how wide it is for its height. */
export const BENDS = {
  arch: ['Arch', (u, v, s, r) => [u, v - s * .55 * Math.max(1, r * .22) * (hump(u) - .5)]], roof: ['Arch the top', (u, v, s, r) => [u, v - s * .8 * Math.max(1, r * .2) * hump(u) * (1 - v)]], valley: ['Arch the bottom', (u, v, s, r) => [u, v + s * .8 * Math.max(1, r * .2) * hump(u) * v]],
  bulge: ['Bulge', (u, v, s) => [u, .5 + (v - .5) * (1 + s * hump(u))]], bow: ['Bow tie', (u, v, s) => [u, .5 + (v - .5) * (1 + s * (1 - hump(u)))]], wave: ['Wave', (u, v, s, r) => [u, v + s * .4 * Math.max(1, r * .14) * Math.sin(u * PI * 2)]],
  flag: ['Flag', (u, v, s, r) => [u + s * .03 * Math.sin(v * PI), v + s * .3 * Math.max(1, r * .12) * Math.sin(u * PI * 2.6 + .4)]], climb: ['Climb', (u, v, s, r) => [u, v - s * .7 * Math.max(1, r * .16) * (u - .5)]], big: ['Bigger at one end', (u, v, s) => [u, .5 + (v - .5) * (1 + s * .8 * (2 * u - 1))]], far: ['Going away', (u, v, s) => [.5 + (u - .5) * (1 - s * .7 * (1 - v)), v]]
};
/* where any point of a piece ends up, or null when it isn't bent */
export function bendMap(it) {
  const { w, h, warp: W, spin: S } = it; if (!W && !S) return null; let f = (x, y) => [x, y];
  if (W?.k) { const g = BENDS[W.k][1], s = W.a / 100, r = w / h; f = (x, y) => { const [u, v] = g(x / w + .5, y / h + .5, s, r); return [(u - .5) * w, (v - .5) * h]; }; }
  else if (W) f = (x, y) => { const a = cubic(x / w + .5), b = cubic(y / h + .5); let X = 0, Y = 0; for (let i = 0; i < 16; i++) { const k = a[i % 4] * b[i >> 2]; X += k * W.p[i][0]; Y += k * W.p[i][1]; } return [X * w, Y * h]; };
  if (!S) return f; const D = 1.9 * Math.max(w, h), a = (S.x || 0) * PI / 180, b = (S.y || 0) * PI / 180, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b); return (x, y) => { [x, y] = f(x, y); const X = x * cb, z1 = -x * sb, Y = y * ca - z1 * sa, Z = y * sa + z1 * ca, k = D / Math.max(D * .25, D - Z); return [X * k, Y * k]; };
}
export const gridOf = it => { const f = bendMap({ ...it, spin: null }) || ((x, y) => [x, y]); return flatGrid().map(([x, y]) => { const q = f(x * it.w, y * it.h); return [q[0] / it.w, q[1] / it.h]; }); };
/* how far it reaches past its own box */
export function spill(it) { const f = bendMap(it); if (!f) return 0; let m = 0; for (let i = 0; i <= 12; i++) for (let j = 0; j <= 4; j++) { const [x, y] = f((i / 12 - .5) * it.w, (j / 4 - .5) * it.h); m = Math.max(m, Math.abs(x) - it.w / 2, Math.abs(y) - it.h / 2); } return m; }
export function bendLoop(o, f, step) { const out = []; for (let i = 0; i < o.length; i++) { const a = o[i], b = o[(i + 1) % o.length], n = Math.max(1, Math.min(60, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step))); for (let k = 0; k < n; k++) out.push(f(near(a[0], b[0], k / n), near(a[1], b[1], k / n))); } return out; }

/* ---------- stencil tabs ---------- */
const inside = (o, x, y) => { let r = false; for (let i = 0, j = o.length - 1; i < o.length; j = i++) if (o[i][1] > y !== o[j][1] > y && x < (o[j][0] - o[i][0]) * (y - o[i][1]) / (o[j][1] - o[i][1]) + o[i][0]) r = !r; return r; };
const hits = (o, x, y, c, s) => { const l = []; for (let i = 0, j = o.length - 1; i < o.length; j = i++) { const ax = o[j][0] - x, ay = o[j][1] - y, bx = o[i][0] - x, by = o[i][1] - y, p = ax * -s + ay * c, q = bx * -s + by * c; if (p > 0 === q > 0) continue; const t = p / (p - q), d = (ax + (bx - ax) * t) * c + (ay + (by - ay) * t) * s; if (d > 0) l.push(d); } return l.sort((a, b) => a - b); };
function middle(o) { let A = 0, X = 0, Y = 0; for (let i = 0, j = o.length - 1; i < o.length; j = i++) { const k = o[j][0] * o[i][1] - o[i][0] * o[j][1]; A += k; X += (o[j][0] + o[i][0]) * k; Y += (o[j][1] + o[i][1]) * k; } const x = X / 3 / (A || 1), y = Y / 3 / (A || 1); if (inside(o, x, y)) return [x, y]; const h = hits(o, x, y + 1e-3, 1, 0), g = h.length ? h : hits(o, x, y + 1e-3, -1, 0).map(v => -v); return g.length > 1 ? [x + (g[0] + g[1]) / 2, y] : o[0]; }
/* cut a tab from every hole to the outside, so the middle stays joined to the board.
   st: { w: how wide, n: one or two for each middle, way: 'auto' takes the thinnest spot, 'v' goes up and down, 'h' goes side to side } */
export function stencil(groups, st, sub) {
  return groups.flatMap(g => { if (!g.h.length) return [g]; const bars = [];
    for (const h of g.h) {
      const [x, y] = middle(h), go = a => { const c = Math.cos(a), s = Math.sin(a), O = hits(g.o, x, y, c, s), H = hits(h, x, y, c, s); if (!O.length || !H.length) return null; const end = O.find(d => d > H[0] - 1e-6) ?? O.at(-1), from = Math.max(...H.filter(d => d <= end + 1e-6), H[0]); return { a, from, to: end, thick: end - from }; };
      let all = []; if (st.way === 'v') all = [go(-PI / 2), go(PI / 2)]; else if (st.way === 'h') all = [go(PI), go(0)]; else { const l = Array.from({ length: 48 }, (_, i) => go(i * PI / 24)).filter(Boolean).sort((p, q) => p.thick - q.thick), a = l[0], far = q => Math.abs(((q.a - a.a) % (2 * PI) + 3 * PI) % (2 * PI) - PI); all = a ? [a, l.filter(q => far(q) > 2.1).sort((p, q) => p.thick * (1.5 - far(p) / PI / 2) - q.thick * (1.5 - far(q) / PI / 2))[0]] : []; }
      for (const b of all.filter(Boolean).slice(0, st.n || 2)) { const c = Math.cos(b.a), s = Math.sin(b.a), w = st.w / 2, p = Math.max(0, b.from - st.w * .8), q = b.to + st.w * .8, P = (d, e) => [x + c * d - s * e, y + s * d + c * e]; bars.push([P(p, -w), P(q, -w), P(q, w), P(p, w)]); }
    }
    if (!bars.length) return [g]; let l = [g.o, ...g.h]; for (const b of bars) l = sub(l, [b]).flatMap(q => [q.o, ...q.h]); return sub(l, []); });
}
