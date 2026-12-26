import * as T from 'three';
import { createStage, spring, QUIET } from './stage.js';

/* The Wax Melt Bar: a clear clamshell with six wells, a pitcher that pours, wax that sets. */
const PX = 1.72, TOP = 1.06, FULL = .9;
const spot = i => new T.Vector3((i % 3 - 1) * PX, 0, ((i / 3 | 0) - .5) * PX);
const rrect = (w, h, r, S = T.Shape) => { const s = new S(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };
/* a rounded block whose sides lean out, like a molded cube */
function block(w, h, r, lean = .9, bev = .1) {
  const g = new T.ExtrudeGeometry(rrect(w, w, r), { depth: h - bev * 2, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: 7, curveSegments: 12 }); g.rotateX(-Math.PI / 2); g.translate(0, bev, 0);
  const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const k = lean + (1 - lean) * P.getY(i) / h; P.setX(i, P.getX(i) * k); P.setZ(i, P.getZ(i) * k); } return g;
}
/* the open cup that forms one well */
function well(w, h, r, lean = .9) {
  const ring = (k, y, s = w) => rrect(s * k, s * k, r * k).getPoints(10).map(p => [p.x, y, p.y]), rows = [ring(1, h), ring(.97, h * .7), ring(lean + .02, .12), ring(lean - .03, .03), ring(lean - .12, 0), ring(1, 0).map(() => [0, 0, 0])], pos = [], idx = [], m = rows[0].length;
  rows.forEach(q => q.forEach(p => pos.push(...p))); for (let a = 0; a < rows.length - 1; a++) for (let i = 0; i < m - 1; i++) { const o = a * m + i; idx.push(o, o + m, o + 1, o + 1, o + m, o + m + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const NOISE = `
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.);}`;
function waxMaterial() {
  const u = { uA: { value: new T.Color('#fff') }, uB: { value: new T.Color('#fff') }, uMix: { value: 0 }, uTwist: { value: 0 }, uHeat: { value: 0 }, uRip: { value: 0 }, uTime: { value: 0 }, uSeed: { value: 0 } };
  const m = new T.MeshStandardMaterial({ roughness: .5 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;vO=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec3 vO;uniform vec3 uA,uB;uniform float uMix,uTwist,uHeat,uRip,uTime,uSeed;' + NOISE)
      .replace('#include <color_fragment>', `
        vec2 c=vW.xz;float rr=length(c),an=uTwist*(2.6-rr*1.9);c=mat2(cos(an),-sin(an),sin(an),cos(an))*c;
        vec3 q=vec3(c.x*1.5,vW.y*.55,c.y*1.5)+uSeed;float w=fbm(q+1.6*vec3(fbm(q+4.),0.,fbm(q*1.2+9.)));
        float lim=mix(.86,.5,uMix*2.);float k=uMix<=0.?0.:smoothstep(lim-.045,lim+.045,w+.12*(w-.5));
        vec3 wax=mix(uA,uB,k);wax*=1.+.05*(fbm(vW*7.+uSeed)-.5)*(1.-uHeat);wax=mix(wax,wax*wax*1.04,uHeat*.45);diffuseColor.rgb=wax;`)
      .replace('#include <normal_fragment_maps>', `
        if(vO.y>.6){float d=length(vW.xz);float a=uRip*.32*sin(d*19.-uTime*17.)*exp(-d*1.6);vec2 g=d>.001?vW.xz/d*a:vec2(0.);normal=normalize(normal+(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}
        else normal=normalize(normal+.05*(1.-uHeat)*(vec3(n3(vW*9.),n3(vW*9.+5.),n3(vW*9.+9.))-.5));`);
  };
  m.userData.u = u; return m;
}
const enamel = () => new T.MeshStandardMaterial({ color: '#FFFBF6', roughness: .16, side: T.DoubleSide });

export function createWaxBar(el, { stage: bg = '#E9EEE8', label, onReady, sound = () => {}, tops = {} }) {
  const still = QUIET(), speed = still ? 6 : 1; let tick = () => false, place = () => {};
  const S = createStage(el, { bg, fov: 26, reach: 7.5, key: [-6, 11, 4], tick: d => tick(d), place: () => place() }), { scene, cam } = S;
  const plastic = new T.MeshStandardMaterial({ color: '#F2F7F6', transparent: true, opacity: .13, roughness: .05, envMapIntensity: 2.4, side: T.DoubleSide, depthWrite: false });
  const rimMat = plastic.clone(); rimMat.opacity = .24;
  const mesh = (g, m, p, soft) => { const x = new T.Mesh(g, m); x.receiveShadow = !soft; if (soft) S.soft.add(x); else x.castShadow = true; p.add(x); return x; };
  const root = new T.Group(); scene.add(root);
  const wellG = well(1.5, TOP, .26);
  const plate = holes => { const s = rrect(5.56, 3.84, .34); if (holes) for (let i = 0; i < 6; i++) { const p = spot(i), h = new T.Path(), q = rrect(1.5, 1.5, .26).getPoints(8); q.reverse().forEach((k, j) => j ? h.lineTo(k.x + p.x, k.y - p.z) : h.moveTo(k.x + p.x, k.y - p.z)); s.holes.push(h); } const g = new T.ExtrudeGeometry(s, { depth: .03, bevelEnabled: true, bevelThickness: .015, bevelSize: .015, bevelSegments: 3, curveSegments: 16 }); g.rotateX(-Math.PI / 2); return g; };
  for (let i = 0; i < 6; i++) mesh(wellG, plastic, root, true).position.copy(spot(i));
  mesh(plate(true), rimMat, root, true).position.y = TOP - .01;
  /* the brown sleeve with a window. The tray slides into it when the box is finished. */
  const lid = new T.Group(); root.add(lid); const kraft = new T.MeshStandardMaterial({ color: '#C39A6C', roughness: .92, side: T.DoubleSide }), SW = 5.8, SD = 4.06, SH = TOP + .1;
  { const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 512; x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 2600; i++) { x.fillStyle = i % 2 ? 'rgba(80,50,25,.1)' : 'rgba(255,255,255,.3)'; x.fillRect(i * 7919 % 512, i * 6101 % 509, 2 + i % 11, 1); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(.25, .25); kraft.map = t;
    const top = rrect(SW, SD, .03), win = new T.Path(), pts = rrect(4.3, 2.55, .42).getPoints(10).reverse(); pts.forEach((q, i) => i ? win.lineTo(q.x, q.y) : win.moveTo(q.x, q.y)); top.holes.push(win); const g = new T.ExtrudeGeometry(top, { depth: .035, bevelEnabled: false }); g.rotateX(-Math.PI / 2); mesh(g, kraft, lid).position.y = SH;
    for (const s of [-1, 1]) mesh(new T.BoxGeometry(SW, SH, .035), kraft, lid).position.set(0, SH / 2, s * SD / 2); const film = mesh(new T.PlaneGeometry(4.4, 2.65), plastic, lid, true); film.rotation.x = -Math.PI / 2; film.position.y = SH - .01; }
  const tag = document.createElement('canvas'); tag.width = 1240; tag.height = 760; const tagT = new T.CanvasTexture(tag); tagT.colorSpace = T.SRGBColorSpace; tagT.anisotropy = 8;
  const sticker = new T.Mesh(new T.PlaneGeometry(2.3, 1.41), new T.MeshStandardMaterial({ map: tagT, roughness: .8 })); sticker.rotation.x = -Math.PI / 2; sticker.position.set(0, SH + .045, 1.2); S.soft.add(sticker); sticker.receiveShadow = true; lid.add(sticker);
  const OPEN = 9.5, hinge = { x: OPEN, v: 0 }; let shut = false, click = false; lid.position.x = OPEN; lid.visible = false;

  /* cubes */
  const cubeG = block(1.4, FULL, .22), cubes = [...Array(6)].map((_, i) => {
    const g = new T.Group(), m = waxMaterial(), c = mesh(cubeG, m, g); m.userData.u.uSeed.value = i * 3.7; g.position.copy(spot(i)); g.position.y = .06; g.visible = false; root.add(g);
    const tops = new T.Group(); g.add(tops); return { g, c, m, u: m.userData.u, tops, level: 0, mix: 0, heat: 0, rip: 0, grow: 0, mixTo: 0, lift: { x: 0, v: 0 }, fly: -1, bits: [] };
  });
  /* pitcher */
  const jug = new T.Group(), body = new T.Group(); jug.add(body); scene.add(jug);
  { const g = new T.LatheGeometry([[0, 0], [.62, 0], [.7, .06], [.72, .2], [.68, 1.25], [.66, 1.62], [.7, 1.68]].map(p => new T.Vector2(...p)), 72), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, -x), k = Math.exp(-a * a * 9) * Math.max(0, (y - 1.05) / .63) ** 1.6; P.setX(i, x - k * .42); P.setZ(i, z * (1 - k * .35)); P.setY(i, y + k * .1); } g.computeVertexNormals(); mesh(g, enamel(), body);
    const c = new T.CatmullRomCurve3([[.66, 1.45, 0], [1.05, 1.5, 0], [1.25, 1.1, 0], [1.1, .6, 0], [.7, .42, 0]].map(p => new T.Vector3(...p))); mesh(new T.TubeGeometry(c, 40, .075, 10), enamel(), body); }
  const melt = new T.MeshStandardMaterial({ color: '#fff', roughness: .1 }), pool = mesh(new T.CircleGeometry(.655, 48), melt, body); pool.rotation.x = -Math.PI / 2; pool.position.y = 1.36; pool.castShadow = false;
  const stream = mesh(new T.CylinderGeometry(1, .72, 1, 18, 1), melt, scene); stream.visible = false;
  const LIP = new T.Vector3(-1.1, 1.72, 0), REST = new T.Vector3(5.6, .0, 1.4), jp = REST.clone(), lip = new T.Vector3(); let tilt = 0;

  /* toppings */
  const leafG = (() => { const g = new T.SphereGeometry(.12, 10, 8); g.scale(1, .16, .55); const P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setY(i, P.getY(i) + P.getX(i) ** 2 * 2.2); g.computeVertexNormals(); return g; })();
  const budG = new T.SphereGeometry(.045, 10, 8); budG.scale(1.5, .8, .8);
  const flakeG = new T.CylinderGeometry(.032, .032, .006, 6);
  const TOPS = { petals: [leafG, () => new T.MeshStandardMaterial({ roughness: .85, side: T.DoubleSide }), 15, ['#D98C93', '#E7B2AE', '#C2707C', '#F0D3C8'], 1], lavender: [budG, () => new T.MeshStandardMaterial({ roughness: .9 }), 34, ['#8C76A8', '#A48FC0', '#6F5C8D', '#9AA37C'], 1], shimmer: [flakeG, () => new T.MeshStandardMaterial({ metalness: 1, roughness: .22 }), 90, ['#E5BE6A', '#F2DCA0', '#D9A548'], .8] };
  const M4 = new T.Matrix4(), Q = new T.Quaternion(), V = new T.Vector3(), Sc = new T.Vector3(), Eu = new T.Euler();
  /* one she added: it falls like one of these three, in her own color */
  const topOf = kind => { const t = tops[kind], b = TOPS[t ? t[2] : kind]; if (!t || !b) return b; const c = new T.Color(t[1]), w = new T.Color('#fff'), k = new T.Color('#000'); return [b[0], b[1], b[2], [t[1], c.clone().lerp(w, .3), c.clone().lerp(k, .16), c.clone().lerp(w, .12)], b[4]]; };
  function sprinkle(c, kind, quick) {
    const look = topOf(kind); clearTops(c); if (!look) return; const [g, mk, n, cols, sc] = look, m = new T.InstancedMesh(g, mk(), n); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; c.tops.add(m); c.bits = [];
    for (let i = 0; i < n; i++) { const r = Math.sqrt(Math.random()) * .54, a = Math.random() * 6.283; c.bits.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, y: quick ? 0 : 1.7 + Math.random() * 1.1 + i / n * 1.3, v: 0, rx: (Math.random() - .5) * .5, ry: Math.random() * 6.3, rz: (Math.random() - .5) * .5, s: sc * (.75 + Math.random() * .5), b: 0 }); m.setColorAt(i, new T.Color(cols[i % cols.length])); }
    c.inst = m; bits(c, 0);
  }
  function clearTops(c) { c.inst?.material.dispose(); c.inst?.dispose(); c.tops.clear(); c.inst = null; c.bits = []; }
  function bits(c, dt) {
    if (!c.inst) return false; let more = false; const y0 = FULL + .012;
    c.bits.forEach((b, i) => { if (b.y > 0 || b.v > 0) { more = true; b.v -= 15 * dt; b.y += b.v * dt; b.ry += dt * 5; if (b.y <= 0) { b.y = 0; if (b.b++ < 2 && b.v < -1) b.v *= -.28; else b.v = 0; } } const f = Math.min(1, b.y); M4.compose(V.set(b.x, y0 + b.y, b.z), Q.setFromEuler(Eu.set(b.rx * (1 + f * 5), b.ry, b.rz * (1 + f * 5))), Sc.setScalar(b.s)); c.inst.setMatrixAt(i, M4); }); c.inst.instanceMatrix.needsUpdate = true; return more;
  }

  /* pouring queue */
  const queue = []; let job = null, idle = 0, hover = -1; const col = new T.Color();
  function start(j) { const c = cubes[j.i]; job = { ...j, t: 0, phase: 'go', c, second: c.level > .5 }; col.set(j.color); if (!job.second) { c.u.uA.value.copy(col); c.u.uMix.value = 0; c.mix = 0; c.u.uTwist.value = 0; } else { if (c.mix > .02) c.u.uA.value.lerp(c.u.uB.value, .5); c.u.uB.value.copy(col); c.mix = 0; c.u.uTwist.value = 0; clearTops(c); } melt.color.copy(col).multiply(col).lerp(col, .55); }
  function pouring(dt) {
    const rush = (1 + Math.min(queue.length, 5) * .3) * speed; dt *= rush;
    if (!job && queue.length) start(queue.shift());
    const goal = new T.Vector3(), c = job?.c; let to = 0;
    if (job) { idle = 0; const s = spot(job.i); goal.set(s.x + 1.72, 1.55, s.z); to = job.phase === 'pour' ? 1.02 : job.phase === 'go' ? .55 : .3; } else { idle += dt; goal.copy(idle > .35 ? REST : jp); }
    const k = 1 - Math.exp(-dt * (job ? 9 : 4.5)); jp.lerp(goal, k); const arc = job ? 0 : Math.max(0, Math.sin(Math.min(1, idle) * Math.PI) * .02); jug.position.copy(jp); jug.position.y += arc; tilt += (to - tilt) * (1 - Math.exp(-dt * 11)); body.rotation.z = tilt; pool.rotation.y = 0;
    let more = jp.distanceTo(goal) > .012 || Math.abs(to - tilt) > .004;
    if (job) {
      more = true; job.t += dt; jug.updateMatrixWorld(true); lip.copy(LIP); body.localToWorld(lip); const surf = .06 + Math.max(.03, c.level * FULL), dur = job.second ? .7 : 1.05;
      if (job.phase === 'go' && Math.hypot(jp.x - goal.x, jp.z - goal.z) < .07) { job.phase = 'pour'; job.t = 0; }
      else if (job.phase === 'pour') {
        const on = job.t - .1; if (on > 0) { if (!job.rang) { job.rang = true; sound('pour', dur / rush); } const fall = Math.min(1, on / .13), end = Math.max(0, (on - dur) / .13), y0 = lip.y - (lip.y - surf) * end, y1 = lip.y - (lip.y - surf) * fall, r = .075 + .008 * Math.sin(job.t * 38); stream.visible = end < 1; stream.position.set(lip.x, (y0 + y1) / 2, lip.z); stream.scale.set(r, Math.max(.01, y0 - y1), r);
          if (fall >= 1 && end < 1) { c.g.visible = true; c.heat = 1; c.rip = 1; const p = Math.min(1, (on - .13) / dur); if (job.second) { c.mix = .5 * p; c.u.uTwist.value = p * 1.5; } else c.level = Math.max(c.level, p); }
          if (end >= 1) { c.level = 1; if (job.second) c.mix = .5; stream.visible = false; job.phase = 'done'; job.t = 0; sound('plop'); el.dispatchEvent(new CustomEvent('wax-poured', { detail: job.i })); } }
      } else if (job.phase === 'done' && (queue.length || job.t > .12)) job = null;
    }
    return more || queue.length > 0;
  }
  tick = dt => {
    let more = pouring(dt);
    cubes.forEach((c, i) => {
      if (c.fly >= 0) { c.fly += dt * speed; const t = c.fly / .55; c.g.position.y = .06 + Math.sin(Math.min(1, t) * 1.9) * 2.3; c.g.rotation.set(t * 2.2, t * 1.6, t * .8); c.g.scale.setScalar(Math.max(.001, 1 - Math.max(0, t - .45) / .55)); more = true; if (t >= 1) { c.fly = -1; c.g.visible = false; c.level = 0; c.mix = 0; c.lift.x = c.lift.v = 0; c.g.rotation.set(0, 0, 0); c.g.scale.setScalar(1); c.g.position.y = .06; clearTops(c); } return; }
      if (c.level > 0) { c.c.scale.y = Math.max(.03, c.level); if (c.heat > 0 && job?.c !== c) { c.heat = Math.max(0, c.heat - dt * .5 * speed); more = true; } if (c.rip > 0) { if (job?.c !== c) c.rip = Math.max(0, c.rip - dt * 1.1 * speed); c.u.uTime.value += dt; if (c.mix > 0 && c.heat > .2) c.u.uTwist.value += dt * c.heat * .35; more = true; } const h = c.heat * c.heat * (3 - 2 * c.heat); c.u.uHeat.value = h; c.u.uRip.value = c.rip; c.u.uMix.value = c.mix; c.m.roughness = .56 - .46 * h; c.m.clearcoat = .15 + .85 * h; c.m.clearcoatRoughness = .45 - .4 * h; }
      if (spring(c.lift, i === hover && c.level === 1 && !shut ? .1 : 0, dt, 240, 17)) more = true; c.g.position.y = .06 + c.lift.x; if (bits(c, dt * speed)) more = true;
    });
    const to = shut ? 0 : OPEN; if (hinge.x !== to) { more = true; const d = to - hinge.x; hinge.x += d * (1 - Math.exp(-dt * 6.5 * speed)) + Math.sign(d) * dt * .6; if (shut ? hinge.x <= .01 : hinge.x >= OPEN - .02) { hinge.x = to; if (shut && !click) { click = true; sound('snap'); } } lid.position.x = hinge.x; lid.visible = shut || hinge.x < OPEN; }
    return more;
  };
  let closeUp = 0;
  place = () => { const a = cam.aspect, f = Math.tan(cam.fov * Math.PI / 360), d = Math.max((a < 1.1 ? 6.3 : 8.2) / (2 * f * a), 5.7 / (2 * f)); const y = closeUp === 2 ? 1.25 : .9; cam.position.set(0, .7 + d * Math.sin(y), d * Math.cos(y)); cam.lookAt(0, .55, -.05); };
  function write(name, scents) { const x = tag.getContext('2d'); label(x, tag.width, tag.height, name, scents); tagT.needsUpdate = true; S.touch(); }
  const api = {
    pour: (i, color) => { queue.push({ i, color }); S.touch(); }, busy: () => !!job || queue.length > 0,
    top: (i, kind) => { sprinkle(cubes[i], kind); sound('sprinkle'); S.touch(); }, pop: i => { const c = cubes[i]; if (c.level && c.fly < 0) { c.fly = 0; sound('pop'); S.touch(); } },
    hover: i => { if (i !== hover) { hover = i; S.touch(); } }, lid: on => { shut = on; if (on) lid.visible = true; click = false; S.touch(); }, write,
    /* jump straight to a finished box: [{colors:[a,b],top}] */
    load(list) { queue.length = 0; job = null; stream.visible = false; cubes.forEach((c, i) => { const w = list[i]; c.fly = -1; c.g.rotation.set(0, 0, 0); c.g.scale.setScalar(1); clearTops(c); c.heat = 0; c.rip = 0; c.g.visible = !!w; c.level = w ? 1 : 0; c.c.scale.y = 1; c.mix = 0; if (w) { c.u.uA.value.set(w.colors[0]); if (w.colors[1]) { c.u.uB.value.set(w.colors[1]); c.mix = .5; c.u.uTwist.value = 1.9; } if (w.top) sprinkle(c, w.top, true); } c.u.uMix.value = c.mix; c.u.uHeat.value = 0; c.u.uRip.value = 0; c.m.roughness = .56; c.m.clearcoat = .15; c.m.clearcoatRoughness = .45; }); S.touch(); },
    /* where each cube sits on screen, as fractions of the stage */
    spots: () => cubes.map((_, i) => { const p = spot(i), xs = [], ys = []; for (const [a, b] of [[-.72, -.72], [.72, -.72], [.72, .72], [-.72, .72]]) for (const y of [.3, TOP]) { const q = new T.Vector3(p.x + a, y, p.z + b).project(cam); xs.push(q.x / 2 + .5); ys.push(.5 - q.y / 2); } const x = Math.min(...xs), y = Math.min(...ys); return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y }; }),
    snapshot(w, h, count = 20, up = 1) { const k = jug.visible; jug.visible = false; closeUp = up; const c = S.photo(w, h, count); closeUp = 0; jug.visible = k; S.size(); return c; }, size: S.size, dispose: S.dispose
  };
  S.size(); cubes.forEach(c => { c.g.visible = true; }); api.ready = S.begin(); cubes.forEach(c => { c.g.visible = c.level > 0; }); onReady?.(api); return api;
}
