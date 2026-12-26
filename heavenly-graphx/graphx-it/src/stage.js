import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/* A small product-photo set, built to be easy on ordinary computers.
   - Nothing is drawn unless something moved, or while the stage is off screen.
   - Turning the camera reuses the shadows from the last frame.
   - Everything draws through one path, so each material is only ever compiled once.
   - After a short rest it quietly averages a few frames, nudging the lamp each time, for soft shadows. */
export const QUIET = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY = 1.55, DOME = 1.2, PIXELS = 1.05e6, POLISH = 16;

export function createStage(el, { bg = '#F3EDE6', fov = 24, floor = 0, reach = 8, shade = .3, key: dir = [-5, 9, 6], back = 0, tick, place }) {
  const renderer = new T.WebGLRenderer({ antialias: false, alpha: true, stencil: false, depth: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0, 0); renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false; renderer.toneMapping = T.NeutralToneMapping;
  const cv = renderer.domElement; cv.setAttribute('aria-hidden', 'true'); el.replaceChildren(cv);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(fov, 1, .5, 120), pm = new T.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04, .1, 100, { size: 128 }).texture; scene.environmentIntensity = .46;
  const key = new T.DirectionalLight('#FFF7EE', KEY), dome = new T.DirectionalLight('#FFFFFF', DOME), home = new T.Vector3(...dir).setLength(20);
  key.castShadow = true; key.shadow.mapSize.set(1536, 1536); key.shadow.normalBias = .014; key.shadow.bias = -.0003; key.shadow.radius = 5;
  Object.assign(key.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 42 });
  dome.position.set(1, 12, 5); scene.add(key, dome); if (back) { const b = new T.DirectionalLight('#FFF7EE', back); b.position.set(6, 5, -12); scene.add(b); }
  const ground = new T.Mesh(new T.PlaneGeometry(120, 120), new T.ShadowMaterial({ color: '#5A3B2E', opacity: shade })); ground.rotation.x = -Math.PI / 2; ground.position.y = floor - .004; ground.receiveShadow = true; scene.add(ground);

  const quadCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene(); qs.add(quad); quad.frustumCulled = false;
  const vs = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', flat = { depthTest: false, depthWrite: false, vertexShader: vs };
  const add = new T.ShaderMaterial({ ...flat, uniforms: { t: { value: null } }, fragmentShader: 'uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=min(texture2D(t,vUv),vec4(4.));}', blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor, toneMapped: false });
  const show = new T.ShaderMaterial({ ...flat, uniforms: { t: { value: null }, s: { value: 1 } }, fragmentShader: 'uniform sampler2D t;uniform float s;varying vec2 vUv;void main(){vec4 p=texture2D(t,vUv)*s;gl_FragColor=vec4(p.a>.0001?p.rgb/p.a:vec3(0.),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\ngl_FragColor=vec4(gl_FragColor.rgb*p.a,p.a);}', blending: T.NoBlending, transparent: true });
  const half = { type: T.HalfFloatType }, moving = new T.WebGLRenderTarget(1, 1, { ...half, samples: 4 }), one = new T.WebGLRenderTarget(1, 1, half), sum = new T.WebGLRenderTarget(1, 1, { ...half, depthBuffer: false });
  const soft = new Set(), buf = new T.Vector2(); let n = 0, moved = true, ready = false, alive = true, seen = true;
  const fits = r => { renderer.getDrawingBufferSize(buf); if (r.width !== buf.x || r.height !== buf.y) r.setSize(buf.x, buf.y); };
  const put = (t, s) => { quad.material = show; show.uniforms.t.value = t; show.uniforms.s.value = s; renderer.setRenderTarget(null); renderer.render(qs, quadCam); };
  const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
  const light = () => { soft.forEach(m => { m.castShadow = false; }); renderer.shadowMap.needsUpdate = true; };
  function quick() {
    if (!ready) return; if (n) { n = 0; moved = true; }
    if (moved) { key.position.copy(home); light(); moved = false; }
    fits(moving); renderer.setRenderTarget(moving); renderer.render(scene, cam); put(moving.texture, 1);
  }
  /* same lights as a moving frame, with the lamp nudged a little each time, so colors never shift when things settle */
  function sample() {
    fits(one); fits(sum); const w = buf.x, h = buf.y, i = n + 1, a = halton(i, 2), b = halton(i, 3);
    key.position.copy(home); key.position.x += (a - .5) * 5; key.position.y += (b - .5) * 3.6; key.position.z += (halton(i, 5) - .5) * 5; light();
    cam.setViewOffset(w, h, a - .5, b - .5, w, h); renderer.setRenderTarget(one); renderer.render(scene, cam); cam.clearViewOffset();
    quad.material = add; add.uniforms.t.value = one.texture; renderer.setRenderTarget(sum); if (!n) renderer.clear(); renderer.autoClear = false; renderer.render(qs, quadCam); renderer.autoClear = true; renderer.setRenderTarget(null); n++; moved = true;
  }

  let raf = 0, last = 0, rest = 0, slow = 0, late = 0;
  const next = () => { if (!raf && alive && seen) raf = requestAnimationFrame(frame); };
  function frame(t) {
    raf = 0; if (!alive) return; pace(t - last); const dt = Math.min(.045, Math.max(0, t - last) / 1000 || .016); last = t;
    const m = tick?.(dt); if (m) { if (m !== 1) moved = true; quick(); next(); clearTimeout(rest); rest = 0; }
    else { quick(); clearTimeout(rest); rest = setTimeout(polish, 220); }
  }
  /* one gentle frame at a time, with room left for scrolling and typing */
  function polish() { if (!alive || !seen || raf || slow > 1 || !ready) return; if (!n) moved = true; sample(); if (n >= POLISH) { put(sum.texture, 1 / n); return; } rest = setTimeout(() => requestAnimationFrame(polish), 24); }
  /* how long one frame really takes. Browsers also slow pages down on their own, and that is no reason to blur the picture */
  const dot = new Uint8Array(4), gl = renderer.getContext(), cost = () => { gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, dot); const t = performance.now(); quick(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, dot); return performance.now() - t; };
  /* if moving still isn't smooth, trade resolution for speed */
  function pace(ms) { if (ms > 600 || document.hidden) return; if (ms < 34) { late = Math.max(0, late - .5); return; } if (++late < 6 || slow > 2) return; if (cost() < 18) { late = -60; return; } late = 0; slow++; if (slow === 2) { key.shadow.mapSize.set(768, 768); key.shadow.map?.dispose(); key.shadow.map = null; moved = true; } size(); }
  const wake = () => { clearTimeout(rest); if (!raf) { last = performance.now(); next(); } };
  const fit = (w, h) => { cam.aspect = w / h; cam.updateProjectionMatrix(); place?.(cam); };
  function size() { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(PIXELS / (w * h))) * [1, .8, .62, .5][slow]); renderer.setSize(w, h); fit(w, h); moved = true; quick(); wake(); }
  let sw = 0, sh = 0; const ro = new ResizeObserver(() => { if (el.clientWidth !== sw || el.clientHeight !== sh) { sw = el.clientWidth; sh = el.clientHeight; size(); } }); ro.observe(el);
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); else { cancelAnimationFrame(raf); raf = 0; clearTimeout(rest); } }); io.observe(el);
  /* let the graphics driver build the materials in the background, so the page never locks up */
  const begin = () => { renderer.setRenderTarget(moving); const p = renderer.compileAsync(scene, cam); renderer.setRenderTarget(null); return p.catch(() => {}).then(() => { if (!alive) return; ready = true; size(); }); };
  return {
    scene, cam, renderer, cv, soft, wake, size, begin, touch: () => { moved = true; wake(); },
    quick, get slow() { return slow; },
    photo(w, h, count = 20) {
      const pr = renderer.getPixelRatio(); renderer.setPixelRatio(1); renderer.setSize(w, h, false); fit(w, h); n = 0; for (let i = 0; i < count; i++) sample(); put(sum.texture, 1 / n);
      const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, w, h); x.drawImage(cv, 0, 0); renderer.setPixelRatio(pr); return c;
    },
    dispose() { alive = false; cancelAnimationFrame(raf); clearTimeout(rest); ro.disconnect(); io.disconnect(); scene.traverse(o => { o.geometry?.dispose(); if (o.material) [].concat(o.material).forEach(m => m.dispose()); }); [moving, one, sum].forEach(r => r.dispose()); pm.dispose(); renderer.dispose(); renderer.forceContextLoss(); }
  };
}
export const spring = (s, to, dt, k = 170, c = 16) => { s.v += ((to - s.x) * k - s.v * c) * dt; s.x += s.v * dt; return Math.abs(to - s.x) + Math.abs(s.v) * .05 > .0015; };
