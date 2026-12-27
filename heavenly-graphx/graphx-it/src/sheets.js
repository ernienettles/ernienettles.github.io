/* Two files for every design, to print first and then cut. The picture is exactly as big as the cut lines around it,
   so centering one on the other lines them up. Sizes are in millimeters. */
import CL from 'clipper-lib';
import { front, woodTile } from './textures.js';
import { boardParts } from './board.js';
import { K, clipParts } from './studio.js';

/* how far the color printer reaches, and how far the laser does */
const PRINT = [300, 284], CUT = [426, 312], GAP = 4, BLEED = .6, f = n => +n.toFixed(2);
const sheet = m => ['metal', 'glitter', 'acrylic'].includes(m.k); /* cut out of its own material, so there's nothing to print */

/* parts: { n: name, f: finish, l: outlines, g: where other pieces get glued, tile: how big the pattern is } */
const box = l => { let a = 1e12, b = -1e12, c = 1e12, d = -1e12; for (const p of l) for (const q of p) { a = Math.min(a, q.X); b = Math.max(b, q.X); c = Math.min(c, q.Y); d = Math.max(d, q.Y); } return [a / K, b / K, c / K, d / K]; };
const clip = (type, a, b) => { const c = new CL.Clipper(), o = new CL.Paths(); c.AddPaths(a, CL.PolyType.ptSubject, true); c.AddPaths(b, CL.PolyType.ptClip, true); c.Execute(CL.ClipType[type], o, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero); return o; };
const area = l => Math.abs(l.reduce((s, p) => s + CL.Clipper.Area(p), 0)), turn = l => l.map(o => o.map(q => ({ X: -q.Y, Y: q.X })));

/* ---- puzzle pieces, for anything bigger than the machine ---- */
/* Both sides of a seam use the very same line, with nothing added for the width of the laser. She sets that in her own program. */
const TAB = 14, NECK = 4, HEAD = 6.5; /* mm */
function knob(x, y, u) { const c = TAB - HEAD, a0 = Math.asin(NECK / HEAD), o = [[x - NECK * .9, y]]; for (let i = 0; i <= 26; i++) { const a = -Math.PI / 2 - a0 - (Math.PI * 2 - a0 * 2) * i / 26; o.push([x + HEAD * Math.cos(a), y + c + HEAD * Math.sin(a)]); } o.push([x + NECK * .9, y]); return o.map(([a, b]) => ({ X: Math.round(x * u + (a - x) * u), Y: Math.round(y * u + (b - y) * u) })); }
const R = Math.round, bar = (x0, x1, y0, y1, u) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([p, q]) => ({ X: R(p * u), Y: R(q * u) })), size = (l, u) => box(l).map(n => n * K / u);
/* the stretches of solid wood a straight line at y runs through */
const solid = (l, y, u) => { const [a, b] = size(l, u); return clip('ctIntersection', l, [bar(a - 1, b + 1, y - 2 / u, y + 2 / u, u)]).map(p => p.map(q => q.X / u)).map(p => [Math.min(...p), Math.max(...p)]).sort((p, q) => p[0] - q[0]); };
/* where the knobs go along that line: only where a whole one fits, and never where another cut is coming through */
function knobs(l, y, u, keep) {
  const at = []; for (const [a, b] of solid(l, y, u)) { const L = b - a; if (L < HEAD * 2 + 8) continue; const n = Math.max(1, R(L / 90)); for (let i = 0; i < n; i++) for (const nudge of [0, 12, -12, 24, -24, 36, -36]) {
    const x = a + L * (i + .5) / n + nudge, zone = [bar(x - HEAD - 3.5, x + HEAD + 3.5, y - 3, y + TAB + 3.5, u)]; if (keep.some(q => Math.abs(q - x) < HEAD + 6) || at.some(q => Math.abs(q - x) < HEAD * 2 + 8) || area(clip('ctDifference', zone, l)) > .002 * area(zone)) continue; at.push(x); break; } }
  return at.sort((p, q) => p - q);
}
function split(l, y, u, at) {
  const [x0, x1, y0, y1] = size(l, u), Y = R(y * u), a = R((x0 - 50) * u), b = R((x1 + 50) * u), seam = [{ X: a, Y }, ...at.flatMap(x => knob(x, y, u).map((q, i, A) => i === 0 || i === A.length - 1 ? { X: q.X, Y } : q)), { X: b, Y }];
  return [y0 - 50, y1 + 50].map(e => { const half = [...seam, { X: b, Y: R(e * u) }, { X: a, Y: R(e * u) }]; return clip('ctIntersection', l, [CL.Clipper.Orientation(half) ? half : half.reverse()]); });
}
/* how many pieces a length needs: every one but the last has to leave room for its knobs */
const need = (len, max) => len <= max + .01 ? 1 : 1 + Math.ceil((len - max) / (max - TAB) - .001);
/* evenly spaced, unless it's lettering with no room for knobs. Then it's cut where the least wood gets crossed. */
function places(l, max, u) {
  const [, , a, b] = size(l, u), n = need(b - a, max), out = []; let was = a;
  for (let i = 1; i < n; i++) { const hi = was + max - TAB, lo = Math.max(was + 20, b - max - (n - 1 - i) * (max - TAB)); let y = Math.max(lo, Math.min(hi, a + (b - a) * i / n)); if (!knobs(l, y, u, []).length) { let best = 1e9; for (let j = 0; j <= 30; j++) { const t = lo + (hi - lo) * j / 30, c = solid(l, t, u).reduce((m, [p, q]) => m + q - p, 0) + Math.abs(t - y) * .02; if (c < best) { best = c; y = t; } } } out.push(y); was = y; }
  return out;
}
/* rows first, then each row across */
function grid(l, W, H, u) {
  const ys = places(l, H, u), [a, b, c, d] = size(l, u), edge = [c - 1, ...ys, d + 1], cols = edge.slice(1).map((e, i) => places(turn(clip('ctIntersection', l, [bar(a - 1, b + 1, edge[i], e, u)])), W, u)); let rest = l; const rows = [];
  ys.forEach((y, i) => { const [low, up] = split(rest, y, u, knobs(rest, y, u, [...cols[i], ...cols[i + 1]])); rows.push(low); rest = up; }); rows.push(rest);
  return rows.flatMap((row, i) => { let r = turn(row); const out = []; for (const x of cols[i]) { const [low, up] = split(r, x, u, knobs(r, x, u, [])); out.push(low); r = up; } return [...out, r].map(back); });
}
const back = l => turn(turn(turn(l)));
/* as few pieces as possible: try it across first, down first, and turned on its side */
function puzzle(l, k, bed) {
  const u = K / k, [a, b, c, d] = box(l).map(n => n * k); if ((b - a <= bed[0] + .01 && d - c <= bed[1] + .01)) return null; if (b - a <= bed[1] + .01 && d - c <= bed[0] + .01) return { turn: 1, list: [turn(l)] };
  const t = turn(l), [W, H] = bed;
  const tries = [[0, grid(l, W, H, u)], [0, grid(t, H, W, u).map(back)], [1, grid(t, W, H, u)], [1, grid(turn(t), H, W, u).map(back)]].map(([r, q]) => ({ turn: r, list: q.filter(p => area(p) > 4 * u * u) })); return tries.reduce((m, q) => q.list.length < m.list.length ? q : m);
}
/* loose letters don't need a joint. They're only cut apart when one is too big by itself, and neighbors stay together when they fit. */
function islands(l, k, bed) {
  const tree = new CL.PolyTree(), c = new CL.Clipper(), all = []; c.AddPaths(l, CL.PolyType.ptSubject, true); c.Execute(CL.ClipType.ctUnion, tree, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero);
  const walk = n => { for (const o of n.Childs()) { all.push([o.Contour(), ...o.Childs().map(h => h.Contour())]); o.Childs().forEach(walk); } }; walk(tree); if (all.length < 2) return [l];
  const [a, b, e, d] = box(l), wide = b - a >= d - e, at = q => { const o = box(q); return wide ? o[0] : -o[3]; }, fits = q => { const o = box(q), w = (o[1] - o[0]) * k, h = (o[3] - o[2]) * k; return w <= bed[0] && h <= bed[1] || w <= bed[1] && h <= bed[0]; };
  /* the fewest groups that fit, broken at the widest gaps, so words stay whole */
  all.sort((x, y) => at(x) - at(y)); const B = all.map(q => box(q)), gap = i => i ? wide ? B[i][0] - Math.max(...B.slice(0, i).map(o => o[1])) : Math.min(...B.slice(0, i).map(o => o[2])) - B[i][3] : 0, best = [[0, 0, -1]];
  for (let j = 1; j <= all.length; j++) { best[j] = [1e9, 0, j - 1]; for (let i = j - 1; i >= 0; i--) { if (i < j - 1 && !fits(all.slice(i, j).flat())) break; const c = best[i][0] + 1, g = best[i][1] + gap(i) * k; if (c < best[j][0] || c === best[j][0] && g > best[j][1]) best[j] = [c, g, i]; } }
  const out = []; for (let j = all.length; j > 0; j = best[j][2]) out.unshift(all.slice(best[j][2], j).flat()); return out;
}
const split1 = (p, k, kit) => { const bed = kit || sheet(p.f) || p.f.k === 'wood' && !p.f.dark && !p.g?.length && !p.art ? CUT : PRINT; if (!puzzle(p.l, k, bed)) return [p]; const sets = islands(p.l, k, bed); return sets.flatMap((l, i) => cut1({ ...p, l, n: sets.length > 1 ? `${p.n} (part ${i + 1} of ${sets.length})` : p.n }, k, bed)); };
const cut1 = (p, k, bed) => { const z = puzzle(p.l, k, bed); if (!z) return [p]; const g = p.g?.length ? z.turn ? turn(p.g) : p.g : [], art = p.art?.map(q => ({ ...q, l: z.turn ? turn(q.l) : q.l })); return z.list.map((l, i) => ({ ...p, l, g: g.length ? clip('ctIntersection', g, l) : [], turned: z.turn, ...(art ? { art: art.map(q => ({ ...q, l: clip('ctIntersection', q.l, l) })).filter(q => q.l.length) } : {}), n: z.list.length > 1 ? `${p.n} (puzzle piece ${i + 1} of ${z.list.length})` : p.n, puzzle: z.list.length > 1 })); };

function lay(parts, k, kit) {
  const groups = new Map(), BED = kit ? CUT : PRINT;
  for (const p of parts) { const o = box(p.l), at = { ...p, o, w: (o[1] - o[0]) * k, h: (o[3] - o[2]) * k }, id = sheet(p.f) ? p.f.n : ''; if (!groups.has(id)) groups.set(id, []); groups.get(id).push(at); }
  const out = []; for (const [mat, list] of groups) {
    const bed = mat ? CUT : BED, W = Math.max(bed[0], ...list.map(p => p.w)), H = Math.max(bed[1], ...list.map(p => p.h)); let s = null, x = 0, y = 0, row = 0; const open = () => { s = { mat, parts: [], w: 0, h: 0 }; out.push(s); x = y = row = 0; }; open();
    for (const p of list) { if (x && x + p.w > W + .01) { x = 0; y += row + GAP; row = 0; } if (y && y + p.h > H + .01) open(); s.parts.push({ ...p, x, y }); s.w = Math.max(s.w, x + p.w); s.h = Math.max(s.h, y + p.h); x += p.w + GAP; row = Math.max(row, p.h); }
  } return out;
}
/* pictures are drawn in millimeters. Cut files are written at 96 dots an inch as well as in millimeters, so a program that skips the millimeters still opens it at the right size */
const PX = 96 / 25.4, lines = (l, p, k, u = 1) => l.filter(o => o.length > 2).map(o => 'M' + o.map(q => `${f(((q.X / K - p.o[0]) * k + p.x) * u)} ${f(((p.o[3] - q.Y / K) * k + p.y) * u)}`).join('L') + 'Z').join('');
const svg = (s, k, glue) => `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${f(s.w)}mm" height="${f(s.h)}mm" viewBox="0 0 ${f(s.w * PX)} ${f(s.h * PX)}">\n${s.parts.map(p => { const n = p.n.replace(/[&<>"]/g, ''); return `<g id="${n.replace(/[^\w]+/g, '-')}"><title>${n}</title>${glue && p.g?.length ? `<path fill="none" stroke="#0000FF" stroke-width="0.38" d="${lines(p.g, p, k, PX)}"/>` : ''}${p.e?.length ? `<path fill="#000000" fill-rule="evenodd" d="${lines(p.e, p, k, PX)}"/>` : ''}<path fill="none" stroke="#FF0000" stroke-width="0.38" d="${lines(p.l, p, k, PX)}"/></g>\n`; }).join('')}</svg>\n`;
function picture(s, k) {
  const z = Math.min(300 / 25.4, 9000 / Math.max(s.w, s.h), Math.sqrt(4e7 / (s.w * s.h))), c = document.createElement('canvas'); c.width = Math.round(s.w * z); c.height = Math.round(s.h * z); const x = c.getContext('2d'); let any = false; x.scale(c.width / s.w, c.height / s.h); x.lineJoin = 'round';
  for (const q of s.parts.flatMap(p => [p, ...(p.art || []).map(a => ({ ...p, f: a.f, l: a.l, g: null, thin: 1 }))])) {
    const p = q, F = p.f, plain = F.k === 'wood' && !F.dark; if (!plain) { any = true; let ink = F.c; const pic = F.img ? F.img : F.k === 'pattern' ? front(F.p, !p.tile).color : F.k === 'wood' ? woodTile('walnut') : null;
      if (pic) { const [tx, ty] = (p.tile || (F.k === 'wood' ? [6, 3] : [9.7, 6.2])).map(v => v * (p.by || 1)); ink = x.createPattern(pic, 'repeat'); const M = new DOMMatrix([1, 0, 0, 1, p.x - p.o[0] * k, p.y + p.o[3] * k]); if (p.turned) M.rotateSelf(-90); ink.setTransform(M.translateSelf(-tx * k / 2, -ty * k / 2).scaleSelf(tx * k / pic.width, ty * k / pic.height)); }
      const d = new Path2D(lines(p.l, p, k)); x.fillStyle = x.strokeStyle = ink; x.lineWidth = BLEED * 2; x.fill(d, 'evenodd'); if (!p.thin) x.stroke(d); }
    if (p.g?.length) { any = true; x.strokeStyle = '#8A7A6C'; x.lineWidth = .25; x.stroke(new Path2D(lines(p.g, p, k))); } /* covered up once the piece is glued on */
  } return any ? { canvas: c, dpi: c.width / s.w * 25.4 } : null;
}
/* kits are for painting by hand, so they only get cut lines */
const fewest = (parts, k, kit) => { const cut = parts.flatMap(p => split1(p, k, kit)), tall = p => { const o = box(p.l); return o[3] - o[2]; }, a = lay(cut, k, kit), b = lay([...cut].sort((p, q) => tall(q) - tall(p)), k, kit); return b.length < a.length ? b : a; };
const files = (parts, k, kit) => fewest(parts, k, kit).map(s => finished(s, k, kit));
export const boardSheets = (d, lib) => { const { parts, k } = boardParts(d, lib); return files(parts, k, d.kit); };
/* for a batch: the biggest pieces go down first, and little ones fill in the empty spots around them */
function nest(parts) {
  const out = [], over = (a, b) => a.x < b.x + b.w - .01 && b.x < a.x + a.w - .01 && a.y < b.y + b.h - .01 && b.y < a.y + a.h - .01, inside = (a, b) => a.x >= b.x - .01 && a.y >= b.y - .01 && a.x + a.w <= b.x + b.w + .01 && a.y + a.h <= b.y + b.h + .01;
  const l = parts.map(p => { const o = box(p.l); return { ...p, o, w: o[1] - o[0], h: o[3] - o[2], mat: sheet(p.f) ? p.f.n : '' }; }).sort((a, b) => Math.max(b.w, b.h) - Math.max(a.w, a.h) || b.w * b.h - a.w * a.h);
  for (const p of l) {
    const bed = p.mat ? CUT : PRINT, w = p.w + GAP, h = p.h + GAP; let best = null;
    for (const s of out) { if (s.mat !== p.mat) continue; for (const r of s.free) if (w <= r.w + .01 && h <= r.h + .01) { const spare = Math.min(r.w - w, r.h - h); if (!best || spare < best.spare) best = { s, r, spare }; } if (best) break; }
    if (!best) { const s = { mat: p.mat, parts: [], w: 0, h: 0, free: [{ x: 0, y: 0, w: Math.max(bed[0], p.w) + GAP, h: Math.max(bed[1], p.h) + GAP }] }; out.push(s); best = { s, r: s.free[0] }; }
    const { s, r } = best, at = { x: r.x, y: r.y, w, h }; s.parts.push({ ...p, x: at.x, y: at.y }); s.w = Math.max(s.w, at.x + p.w); s.h = Math.max(s.h, at.y + p.h);
    s.free = s.free.flatMap(q => over(q, at) ? [{ ...q, w: at.x - q.x }, { ...q, x: at.x + w, w: q.x + q.w - at.x - w }, { ...q, h: at.y - q.y }, { ...q, y: at.y + h, h: q.y + q.h - at.y - h }].filter(z => z.w > GAP && z.h > GAP) : [q]); s.free = s.free.filter((a, i) => !s.free.some((b, j) => i !== j && inside(a, b) && (!inside(b, a) || j < i)));
  } return out;
}
const finished = (s, k, kit) => ({ w: f(s.w), h: f(s.h), mat: s.mat, puzzle: s.parts.some(p => p.puzzle), burn: s.parts.some(p => p.e?.length), svg: svg(s, k, kit), print: () => s.mat || kit ? null : picture(s, k) });
/* a whole batch of orders on as few sheets as it takes. Everything is brought to real size first, so different things can share a sheet. */
export const manySheets = (list, lib, table) => nest(list.flatMap(q => { const { parts, k } = q.clip ? clipParts(q.clip, lib.fonts || lib, q.mm, table) : boardParts(q.board, lib), up = l => l.map(o => o.map(p => ({ X: Math.round(p.X * k), Y: Math.round(p.Y * k) }))), real = parts.flatMap(p => split1(p, k)).map(p => ({ ...p, n: `${q.no} ${p.n}`, by: k, l: up(p.l), g: p.g?.length ? up(p.g) : p.g, ...(p.e ? { e: up(p.e) } : {}), ...(p.art ? { art: p.art.map(a => ({ ...a, l: up(a.l) })) } : {}) })); return Array.from({ length: q.qty }, () => real).flat(); })).map(s => finished(s, 1));
/* printed right on one piece, or cut in layers */
export const nameFiles = parts => files(parts, 1);
export const clipSheets = (d, fonts, mm, table) => { const { parts, k } = clipParts(d, fonts, mm, table); return files(parts, k); };
