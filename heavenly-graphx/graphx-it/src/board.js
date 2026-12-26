/* The open canvas: wood, paint and acrylic pieces laid on a board, moved around by hand. */
import * as T from 'three';
import CL from 'clipper-lib';
import { createStage, spring } from './stage.js';
import { front, woodTile, paintGrain, setShapes } from './textures.js';
import { K, flatten, weld, grow, shapes } from './studio.js';

const TH = .13, SPAN = 7, pts = (p, k = 1) => p.map(([x, y]) => ({ X: Math.round(x * k * K), Y: Math.round(y * k * K) }));
function clip(type, a, b) { const c = new CL.Clipper(), o = new CL.Paths(); c.AddPaths(a, CL.PolyType.ptSubject, true); if (b.length) c.AddPaths(b, CL.PolyType.ptClip, true); c.Execute(CL.ClipType[type], o, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero); return o; }
/* outlines arrive wound either way, so face them all the same direction before joining */
const facing = l => l.map(p => CL.Clipper.Orientation(p) ? p : [...p].reverse()), join = l => clip('ctUnion', facing(l), []), minus = (a, b) => b.length ? clip('ctDifference', a, join(b)) : a;
const areaOf = l => l.reduce((s, p) => s + CL.Clipper.Area(p), 0) / K / K;
const bounds = l => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const p of l) for (const q of p) { a = Math.min(a, q.X); b = Math.max(b, q.X); c = Math.min(c, q.Y); d = Math.max(d, q.Y); } return [a / K, b / K, c / K, d / K]; };
const turnTo = (l, p) => { const c = Math.cos(p.r || 0), s = Math.sin(p.r || 0); return l.map(o => o.map(q => ({ X: Math.round(q.X * c - q.Y * s + p.x * K), Y: Math.round(q.X * s + q.Y * c + p.y * K) }))); };

/* a piece as outlines, sized and flipped but not yet placed */
export function outline(p, lib) {
  let l;
  if (p.type === 'text') { const raw = flatten(lib.fonts[p.font] || lib.fonts.brush, p.text || ' '); if (!raw.length) return []; l = weld(raw.map(o => pts(o, .0017))); const [a, b, c, d] = bounds(l); l = l.map(o => o.map(q => ({ X: Math.round(q.X - (a + b) / 2 * K), Y: Math.round(q.Y - (c + d) / 2 * K) }))); }
  else if (p.type === 'shape') { const s = lib.shapes[p.shape] || lib.shapes.heart; l = minus(join(s.add.map(o => pts(o, .026))), s.cut.map(o => pts(o, .026))); }
  else l = p.paths.map(o => { const r = []; for (let i = 0; i < o.length; i += 2) r.push({ X: o[i] * 10, Y: o[i + 1] * 10 }); return r; });
  const s = p.s || 1; l = l.map(o => o.map(q => ({ X: Math.round(q.X * s * (p.flip ? -1 : 1)), Y: Math.round(q.Y * s) }))); if (p.flip) l.forEach(o => o.reverse()); return l;
}
const edgeOf = l => { const g = grow(l, .13); return clip('ctUnion', g, []).filter(o => CL.Clipper.Orientation(o) || Math.abs(CL.Clipper.Area(o)) > .06 * K * K); };
const inPath = (l, x, y) => { let n = 0; for (const o of l) n += CL.Clipper.PointInPolygon({ X: Math.round(x * K), Y: Math.round(y * K) }, o) ? 1 : 0; return n % 2; };
/* how wide some words come out at size 1 */
export const wordWidth = (fonts, font, text) => { const l = flatten(fonts[font] || fonts.brush, text); if (!l.length) return 1; const x = l.flat().map(p => p[0]); return (Math.max(...x) - Math.min(...x)) * .0017; };
/* the real size of the board in millimeters */
export function boardSize(d, lib) { const b = lib.blanks[d.blank], k = (d.mm || b.mm) / SPAN, feet = (d.base === 'hug' ? d.pieces : []).map(p => { const l = outline(p, lib); return l.length ? turnTo(l, p) : null; }).filter(Boolean), [x0, x1, y0, y1] = bounds(baseOf(d, lib, feet).l); return [(x1 - x0) * k, (y1 - y0) * k]; }
/* the board under everything, with a hole if it hangs */
export function baseOf(d, lib, feet) {
  const b = lib.blanks[d.blank]; let l;
  if (d.base === 'hug') { l = feet.length ? grow(clip('ctUnion', grow(join(feet.flat()), .55), []).filter(o => CL.Clipper.Orientation(o)), -.22) : join([pts(lib.bases.circle[1][0], SPAN / 200)]); }
  else { const q = lib.bases[d.base] || lib.bases.heart, u = o => pts(o, SPAN / 100); l = minus(join(q[1].map(u)), (q[2] || []).map(u)); }
  if (b.hang === 'clock') { const [x0, x1, y0, y1] = bounds(l), x = (x0 + x1) / 2, y = (y0 + y1) / 2, r = 4.5 * SPAN / (d.mm || b.mm), o = []; for (let i = 0; i < 32; i++) o.push([x + r * Math.cos(i / 32 * 6.2832), y + r * Math.sin(i / 32 * 6.2832)]); return { l: minus(l, [pts(o)]), hole: [x, y] }; }
  if (b.hang === 'reel') { const [x0, x1, , y1] = bounds(l); return { l, hole: [(x0 + x1) / 2, y1] }; }
  if (!b.hang) return { l, hole: null };
  const [x0, x1, y0, y1] = bounds(l), inside = (x, y) => inPath(l, x, y);
  let hx = 0, hy = y1; const cx = (x0 + x1) / 2; hx = { bunny: -1.05, sitbunny: 1.54 }[d.base] ?? cx; while (hy > y0 && !inside(hx, hy)) hy -= .03;
  const top = hy; hy -= .42; if (d.base === 'hug' || !inside(hx - .3, hy) || !inside(hx + .3, hy)) { hy = top + .08; const tab = []; for (let i = 0; i < 40; i++) tab.push([hx + .46 * Math.cos(i / 40 * 6.2832), hy + .46 * Math.sin(i / 40 * 6.2832)]); l = clip('ctUnion', l, [pts(tab)]); }
  const ring = []; for (let i = 0; i < 32; i++) ring.push([hx + .17 * Math.cos(i / 32 * 6.2832), hy + .17 * Math.sin(i / 32 * 6.2832)]);
  return { l: minus(l, [pts(ring)]), hole: [hx, hy] };
}

/* every part of a design to be cut, with where each piece gets glued on the board */
export function boardParts(d, lib) {
  const b = lib.blanks[d.blank], F = id => ({ ...lib.finish(id), dark: id === 'walnut' }), parts = [], feet = [];
  d.pieces.forEach((p, i) => { const l = outline(p, lib); if (!l.length) return; const e = p.edge && p.edge !== 'none' ? edgeOf(l) : null, n = `${i + 1} ${p.type === 'text' ? p.text : p.type === 'shape' ? lib.shapes[p.shape].name : 'drawing'}`; feet.push(turnTo(e || l, p)); if (e) parts.push({ n: `${n} edge, ${F(p.edge).n}`, f: F(p.edge), l: e, g: grow(l, -.05) }); parts.push({ n: `${n}, ${F(p.fill).n}`, f: F(p.fill), l }); });
  const base = baseOf(d, lib, feet); parts.unshift({ n: 'Board, ' + F(d.fill).n, f: F(d.fill), l: base.l, g: feet.flatMap(t => clip('ctIntersection', grow(join(t), -.05), base.l)) });
  return { k: (d.mm || b.mm) / SPAN, parts: b.pair ? [...parts, ...parts.map(p => ({ ...p, n: p.n + ' (second earring)' }))] : parts };
}

export function createBoard(el, { lib, stage: bg = '#F3EDE6', onPick = () => {}, onEdit = () => {}, onStroke = () => {}, sound = () => {}, onReady, fixed }) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches; let tick = () => false, place = () => {};
  const S = createStage(el, { bg, fov: 26, reach: 8.5, key: [-6, 12, 5], tick: d => tick(d), place: () => place() }), { scene, cam, cv } = S, aniso = S.renderer.capabilities.getMaxAnisotropy();
  cv.style.touchAction = 'none';
  const root = new T.Group(), twin = new T.Group(); [root, twin].forEach(g => { g.rotation.x = -Math.PI / 2; scene.add(g); });
  /* materials */
  const tex = {}, asTex = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = aniso; return t; }, mats = {};
  const glitter = () => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#DCDCDC'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 16000; i++) { const v = 150 + Math.random() * 105 | 0; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(Math.random() * 512, Math.random() * 512, 1.5 + Math.random() * 3, 1.5 + Math.random() * 3); } return c; };
  function finish(id) {
    if (mats[id]) return mats[id]; const f = lib.finish(id), std = o => new T.MeshStandardMaterial({ roughness: .6, metalness: 0, envMapIntensity: .8, ...o }), t = (k, m) => tex[k] ||= m(); let m;
    if (f.k === 'wood') m = std({ map: t('w' + id, () => asTex(woodTile(id === 'walnut' ? 'walnut' : 'light'))), roughness: .74 }); else if (f.k === 'pattern') { m = std({ map: t(id, () => asTex(front(f.p, 1).color)), roughness: .66 }); m.userData.wide = 1; }
    else if (f.k === 'metal') m = std({ color: f.c, metalness: .82, roughness: .2, envMapIntensity: 2.6 }); else if (f.k === 'glitter') { const g = t('gl', () => asTex(glitter())); m = std({ color: f.c, map: g, metalness: .25, roughness: .45, roughnessMap: g, bumpMap: g, bumpScale: 1.2, envMapIntensity: 1.7 }); }
    else if (f.k === 'acrylic') m = new T.MeshStandardMaterial({ color: f.c, transparent: true, opacity: id === 'clear' ? .3 : .62, roughness: .05, envMapIntensity: 1.7 }); else m = std({ color: f.c, map: t('pg', () => asTex(paintGrain())) });
    return mats[id] = m;
  }
  const burnt = new T.MeshStandardMaterial({ color: '#4A2C18', roughness: .85 }), gold = new T.MeshStandardMaterial({ color: '#D9B25C', metalness: 1, roughness: .25 }), steel = new T.MeshStandardMaterial({ color: '#C9CDD0', metalness: 1, roughness: .25 }), jute = new T.MeshStandardMaterial({ color: '#B58F5E', roughness: .95 }), black = new T.MeshStandardMaterial({ color: '#211E1D', roughness: .5 }), clearish = new T.MeshStandardMaterial({ color: '#D8DEE0', roughness: .2, transparent: true, opacity: .75 });
  function slab(l, id, z) {
    const g = new T.ExtrudeGeometry(shapes(l), { depth: TH - .04, bevelEnabled: true, bevelThickness: .02, bevelSize: .016, bevelSegments: 2, curveSegments: 4 }), m = finish(id), P = g.attributes.position, u = new Float32Array(P.count * 2), [sx, sy] = m.userData.wide ? [9.7, 6.2] : lib.finish(id).k === 'wood' ? [6, 3] : [3, 3];
    for (let i = 0; i < P.count; i++) { u[i * 2] = P.getX(i) / sx + .5; u[i * 2 + 1] = P.getY(i) / sy + .5; } g.setAttribute('uv', new T.BufferAttribute(u, 2)); g.translate(0, 0, .02);
    const k = lib.finish(id).k, x = new T.Mesh(g, [m, k === 'acrylic' || k === 'metal' ? m : burnt]); x.castShadow = x.receiveShadow = true; x.position.z = z; return x;
  }

  let D = null, P = [], base = null, baseKey = '', hang = null, sel = null, held = null, size = [SPAN, SPAN], mid = [0, 0], draw = null, fresh = false;
  const byId = id => P.find(p => p.d.id === id), wipe = g => { g.traverse(o => o.geometry?.dispose()); g.clear(); };
  function build(p) { wipe(p.g); p.l = outline(p.d, lib); p.box = p.l.length ? bounds(p.l) : [-.5, .5, -.5, .5]; p.e = p.l.length && p.d.edge && p.d.edge !== 'none' ? edgeOf(p.l) : null; if (p.l.length) { if (p.e) p.g.add(slab(p.e, p.d.edge, 0)); p.g.add(slab(p.l, p.d.fill, p.e ? TH : 0)); } p.h = p.e ? TH * 2 : TH; p.made = shape(p.d); }
  const shape = d => JSON.stringify([d.type, d.text, d.font, d.shape, d.s, d.flip, d.fill, d.edge, d.paths?.length, d.paths?.[0]?.length]);
  function stack() {
    const feet = P.map(p => p.l.length ? turnTo(p.e || p.l, p.d) : []);
    P.forEach((p, i) => { let z = TH; for (let j = 0; j < i; j++) if (feet[i].length && feet[j].length && Math.abs(areaOf(clip('ctIntersection', feet[i], feet[j]))) > .004) z = Math.max(z, P[j].z + P[j].h); p.z = z; });
    const k = JSON.stringify([D.blank, D.base, D.fill, D.base === 'hug' ? P.map(p => [p.made, p.d.x, p.d.y, p.d.r]) : 0]); if (k === baseKey) return; baseKey = k;
    const b = baseOf(D, lib, feet.filter(f => f.length)); if (base) { base.geometry.dispose(); root.remove(base); } base = slab(b.l, D.fill, 0); root.add(base); if (hang) { wipe(hang); root.remove(hang); } hang = hardware(lib.blanks[D.blank], b); if (hang) root.add(hang);
    const q = bounds(b.l), up = { hook: 1.9, ring: 2.3, twine: 2.2, chain: 2.6, reel: 1.9 }[lib.blanks[D.blank].hang] || 0; size = [q[1] - q[0], q[3] - q[2] + up]; mid = [(q[0] + q[1]) / 2, (q[2] + q[3] + up) / 2]; const pair = lib.blanks[D.blank].pair, off = size[0] / 2 + .45; root.position.x = pair ? -off - mid[0] : -mid[0]; twin.position.x = off - mid[0]; twin.visible = !!pair; root.position.z = twin.position.z = mid[1]; if (pair) size[0] = size[0] * 2 + .9; place();
  }
  function hardware({ hang: kind, pegs }, { l, hole: h }) {
    if (!h && !pegs) return null; const g = new T.Group(), add = (geo, m) => { const x = new T.Mesh(geo, m); x.castShadow = x.receiveShadow = true; g.add(x); return x; }, tube = (l, r, m, n = 60) => add(new T.TubeGeometry(new T.CatmullRomCurve3(l.map(p => new T.Vector3(...p))), n, r, 8), m);
    /* little brass cup hooks along the bottom */
    if (pegs) { const [a, b, c, d] = bounds(l), low = x => { let y = c; while (y < d && !inPath(l, x, y)) y += .04; return y; }, w = (b - a) * .78; for (let i = 0; i < pegs; i++) { const x = (a + b) / 2 - w / 2 + w * i / (pegs - 1), y = low(x) + .42; const k = add(new T.CylinderGeometry(.12, .12, .05, 20), gold); k.rotation.x = Math.PI / 2; k.position.set(x, y, TH + .02); tube([[x, y, TH], [x, y, TH + .3], [x, y - .16, TH + .4], [x, y - .36, TH + .42], [x, y - .46, TH + .56], [x, y - .36, TH + .7], [x, y - .24, TH + .72]], .04, gold, 30); } }
    if (!h) return g; const inner = new T.Group(); inner.position.set(h[0], h[1], 0); hangers(kind, inner); g.add(inner); return g;
  }
  function hangers(kind, g) {
    const add = (geo, m) => { const x = new T.Mesh(geo, m); x.castShadow = x.receiveShadow = true; g.add(x); return x; }, tube = (l, r, m, n = 60) => add(new T.TubeGeometry(new T.CatmullRomCurve3(l.map(p => new T.Vector3(...p))), n, r, 8), m);
    const loop = (y, r, t, m, tilt) => { const x = add(new T.TorusGeometry(r, t, 12, 48), m); x.position.set(0, y, TH * .7); x.rotation.x = tilt; };
    if (kind === 'hook') { loop(.24, .27, .035, gold, .55); tube([[0, .5, .16], [0, .95, .16], [.12, 1.35, .16], [.42, 1.5, .16], [.68, 1.28, .14], [.72, .8, .1], [.7, .35, .06]], .032, gold); const b = add(new T.SphereGeometry(.09, 16, 12), gold); b.position.set(0, .72, .16); }
    else if (kind === 'ring') { loop(.26, .3, .05, steel, .55); loop(.72, .26, .045, steel, -.5); loop(1.5, .72, .07, steel, .12); }
    else if (kind === 'chain') { loop(.2, .24, .035, gold, .55); for (const s of [-1, 1]) for (let i = 0; i < 17; i++) { const t = i / 16, x = add(new T.TorusGeometry(.085, .022, 8, 18), gold); x.scale.set(1, 1.35, 1); x.position.set(s * (.05 + 1.5 * t + .5 * t * t), .5 + 2 * t - .1 * t * t, .09); x.rotation.set(0, i % 2 ? 1.1 : .2, -s * (.65 + .15 * t)); } }
    else if (kind === 'reel') { const d = add(new T.CylinderGeometry(1.15, 1.15, .12, 48), black); d.rotation.x = Math.PI / 2; d.position.set(0, .15, -.07); const s = new T.BoxGeometry(.5, .8, .06), c = add(s, clearish); c.position.set(0, 1.5, -.05); const n = add(new T.CylinderGeometry(.09, .09, .06, 20), steel); n.rotation.x = Math.PI / 2; n.position.set(0, 1.65, .01); }
    else if (kind === 'clock') { const hand = (len, w, a, z) => { const x = add(new T.BoxGeometry(w, len, .035), black); x.position.set(Math.sin(a) * (len / 2 - .22), Math.cos(a) * (len / 2 - .22), z); x.rotation.z = -a; }; hand(1.75, .17, -.98, TH * 3.4); hand(2.6, .11, 1.05, TH * 3.8); const c = add(new T.CylinderGeometry(.16, .16, TH * 4, 24), black); c.rotation.x = Math.PI / 2; c.position.z = TH * 2.2; }
    else { for (const s of [-1, 1]) tube([[0, -.02, .02], [.1 * s, .25, .2], [.42 * s, 1, .1], [.3 * s, 1.75, .07], [0, 2.05, .08 + s * .02]], .05, jute); for (let i = 0; i < 2; i++) { const b = add(new T.SphereGeometry(.17, 20, 16), finish('wood')); b.position.set(0, .34 + i * .3, .2); } }
    return g;
  }
  /* the second earring copies the first */
  function match() { if (!twin.visible) return; if (fresh || twin.children.length !== root.children.length) { twin.clear(); root.children.forEach(c => twin.add(c.clone(true))); fresh = false; } root.children.forEach((c, i) => { twin.children[i].position.copy(c.position); twin.children[i].quaternion.copy(c.quaternion); twin.children[i].scale.copy(c.scale); }); }
  function load(d, quiet) {
    const old = P; D = d; P = d.pieces.map(q => { let p = old.find(o => o.d.id === q.id); const isNew = !p; if (!p) p = { g: new T.Group(), z: TH, lift: { x: quiet || still ? 0 : 1.6, v: 0 }, wx: { x: 0, v: 0 }, wy: { x: 0, v: 0 } }; p.d = q; if (isNew) root.add(p.g); if (p.made !== shape(q)) build(p); return p; });
    old.filter(p => !P.includes(p)).forEach(p => { wipe(p.g); root.remove(p.g); }); if (sel && !byId(sel)) sel = null; if (held && !P.includes(held.p)) held = null; stack(); P.forEach(p => { p.at ||= p.z; }); fresh = true; S.touch();
  }

  /* camera */
  const V = { x: 0, y: .36 }, goal = { x: 0, y: .36 }; let zoom = 1;
  place = () => { const f = Math.tan(cam.fov * Math.PI / 360), D = Math.max((size[0] + 1.2) / (2 * f * cam.aspect), (size[1] + 1.3) / (2 * f)) / zoom + .6, y = Math.max(.015, V.y); cam.position.set(D * Math.sin(y) * Math.sin(V.x), D * Math.cos(y), D * Math.sin(y) * Math.cos(V.x)); cam.lookAt(0, 0, 0); };
  tick = dt => {
    let more = false; const k = 1 - Math.exp(-dt * 9); for (const a of ['x', 'y']) { const q = goal[a] - V[a]; if (Math.abs(q) > .0008) { V[a] += q * k; more = true; } } if (more) place(); let part = false;
    P.forEach(p => { const up = held?.p === p; if (spring(p.lift, up ? .5 : 0, dt, 260, up ? 22 : 17)) part = true; if (p.lift.x < 0) { p.lift.x = 0; if (p.lift.v < -1.2 && !p.quiet) { sound('click'); } p.lift.v *= -.25; } const q = p.z - p.at; if (Math.abs(q) > .001) { p.at += q * k * 1.4; part = true; } if (spring(p.wx, 0, dt, 170, 13)) part = true; if (spring(p.wy, 0, dt, 170, 13)) part = true;
      p.g.position.set(p.d.x, p.d.y, p.at + p.lift.x + .002); p.g.rotation.set(p.wx.x, p.wy.x, p.d.r || 0, 'XYZ'); });
    if (held || turning || pinch) part = true; match(); mark(); return part ? 2 : more ? 1 : 0;
  };

  /* selection frame and its handles */
  const ov = document.createElement('div'); ov.className = 'bd-ov'; ov.innerHTML = '<svg aria-hidden="true"><polygon/></svg><button type="button" class="bd-turn" aria-label="Turn and resize. Drag it."><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 3.5V8h-4.5"/></svg></button><button type="button" class="bd-del" aria-label="Remove this piece"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button><canvas aria-hidden="true"></canvas>'; ov.hidden = false; el.append(ov);
  const poly = ov.querySelector('polygon'), turnB = ov.querySelector('.bd-turn'), delB = ov.querySelector('.bd-del'), pad = ov.querySelector('canvas'), v3 = new T.Vector3();
  let side = 0; const onScreen = (x, y, z) => { v3.set(x, y, z); (side ? twin : root).updateWorldMatrix(true, false); v3.applyMatrix4((side ? twin : root).matrixWorld).project(cam); return [(v3.x / 2 + .5) * el.clientWidth, (.5 - v3.y / 2) * el.clientHeight]; };
  function mark() { const p = sel && byId(sel); ov.classList.toggle('on', !!p); if (!p) return; const g = .16, [a, b, c, d] = p.box, cs = Math.cos(p.d.r || 0), sn = Math.sin(p.d.r || 0), z = p.at + p.h + p.lift.x, q = [[a - g, d + g], [b + g, d + g], [b + g, c - g], [a - g, c - g]].map(([x, y]) => onScreen(p.d.x + x * cs - y * sn, p.d.y + x * sn + y * cs, z)); poly.setAttribute('points', q.map(o => o.map(n => n.toFixed(1)).join()).join(' ')); const inn = ([x, y]) => [Math.max(20, Math.min(el.clientWidth - 20, x)), Math.max(20, Math.min(el.clientHeight - 20, y))], [tx, ty] = inn(q[1]), [dx, dy] = inn(q[0]); turnB.style.transform = `translate(${tx}px,${ty}px)`; delB.style.transform = `translate(${dx}px,${dy}px)`; }

  /* hands */
  const ray = new T.Raycaster(), nd = new T.Vector2(), plane = new T.Plane(new T.Vector3(0, 1, 0), 0), hit = new T.Vector3();
  const aim = e => { const r = cv.getBoundingClientRect(); nd.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(nd, cam); };
  const spot = (e, z) => { aim(e); plane.constant = -z; if (!ray.ray.intersectPlane(plane, hit)) return null; const g = side ? twin : root; return [hit.x - g.position.x, -(hit.z - g.position.z)]; };
  const fingers = new Map(); let pinch = null, tilt = null, stroke = null, turning = null, moved = false;
  function pick(e) { if (fixed) return null; aim(e); for (const [s, g] of [[0, root], [1, twin]]) { if (!g.visible) continue; const list = []; P.forEach((p, i) => { const o = s ? g.children[root.children.indexOf(p.g)] : p.g; o?.children.forEach(m => { m.userData.p = i; list.push(m); }); }); const h = ray.intersectObjects(list, false)[0]; if (h) { side = s; return P[h.object.userData.p]; } } return null; }
  const select = id => { sel = id; mark(); S.wake(); };
  function down(e) {
    if (e.button) return; cv.setPointerCapture?.(e.pointerId); fingers.set(e.pointerId, e);
    if (draw) { side = 0; const s = spot(e, TH); if (s) { if (twin.visible && s[0] > size[0] / 4 + .5) { side = 1; } stroke = [spot(e, TH)]; ink(); } return; }
    if (fingers.size === 2 && sel) { const p = byId(sel), [a, b] = [...fingers.values()]; held = null; pinch = { p, d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), a: Math.atan2(b.clientY - a.clientY, b.clientX - a.clientX), s: p.d.s, r: p.d.r || 0 }; return; }
    const p = pick(e); moved = false; if (p) { const z = p.at + p.h, s = spot(e, z); held = { p, z, dx: p.d.x - s[0], dy: p.d.y - s[1], x: p.d.x, y: p.d.y }; if (sel !== p.d.id) { sel = p.d.id; onPick(p.d.id); } cv.classList.add('grab'); S.wake(); } else { tilt = { x: e.clientX, y: e.clientY, a: goal.x, b: goal.y }; }
  }
  function move(e) {
    if (fingers.has(e.pointerId)) fingers.set(e.pointerId, e);
    if (stroke) { const s = spot(e, TH), l = stroke[stroke.length - 1]; if (s && Math.hypot(s[0] - l[0], s[1] - l[1]) > .04) { stroke.push(s); ink(); } return; }
    if (pinch && fingers.size === 2) { const [a, b] = [...fingers.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), q = Math.atan2(b.clientY - a.clientY, b.clientX - a.clientX); size2(pinch.p, pinch.s * d / pinch.d, pinch.r - (q - pinch.a)); return; }
    if (held) { const s = spot(e, held.z); if (!s) return; let x = s[0] + held.dx, y = s[1] + held.dy; if (!moved && Math.hypot(x - held.x, y - held.y) < .06) return; moved = true; const lim = 5; x = Math.max(-lim, Math.min(lim, x)); y = Math.max(-lim, Math.min(lim, y)); /* settle on the middle when close */ const snap = Math.abs(x) < .09; if (snap && !held.snap) sound('tick'); held.snap = snap; if (snap) x = 0; const p = held.p; p.wy.v += (x - p.d.x) * 5; p.wx.v -= (y - p.d.y) * 5; p.wy.v = Math.max(-5, Math.min(5, p.wy.v)); p.wx.v = Math.max(-5, Math.min(5, p.wx.v)); p.d.x = x; p.d.y = y; S.wake(); return; }
    if (tilt) { if (!moved && Math.hypot(e.clientX - tilt.x, e.clientY - tilt.y) > 5) moved = true; goal.x = Math.max(-1.3, Math.min(1.3, tilt.a - (e.clientX - tilt.x) * .006)); goal.y = Math.max(0, Math.min(1.15, tilt.b - (e.clientY - tilt.y) * .005)); S.wake(); }
  }
  function up(e) {
    fingers.delete(e.pointerId); cv.classList.remove('grab');
    if (stroke) { const s = stroke; stroke = null; ink(); onStroke(s); return; }
    if (pinch) { pinch = null; build2(); done(); return; }
    if (held) { const h = held; held = null; if (moved) { stack(); done(); } S.wake(); return; }
    if (tilt && !moved && e.type === 'pointerup') { sel = null; onPick(null); mark(); S.wake(); } tilt = null;
  }
  const done = () => { P.forEach(p => { for (const k of ['x', 'y', 'r', 's']) if (p.d[k]) p.d[k] = Math.round(p.d[k] * 1000) / 1000; }); onEdit(D); };
  /* while resizing, stretch what is there; recut it properly when you let go */
  function size2(p, s, r) { s = Math.max(.25, Math.min(3.4, s)); const q = Math.round(r / (Math.PI / 12)) * (Math.PI / 12); if (Math.abs(r - q) < .05) r = q; const k = s / (p.cut ||= p.d.s); p.g.scale.set(k, k, 1); const f = s / p.d.s; p.box = p.box.map(n => n * f); p.d.s = s; p.d.r = r; S.wake(); }
  function build2() { P.forEach(p => { if (p.cut) { p.cut = 0; p.g.scale.set(1, 1, 1); build(p); } }); fresh = true; stack(); S.wake(); }
  cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  const hov = e => { if (e.pointerType === 'mouse' && !fingers.size) cv.style.cursor = draw ? 'crosshair' : pick(e) ? 'move' : 'grab'; }; let hq = 0; cv.addEventListener('pointermove', e => { if (!hq) hq = setTimeout(() => { hq = 0; hov(e); }, 120); });
  turnB.addEventListener('pointerdown', e => { const p = byId(sel); if (!p) return; e.preventDefault(); turnB.setPointerCapture(e.pointerId); const s = spot(e, p.at + p.h), x = s[0] - p.d.x, y = s[1] - p.d.y; turning = { p, d: Math.hypot(x, y) || .1, a: Math.atan2(y, x), s: p.d.s, r: p.d.r || 0 }; });
  turnB.addEventListener('pointermove', e => { if (!turning) return; const p = turning.p, s = spot(e, p.at + p.h), x = s[0] - p.d.x, y = s[1] - p.d.y; size2(p, turning.s * Math.hypot(x, y) / turning.d, turning.r + Math.atan2(y, x) - turning.a); });
  const endTurn = () => { if (turning) { turning = null; build2(); done(); sound('click'); } }; turnB.addEventListener('pointerup', endTurn); turnB.addEventListener('pointercancel', endTurn);
  delB.addEventListener('click', () => { const id = sel; if (id) { D.pieces = D.pieces.filter(q => q.id !== id); sel = null; sound('pop'); load(D); onEdit(D); onPick(null); } });
  /* pen */
  function ink() { const w = el.clientWidth, h = el.clientHeight, r = Math.min(2, devicePixelRatio || 1); if (pad.width !== w * r) { pad.width = w * r; pad.height = h * r; } const x = pad.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, w, h); if (!stroke) return; const u = onScreen(0, 0, TH), v = onScreen(1, 0, TH); x.lineWidth = Math.max(2, (v[0] - u[0]) * draw.w); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = draw.color; x.beginPath(); stroke.forEach((p, i) => { const q = onScreen(p[0], p[1], TH); i ? x.lineTo(...q) : x.moveTo(q[0], q[1] + .01); }); if (stroke.length === 1) { const q = onScreen(stroke[0][0], stroke[0][1], TH); x.lineTo(q[0] + .1, q[1]); } x.stroke(); }
  const ro = new ResizeObserver(() => requestAnimationFrame(mark)); ro.observe(el);

  const api = {
    load, select, get picked() { return sel; }, recut: () => { build2(); }, pen: o => { draw = o; cv.style.cursor = o ? 'crosshair' : ''; if (o) { goal.x = 0; goal.y = .02; select(null); } },
    nudge(x, y) { const p = byId(sel); if (p) { p.d.x += x; p.d.y += y; stack(); done(); S.wake(); } }, spin(r, s) { const p = byId(sel); if (p) size2(p, s ?? p.d.s, r ?? p.d.r ?? 0); }, settle() { build2(); done(); },
    view: k => { [goal.x, goal.y] = { top: [0, .02], front: [0, .36], tilt: [-.62, .98] }[k]; if (still) { Object.assign(V, goal); place(); } S.wake(); }, zoom: f => { zoom = Math.max(.8, Math.min(2.2, zoom * f)); place(); S.wake(); },
    snapshot(w, h, n = 16) { const keep = [V.x, V.y, zoom]; V.x = -.12; V.y = .36; zoom = 1; P.forEach(p => { p.lift.x = 0; p.at = p.z; p.g.position.set(p.d.x, p.d.y, p.z + .002); p.g.rotation.set(0, 0, p.d.r || 0); }); match(); const c = S.photo(w, h, n); [V.x, V.y, zoom] = keep; S.size(); return c; },
    dispose() { ro.disconnect(); clearTimeout(hq); Object.values(tex).forEach(t => t.dispose()); S.dispose(); ov.remove(); }
  };
  S.size(); api.ready = S.begin(); onReady?.(api); return api;
}
/* a pen stroke becomes a piece as wide as the pen */
export function strokePiece(strokes, w) { const co = new CL.ClipperOffset(2, 6), o = new CL.Paths(); strokes.forEach(s => co.AddPath(pts(s.length > 1 ? s : [s[0], [s[0][0] + .01, s[0][1]]]), CL.JoinType.jtRound, CL.EndType.etOpenRound)); co.Execute(o, w / 2 * K); const l = clip('ctUnion', o, []), [a, b, c, d] = bounds(l), x = (a + b) / 2, y = (c + d) / 2; return { x, y, paths: l.map(p => p.flatMap(q => [Math.round((q.X - x * K) / 10), Math.round((q.Y - y * K) / 10)])) }; }
/* every part laid where it goes, for flat pictures. Sizes are in millimeters. */
/* patterns are made of the same shapes as everything else */
const cutouts = new Map(), cutout = k => { let s = cutouts.get(k); if (!s) { const q = flatParts({ blank: 'sign', base: 'circle', fill: 'white', pieces: [{ type: 'shape', shape: k, x: 0, y: 0, r: 0, s: 1, fill: 'black', edge: 'none' }] }, { shapes: GXS.shapes, bases: GXS.bases, blanks: GX.blanks, finish: k => FIN[k] || FIN.white }, true); cutouts.set(k, s = { p: new Path2D(q.list[0].d), w: q.w, h: q.h }); } return s; };
setShapes((k, w, h) => { const s = cutout(k), p = new Path2D(); p.addPath(s.p, new DOMMatrix([w / s.w, 0, 0, h / s.h, -w / 2, -h / 2])); return p; }, k => { const s = cutout(k); return s.w / s.h; });
export function flatParts(d, lib, bare) {
  const b = lib.blanks[d.blank], k = (d.mm || b.mm) / SPAN, F = id => lib.finish(id), feet = [], list = [];
  for (const p of d.pieces) { const l = outline(p, lib); if (!l.length) continue; const e = p.edge && p.edge !== 'none' ? edgeOf(l) : null; if (e) list.push([turnTo(e, p), F(p.edge)]); list.push([turnTo(l, p), F(p.fill)]); feet.push(turnTo(e || l, p)); }
  if (!bare) list.unshift([baseOf(d, lib, feet).l, F(d.fill)]); const [x0, x1, y0, y1] = bounds(list.flatMap(q => q[0])), n = v => +v.toFixed(2);
  return { w: n((x1 - x0) * k), h: n((y1 - y0) * k), list: list.map(([l, f]) => ({ f, d: l.map(o => 'M' + o.map(q => `${n((q.X / K - x0) * k)} ${n((y1 - q.Y / K) * k)}`).join('L') + 'Z').join('') })) };
}
