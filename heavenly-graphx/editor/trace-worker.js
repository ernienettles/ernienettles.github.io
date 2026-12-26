import { traceIt } from './trace.js';
onmessage = ({ data: { id, px, w, h, o } }) => { try { postMessage({ id, r: traceIt(px, w, h, o, n => postMessage({ id, tick: n })) }); } catch (e) { postMessage({ id, error: String(e?.message || e) }); } };
