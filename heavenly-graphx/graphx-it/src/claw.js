import * as T from 'three';
import { TessellateModifier } from 'three/examples/jsm/modifiers/TessellateModifier.js';

/* The three claws, shaped after the real ones. Everything is measured with the long side 10.35 wide.
   The front of the plate faces +z at z = 0. Both sides of a clip are the same part, turned around.
   deep: from the plate to the middle. curl: how round the bottom edge is. slot: where the teeth split, measured down from the flat part.
   gap: how wide the split starts. lean: how far the teeth slant. tab: [wide at the bottom, wide at the top, tall, how far it tips out].
   tilt: how much each side leans out, so the two sit closer at the hinge than at the teeth */
const LONG = { W: 10.35, flat: 1.72, top: 1.62, deep: 1.45, curl: 1.2, turn: 1.25, reach: .82, corner: .42, hole: [7.1, 1.5] };
export const CLAWS = {
  in4: { ...LONG, pitch: 1.15, slot: 1, gap: .22, lean: .12, tab: [3.5, 4.2, 1.95, .72] },
  in5: { ...LONG, deep: 1.1, curl: .5, turn: 1.65, reach: 1.8, pitch: 1.33, slot: .75, gap: .46, lean: 0, tab: [2.9, 3.4, 2.05, .8], tilt: .085 },
  in2: { W: 10.35, flat: 2.72, top: 2.7, deep: 2.35, curl: 1.7, turn: 1.25, reach: 1.48, corner: .75, hole: [6.4, 2.1], pitch: 1.72, slot: .3, gap: .34, lean: .75, tab: [4.1, 4.7, 3.5, .26] }
};
const THICK = .2;

/* The long claws, and the wood on them, are gently arched. The teeth side curves in by `dip`, and the tab side curves out by `rise`, always less,
   so the wood is a little shorter in the middle than at the ends. `out` is how far the two ends bulge. With none of them it is a plain rectangle.
   at: where a point on the flat piece ends up. along: the same for lettering, which follows the arch without being squeezed. mid: the wood's height in the middle. */
export const archOf = q => {
  const { w, h, dip = 0, rise = 0, out = 0 } = q, c = -rise / 2, half = w / 2, up = x => 1 - (x / half) ** 2, mean = (dip + rise) / 2;
  if (!dip && !rise && !out) return { at: (x, y) => [x, y], along: (x, y) => [x, y], turn: () => 0, w, h, mid: h, flat: true };
  return { at: (x, y) => { const t = Math.max(0, Math.min(1, y / h + .5)); return [x * (1 + out * 4 * t * (1 - t)), y + (dip + (rise - dip) * t) * up(x) + c]; }, along: (x, y) => [x, y + mean * up(x) + c], turn: x => Math.atan(-2 * mean * x / half / half), w: w * (1 + out), h: h + rise, mid: h - dip + rise };
};

const fine = new TessellateModifier(.45, 22);
/* a flat outline given some thickness, then folded: put(x, y, depth) says where each point goes */
function fold(shape, put, thick = THICK, bevel = .06) {
  let g = new T.ExtrudeGeometry(shape, { depth: thick - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 8 }); g.deleteAttribute('uv'); g.translate(0, 0, bevel - thick); g = fine.modify(g);
  const P = g.attributes.position, N = g.attributes.normal, E = .004, a = new T.Vector3(), X = new T.Vector3(), Y = new T.Vector3(), Z = new T.Vector3(), n = new T.Vector3(), uv = new Float32Array(P.count * 2);
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i); a.set(...put(x, y, z)); X.set(...put(x + E, y, z)).sub(a).normalize(); Y.set(...put(x, y + E, z)).sub(a).normalize(); Z.crossVectors(X, Y).normalize();
    n.set(0, 0, 0).addScaledVector(X, N.getX(i)).addScaledVector(Y, N.getY(i)).addScaledVector(Z, N.getZ(i)).normalize(); P.setXYZ(i, a.x, a.y, a.z); N.setXYZ(i, n.x, n.y, n.z); uv[i * 2] = x / 7 + .5; uv[i * 2 + 1] = y / 3.5 + .5;
  }
  g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.computeBoundingBox(); g.computeBoundingSphere(); return g;
}
const mixOf = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);

/* the plate and its teeth, laid out flat. Tips sit a quarter step off center, so a turned-around copy passes exactly between them. */
function plate(c) {
  const s = new T.Shape(), w = c.W / 2, r = c.corner, top = c.top + .2, S0 = -c.flat - c.slot, S1 = -c.flat - c.curl * c.turn - c.reach, p = c.pitch, tip = p * .15, L = c.lean;
  const at = []; for (let i = -20; i < 20; i++) { const x = p * (i + .25); if (Math.abs(x) + tip < w - .3) at.push(x); }
  const half = q => mixOf(c.gap / 2, p / 2 - tip, q ** 1.05), y = q => mixOf(S0, S1, q), mid = (x, q) => x - L * (1 - q), n = 12, last = at.length - 1;
  s.moveTo(-w + r, top); s.lineTo(w - r, top); s.quadraticCurveTo(w, top, w, top - r); s.lineTo(w, S0 + .2);
  for (let i = last; i >= 0; i--) {
    /* down the right side of this tooth, around the tip, and back up its left side */
    for (let k = i === last ? 1 : 0; k <= n; k++) { const q = k / n * .95; s.lineTo(i === last ? mixOf(w, at[i] + tip, ease(q)) : mid(at[i], q) + p / 2 - half(q), y(q)); }
    s.quadraticCurveTo(at[i] + tip, S1, at[i], S1); s.quadraticCurveTo(at[i] - tip, S1, i ? mid(at[i], .95) - p / 2 + half(.95) : mixOf(-w, at[i] - tip, ease(.95)), y(.95));
    for (let k = n - 1; k >= (i ? 0 : 1); k--) { const q = k / n * .95; s.lineTo(i ? mid(at[i], q) - p / 2 + half(q) : mixOf(-w, at[i] - tip, ease(q)), y(q)); }
    if (i) { const x = mid(at[i], 0) - p / 2, g = c.gap / 2; for (let k = 1; k < 6; k++) { const a = Math.PI * k / 6; s.lineTo(x + g * Math.cos(a), S0 + g * Math.sin(a)); } }
  }
  s.lineTo(-w, S0 + .2); s.lineTo(-w, top - r); s.quadraticCurveTo(-w, top, -w + r, top);
  const [hw, hh] = c.hole, h = new T.Path(), R = .25, a = hw / 2, b = hh / 2; h.moveTo(-a + R, -b); h.lineTo(a - R, -b); h.quadraticCurveTo(a, -b, a, -b + R); h.lineTo(a, b - R); h.quadraticCurveTo(a, b, a - R, b); h.lineTo(-a + R, b); h.quadraticCurveTo(-a, b, -a, b - R); h.lineTo(-a, -b + R); h.quadraticCurveTo(-a, -b, -a + R, -b); s.holes.push(h);
  return s;
}
function tabShape([a, b, tall]) { const s = new T.Shape(), r = .22, low = -.35; s.moveTo(-a / 2, low); s.lineTo(a / 2, low); s.lineTo(a / 2, .1); s.bezierCurveTo(a / 2, tall * .5, b / 2 - .04, tall * .7, b / 2, tall - r); s.quadraticCurveTo(b / 2, tall, b / 2 - r, tall); s.lineTo(-b / 2 + r, tall); s.quadraticCurveTo(-b / 2, tall, -b / 2, tall - r); s.bezierCurveTo(-b / 2 + .04, tall * .7, -a / 2, tall * .5, -a / 2, .1); s.closePath(); return s; }

export function clawParts(len, plateSize) {
  /* taller or shorter wood gets a taller or shorter claw */
  const base = CLAWS[len] || CLAWS.in4, more = (plateSize.h - (len === 'in2' ? 5.1 : 3.1)) / 2, c = { ...base, flat: base.flat + more, top: base.top + more, hole: [base.hole[0], Math.max(.7, base.hole[1] + more)] }, A = archOf(plateSize);
  /* flat, then rolled under at the bottom */
  const body = (x, s, n) => {
    let y = s, z = n; const low = -c.flat - s;
    if (low > 0) { const a = Math.min(low / c.curl, c.turn), more = Math.max(0, low - c.curl * c.turn), S = Math.sin(a), C = Math.cos(a); y = -c.flat - c.curl * S - more * C - n * S; z = -c.curl * (1 - C) - more * S + n * C; }
    const [X, Y] = A.at(x, y); return [X, Y, z];
  };
  const [, , tall, lean] = c.tab, bendy = Math.min(1.1, tall * .6), tab = (x, v, n) => { const a = v <= 0 ? 0 : lean * Math.min(1, v / bendy), R = bendy / lean, more = Math.max(0, v - bendy), y = v <= 0 ? v : R * Math.sin(a) + more * Math.cos(a), z = v <= 0 ? 0 : R * (1 - Math.cos(a)) + more * Math.sin(a), [X, Y] = A.at(x, c.top + .12 + y - n * Math.sin(a)); return [X, Y, z - .015 + n * Math.cos(a)]; };
  const pin = A.at(0, c.top - .3)[1], lug = off => { const s = new T.Shape(), R = .27; s.moveTo(.13, R); s.lineTo(c.deep, R); s.absarc(c.deep, 0, R, Math.PI / 2, -Math.PI / 2, true); s.lineTo(.13, -R); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: .16, bevelEnabled: true, bevelThickness: .04, bevelSize: .03, bevelOffset: -.03, bevelSegments: 2, curveSegments: 14 }); g.translate(0, 0, -.08); g.rotateY(Math.PI / 2); g.translate(off, pin, 0); return g; };
  const shell = fold(plate(c), body), wing = fold(tabShape(c.tab), tab, .17, .05), low = shell.boundingBox.min.y, high = wing.boundingBox.max.y;
  const tilt = c.tilt || 0; return { shell, wing, lugs: x => [lug(x), lug(-x)], pin, deep: c.deep, tilt, low: low * Math.cos(tilt) + shell.boundingBox.min.z * Math.sin(tilt), high };
}
