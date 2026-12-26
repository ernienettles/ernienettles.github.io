/* Trace: turns any picture into a vector she can cut, recolor and resize. The math is in trace.js; this is the panel around it. */
import { ed, btn, change, choose, one, again, bar, panel, oops } from './editor.js';
import { docked } from './desk.js';
import { need } from './store.js';
import { sheet } from './draw.js';
import { newId } from './layouts.js';
import { steps } from './svg.js';
import { boxOf } from './lines.js';
import { loopsOf } from './svg.js';

let tr = null; /* { id, src, crop, o: her choices, r: what came back, out: colors left out, n } */
const FRESH = () => ({ mode: '', colors: 0, level: 50, smooth: 3, speck: 8, flip: 0, back: 1, apart: 1 });
const look = i => i.src + JSON.stringify(i.crop || 0) + !!i.fx + !!i.fy, mine = () => { const i = one(); return i?.t === 'pic' && i.src ? i : null; };
let helper, turn = 0, wait;
const run = (px, w, h, o) => new Promise((ok, no) => {
  /* a newer choice makes the old one pointless, so stop it instead of waiting */
  if (helper?.on) { helper.w.terminate(); helper = null; } helper ||= { w: new Worker(new URL('./trace-worker.js', import.meta.url), { type: 'module' }) }; const H = helper, id = ++turn; H.on = 1;
  H.w.onmessage = ({ data }) => { if (data.id !== id || data.tick) return; H.on = 0; data.error ? no(Error(data.error)) : ok(data.r); }; H.w.onerror = e => { H.on = 0; helper = null; no(Error(e.message || 'worker')); }; H.w.postMessage({ id, px, w, h, o }, [px.buffer]);
});
/* the part of the picture that shows, at a size where edges come out smooth */
async function pixels(i) {
  const O = await need(i.src), c = i.crop || { x: 0, y: 0, w: 1, h: 1 }, sw = O.w * c.w, sh = O.h * c.h, k = Math.min(4, 1300 / Math.max(sw, sh)), a = sheet(Math.max(8, sw * k), Math.max(8, sh * k)), x = a.getContext('2d', { willReadFrequently: true }), W = a.width, H = a.height;
  x.imageSmoothingQuality = 'high'; if (i.fx || i.fy) { x.translate(i.fx ? W : 0, i.fy ? H : 0); x.scale(i.fx ? -1 : 1, i.fy ? -1 : 1); } x.drawImage(O.bmp, O.w * c.x, O.h * c.y, sw, sh, 0, 0, W, H); return { px: x.getImageData(0, 0, W, H).data, W, H, up: Math.max(1, k), small: Math.max(sw, sh) < 500 };
}
async function go(i, quiet) {
  const T = tr, n = ++T.n; T.at = 1; if (!quiet) again(); else mark();
  try { const p = await pixels(i), o = T.o, r = await run(p.px, p.W, p.H, { mode: o.mode, colors: o.colors, level: o.level, smooth: o.smooth, speck: o.speck, flip: o.flip, up: p.up }); if (tr !== T || T.n !== n) return; T.r = r; T.small = p.small; T.at = 0; o.mode ||= r.mode; T.out = new Set([...T.out].filter(c => r.layers.some(l => l.c + l.edge === c))); }
  catch (e) { if (tr !== T || T.n !== n) return; console.error(e); T.at = 0; T.bad = 1; } if (ed?.tab === 'o:trace') again();
}
const mark = () => $('.pe-trace', ed?.root)?.classList.add('on'), soon = () => { mark(); clearTimeout(wait); wait = setTimeout(() => { const i = mine(); if (tr && i) go(i, 1); }, 260); };
const kept = () => tr.r.layers.filter(l => !(l.edge && tr.o.back) && !tr.out.has(l.c + l.edge)), svg = l => `<svg viewBox="0 0 ${tr.r.w} ${tr.r.h}" role="img" aria-label="What the traced picture looks like">${l.map(q => `<path fill="${q.c}" fill-rule="evenodd" d="${q.d}"/>`).join('')}</svg>`;
const seg = (k, v, l) => `<div class="pe-seg">${l.map(([q, t]) => btn('trset', `${k}|${q}`, t, v === q)).join('')}</div>`, slider = (k, t, v, a, b, say = v) => `<label class="pe-slide"><span>${t}<output>${say}</output></span><input type="range" data-ch="trace" data-k="${k}" min="${a}" max="${b}" value="${v}"></label>`;
const SMOOTH = ['', 'Every detail', 'Close', 'Smooth', 'Smoother', 'Very smooth'], sayOf = (k, v) => k === 'smooth' ? SMOOTH[v] : k === 'speck' ? v ? v < 25 ? 'Tiny ones' : v < 60 ? 'Small ones' : 'Big ones' : 'Keep them all' : k === 'level' ? v === 50 ? 'Normal' : v < 50 ? 'Only the darkest' : 'Lighter parts too' : v;
export const TRACEPANELS = {
  'o:trace': () => {
    const i = mine(); if (!i) return null; const key = look(i); if (tr?.key !== key) { tr = { key, id: i.id, o: FRESH(), out: new Set(), n: tr?.n || 0, r: null, at: 1 }; queueMicrotask(() => tr?.key === key && go(i, 1)); }
    const { o, r } = tr; if (tr.bad) return ['Trace', `<p class="pe-hint">That picture wouldn’t trace. Try a bigger copy of it.</p>${btn('tragain', '', 'Try again', null, 'pe-main')}`]; if (!r) return ['Trace', '<p class="pe-hint" role="status">Tracing your picture…</p><div class="pe-trace on"></div>'];
    const l = kept(), all = r.layers.filter(q => !(q.edge && o.back)), one1 = o.mode === 'one';
    return ['Trace', `<div class="pe-trace${tr.at ? ' on' : ''}">${l.length ? svg(l) : '<p class="pe-hint">Nothing’s left to trace. Turn a color back on, or pick up lighter parts.</p>'}</div>
    ${seg('mode', o.mode, [['color', 'In color'], ['one', 'One color']])}
    <div class="pe-stack">${btn('truse', '', `${icon('check')} Use it in my design`, null, 'pe-main')}${btn('trsave', '', `${icon('down')} Save it as an SVG`, null, 'pe-line')}</div>
    ${tr.small ? `<p class="pe-hint">This picture is small, so the edges may look rough. ${btn('panel', 'o:tidy', 'Clean it up first', null, 'link')}</p>` : ''}
    ${one1 ? `${slider('level', 'How much to pick up', o.level, 5, 95, sayOf('level', o.level))}<label class="pe-check"><input type="checkbox" data-ch="trflag" data-k="flip" ${o.flip ? 'checked' : ''}> Trace the light parts instead</label>`
      : `${slider('colors', 'How many colors', o.colors || Math.min(24, r.auto), 2, 24)}<h3>Colors to keep</h3><div class="pe-cs pe-keep">${all.map(q => `<button class="pe-c" data-do="trcolor" data-v="${q.c + q.edge}" style="background:${q.c}" aria-pressed="${!tr.out.has(q.c + q.edge)}" aria-label="${q.c}, ${Math.max(1, Math.round(q.n * 100))} percent of the picture" title="Tap to keep it or leave it out"></button>`).join('')}</div>
    ${r.layers.some(q => q.edge) ? `<label class="pe-check"><input type="checkbox" data-ch="trflag" data-k="back" ${o.back ? 'checked' : ''}> Leave out the background</label>` : ''}<label class="pe-check"><input type="checkbox" data-ch="trflag" data-k="apart" ${o.apart ? 'checked' : ''}> Put each color on its own layer</label>`}
    ${slider('smooth', 'How smooth', o.smooth, 1, 5, SMOOTH[o.smooth])}${slider('speck', 'Leave out specks', o.speck, 0, 100, sayOf('speck', o.speck))}`];
  }
};
export function traceSlide(t) { const k = t.dataset.k; if (!tr) return; tr.o[k] = +t.value; $('output', t.closest('label')).textContent = sayOf(k, +t.value); soon(); }
export function traceFlag(t) { if (!tr) return; tr.o[t.dataset.k] = t.checked ? 1 : 0; if (t.dataset.k === 'flip') soon(); else again(); }
const num = v => +v.toFixed(2), NAMES = [['Black', 0, 0, 0], ['White', 255, 255, 255], ['Gray', 128, 128, 128], ['Red', 200, 40, 45], ['Pink', 235, 160, 180], ['Orange', 235, 130, 40], ['Yellow', 245, 210, 70], ['Green', 80, 140, 70], ['Blue', 60, 110, 190], ['Light blue', 165, 205, 230], ['Purple', 125, 85, 165], ['Brown', 120, 78, 48], ['Tan', 212, 178, 135], ['Cream', 246, 234, 212], ['Dark green', 56, 64, 43], ['Dark red', 142, 59, 74], ['Navy', 40, 50, 90], ['Light yellow', 242, 217, 139], ['Light green', 172, 190, 178], ['Dark brown', 60, 42, 30], ['Light pink', 246, 214, 214]];
const inkName = c => { const v = [1, 3, 5].map(k => parseInt(c.slice(k, k + 2), 16)); return NAMES.map(([n, ...q]) => [n, Math.hypot(...q.map((x, k) => x - v[k]))]).sort((a, b) => a[1] - b[1])[0][0]; };
/* traced paths as things on the page, right where the picture is */
function shapes(i, l) {
  const { w, h } = tr.r, u = i.w / w, v = i.h / h, R = (i.r || 0) * Math.PI / 180, put = (S, more) => { const [a, b, c, d] = boxOf(S.flatMap(s => loopsOf(s, 8))), w0 = num(Math.max(.5, c - a)), h0 = num(Math.max(.5, d - b)), X = ((a + c) / 2 - w / 2) * u, Y = ((b + d) / 2 - h / 2) * v, say = s => s.map(([k, ...p]) => k + p.map((q, n) => num(q - (n % 2 ? b : a))).join(' ')).join(''); return { id: newId(), t: 'shape', sh: 'own', w0, h0, x: i.x + X * Math.cos(R) - Y * Math.sin(R), y: i.y + X * Math.sin(R) + Y * Math.cos(R), w: w0 * u, h: h0 * v, r: i.r || 0, ...(i.o != null ? { o: i.o } : {}), ...more(say) }; };
  const S = l.map(q => steps(q.d)); if (l.length === 1) return [put(S, say => ({ d: say(S[0]), fill: l[0].c, name: 'Traced picture' }))];
  if (!tr.o.apart) return [put(S, say => ({ bits: S.map((s, n) => ({ d: say(s), c: n })), cs: Object.fromEntries(l.map((q, n) => [n, q.c])), name: 'Traced picture' }))]; const g = i.g || newId(), seen = {}; return l.map((q, n) => { let t = inkName(q.c); seen[t] = (seen[t] || 0) + 1; if (seen[t] > 1) t += ' ' + seen[t]; return put([S[n]], say => ({ d: say(S[n]), fill: q.c, name: t, g })); });
}
export const TRACER = {
  trace: () => { if (mine()) panel('o:trace'); },
  /* from the Uploads panel: the picture she has picked, the only one on the page, or a new one */
  tracenew: () => { const l = ed.d.items.filter(i => i.t === 'pic' && i.src && !i.hide && !i.lock), i = mine() || (l.length === 1 && l[0]); if (i) { choose([i.id]); return panel('o:trace'); } ed.want = 'trace'; $('input[type=file]', ed.root).click(); }, tragain: () => { tr = null; again(); },
  trset: el => { const [k, v] = el.dataset.v.split('|'), i = mine(); if (!tr || !i || tr.o[k] === v) return; tr.o[k] = v; go(i, 1); $$('[data-do=trset]', ed.root).forEach(b => b.setAttribute('aria-pressed', b === el)); },
  trcolor: el => { const c = el.dataset.v; tr.out.has(c) ? tr.out.delete(c) : tr.out.add(c); again(); },
  truse: () => { const i = mine(); if (!i || !tr?.r) return; if (tr.at) return toast('Almost there. Try again in a second.'); const l = kept(); if (!l.length) return toast('Turn at least one color back on first.'); try { const out = shapes(i, l); tr = null; change(d => { const n = d.items.findIndex(q => q.id === i.id); if (n >= 0) d.items.splice(n, 1, ...out); }); choose(out.map(q => q.id)); if (!docked() && innerWidth >= 860) panel('layers'); else panel(''); bar(); toast(out.length > 1 ? `Traced into ${out.length} layers, one for each color. They’re grouped, so they move together.` : 'Traced. It’s a vector now, so it stays sharp at any size.'); } catch (e) { oops(e); } },
  trsave: () => { const i = mine(); if (!i || !tr?.r || tr.at) return toast('Almost there. Try again in a second.'); const l = kept(); if (!l.length) return toast('Turn at least one color back on first.'); const { w, h } = tr.r, W = num(i.w / ed.d.dpi), H = num(i.h / ed.d.dpi); saveFile(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${W}in" height="${H}in" viewBox="0 0 ${w} ${h}">${l.map((q, n) => `<path id="${inkName(q.c).replace(' ', '-').toLowerCase()}-${n + 1}" fill="${q.c}" fill-rule="evenodd" d="${q.d}"/>`).join('')}</svg>`], { type: 'image/svg+xml' }), `${(ed.d.name || 'traced').replace(/[^\w &'-]+/g, ' ').trim().slice(0, 40) || 'traced'} traced.svg`); toast(`Saved. It’s ${W} × ${H} inches.`); }
};
