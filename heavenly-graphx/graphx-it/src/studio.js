import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TessellateModifier } from 'three/examples/jsm/modifiers/TessellateModifier.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import CL from 'clipper-lib';
import { front, woodTile, tortoise, paintGrain } from './textures.js';
import { createStage, spring, QUIET } from './stage.js';
import { archOf, clawParts } from './claw.js';

/* the wood on each side of a clip: 9.7 wide before it is arched. `plates` in options.js has the shape for each size. */
const PW = 9.7, SKIN = .122, EDGE = d => d.lines ? .088 : .125, /* how far the edge shows around the letters. Thinner on stacked words, since they're smaller */
  plateOf = (len, table) => table.plates[len] || table.plates.in4;
const tess = new TessellateModifier(.6, 18);
/* split an extrusion into its face and its laser-cut edge so they can be different materials */
export function cut(shapes, depth, bevel = .03, z = 0, seg = 2, curve = 10, whole) {
  const g = new T.ExtrudeGeometry(shapes, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: seg, curveSegments: curve });
  return [0, 1].map(m => {
    const out = { position: [], normal: [], uv: [] };
    g.groups.filter(k => k.materialIndex === m).forEach(k => { for (const a in out) { const at = g.attributes[a]; for (let i = k.start * at.itemSize, e = (k.start + k.count) * at.itemSize; i < e; i++) out[a].push(at.array[i]); } });
    let b = new T.BufferGeometry(); for (const a in out) b.setAttribute(a, new T.Float32BufferAttribute(out[a], a === 'uv' ? 2 : 3));
    if (!whole) b = tess.modify(b); b.translate(0, 0, z); g.dispose(); return b;
  });
}
function planar(g, w, h) { const P = g.attributes.position, u = []; for (let i = 0; i < P.count; i++) u.push(P.getX(i) / w + .5, P.getY(i) / h + .5); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); return g; }
export function rrect(w, h, r) { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; }

/* ---- lettering: join the letters into one piece, the way a laser file is welded ---- */
export const K = 1000;
export function flatten(font, text) {
  const paths = []; let x = 0, last = '';
  for (const ch of text) {
    const g = font[ch]; if (!g) continue; if (last && font.kern) x += font.kern(last, ch); last = ch; let cur = null, px = 0, py = 0; const t = g.p.split(' ');
    for (let i = 0; i < t.length;) {
      const op = t[i++], num = () => +t[i++];
      if (op === 'M') { if (cur) paths.push(cur); px = num(); py = num(); cur = [[x + px, py]]; }
      else if (op === 'L') { px = num(); py = num(); cur.push([x + px, py]); }
      else if (op === 'Q' || op === 'C') { const a = num(), b = num(), c = num(), d = num(), cubic = op === 'C', e = cubic ? num() : 0, f = cubic ? num() : 0; for (let k = 1; k <= 7; k++) { const s = k / 7, q = 1 - s; cur.push(cubic ? [x + q ** 3 * px + 3 * q * q * s * a + 3 * q * s * s * c + s ** 3 * e, q ** 3 * py + 3 * q * q * s * b + 3 * q * s * s * d + s ** 3 * f] : [x + q * q * px + 2 * q * s * a + s * s * c, q * q * py + 2 * q * s * b + s * s * d]); } [px, py] = cubic ? [e, f] : [c, d]; }
      else i++;
    }
    if (cur) paths.push(cur); x += g.a;
  }
  return paths;
}
export function weld(paths) { const c = new CL.Clipper(), out = new CL.Paths(); c.AddPaths(paths, CL.PolyType.ptSubject, true); c.Execute(CL.ClipType.ctUnion, out, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero); return CL.Clipper.CleanPolygons(out, 2); }
/* two shapes (lists of loops that already have their holes sorted out) into one: 'unite', 'sub' (a minus b), 'int' or 'xor' */
export function boolLoops(a, b, op, S = 100) { const c = new CL.Clipper(), t = new CL.PolyTree(), out = [], put = l => l.map(o => o.map(([x, y]) => ({ X: Math.round(x * S), Y: Math.round(y * S) }))), back = p => CL.Clipper.CleanPolygon(p, 1.2).map(q => [q.X / S, q.Y / S]), E = CL.PolyFillType.pftEvenOdd; if (a.length) c.AddPaths(put(a), CL.PolyType.ptSubject, true); if (b.length) c.AddPaths(put(b), CL.PolyType.ptClip, true); c.Execute({ unite: CL.ClipType.ctUnion, sub: CL.ClipType.ctDifference, int: CL.ClipType.ctIntersection, xor: CL.ClipType.ctXor }[op], t, E, E); const go = n => n.Childs().forEach(o => { const p = back(o.Contour()); if (p.length > 2) out.push({ o: p, h: o.Childs().map(h => back(h.Contour())).filter(h => h.length > 2) }); o.Childs().forEach(go); }); go(t); return out; }
/* loops of [x, y] in, the same shape out with every overlap melted together: [{ o: outside, h: [holes] }] */
export function weldLoops(loops, rule = 'nonzero', S = 100) { const c = new CL.Clipper(), t = new CL.PolyTree(), out = [], f = rule === 'evenodd' ? CL.PolyFillType.pftEvenOdd : CL.PolyFillType.pftNonZero, back = p => CL.Clipper.CleanPolygon(p, 1.2).map(q => [q.X / S, q.Y / S]); c.AddPaths(loops.map(l => l.map(([x, y]) => ({ X: Math.round(x * S), Y: Math.round(y * S) }))), CL.PolyType.ptSubject, true); c.Execute(CL.ClipType.ctUnion, t, f, f); const go = n => n.Childs().forEach(o => { const p = back(o.Contour()); if (p.length > 2) out.push({ o: p, h: o.Childs().map(h => back(h.Contour())).filter(h => h.length > 2) }); o.Childs().forEach(go); }); go(t); return out; }
/* loops pushed out (or in, with a minus) all the way around, with soft corners. And lines given a thickness, with round ends. Both take holes that are already sorted out. */
const offset = (loops, d, end, S) => { const o = new CL.ClipperOffset(2, 6), out = new CL.Paths(), put = l => l.map(p => p.map(([x, y]) => ({ X: Math.round(x * S), Y: Math.round(y * S) }))); let P = put(loops); if (end === CL.EndType.etClosedPolygon) P = CL.Clipper.SimplifyPolygons(P, CL.PolyFillType.pftEvenOdd); o.AddPaths(P, CL.JoinType.jtRound, end); o.Execute(out, d * S); return weldLoops(out.map(p => p.map(q => [q.X / S, q.Y / S])), 'nonzero', S); };
export const growLoops = (loops, d, S = 100) => offset(loops, d, CL.EndType.etClosedPolygon, S), strokeLoops = (lines, wide, S = 100) => offset(lines, wide / 2, CL.EndType.etOpenRound, S);
/* open lines, keeping only the parts that run inside a shape */
export function clipLines(lines, loops, S = 100) { const c = new CL.Clipper(), t = new CL.PolyTree(), put = l => l.map(o => o.map(([x, y]) => ({ X: Math.round(x * S), Y: Math.round(y * S) }))); c.AddPaths(put(lines), CL.PolyType.ptSubject, false); c.AddPaths(put(loops), CL.PolyType.ptClip, true); c.Execute(CL.ClipType.ctIntersection, t, CL.PolyFillType.pftEvenOdd, CL.PolyFillType.pftEvenOdd); return CL.Clipper.OpenPathsFromPolyTree(t).map(p => p.map(q => [q.X / S, q.Y / S])); }
export function grow(paths, d) { const o = new CL.ClipperOffset(2, 4), out = new CL.Paths(); o.AddPaths(paths, CL.JoinType.jtRound, CL.EndType.etClosedPolygon); o.Execute(out, d * K); return out; }
export function shapes(paths, fill) {
  const c = new CL.Clipper(), tree = new CL.PolyTree(), list = []; c.AddPaths(paths, CL.PolyType.ptSubject, true); c.Execute(CL.ClipType.ctUnion, tree, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero);
  const pts = p => p.map(q => new T.Vector2(q.X / K, q.Y / K));
  const walk = node => node.Childs().forEach(o => { if (o.Contour().length < 3) return; const s = new T.Shape(pts(o.Contour())); o.Childs().forEach(h => { if (h.Contour().length > 2 && (!fill || Math.abs(CL.Clipper.Area(h.Contour())) / K / K > fill)) s.holes.push(new T.Path(pts(h.Contour()))); walk(h); }); list.push(s); });
  walk(tree); return list;
}

/* follow the arch, with long straight runs broken up so they can curve */
const bow = (p, arch, at = arch.at) => p.flatMap((a, i) => { const b = p[(i + 1) % p.length], n = !arch.flat ? Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / .25)) : 1; return Array.from({ length: n }, (_, j) => { const [X, Y] = at(a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n); return { X: Math.round(X * K), Y: Math.round(Y * K) }; }); });
/* the outline of the wood, ready to cut */
export const plateRing = q => bow(rrect(q.w, q.h, q.corner || .36).getPoints(24).slice(0, -1).map(o => [o.x, o.y]), archOf(q));

/* the name as one welded outline, sized to the plate and nudged the way the design asks */
function lettering(font, d, q) {
  const big = q.h / 3.1, arch = archOf(q), has = d.extra !== 'none', room = has ? 6.5 : 8.9, cx = (has ? 1.08 : 0) + (d.x || 0), raw = flatten(font, d.name.trim()), xs = raw.flatMap(p => p.map(q => q[0])), ys = raw.flatMap(p => p.map(q => q[1]));
  if (!xs.length) return null;
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const k = Math.min(Math.min((room - .3) / (x1 - x0), 2.32 * big / (y1 - y0), .0031 * Math.min(big, 1.35)) * (d.size || 1), (room + .3) / (x1 - x0), (arch.mid - .3) / (y1 - y0));
  /* stay on the plate */
  const hw = (x1 - x0) * k / 2, hh = (y1 - y0) * k / 2, X = Math.max(-4.72 + hw, Math.min(4.72 - hw, cx)), e = arch.mid / 2 - .09, Y = Math.max(-e + hh, Math.min(e - hh, (d.y || 0) * big));
  return weld(raw.map(p => bow(p.map(o => [(o[0] - mx) * k + X, (o[1] - my) * k + Y]), arch, arch.along)));
}
/* Words stacked up the clip, one line over another, read with the clip standing on its end. Lines grow to fill the width, up to a size where they all fit.
   Each one is either cut out of wood and raised, or engraved. The piece for the back is turned around so the top line ends up at the same end of the clip.
   A single name runs the long way instead, and that's lettering() above. */
function stack(fonts, d, q, back) {
  const arch = archOf(q), has = d.extra !== 'none', most = Math.min(1.2, d.size || 1), W = Math.min(arch.mid - .28, (arch.mid - .38) * most), H = Math.min(has ? 7 : 9.25, (has ? 6.7 : 8.7) * most), edge = d.back === 'none' ? 0 : EDGE(d);
  const rows = d.lines.map(l => { const raw = flatten(fonts[l.font || d.font] || fonts.brush, l.t.trim()); if (!raw.length) return null; const xs = raw.flatMap(p => p.map(o => o[0])), ys = raw.flatMap(p => p.map(o => o[1])), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), burn = !!(l.burn ?? d.burn); return { raw, burn, w: x1 - x0, h: y1 - y0, mx: (x0 + x1) / 2, y0, room: W - (burn ? 0 : edge * 2) }; }).filter(Boolean);
  if (!rows.length) return { up: null, burn: null };
  const gap = i => i ? .2 + (rows[i].burn ? 0 : edge) + (rows[i - 1].burn ? 0 : edge) : 0, gaps = rows.reduce((a, _, i) => a + gap(i), 0), fit = t => rows.map(o => Math.min(t, o.room / o.w)), tall = k => rows.reduce((a, o, i) => a + o.h * k[i], gaps);
  let lo = 0, hi = W / 1150 * Math.min(1, most); if (tall(fit(hi)) > H) { for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; tall(fit(m)) > H ? hi = m : lo = m; } hi = lo; }
  /* a little air between the lines when there's room for it */
  const k = fit(hi), air = rows.length > 1 ? Math.max(0, Math.min(.42, (H * .82 - tall(k)) / (rows.length - 1))) : 0, T = tall(k) + air * (rows.length - 1), wide = Math.max(...rows.map((o, i) => o.w * k[i] + (o.burn ? 0 : edge * 2))), keep = (v, e) => Math.max(-e, Math.min(e, v)), end = Math.max(0, 4.7 - T / 2), side = Math.max(0, (arch.mid - .16 - wide) / 2);
  const cu = keep(d.y || 0, side), cv = keep((has ? -1.2 : 0) + (d.x || 0), end), up = [], burn = []; let v = cv + T / 2;
  rows.forEach((o, i) => { v -= gap(i) + (i ? air : 0) + o.h * k[i]; const at = o.raw.map(p => p.map(([a, b]) => { const u = (a - o.mx) * k[i] + cu, w = (b - o.y0) * k[i] + v; return back ? [w, -u] : [-w, u]; })); (o.burn ? burn : up).push(...weld(at.map(p => bow(p, arch, arch.along)))); });
  return { up: up.length ? up : null, burn: burn.length ? burn : null };
}
/* what goes on one side of a clip: `up` is cut out and glued on, `burn` is engraved into the wood */
function wording(fonts, d, q, back) {
  if (!d.name.trim()) return { up: null, burn: null }; if (d.lines) return stack(fonts, d, q, back);
  const P = lettering(fonts[d.font] || fonts.brush, d, q); return d.burn ? { up: null, burn: P } : { up: P, burn: null };
}
const heart = s => { const h = new T.Shape(); h.moveTo(0, -.62 * s); h.bezierCurveTo(-1.15 * s, .05 * s, -.62 * s, .92 * s, 0, .36 * s); h.bezierCurveTo(.62 * s, .92 * s, 1.15 * s, .05 * s, 0, -.62 * s); return h; };

/* every part of a name clip to be cut */
export function clipParts(d, fonts, mm, table) {
  const ring = p => p.map(q => ({ X: Math.round(q.x * K), Y: Math.round(q.y * K) })), of = l => l.flatMap(s => [ring(s.getPoints(24)), ...s.holes.map(o => ring(o.getPoints(24)))]), Q = plateOf(d.len, table), F = (id, set) => id === 'wood' || id === 'walnut' ? { n: set[id]?.[0] || id, k: 'wood', dark: id === 'walnut' } : { n: set[id]?.[0] || id, k: 'paint', c: set[id]?.[1] || '#fff' };
  const tone = F(d.color, table.colors), pic = table.pic?.(d, d.len), A = archOf(Q);
  const side = back => {
    const { up: P, burn } = wording(fonts, d, Q, back), E = P && d.back !== 'none' ? of(shapes(grow(P, EDGE(d)), .03)) : null, L = P ? of(shapes(P)) : null, glued = E || L;
    const parts = [{ n: 'Front', ...(pic ? { tile: [A.w, A.h] } : {}), f: pic ? { n: 'Picture', k: 'pattern', img: pic } : d.front === 'wood' ? F('wood', table.fronts) : { n: table.fronts[d.front]?.[0] || d.front, k: 'pattern', p: d.front }, l: [plateRing(Q)], g: glued ? grow(glued, -.05) : [], ...(burn ? { e: burn } : {}) }];
    if (E) parts.push({ n: 'Edge', f: F(d.back, table.backs), l: E, g: grow(L, -.05) }); if (L) parts.push({ n: 'Letters', f: tone, l: L }); if (d.extra === 'heart') parts.push({ n: 'Heart', f: tone, l: of([heart(1.02)]) }); return parts;
  };
  /* wood goes on both sides, so everything is cut twice. Stacked words are the only thing that differs, because the back has to read from the same end */
  const one = side(false), two = d.lines ? side(true) : one;
  return { k: mm / archOf(Q).w, parts: [one, two].flatMap((l, i) => l.map(p => ({ ...p, n: `${p.n}, side ${i + 1}` }))) };
}

export function createStudio(el, { fonts, options, design, onReady, spin = false, interactive = true }) {
  let tick = () => false, place = () => {};
  const stage = createStage(el, { shade: options.shade ?? .3, bg: options.stage || '#F3EDE6', floor: -2.86, reach: 9, key: [-7, 11, 10], back: 1.5, tick: dt => tick(dt), place: () => place() });
  const { scene, cam, renderer, cv } = stage, clip = new T.Group(); scene.add(clip);

  const tex = {}, aniso = renderer.capabilities.getMaxAnisotropy();
  const asTex = (c, srgb = true, wrap) => { const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = aniso; if (wrap) t.wrapS = t.wrapT = T.RepeatWrapping; return t; };
  const getTex = (k, f) => tex[k] ||= f();
  const std = o => new T.MeshStandardMaterial({ roughness: .62, metalness: 0, envMapIntensity: .8, ...o });
  const wood = k => std({ map: getTex('w' + k, () => { const t = asTex(woodTile(k), true, true); return t; }), roughness: .72 });
  const paint = (id, table) => id === 'wood' ? wood('light') : id === 'walnut' ? wood('walnut') : std({ color: table[id]?.[1] || '#fff', map: getTex('pg', () => asTex(paintGrain(), true, true)), bumpMap: getTex('pb', () => asTex(paintGrain(), false, true)), bumpScale: .5, roughness: .52 });
  const burnt = std({ color: '#4A2C18', roughness: .85 }), gold = new T.MeshStandardMaterial({ color: '#D9B25C', metalness: 1, roughness: .28 });
  const clay = c => std({ color: c, roughness: .78 });
  const seeThru = id => !!options.claws[id]?.[2];
  function clawMat(id) {
    const p = { clear: ['#EAF1F1', .46, .06], tortoise: ['#ffffff', 1, .1], black: ['#1A191C', 1, .42], orchid: ['#ffffff', 1, .4] }[id] || [options.claws[id]?.[1] || '#fff', ...(seeThru(id) ? [.5, .06] : [1, .5])], see = seeThru(id); /* the real ones are matte */
    return new T.MeshStandardMaterial({ color: p[0], transparent: p[1] < 1, opacity: p[1], roughness: p[2], envMapIntensity: see ? 1.9 : 1.15, map: id === 'tortoise' ? getTex('tort', () => asTex(tortoise(), true, true)) : id === 'orchid' ? getTex('fade', () => { const k = document.createElement('canvas'); k.width = 256; k.height = 4; const x = k.getContext('2d'), g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, '#EBC9D3'); g.addColorStop(.45, '#E2A9C2'); g.addColorStop(1, '#CE8CC4'); x.fillStyle = g; x.fillRect(0, 0, 256, 4); const t = asTex(k); t.repeat.x = .66; t.offset.x = .17; return t; }) : null, side: see ? T.DoubleSide : T.FrontSide, depthWrite: !see });
  }
  const mesh = (g, m, parent = clip, o = {}) => { const x = new T.Mesh(g, m); x.castShadow = o.cast !== false; x.receiveShadow = true; parent.add(x); return x; };

  /* ---- one claw for each size, built the first time it is needed. The back is the front turned around, on the hinge. ---- */
  const rigs = {}; let rig = null, hinge = null, faceMat = std({}), clawMaterial = null;
  function build(len) {
    const q = plateOf(len, options), arch = archOf(q), c = clawParts(q.like || len, q), all = new T.Group(), A = new T.Group(), B = new T.Group(), h = new T.Group(), parts = [], faces = []; clip.add(all); all.add(A, h); h.add(B);
    h.position.set(0, c.pin, -c.deep); B.rotation.y = Math.PI; B.position.set(0, -c.pin, -c.deep);
    const [face, edge] = cut(new T.Shape(plateRing(q).map(o => new T.Vector2(o.X / K, o.Y / K))), .1, .025, -.01, 2, 10, 1);
    const uv = (w, h2) => { const P = face.attributes.position, u = new Float32Array(P.count * 2); for (let i = 0; i < P.count; i++) { u[i * 2] = P.getX(i) / w + .5; u[i * 2 + 1] = P.getY(i) / h2 + .5; } face.setAttribute('uv', new T.BufferAttribute(u, 2)); };
    [[A, 1.02], [B, .74]].forEach(([side, x]) => { for (const g of [c.shell, c.wing, ...c.lugs(x)]) parts.push(mesh(g, null, side)); faces.push(mesh(face, faceMat, side)); mesh(edge, burnt, side, { cast: false }); });
    const pts = []; for (let i = 0; i <= 220; i++) { const t = i / 220; pts.push(new T.Vector3(-.5 + t, c.pin + .2 * Math.sin(t * 56), -c.deep + .2 * Math.cos(t * 56))); }
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 330, .035, 6), gold, all); const pin = mesh(new T.CylinderGeometry(.05, .05, 2.3, 12), gold, all); pin.rotation.z = Math.PI / 2; pin.position.set(0, c.pin, -c.deep);
    h.rotation.x = c.tilt * 2; return { all, B, tilt: c.tilt, hinge: h, parts, faces, uv, arch, q, low: c.low, tall: c.high - c.low, fit: Math.min(1, 6.7 / (c.high - c.low)) };
  }
  const paintClaw = id => { clawMaterial?.dispose(); clawMaterial = clawMat(id); for (const r of Object.values(rigs)) wear(r, id); };
  const wear = (r, id) => { const see = seeThru(id); r.parts.forEach(p => { p.material = clawMaterial; p.castShadow = !see; stage.soft[see ? 'add' : 'delete'](p); }); };
  const art = new T.Group(), art2 = new T.Group(); clip.add(art);
  let mats = [], flat = []; /* flat: engraving, which stays put while raised pieces drop into place */

  function extras(kind, tone) {
    const g = new T.Group(); if (kind === 'none') return g; const soft = (s, d, b) => { const x = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b * .5, bevelSegments: 7, curveSegments: 20 }); return x; };
    if (kind === 'bow') {
      const m = clay('#E09A93'); mats.push(m);
      for (const s of [-1, 1]) { const l = new T.Shape(); l.moveTo(0, 0); l.bezierCurveTo(.25 * s, .5, .95 * s, .78, 1.12 * s, .5); l.quadraticCurveTo(1.22 * s, 0, 1.12 * s, -.5); l.bezierCurveTo(.95 * s, -.78, .25 * s, -.5, 0, 0); const a = mesh(soft(l, .06, .15), m, g); a.position.z = .14; const t = new T.Shape(); t.moveTo(0, 0); t.bezierCurveTo(.1 * s, -.5, .32 * s, -.9, .5 * s, -1.22); t.lineTo(.66 * s, -.98); t.lineTo(.92 * s, -1.02); t.bezierCurveTo(.66 * s, -.6, .4 * s, -.25, .1 * s, .05); const b = mesh(soft(t, .03, .08), m, g); b.position.z = .06; }
      const k = mesh(new T.SphereGeometry(.24, 28, 20), m, g); k.scale.set(1, 1.15, .85); k.position.z = .32; g.scale.setScalar(.92); g.position.y = .2;
    } else if (kind === 'flowers') {
      const fl = (x, y, r, col, mid, N) => { const m = clay(col), c = clay(mid); mats.push(m, c); for (let k = 0; k < 2; k++) for (let i = 0; i < N; i++) { const a = (i + k * .5) * 6.283 / N, p = mesh(new T.SphereGeometry(r * .36, 18, 12), m, g), d = r * (k ? .38 : .62); p.scale.set(1.25, .8, .34); p.rotation.z = a; p.position.set(x + Math.cos(a) * d, y + Math.sin(a) * d, .08 + k * .09); } const o = mesh(new T.SphereGeometry(r * .24, 18, 12), c, g); o.position.set(x, y, .22); o.scale.z = .6; };
      const gm = clay('#7E9A7C'); mats.push(gm); for (const [x, y, a] of [[-.78, -.62, 3.9], [.82, -.5, -.5], [.1, .98, 1.5], [-.88, .5, 2.6]]) { const p = mesh(new T.SphereGeometry(.3, 16, 12), gm, g); p.scale.set(1.35, .55, .22); p.rotation.z = a; p.position.set(x, y, .05); }
      fl(-.36, .3, .62, '#D9707F', '#F0C04E', 7); fl(.48, .22, .48, '#FFF9F0', '#E9B23C', 8); fl(.05, -.6, .5, '#B49CCB', '#F6E3A6', 7);
    } else { const [f, e] = cut(heart(1.02), .12, .03, .1), m = std({ color: tone, roughness: .4 }); mats.push(m); mesh(f, m, g); mesh(e, burnt, g); }
    return g;
  }

  /* ---- true to size: the 5 inch claw fills the stage, smaller ones shrink to match. The ruler is there when somebody asks for it ---- */
  const INCH = 10.35 / 5, FLOOR = -2.86, ruler = options.ruler ? new T.Group() : null, size = { x: 1, v: 0 }; let shown = false; const wide = d => ruler ? (options.lens?.[d?.len]?.[1] || 1) * .8 : rig?.fit || 1;
  const mixed = (a, b) => a + (b - a) * Math.max(0, stood.x);
  /* stacked words stand the clip on its end, so they read the right way up. It lies down again next to the ruler */
  const stood = { x: 0, v: 0 }, stand = () => D?.lines && !shown ? 1 : 0; clip.rotation.order = 'ZXY';
  const pose = (s, t, left = 0) => { const a = t * Math.PI / 2, low = rig?.low ?? -3.11, mid = low + (rig?.tall ?? 6.2) / 2; clip.scale.setScalar(s); clip.rotation.z = -a; clip.position.set(left - mid * s * Math.sin(a), FLOOR + s * (5.175 * Math.sin(a) - low * Math.cos(a)), 0); };
  const sized = s => pose(s, stood.x, shown ? -(1 - s) * 5.175 : 0);
  if (ruler) {
    const W = 5.3 * INCH, H = 1.02, c = document.createElement('canvas'), x = c.getContext('2d'), px = 2120 / W; c.width = 2120; c.height = Math.round(H * px);
    x.fillStyle = '#E3BF86'; x.fillRect(0, 0, c.width, c.height); x.globalAlpha = .35; x.drawImage(woodTile('light'), 0, 0, c.width, c.height); x.globalAlpha = 1; x.fillStyle = '#3B2A1C'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = '700 104px Mulish, Arial, sans-serif';
    for (let i = 0; i <= 40; i++) { const at = (.15 + i / 8) * INCH * px, big = i % 8 === 0; x.fillRect(at - (big ? 4 : 2.5), 0, big ? 8 : 5, big ? 86 : i % 4 === 0 ? 62 : i % 2 === 0 ? 44 : 28); if (big && i) x.fillText(i / 8, at + (i === 40 ? -44 : 0), 182); }
    const m = new T.Mesh(new T.BoxGeometry(W, H, .09), [0, 1, 2, 3, 4, 5].map(i => i === 4 ? std({ map: getTex('rule', () => asTex(c)), roughness: .7 }) : wood('light'))); m.castShadow = m.receiveShadow = true; m.rotation.x = -.95; m.position.y = H / 2 * Math.cos(.95) + .03; ruler.add(m); ruler.position.set(-.5, FLOOR, 1.5); ruler.visible = false; scene.add(ruler);
  }

  let cur = '', D = null;
  function set(d) {
    if (whip) whip.d = null; const s = JSON.stringify(d); if (s === cur) return; const old = D || {}; cur = s; D = { ...d };
    const len = options.plates[d.len] ? d.len : 'in4', fresh = !rigs[len], now = rigs[len] ||= build(len); if (now !== rig) { if (rig) rig.all.visible = false; rig = now; rig.all.visible = true; hinge = rig.hinge; clip.rotation.x = -rig.tilt; rig.B.add(art2); }
    if (d.claw !== old.claw) paintClaw(d.claw); else if (fresh) wear(rig, d.claw);
    const pic = d.front === 'own' || !!options.fronts[d.front]?.[2]; /* a picture fills the whole front instead of repeating */
    if (d.front !== old.front || d.own !== old.own || pic && d.len !== old.len) { let t; if (pic) { tex.own?.map.dispose(); t = tex.own = { map: asTex(d.front === 'own' && options.own ? options.own(len) : options.pic(d, len)), bump: null }; } else t = getTex('f' + d.front, () => { const f = front(d.front, 2); return { map: asTex(f.color, true, true), bump: f.cut ? asTex(f.height, false, true) : null }; }); faceMat.dispose(); faceMat = std({ map: t.map, bumpMap: t.bump, bumpScale: t.bump ? 2.4 : 0, roughness: .66 }); }
    rig.faces.forEach(f => { f.material = faceMat; }); pic ? rig.uv(rig.arch.w, rig.arch.h) : rig.uv(PW, 6.2);
    [art, art2].forEach(a => a.traverse(o => o.geometry?.dispose())); art.clear(); art2.clear(); mats.forEach(m => m.dispose()); mats = []; flat = [];
    const has = d.extra !== 'none', text = d.name.trim(), lift = d.back === 'none' ? .11 : .21, coats = {}, coat = (k, f) => coats[k] ||= (mats.push(coats[k] = f()), coats[k]);
    const fill = (g, back) => {
      const { up: P, burn } = wording(fonts, d, rig.q, back), put = (paths, depth, z, mat, holes) => { const [f, e] = cut(shapes(paths, holes), depth, .022, z, 2, 10, 1); planar(f, 6, 3); mesh(f, mat, g); mesh(e, burnt, g); };
      if (P && d.back !== 'none') put(grow(P, EDGE(d)), .085, .11, coat('back', () => paint(d.back, options.backs)), .03);
      if (P) put(P, .11, lift, coat('up', () => paint(d.color, options.colors)));
      if (burn) { const m = mesh(new T.ShapeGeometry(shapes(burn)), coat('burn', () => std({ color: '#4B2A16', roughness: .95 })), g); m.position.z = SKIN; m.castShadow = false; flat.push(m); }
      if (has) { const o = extras(d.extra, options.colors[d.color === 'wood' ? 'red' : d.color][1]), x = text ? back ? 3.6 : -3.6 : 0, [X, Y] = rig.arch.along(x, 0); o.position.x += X; o.position.y += Y; o.position.z += .1; o.rotation.z = rig.arch.turn(x) + (d.lines ? back ? -Math.PI / 2 : Math.PI / 2 : 0); g.add(o); }
    };
    fill(art); if (d.lines) fill(art2, true); else art.children.forEach(o => art2.add(o.clone())); /* the same on the back */
    if (old.name === undefined || QUIET()) { stood.x = stand(); sized(size.x = wide(d)); target.y = aim(); }
    if (old.name !== undefined) lookFront();
    if (D && old.name !== undefined && old.len === d.len && !QUIET()) { drop.x = 1; drop.v = 0; } stage.touch();
  }

  /* ---- camera, drag and views ---- */
  const target = new T.Vector3(0, .1, -.7), ctl = new OrbitControls(cam, cv); ctl.target.copy(target); ctl.enablePan = false; ctl.enableZoom = false; ctl.enableDamping = true; ctl.dampingFactor = .08; ctl.minPolarAngle = .75; ctl.maxPolarAngle = 1.75; ctl.rotateSpeed = .75; ctl.enabled = interactive; cv.style.touchAction = 'pan-y';
  /* on a phone the buttons take up the bottom of the picture, so a standing clip stays above them */
  const short = () => cv.clientHeight && cv.clientHeight < 330;
  const aim = () => shown ? .1 - .25 - (1 - size.x) * 1.35 : FLOOR + mixed(rig ? rig.tall / 2 : 3.11, 5.175 - (short() ? .95 / size.x : 0)) * size.x - .15; target.y = aim(); ctl.target = target;
  let zoom = 1, az = -.34, po = 1.4, goal = null, spinning = spin, grip = 0, whip = null, sway = 0;
  const drop = { x: 0, v: 0 }, jaws = { x: 0, v: 0 }, wake = () => stage.wake(), still = QUIET();
  const dist = () => { const f = Math.tan(cam.fov * Math.PI / 360); return Math.max(mixed(12.7, 8.4) / (2 * f * cam.aspect), mixed(7.6, short() ? 14 : 12.4) / (2 * f)) / zoom + 1.2; };
  place = () => { cam.position.set(target.x + dist() * Math.sin(po) * Math.sin(az), target.y + dist() * Math.cos(po), target.z + dist() * Math.sin(po) * Math.cos(az)); cam.lookAt(target); };
  const VIEWS = { front: [0, 1.5], angle: [-.34, 1.4], side: [-1.12, 1.36], back: [Math.PI - .25, 1.32], top: [-.1, .85], under: [-.42, 2.45] };
  tick = dt => {
    let more = false;
    if (goal) { let da = goal[0] - az; da = Math.atan2(Math.sin(da), Math.cos(da)); const k = 1 - Math.exp(-dt * 7), dz = goal[2] - zoom; az += da * k; po += (goal[1] - po) * k; zoom += dz * k; if (Math.abs(da) + Math.abs(goal[1] - po) + Math.abs(dz) < .002) goal = null; else more = true; place(); }
    else if (whip) { /* one quick turn, trading designs while the back is showing */
      whip.t = Math.min(1, whip.t + dt / 1.15); const e = whip.t < .5 ? 4 * whip.t ** 3 : 1 - (2 - 2 * whip.t) ** 3 / 2; az = whip.from + (whip.to - whip.from) * e; if (whip.d && e > .45) { const d = whip.d; whip.d = null; api.set(d); } if (whip.t === 1) { az = whip.to - 2 * Math.PI; whip = null; sway = 0; } place(); more = true; }
    else if (spinning === 'sway') { sway += dt; az += (-.05 + .42 * Math.sin(sway * 1.1) - az) * Math.min(1, dt * 2.2); place(); more = true; }
    else if (spinning === 'slow') { if (stage.slow > 1) { stopIdle(); go([...VIEWS.angle, zoom]); } else { az += dt * (.24 + .3 * (1 - Math.cos(az - VIEWS.angle[0])) / 2); place(); } more = true; }
    else if (spinning) { az += dt * .6; place(); more = true; }
    const before = cam.position.clone(); ctl.update(); if (!goal) { az = ctl.getAzimuthalAngle(); po = ctl.getPolarAngle(); } if (before.distanceToSquared(cam.position) > 1e-6) more = true;
    let part = false; if (D) { const a = spring(size, wide(D), dt, 120, 17), b = spring(stood, stand(), dt, 90, 17); if (a || b) { part = true; sized(size.x); target.y = aim(); place(); } }
    if (spring(drop, 0, dt, 260, 19)) part = true; art.position.z = art2.position.z = Math.max(-.02, drop.x * .9); flat.forEach(m => { m.position.z = SKIN - art.position.z; });
    if (grip > 0) { grip -= dt; part = true; } if (spring(jaws, grip > 0 ? .52 : 0, dt, 150, 13)) part = true; hinge.rotation.x = rig.tilt * 2 + Math.max(0, jaws.x);
    return part ? 2 : more ? 1 : 0;
  };
  /* turns slowly by itself until somebody takes hold of it. A change brings the front around, then it carries on */
  let idle = !!options.idle && !still, back = 0; const stopIdle = () => { if (!idle) return; idle = false; clearTimeout(back); el.dispatchEvent(new CustomEvent('gx-idle')); };
  function lookFront() { if (!idle) return; clearTimeout(back); if (spinning === 'slow' && !whip) go([...VIEWS.angle, zoom]); back = setTimeout(() => { if (idle) { goal = null; spinning = 'slow'; wake(); } }, 6000); }
  ctl.addEventListener('start', () => { stopIdle(); goal = null; whip = null; spinning = false; el.dispatchEvent(new CustomEvent('gx-drag')); wake(); }); ctl.addEventListener('change', wake);
  /* a tap that isn't a drag gives the claw a squeeze */
  let down = null; cv.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY, e.timeStamp]; }); cv.addEventListener('pointerup', e => { if (down && interactive && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6 && e.timeStamp - down[2] < 350) el.dispatchEvent(new CustomEvent('gx-tap')); down = null; });
  const go = g => { spinning = false; whip = null; goal = g; if (still) { [az, po, zoom] = g; goal = null; place(); } wake(); };
  const api = {
    set, view: k => { stopIdle(); go([...VIEWS[k], zoom]); }, get idle() { return idle; }, zoom: by => { if (idle) lookFront(); go([az, po, Math.min(1.9 / Math.sqrt(size.x), Math.max(.8, zoom * by))]); }, turn: (a, b) => go([az + a, Math.min(1.7, Math.max(.8, po + b)), zoom]),
    twirl: d => { if (still) return set(d); goal = null; if (spinning === 'slow') spinning = false; if (idle) lookFront(); whip = { t: 0, from: az, to: 2 * Math.PI - .05, d }; wake(); }, spin: on => { idle = false; clearTimeout(back); goal = null; spinning = on; wake(); }, get spinning() { return spinning; }, squeeze: () => { grip = .32; wake(); },
    snapshot(w, h, view = 'angle', count = 20) { const keep = [az, po, zoom], g = goal; goal = null; drop.x = 0; art.position.z = art2.position.z = 0; flat.forEach(m => { m.position.z = SKIN; }); [az, po] = VIEWS[view]; zoom = 1; const was = size.x, stood0 = stood.x, line = shown; shown = false; stood.x = stand(); if (ruler) { ruler.visible = false; size.x = rig.fit; } sized(size.x); target.y = aim() + .05; place(); const c = stage.photo(w, h, count); [az, po, zoom] = keep; goal = g; shown = line; stood.x = stood0; if (ruler) ruler.visible = shown; sized(size.x = was); target.y = aim(); place(); stage.size(); return c; },
    ruler(on) { if (!ruler) return; ruler.visible = shown = on; if (still) stood.x = stand(); sized(size.x); target.y = aim(); place(); stage.touch(); wake(); },
    dispose() { clearTimeout(back); idle = false; ctl.dispose(); Object.values(tex).forEach(t => t.map ? (t.map.dispose(), t.bump?.dispose()) : t.dispose()); stage.dispose(); }
  };
  set(design); stage.size(); if (idle) back = setTimeout(() => { if (idle) { spinning = 'slow'; wake(); } }, 1600); api.ready = stage.begin(); onReady?.(api); return api;
}
