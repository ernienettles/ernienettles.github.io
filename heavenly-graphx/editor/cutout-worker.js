import * as ort from './ort/ort.mjs';
ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = new URL('./ort/', import.meta.url).href;
let open; const session = () => open ||= ort.InferenceSession.create(new URL('./u2netp.onnx', import.meta.url).href, { executionProviders: ['wasm'] }).catch(e => { open = null; throw e; });
/* in: 320 x 320 pixels. out: how likely each one is to be the subject, 0 to 1 */
onmessage = async ({ data: { id, px } }) => {
  try {
    const s = await session(), N = 320 * 320, t = new Float32Array(N * 3); let top = 1; for (let i = 0; i < N * 4; i++) if (i % 4 < 3 && px[i] > top) top = px[i];
    for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) t[c * N + i] = (px[i * 4 + c] / top - [.485, .456, .406][c]) / [.229, .224, .225][c];
    const r = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', t, [1, 3, 320, 320]) }), o = r[s.outputNames[0]].data.slice(0, N); let a = 1e9, b = -1e9; for (const v of o) { a = Math.min(a, v); b = Math.max(b, v); } for (let i = 0; i < N; i++) o[i] = (o[i] - a) / (b - a || 1); postMessage({ id, mask: o, sure: b }, [o.buffer]);
  } catch (e) { postMessage({ id, error: String(e?.message || e) }); }
};
