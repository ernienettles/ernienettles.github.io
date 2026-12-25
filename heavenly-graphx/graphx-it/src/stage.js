import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/* A small product-photo set. While something moves it draws one quick frame at a time.
   Once everything is still it averages many frames, each lit from a slightly different spot,
   which is what gives the soft shadows of a real photo. */
export const QUIET = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY = 1.55, DOME = 1.2;

export function createStage(el, { bg = '#F3EDE6', fov = 24, floor = 0, reach = 8, key: dir = [-5, 9, 6], samples = 48, tick, place }) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = T.NeutralToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
  const cv = renderer.domElement; cv.setAttribute('aria-hidden', 'true'); el.replaceChildren(cv);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(fov, 1, .5, 120), pm = new T.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .46;
  const key = new T.DirectionalLight('#FFF7EE', KEY), dome = new T.DirectionalLight('#FFFFFF', DOME), home = new T.Vector3(...dir).setLength(20);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.normalBias = .014; key.shadow.bias = -.0003;
  Object.assign(key.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 42 });
  dome.position.set(1, 12, 5); scene.add(key, dome);
  const back = new T.Mesh(new T.SphereGeometry(60, 24, 16), new T.MeshBasicMaterial({ color: bg, side: T.BackSide })); scene.add(back);
  const ground = new T.Mesh(new T.PlaneGeometry(120, 120), new T.ShadowMaterial({ color: '#5A3B2E', opacity: .5 })); ground.rotation.x = -Math.PI / 2; ground.position.y = floor - .004; ground.receiveShadow = true; scene.add(ground);

  /* averaging */
  const quadCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene(); qs.add(quad); quad.frustumCulled = false;
  const vs = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const add = new T.ShaderMaterial({ uniforms: { t: { value: null } }, vertexShader: vs, fragmentShader: 'uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=vec4(min(texture2D(t,vUv).rgb,vec3(4.)),1.);}', blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, depthTest: false, depthWrite: false, toneMapped: false });
  const show = new T.ShaderMaterial({ uniforms: { t: { value: null }, s: { value: 1 } }, vertexShader: vs, fragmentShader: 'uniform sampler2D t;uniform float s;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(t,vUv).rgb*s,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}', depthTest: false, depthWrite: false });
  const rt = [new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType }), new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: false })];
  const soft = new Set(), buf = new T.Vector2(); let n = 0;
  const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
  const live = () => { key.position.copy(home); key.intensity = KEY; dome.visible = true; ground.material.opacity = .26; soft.forEach(m => { m.castShadow = false; }); };
  function sample() {
    renderer.getDrawingBufferSize(buf); const w = buf.x, h = buf.y, i = n + 1, a = halton(i, 2), b = halton(i, 3);
    if (rt[0].width !== w || rt[0].height !== h) rt.forEach(r => r.setSize(w, h));
    dome.visible = false; ground.material.opacity = .5;
    if (n % 2) { const t = 2 * Math.PI * halton(i, 5), y = .28 + .68 * a, r = Math.sqrt(1 - y * y); key.position.set(Math.cos(t) * r * 20, y * 20, Math.sin(t) * r * 20 + 3); key.intensity = DOME * 2; }
    else { key.position.copy(home); key.position.x += (a - .5) * 7; key.position.y += (b - .5) * 5; key.position.z += (halton(i, 5) - .5) * 7; key.intensity = KEY * 2; }
    soft.forEach(m => { m.castShadow = n % 4 === 1 || n % 6 === 2; });
    cam.setViewOffset(w, h, a - .5, b - .5, w, h);
    renderer.setRenderTarget(rt[0]); renderer.render(scene, cam); cam.clearViewOffset();
    quad.material = add; add.uniforms.t.value = rt[0].texture; renderer.setRenderTarget(rt[1]);
    if (!n) { renderer.setClearColor(0, 0); renderer.clear(); }
    renderer.autoClear = false; renderer.render(qs, quadCam); renderer.autoClear = true; renderer.setRenderTarget(null); n++;
  }
  function develop() { quad.material = show; show.uniforms.t.value = rt[1].texture; show.uniforms.s.value = 1 / n; renderer.render(qs, quadCam); }
  const quick = () => { live(); renderer.render(scene, cam); };

  let raf = 0, last = 0, alive = true;
  function frame(t) {
    raf = 0; if (!alive) return; pace(t - last); const dt = Math.min(.045, (t - last) / 1000 || .016); last = t;
    if (tick?.(dt)) { n = 0; quick(); }
    else if (n < most) { if (!n) quick(); sample(); if (n >= 10) develop(); else quick(); } else return;
    if (slow > 1 && n) setTimeout(() => { if (!raf && alive) raf = requestAnimationFrame(frame); }, 60); else raf = requestAnimationFrame(frame);
  }
  /* older computers: drop resolution and polish until moving things feels smooth */
  let slow = 0, late = 0, most = samples;
  function pace(ms) {
    if (ms < 45) { late = Math.max(0, late - 1); return; } if (++late < 5 || slow > 2) return;
    late = 0; slow++; most = [samples, 24, 14, 10][slow]; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, [2, 1.2, .85, .6][slow])); if (slow === 2) { key.shadow.mapSize.set(1024, 1024); key.shadow.map?.dispose(); key.shadow.map = null; } size();
  }
  const wake = () => { n = 0; if (!raf && alive) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const fit = (w, h) => { cam.aspect = w / h; cam.updateProjectionMatrix(); place?.(cam); };
  function size() { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h); fit(w, h); quick(); wake(); }
  const ro = new ResizeObserver(size); ro.observe(el);
  return {
    scene, cam, renderer, cv, soft, wake, size, back,
    photo(w, h, count = 20) {
      const pr = renderer.getPixelRatio(); renderer.setPixelRatio(1); renderer.setSize(w, h, false); fit(w, h); n = 0; for (let i = 0; i < count; i++) sample(); develop();
      const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(cv, 0, 0); renderer.setPixelRatio(pr); return c;
    },
    dispose() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); scene.traverse(o => { o.geometry?.dispose(); if (o.material) [].concat(o.material).forEach(m => m.dispose()); }); rt.forEach(r => r.dispose()); pm.dispose(); renderer.dispose(); renderer.forceContextLoss(); }
  };
}
export const spring = (s, to, dt, k = 170, c = 16) => { s.v += ((to - s.x) * k - s.v * c) * dt; s.x += s.v * dt; return Math.abs(to - s.x) + Math.abs(s.v) * .05 > .0015; };
