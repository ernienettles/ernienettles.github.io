/* Names with a border around them. Lettering, one or two borders that follow it, and always one connected piece.
   Everything is worked out in millimeters. */
import CL from 'clipper-lib';
import { K, flatten, weld } from './studio.js';
import { nameFiles } from './sheets.js';

const clip = (type, a, b) => { const c = new CL.Clipper(), o = new CL.Paths(); c.AddPaths(a, CL.PolyType.ptSubject, true); if (b.length) c.AddPaths(b, CL.PolyType.ptClip, true); c.Execute(CL.ClipType[type], o, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero); return o; };
const box = l => { let a = 1e12, b = -1e12, c = 1e12, d = -1e12; for (const p of l) for (const q of p) { a = Math.min(a, q.X); b = Math.max(b, q.X); c = Math.min(c, q.Y); d = Math.max(d, q.Y); } return [a / K, b / K, c / K, d / K]; };
const outer = l => l.filter(o => CL.Clipper.Orientation(o)), ring = (x, y, r, n = 48) => Array.from({ length: n }, (_, i) => ({ X: Math.round((x + r * Math.cos(i / n * Math.PI * 2)) * K), Y: Math.round((y + r * Math.sin(i / n * Math.PI * 2)) * K) }));
const poly = l => l.map(([x, y]) => ({ X: Math.round(x * K), Y: Math.round(y * K) })), islands = l => outer(l).length;

/* good to a few hundredths of a millimeter, which keeps it quick while she drags a slider */
const tidy = l => CL.Clipper.CleanPolygons(l, 40).filter(p => p.length > 2);
const grow = (l, mm) => { const o = new CL.ClipperOffset(2, 30), out = new CL.Paths(); o.AddPaths(l, CL.JoinType.jtRound, CL.EndType.etClosedPolygon); o.Execute(out, mm * K); return tidy(out); };

/* the words at size 1, each line centered under the one above */
function words(o, fonts) {
  const rows = o.lines.filter(q => q.text.trim()).map(q => { const font = fonts[q.font] || fonts.brush, raw = []; let x = 0; if (o.space) for (const c of q.text) { const one = flatten(font, c), w = font[c]?.a || 0; one.forEach(p => raw.push(p.map(([a, b]) => [a + x, b]))); x += w + o.space * 1000; } else raw.push(...flatten(font, q.text)); const s = q.s || 1; return raw.length ? weld(raw.map(p => p.map(([a, b]) => ({ X: Math.round(a * s * 10), Y: Math.round(b * s * 10) })))) : null; }).filter(Boolean);
  let y = 0; const out = []; for (const l of rows) { const [a, b, c, d] = box(l), h = d - c, dx = -(a + b) / 2 * K, dy = out.length ? (y - d - (o.leading ?? .12) * h) * K : -d * K; out.push(...l.map(p => p.map(q => ({ X: Math.round(q.X + dx), Y: Math.round(q.Y + dy) })))); y = c + dy / K; }
  return out.length ? clip('ctUnion', out, []) : out;
}
/* A border that touches everything. Gaps between letters and words fill in only as much as they need to. */
function around(l, mm, tall) {
  const strong = Math.min(2.5, mm * .8), sure = t => islands(t) < 2 && islands(grow(t, -strong)) < 2; /* no skinny spots that could snap */
  let e = outer(grow(l, mm)); if (sure(e)) return e; const at = d => outer(grow(outer(grow(l, mm + d)), -d)), most = tall * .45;
  let hi = 1, t = at(hi), lo = 0; while (!sure(t) && hi < most) { lo = hi; hi = Math.min(most, hi * 2); t = at(hi); }
  if (sure(t)) { for (let i = 0; i < 3; i++) { const m = (lo + hi) / 2, q = at(m); if (sure(q)) { hi = m; t = q; } else lo = m; } return t; }
  /* still apart: lay a strip from each part to its nearest neighbor */
  let parts = outer(e); const strips = [], mid = p => { const [a, b, c, d] = box([p]); return [(a + b) / 2, (c + d) / 2]; }, half = Math.max(2.5, mm * .8); const joined = [parts.shift()];
  while (parts.length) { let best = null; for (const p of parts) for (const q of joined) { const [x, y] = mid(p), [u, v] = mid(q), D = Math.hypot(x - u, y - v); if (!best || D < best.D) best = { D, p, a: [x, y], b: [u, v] }; } const [x, y] = best.a, [u, v] = best.b, n = best.D || 1, nx = -(v - y) / n * half, ny = (u - x) / n * half; strips.push(poly([[x + nx, y + ny], [u + nx, v + ny], [u - nx, v - ny], [x - nx, y - ny]])); joined.push(best.p); parts = parts.filter(p => p !== best.p); }
  e = clip('ctUnion', [...e, ...strips.map(p => CL.Clipper.Orientation(p) ? p : p.reverse())], []); return outer(grow(grow(e, 1), -1));
}
/* o: { lines: [{ text, font, s }], space, leading, mm: how wide it ends up, b1, b2: borders in mm, ink, edge, edge2, flat, extra } */
export function nameParts(o, lib) {
  const raw = words(o, lib.fonts); if (!raw.length) return null;
  const [x0, x1] = box(raw), b1 = o.b1, b2 = o.edge2 && o.edge2 !== 'none' ? o.b2 : 0, k = Math.max(5, o.mm - 2 * (b1 + b2)) / (x1 - x0), l = CL.Clipper.CleanPolygons(clip('ctUnion', raw.map(p => p.map(q => ({ X: Math.round(q.X * k), Y: Math.round(q.Y * k) }))), []), 40).filter(p => p.length > 2), [, , ya, yb] = box(l), tall = yb - ya;
  const one = around(l, b1, tall), two = b2 ? around(one, b2, tall) : null; let back = two || one;
  const [a, b, c, d] = box(back), F = id => ({ ...lib.finish(id), dark: id === 'walnut' }), up = (x, down) => { let y = down ? c : d; const s = down ? .2 : -.2; for (let i = 0; i < 4000 && !back.some(p => CL.Clipper.PointInPolygon({ X: x * K, Y: Math.round(y * K) }, p)); i++) y += s; return y; };
  if (o.extra === 'ring') { const x = a + Math.max(3.4, Math.min(8, (b - a) * .06)); const y = up(x) + 1.2; back = clip('ctDifference', clip('ctUnion', back, [ring(x, y, 5)]), [ring(x, y, 2.2)]); }
  if (o.extra === 'hang') { const at = [a + (b - a) * .28, a + (b - a) * .72].map(x => [x, up(x) + .8]); back = clip('ctDifference', clip('ctUnion', back, at.map(([x, y]) => ring(x, y, 6))), at.map(([x, y]) => ring(x, y, 2.4))); }
  if (o.extra === 'cake') { const legs = [a + (b - a) * .3, a + (b - a) * .7].map(x => { const y = up(x, true) + 4; return poly([[x - 3, y], [x - 3, c - 62], [x, c - 74], [x + 3, c - 62], [x + 3, y]]); }).map(p => CL.Clipper.Orientation(p) ? p : p.reverse()); back = clip('ctUnion', back, legs); }
  const ink = { n: 'Letters, ' + F(o.ink).n, f: F(o.ink), l }, parts = [];
  if (o.flat) { parts.push({ n: 'Name, all one piece', f: F(two ? o.edge2 : o.edge), l: back, art: [...(two ? [{ l: one, f: F(o.edge) }] : []), { l, f: ink.f }] }); }
  else if (two) parts.push({ n: 'Outside border, ' + F(o.edge2).n, f: F(o.edge2), l: back, g: grow(one, -.5) }, { n: 'Border, ' + F(o.edge).n, f: F(o.edge), l: one, g: grow(l, -.4) }, ink); else parts.push({ n: 'Border, ' + F(o.edge).n, f: F(o.edge), l: back, g: grow(l, -.4) }, ink);
  return { k: 1, parts, layers: [[back, F(two ? o.edge2 : o.edge)], ...(two ? [[one, F(o.edge)]] : []), [l, ink.f]], apart: islands(l) > 1, pieces: islands(back) };
}
export function nameView(o, lib) {
  const q = nameParts(o, lib); if (!q) return null; const [a, b, c, d] = box(q.layers[0][0]), n = v => +v.toFixed(2);
  return { w: n(b - a), h: n(d - c), pieces: q.pieces, layers: q.layers.map(([l, f]) => ({ f, d: l.map(p => 'M' + p.map(r => `${n(r.X / K - a)} ${n(d - r.Y / K)}`).join('L') + 'Z').join('') })) };
}
export const nameSheets = (o, lib) => { const q = nameParts(o, lib); return q ? nameFiles(q.parts) : []; };
