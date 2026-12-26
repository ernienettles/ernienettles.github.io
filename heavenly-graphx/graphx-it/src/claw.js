import * as T from 'three';
import { TessellateModifier } from 'three/examples/jsm/modifiers/TessellateModifier.js';

/* The three claws, shaped after stills from videos of the real ones. Everything is measured with the long side 10.35 wide.
   The front of the plate faces +z at z = 0. Both sides of a clip are the same part, the back one turned around.
   deep: from the plate to the pin. curl: how round the bottom edge is. strip: how far in the teeth split.
   teeth: how many on each side, all the same size. root and tip: how wide a tooth is there, as a share of the space each one gets.
   tab: [wide at the bottom, wide at the top, tall, how far it tips out]. tilt: how much each side leans out, so the clip is wider at the teeth than at the pin.
   pegs: the little points inside that hold on to hair */
const LONG = { W: 10.35, flat: 1.72, top: 1.62, corner: .42, hole: [7.1, 1.5] };
export const CLAWS = {
  in4: { ...LONG, deep: 1.12, curl: .3, teeth: 7, root: .42, tip: .29, strip: .5, tab: [3.6, 4.05, 1.95, .95], tilt: .15, pegs: 8 },
  in5: { ...LONG, deep: .9, curl: .24, teeth: 8, root: .38, tip: .27, strip: .4, tab: [2.9, 3.4, 2.05, .9], tilt: .13, pegs: 12 },
  in2: { W: 10.35, flat: 2.72, top: 2.7, corner: .6, hole: [6.4, 2.1], deep: 1.3, curl: .7, teeth: 4, root: .45, tip: .33, strip: .85, tab: [4.1, 4.35, 3.1, .95], tilt: .29, pegs: 4 }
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
/* cuts every triangle along level lines, so a fold bends in even rows and comes out smooth */
function rows(g, levels) {
  let P = [...g.attributes.position.array], N = [...g.attributes.normal.array];
  for (const L of levels) {
    const p = [], n = [], put = v => { p.push(v[0], v[1], v[2]); n.push(v[3], v[4], v[5]); };
    for (let i = 0; i < P.length; i += 9) {
      const t = [0, 3, 6].map(k => [P[i + k], P[i + k + 1], P[i + k + 2], N[i + k], N[i + k + 1], N[i + k + 2]]);
      if (!t.some(v => v[1] > L + 1e-5) || !t.some(v => v[1] < L - 1e-5)) { t.forEach(put); continue; }
      const over = [], under = [];
      t.forEach((a, k) => { const b = t[(k + 1) % 3], da = a[1] - L, db = b[1] - L; if (da > -1e-5) over.push(a); if (da < 1e-5) under.push(a); if ((da > 1e-5 && db < -1e-5) || (da < -1e-5 && db > 1e-5)) { const m = a.map((v, q) => v + (b[q] - v) * da / (da - db)); m[1] = L; over.push(m); under.push(m); } });
      for (const f of [over, under]) for (let k = 1; k + 1 < f.length; k++) { put(f[0]); put(f[k]); put(f[k + 1]); }
    }
    P = p; N = n;
  }
  const out = new T.BufferGeometry(); out.setAttribute('position', new T.Float32BufferAttribute(P, 3)); out.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); return out;
}
/* a flat outline given some thickness, then folded: put(x, y, depth) says where each point goes */
function fold(shape, put, thick = THICK, bevel = .06, levels = []) {
  let g = new T.ExtrudeGeometry(shape, { depth: thick - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 8 }); g.deleteAttribute('uv'); g.translate(0, 0, bevel - thick); if (g.index) g = g.toNonIndexed(); g = rows(g, levels); g = fine.modify(g);
  const P = g.attributes.position, N = g.attributes.normal, E = .004, a = new T.Vector3(), X = new T.Vector3(), Y = new T.Vector3(), Z = new T.Vector3(), n = new T.Vector3(), uv = new Float32Array(P.count * 2);
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i); a.set(...put(x, y, z)); X.set(...put(x + E, y, z)).sub(a).normalize(); Y.set(...put(x, y + E, z)).sub(a).normalize(); Z.crossVectors(X, Y).normalize();
    n.set(0, 0, 0).addScaledVector(X, N.getX(i)).addScaledVector(Y, N.getY(i)).addScaledVector(Z, N.getZ(i)).normalize(); P.setXYZ(i, a.x, a.y, a.z); N.setXYZ(i, n.x, n.y, n.z); uv[i * 2] = x / 7 + .5; uv[i * 2 + 1] = y / 3.5 + .5;
  }
  g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.computeBoundingBox(); g.computeBoundingSphere(); return g;
}
const mixOf = (a, b, t) => a + (b - a) * t;

/* the plate and its teeth, laid out flat. Every tooth is the same. The first sits flush with one end, so the same part turned around fills the gaps and ends flush at the other. */
function plate(c) {
  const s = new T.Shape(), w = c.W / 2, r = c.corner, top = c.top + .2, p = c.W / (c.teeth - .5 + c.root), root = p * c.root / 2, t = p * c.tip / 2, g = p * (1 - c.root) / 2, S0 = -c.flat - c.slot, S1 = -c.flat - c.long, x = i => -w + root + i * p;
  const gap = (m, a, b) => { for (let k = a; k <= b; k++) { const q = Math.PI * k / 12; s.lineTo(m + g * Math.cos(q), S0 - g + g * Math.sin(q)); } };
  s.moveTo(-w + r, top); s.lineTo(w - r, top); s.quadraticCurveTo(w, top, w, top - r); s.lineTo(w, S0 + .12); s.quadraticCurveTo(w, S0, w - .12, S0);
  for (let i = c.teeth - 1; i >= 0; i--) {
    const m = x(i), side = k => { for (let n = 1; n <= 8; n++) { const q = (k > 0 ? n : 8 - n) / 8; s.lineTo(m + k * mixOf(root, t, q), mixOf(S0 - g, S1 + t, q)); } };
    /* a round gap, down one side of the tooth, around the tip and back up */
    gap(m + p / 2, i < c.teeth - 1 ? 1 : 6, 12); side(1); for (let k = 1; k < 10; k++) { const a = Math.PI * k / 10; s.lineTo(m + t * Math.cos(a), S1 + t - t * Math.sin(a)); } s.lineTo(m - t, S1 + t); side(-1);
  }
  s.lineTo(-w, top - r); s.quadraticCurveTo(-w, top, -w + r, top);
  const [hw, hh] = c.hole, h = new T.Path(), R = .25, a = hw / 2, b = hh / 2; h.moveTo(-a + R, -b); h.lineTo(a - R, -b); h.quadraticCurveTo(a, -b, a, -b + R); h.lineTo(a, b - R); h.quadraticCurveTo(a, b, a - R, b); h.lineTo(-a + R, b); h.quadraticCurveTo(-a, b, -a, b - R); h.lineTo(-a, -b + R); h.quadraticCurveTo(-a, -b, -a + R, -b); s.holes.push(h);
  return s;
}
function tabShape([a, b, tall]) { const s = new T.Shape(), r = .22, low = -.35; s.moveTo(-a / 2, low); s.lineTo(a / 2, low); s.lineTo(a / 2, .1); s.bezierCurveTo(a / 2, tall * .5, b / 2 - .04, tall * .7, b / 2, tall - r); s.quadraticCurveTo(b / 2, tall, b / 2 - r, tall); s.lineTo(-b / 2 + r, tall); s.quadraticCurveTo(-b / 2, tall, -b / 2, tall - r); s.bezierCurveTo(-b / 2 + .04, tall * .7, -a / 2, tall * .5, -a / 2, .1); s.closePath(); return s; }

export function clawParts(len, plateSize) {
  /* taller or shorter wood gets a taller or shorter claw */
  const base = CLAWS[len] || CLAWS.in4, more = (plateSize.h - (len === 'in2' ? 5.1 : 3.1)) / 2, c = { ...base, flat: base.flat + more, top: base.top + more, hole: [base.hole[0], Math.max(.7, base.hole[1] + more)] }, A = archOf(plateSize);
  /* the teeth reach nearly all the way across, level with the other side's */
  c.turn = Math.PI / 2 + c.tilt; const drop = 2 * (c.deep + (c.flat + c.curl + c.top - .3) * Math.sin(c.tilt)), arc = c.curl * c.turn, far = c.curl * (1 - Math.cos(c.turn));
  c.slot = c.curl * Math.acos(Math.max(-1, 1 - Math.min(c.strip, c.curl) / c.curl)) + Math.max(0, c.strip - c.curl); c.long = arc + (drop - c.strip - .1 - far) / Math.sin(c.turn);
  /* flat, then rolled under at the bottom */
  const body = (x, s, n) => {
    let y = s, z = n; const low = -c.flat - s;
    if (low > 0) { const a = Math.min(low / c.curl, c.turn), more = Math.max(0, low - c.curl * c.turn), S = Math.sin(a), C = Math.cos(a); y = -c.flat - c.curl * S - more * C - n * S; z = -c.curl * (1 - C) - more * S + n * C; }
    const [X, Y] = A.at(x, y); return [X, Y, z];
  };
  const [, , tall, lean] = c.tab, bendy = Math.min(1.1, tall * .6), tab = (x, v, n) => { const a = v <= 0 ? 0 : lean * Math.min(1, v / bendy), R = bendy / lean, more = Math.max(0, v - bendy), y = v <= 0 ? v : R * Math.sin(a) + more * Math.cos(a), z = v <= 0 ? 0 : R * (1 - Math.cos(a)) + more * Math.sin(a), [X, Y] = A.at(x, c.top + .12 + y - n * Math.sin(a)); return [X, Y, z - .015 + n * Math.cos(a)]; };
  const pin = A.at(0, c.top - .3)[1], lug = off => { const s = new T.Shape(), R = .27; s.moveTo(.13, R); s.lineTo(c.deep, R); s.absarc(c.deep, 0, R, Math.PI / 2, -Math.PI / 2, true); s.lineTo(.13, -R); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: .16, bevelEnabled: true, bevelThickness: .04, bevelSize: .03, bevelOffset: -.03, bevelSegments: 2, curveSegments: 14 }); g.translate(0, 0, -.08); g.rotateY(Math.PI / 2); g.translate(off, pin, 0); return g; };
  const bend = Array.from({ length: 11 }, (_, i) => -c.flat - arc * i / 10), shell = fold(plate(c), body, THICK, .06, bend), wing = fold(tabShape(c.tab), tab, .17, .05, Array.from({ length: 9 }, (_, i) => bendy * i / 8)), high = wing.boundingBox.max.y;
  /* the lowest point once it leans, so it sits right on the table */
  const tilt = c.tilt, P = shell.attributes.position; let low = 0; for (let i = 0; i < P.count; i++) low = Math.min(low, P.getY(i) * Math.cos(tilt) + P.getZ(i) * Math.sin(tilt));
  const peg = i => { const g = new T.ConeGeometry(.13, .5, 8); g.rotateX(-Math.PI / 2); g.translate(...body((i - (c.pegs - 1) / 2) * c.hole[0] * .92 / (c.pegs - 1), -c.flat + .24, -THICK - .2)); return g; };
  return { shell, wing, lugs: x => [lug(x), lug(-x), ...Array.from({ length: c.pegs }, (_, i) => peg(i))], pin, deep: c.deep, tilt, low, high };
}
