import { split } from './split.js';
onmessage = ({ data: { id, px, w, h, subject } }) => {
  try { const r = split(px, w, h, { subject, tick: n => postMessage({ id, tick: n }) }); postMessage({ id, r }, [...new Set([...r.layers.map(l => l.px.buffer), ...(r.back?.px ? [r.back.px.buffer] : [])])]); }
  catch (e) { postMessage({ id, error: String(e?.message || e) }); }
};
