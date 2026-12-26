/* Outlines as a few smooth points. A node is {x, y, i, o}: where it is, and which way the curve comes in and goes out. */
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], len = a => Math.hypot(a[0], a[1]), unit = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l]; }, dot = (a, b) => a[0] * b[0] + a[1] * b[1], n = v => +v.toFixed(3);
export function nodesOf(l) {
  const out = []; let o = null; const last = () => o.at(-1), shut = () => { if (o && o.length > 1) { const a = o[0], b = last(); if (Math.hypot(a.x - b.x, a.y - b.y) < .01) { if (b.i) a.i = b.i; o.pop(); } } if (o?.length) out.push(o); o = null; };
  for (const [c, ...v] of l) { if (c === 'M') { shut(); o = [{ x: v[0], y: v[1] }]; } else if (c === 'Z') { const a = o?.[0]; shut(); if (a) o = null; } else { if (!o) continue; const p = last(); if (c === 'L') { if (Math.hypot(v[0] - p.x, v[1] - p.y) > .001) o.push({ x: v[0], y: v[1] }); } else { const [a, b, x, y] = c === 'Q' ? [[p.x + (v[0] - p.x) * 2 / 3, p.y + (v[1] - p.y) * 2 / 3], [v[2] + (v[0] - v[2]) * 2 / 3, v[3] + (v[1] - v[3]) * 2 / 3], v[2], v[3]] : [[v[0], v[1]], [v[2], v[3]], v[4], v[5]]; const u = sub(a, [p.x, p.y]), w = sub(b, [x, y]); if (len(u) > .001) p.o = u; o.push({ x, y, ...(len(w) > .001 ? { i: w } : {}) }); } } } shut();
  for (const q of out) for (const p of q) if (!p.i || !p.o || dot(unit(p.i), unit(p.o)) > -.985) p.c = 1; return out;
}
export const nodesPath = l => l.map(o => `M${n(o[0].x)} ${n(o[0].y)}` + o.map((q, k) => { const r = o[(k + 1) % o.length]; return q.o || r.i ? `C${n(q.x + (q.o?.[0] || 0))} ${n(q.y + (q.o?.[1] || 0))} ${n(r.x + (r.i?.[0] || 0))} ${n(r.y + (r.i?.[1] || 0))} ${n(r.x)} ${n(r.y)}` : k < o.length - 1 ? `L${n(r.x)} ${n(r.y)}` : ''; }).join('') + 'Z').join('');
export function nodesBox(l) {
  const b = [1e9, 1e9, -1e9, -1e9], put = (k, v) => { b[k] = Math.min(b[k], v); b[k + 2] = Math.max(b[k + 2], v); };
  for (const o of l) o.forEach((q, m) => { const r = o[(m + 1) % o.length]; for (const k of [0, 1]) { const A = [q.x, q.y][k], D = [r.x, r.y][k], B = A + (q.o?.[k] || 0), C = D + (r.i?.[k] || 0); put(k, A); const a = -A + 3 * B - 3 * C + D, h = 2 * (A - 2 * B + C), c = B - A, R = Math.abs(a) < 1e-9 ? [Math.abs(h) < 1e-9 ? -1 : -c / h] : (z => z < 0 ? [] : [(-h + Math.sqrt(z)) / 2 / a, (-h - Math.sqrt(z)) / 2 / a])(h * h - 4 * a * c); for (const t of R) if (t > 0 && t < 1) { const u = 1 - t; put(k, u ** 3 * A + 3 * u * u * t * B + 3 * u * t * t * C + t ** 3 * D); } } }); return b;
}
/* fit smooth curves through a line of little steps (Philip Schneider's method), keeping real corners sharp */
export function smooth(o, off) {
  let P = o.filter((p, k) => len(sub(p, o[(k + o.length - 1) % o.length])) > 1e-4); if (P.length < 4) return P.map(([x, y]) => ({ x, y, c: 1 })); const N = P.length, reach = off * 5;
  const look = (k, d) => { let j = k, go = 0; for (let s = 0; s < N && go < reach; s++) { const m = (j + d + N) % N; go += len(sub(P[m], P[j])); j = m; } return P[j]; }, bend = P.map((p, k) => { const a = unit(sub(p, look(k, -1))), b = unit(sub(look(k, 1), p)); return dot(a, b); }), sharp = [];
  for (let k = 0; k < N; k++) if (bend[k] < .78) { let best = 1; for (let d = -1; d <= 1; d += 2) { let j = k, go = 0; while (go < reach) { const m = (j + d + N) % N; go += len(sub(P[m], P[j])); j = m; if (j === k) break; if (go < reach && (bend[j] < bend[k] || bend[j] === bend[k] && j < k)) best = 0; } } if (best) sharp.push(k); }
  const cuts = sharp.length ? sharp : [0, Math.floor(N / 2)], even = !sharp.length, tan = k => unit(sub(P[(k + 1) % N], P[(k + N - 1) % N])), segs = [];
  cuts.forEach((a, m) => { const b = cuts[(m + 1) % cuts.length], Q = []; for (let k = a; ; k = (k + 1) % N) { Q.push(P[k]); if (k === b && Q.length > 1) break; if (Q.length > N + 1) break; } const t1 = even ? tan(a) : unit(sub(Q[Math.min(Q.length - 1, 1)], Q[0])), t2 = even ? tan(b).map(v => -v) : unit(sub(Q[Math.max(0, Q.length - 2)], Q.at(-1))); fit(Q, t1, t2, off, segs, 0); });
  const out = segs.map(s => ({ x: s[0][0], y: s[0][1], o: sub(s[1], s[0]) })); segs.forEach((s, k) => { const r = out[(k + 1) % out.length]; r.i = sub(s[2], s[3]); });
  segs.forEach((s, k) => { if (s.line) { delete out[k].o; delete out[(k + 1) % out.length].i; } }); for (const q of out) if (!q.i || !q.o || dot(unit(q.i), unit(q.o)) > -.985) q.c = 1; return out;
}
function fit(Q, t1, t2, off, out, deep) {
  const a = Q[0], d = Q.at(-1), L = len(sub(d, a)); if (Q.length === 2 || L > 0 && Q.every(p => Math.abs((d[0] - a[0]) * (p[1] - a[1]) - (d[1] - a[1]) * (p[0] - a[0])) / L < off * .35)) { const s = [a, a, d, d]; s.line = 1; out.push(s); return; }
  let u = [0]; for (let k = 1; k < Q.length; k++) u.push(u[k - 1] + len(sub(Q[k], Q[k - 1]))); const T = u.at(-1); u = u.map(v => v / T); let s, worst, at;
  for (let go = 0; go < 5; go++) {
    let c00 = 0, c01 = 0, c11 = 0, x0 = 0, x1 = 0; Q.forEach((p, k) => { const t = u[k], v = 1 - t, b0 = v ** 3, b1 = 3 * v * v * t, b2 = 3 * v * t * t, b3 = t ** 3, A = [t1[0] * b1, t1[1] * b1], B = [t2[0] * b2, t2[1] * b2], r = [p[0] - a[0] * (b0 + b1) - d[0] * (b2 + b3), p[1] - a[1] * (b0 + b1) - d[1] * (b2 + b3)]; c00 += dot(A, A); c01 += dot(A, B); c11 += dot(B, B); x0 += dot(A, r); x1 += dot(B, r); });
    const D = c00 * c11 - c01 * c01; let m = Math.abs(D) > 1e-12 ? (x0 * c11 - x1 * c01) / D : 0, w = Math.abs(D) > 1e-12 ? (c00 * x1 - c01 * x0) / D : 0; if (m < T * 1e-3 || w < T * 1e-3 || m > T * 2 || w > T * 2) m = w = T / 3; s = [a, [a[0] + t1[0] * m, a[1] + t1[1] * m], [d[0] + t2[0] * w, d[1] + t2[1] * w], d];
    const pt = t => { const v = 1 - t; return [0, 1].map(k => v ** 3 * s[0][k] + 3 * v * v * t * s[1][k] + 3 * v * t * t * s[2][k] + t ** 3 * s[3][k]); }; worst = 0; at = Q.length >> 1; Q.forEach((p, k) => { const e = len(sub(p, pt(u[k]))); if (e > worst) { worst = e; at = k; } }); if (worst < off) { out.push(s); return; } if (worst > off * 6) break;
    u = u.map((t, k) => { const v = 1 - t, q = pt(t), q1 = [0, 1].map(z => 3 * v * v * (s[1][z] - s[0][z]) + 6 * v * t * (s[2][z] - s[1][z]) + 3 * t * t * (s[3][z] - s[2][z])), q2 = [0, 1].map(z => 6 * v * (s[2][z] - 2 * s[1][z] + s[0][z]) + 6 * t * (s[3][z] - 2 * s[2][z] + s[1][z])), e = sub(q, Q[k]), z = dot(q1, q1) + dot(e, q2); return z ? Math.min(1, Math.max(0, t - dot(e, q1) / z)) : t; });
  }
  if (deep > 40) { out.push(s); return; } at = Math.max(1, Math.min(Q.length - 2, at)); const mid = unit(sub(Q[at + 1], Q[at - 1])); fit(Q.slice(0, at + 1), t1, mid.map(v => -v), off, out, deep + 1); fit(Q.slice(at), mid, t2, off, out, deep + 1);
}
