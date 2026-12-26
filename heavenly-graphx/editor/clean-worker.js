import * as ort from './ort/ort.mjs';
ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = new URL('./ort/', import.meta.url).href;
const open = {}, session = k => open[k] ||= ort.InferenceSession.create(new URL(`./clean-${k}.onnx`, import.meta.url).href, { executionProviders: ['wasm'] }).catch(e => { open[k] = null; throw e; });
/* in: one small square of the picture, with a little extra around it (l, t) so the squares meet without a seam. out: the square, four times as big */
onmessage = async ({ data: { id, px, w, h, l, t, tw, th, kind } }) => {
  try {
    const S = 4, W = tw * S, H = th * S, out = new Uint8ClampedArray(W * H * 4).fill(255), lo = [255, 255, 255], hi = [0, 0, 0], a = new Float32Array(w * h * 3), N = w * h;
    for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) { const v = px[i * 4 + k]; a[k * N + i] = v / 255; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; }
    if (hi.every((v, k) => v - lo[k] < 5)) { for (let i = 0; i < out.length; i += 4) for (let k = 0; k < 3; k++) out[i + k] = (lo[k] + hi[k]) / 2; }
    else { const r = await (await session(kind)).run({ input: new ort.Tensor('float32', a, [1, 3, h, w]) }), o = r.output.data, ow = w * S, M = ow * h * S; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const j = (y + t * S) * ow + x + l * S, i = (y * W + x) * 4; for (let k = 0; k < 3; k++) out[i + k] = o[k * M + j] * 255; } }
    postMessage({ id, r: out }, [out.buffer]);
  } catch (e) { postMessage({ id, error: String(e?.message || e) }); }
};
