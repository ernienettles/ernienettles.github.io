/* Edit the points of a shape, rows and circles of copies, and QR codes. */
import { ed, change, choose, paint, again, item, panel, one, sel, bar, btn, twinsOf, place, lookAt, fit } from './editor.js';
import { ownShape, boxOf, weldText, theKit, isShaped } from './draw.js';
import { steps, loopsOf, shapeSteps, textSteps, onPage } from './svg.js';
import { newId } from './layouts.js';
import { smooth, nodesOf, nodesPath, nodesBox } from './nodes.js';

const rad = r => (r || 0) * Math.PI / 180, inch = () => ed.d.dpi > 150 ? ed.d.dpi : Math.min(ed.d.w, ed.d.h) / 10;
Object.assign(ICON, { nodes: '<path d="M5 18C5 9 12 6 19 6"/><rect x="3" y="16" width="4" height="4" rx="1"/><rect x="17" y="4" width="4" height="4" rx="1"/><circle cx="9.500" cy="9" r="1.800"/>', copies: '<rect x="3" y="3" width="7" height="7" rx="1.500"/><rect x="14" y="3" width="7" height="7" rx="1.500"/><rect x="3" y="14" width="7" height="7" rx="1.500"/><rect x="14" y="14" width="7" height="7" rx="1.500"/>', qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2M14 18h2v2M18 18h2v2h-2z"/>' });
const canNode = i => i && (i.t === 'text' || i.t === 'shape' && !i.bits);
export const POINTERS = [['o:points', 'nodes', 'Edit the points', 'Drag the dots around the edge to change its shape', canNode], ['o:copies', 'copies', 'Rows or a circle of copies', 'Fill a page, or go around in a ring', (i, S) => S.length > 0]];

/* ---------- points ---------- */
const all = i => i.np.l.flatMap((l, a) => l.map((q, b) => ({ q, a, b })));
export const nodeOn = () => { const i = one(); return ed.tab === 'o:points' && !!i && !i.lock && i.t === 'shape' && !!i.np && i.np.d === i.d; };
/* the shape as smooth curves with as few points as it needs, in its own measurements */
function readIt(i) {
  const flat = i.t === 'text' && (isShaped(i) || weldText(i)?.d), s = i.t === 'text' ? flat ? null : textSteps(i).l : shapeSteps(i), size = Math.min(i.w, i.h); let l;
  if (flat) l = onPage({ ...i, x: 0, y: 0, r: 0, fx: 0, fy: 0 }).map(o => smooth(o, size * .0012)); else l = nodesOf(s).map((q, n) => q.length > 24 && q.every(p => !p.i && !p.o) ? smooth(q.map(p => [p.x, p.y]), size * .0012) : q);
  return l.filter(q => q.length > 1);
}
function begin() {
  const i = one(); if (!canNode(i) || nodeOn()) return; if (!theKit()?.weldLoops) return toast('One moment, the tools are still loading.'); const l = readIt(i); if (!l.length) return toast('There’s nothing to edit on this one.');
  const name = i.name || (i.t === 'text' ? i.text.slice(0, 28) : ''), old = one(); ed.node = null;
  change(() => { if (old.t === 'text') { for (const k of ['text', 'font', 'size', 'auto', 'align', 'ls', 'lh', 'caps', 'curve', 'road', 'weld', 'hollow']) delete old[k]; old.t = 'shape'; old.nz = 1; } for (const k of ['warp', 'spin', 'stencil', 'fol', 'round', 'wid', 'wop']) delete old[k]; if (name) old.name = name; old.sh = 'own'; old.np = { l }; settleIt(old, 1); }); again(); bar(); lookAt();
}
/* measure again after a change, without the shape moving on the page */
function settleIt(i, first) {
  const b = nodesBox(i.np.l), kx = first ? 1 : i.w / i.w0, ky = first ? 1 : i.h / i.h0, mx = first ? 0 : i.w0 / 2, my = first ? 0 : i.h0 / 2, w = Math.max(.5, b[2] - b[0]), h = Math.max(.5, b[3] - b[1]);
  const dx = ((b[0] + b[2]) / 2 - mx) * kx * (i.fx ? -1 : 1), dy = ((b[1] + b[3]) / 2 - my) * ky * (i.fy ? -1 : 1), c = Math.cos(rad(i.r)), s = Math.sin(rad(i.r)); i.x += dx * c - dy * s; i.y += dx * s + dy * c;
  const l = i.np.l.map(q => q.map(p => ({ ...p, x: p.x - b[0], y: p.y - b[1] }))), d = nodesPath(l); Object.assign(i, { w: w * kx, h: h * ky, w0: w, h0: h, d, np: { l, d } });
}
const spotOf = (i, x, y) => { x = (x - i.w0 / 2) * i.w / i.w0 * (i.fx ? -1 : 1); y = (y - i.h0 / 2) * i.h / i.h0 * (i.fy ? -1 : 1); const c = Math.cos(rad(i.r)), s = Math.sin(rad(i.r)); return [(i.x + x * c - y * s) * ed.z + ed.ox, (i.y + x * s + y * c) * ed.z + ed.oy]; };
const inward = (i, X, Y) => { const c = Math.cos(-rad(i.r)), s = Math.sin(-rad(i.r)); return [(X * c - Y * s) * (i.fx ? -1 : 1) * i.w0 / i.w, (X * s + Y * c) * (i.fy ? -1 : 1) * i.h0 / i.h]; };
export function nodeHtml() {
  const i = one(), A = all(i), at = A.map(({ q }) => spotOf(i, q.x, q.y)), seen = at.map(([x, y]) => x > -20 && y > -20 && x < ed.sw + 20 && y < ed.sh + 20), n = seen.filter(Boolean).length, now = A[ed.node]; let h = '';
  const f = v => v.toFixed(1), line = i.np.l.map(l => { const p = (q, o) => spotOf(i, q.x + (o?.[0] || 0), q.y + (o?.[1] || 0)).map(f).join(' '); return `M${p(l[0])}` + l.map((q, k) => { const r = l[(k + 1) % l.length]; return `C${p(q, q.o)} ${p(r, r.i)} ${p(r)}`; }).join('') + 'Z'; }).join('');
  h += `<svg class="pe-net"><path class="w" d="${line}"/><path d="${line}"/>${now ? ['i', 'o'].filter(k => now.q[k]).map(k => { const [x, y] = spotOf(i, now.q.x + now.q[k][0], now.q.y + now.q[k][1]); return `<path d="M${at[ed.node].map(f).join(' ')}L${f(x)} ${f(y)}"/>`; }).join('') : ''}</svg>`;
  if (n > 500) return h + '<div class="pe-tell">Zoom in to see the dots</div>';
  h += A.map((_, k) => seen[k] ? `<i class="pe-node ${k === ed.node ? 'on' : ''} ${A[k].q.i || A[k].q.o ? '' : 'sq'}" data-h="m${k}" style="left:${f(at[k][0])}px;top:${f(at[k][1])}px"></i>` : '').join('');
  if (now) h += ['i', 'o'].filter(k => now.q[k]).map(k => { const [x, y] = spotOf(i, now.q.x + now.q[k][0], now.q.y + now.q[k][1]); return `<i class="pe-node arm" data-h="m${k}" style="left:${f(x)}px;top:${f(y)}px"></i>`; }).join(''); return h;
}
const cloned = i => i.np.l.map(l => l.map(q => ({ ...q })));
export const nodeStart = h => { const i = one(), arm = /^m[io]$/.test(h) ? h[1] : ''; if (!arm) ed.node = +h.slice(1); return { arm, was0: JSON.parse(JSON.stringify(i)) }; };
export function nodeMove(g, p) {
  const i = one(), o = g.was0, [dx, dy] = inward(o, p[0] - g.p[0], p[1] - g.p[1]), l = cloned(o); let n = ed.node, q; for (const r of l) { if (n < r.length) { q = r[n]; break; } n -= r.length; } if (!q) return;
  if (g.arm) { const v = [q[g.arm][0] + dx, q[g.arm][1] + dy], k = g.arm === 'i' ? 'o' : 'i'; q[g.arm] = v; if (!q.c && q[k]) { const m = Math.hypot(...q[k]), z = Math.hypot(...v) || 1; q[k] = [-v[0] / z * m, -v[1] / z * m]; } } else { q.x += dx; q.y += dy; }
  Object.assign(i, { x: o.x, y: o.y, w: o.w, h: o.h, w0: o.w0, h0: o.h0, np: { l } }); settleIt(i);
}
const edit = f => { const i = one(); if (!nodeOn()) return; change(() => { const l = cloned(i), next = f(l, i) || l; i.np = { l: next }; settleIt(i); }); again(); };
const whereIs = l => { let n = ed.node; for (const [a, q] of l.entries()) { if (n < q.length) return [a, n]; n -= q.length; } return null; };
/* split one stretch in two without changing how it looks */
const halve = (q, r, t) => { const P = [[q.x, q.y], [q.x + (q.o?.[0] || 0), q.y + (q.o?.[1] || 0)], [r.x + (r.i?.[0] || 0), r.y + (r.i?.[1] || 0)], [r.x, r.y]], m = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], a = m(P[0], P[1]), b = m(P[1], P[2]), c = m(P[2], P[3]), d = m(a, b), e = m(b, c), z = m(d, e), off = (u, v) => [u[0] - v[0], u[1] - v[1]]; if (!q.o && !r.i) return { x: z[0], y: z[1], c: 1 }; q.o = off(a, P[0]); r.i = off(c, P[3]); return { x: z[0], y: z[1], i: off(d, z), o: off(e, z) }; };
/* double-click on the edge puts a new dot right there */
export function nodeAdd(p) {
  const i = one(); let best = null; const [X, Y] = [p[0] * ed.z + ed.ox, p[1] * ed.z + ed.oy]; i.np.l.forEach((l, a) => l.forEach((q, b) => { const r = l[(b + 1) % l.length]; for (let k = 1; k < 24; k++) { const t = k / 24, u = 1 - t, f = n => u ** 3 * [q.x, q.y][n] + 3 * u * u * t * ([q.x, q.y][n] + (q.o?.[n] || 0)) + 3 * u * t * t * ([r.x, r.y][n] + (r.i?.[n] || 0)) + t ** 3 * [r.x, r.y][n], [x, y] = spotOf(i, f(0), f(1)), d = Math.hypot(x - X, y - Y); if (!best || d < best.d) best = { d, a, b, t }; } }));
  if (!best || best.d > 14) return false; edit(l => { const o = l[best.a], q = o[best.b], r = o[(best.b + 1) % o.length]; o.splice(best.b + 1, 0, halve(q, r, best.t)); ed.node = l.slice(0, best.a).reduce((n, z) => n + z.length, 0) + best.b + 1; }); return true;
}
export const nodeGone = () => { if (!nodeOn() || ed.node == null) return false; DOTS.dotgone(); return true; };

/* ---------- copies ---------- */
let cp = null; const cpNow = () => { const S = sel(); if (cp && ed === cp.ed && cp.src.every(item) && S.length && S.every(i => cp.src.includes(i.id) || cp.made.includes(i.id))) return cp; return cp = { ed, src: S.map(i => i.id), made: [], home: S.map(i => [i.x, i.y]), way: 'rows', x: 1, y: 1, gap: inch() * .125, n: 1, far: Math.max(...S.map(i => Math.max(i.w, i.h))) * 1.2, turn: 1 }; };
function lay() {
  change(d => { d.items = d.items.filter(i => !cp.made.includes(i.id)); cp.made = []; const S = cp.src.map(item); let b = boxOf(S); if (cp.way === 'ring') { /* the ring sits in the middle of the page */ const dx = d.w / 2 - (b[0] + b[2]) / 2, dy = d.h / 2 - cp.far - (b[1] + b[3]) / 2; S.forEach(i => { i.x += dx; i.y += dy; }); b = boxOf(S); } const W = b[2] - b[0] + cp.gap, H = b[3] - b[1] + cp.gap, cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, add = f => { const l = twinsOf(S, 0); l.forEach(f); cp.made.push(...l.map(i => i.id)); d.items.push(...l); };
    if (cp.way === 'rows') { for (let y = 0; y < cp.y; y++) for (let x = 0; x < cp.x; x++) if (x || y) add(i => { i.x += x * W; i.y += y * H; }); }
    else for (let k = 1; k < cp.n; k++) { const a = k / cp.n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), oy = cy + cp.far; add(i => { if (cp.turn) { const dx = i.x - cx, dy = i.y - oy; i.x = cx + dx * c - dy * s; i.y = oy + dx * s + dy * c; i.r = ((i.r || 0) + a * 180 / Math.PI) % 360; } else { i.x += Math.sin(a) * cp.far; i.y += cp.far - Math.cos(a) * cp.far; } }); }
  }, 'copies'); ed.sel = [...cp.src]; paint(); bar();
}
const num2 = (k, t, v, a, b, s, say) => `<label class="pe-slide"><span>${t}<output>${say(v)}</output></span><input type="range" data-ch="cp" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`, inS = v => `${(v / inch()).toFixed(2)} in`, SAYC = { x: v => v, y: v => v, n: v => v, gap: v => ed.d.dpi > 150 ? inS(v) : `${Math.round(v)} px`, far: v => ed.d.dpi > 150 ? inS(v) : `${Math.round(v)} px` };

const homeAgain = () => cp.src.forEach((id, k) => { [item(id).x, item(id).y] = cp.home[k]; });

/* ---------- QR codes ---------- */
let make = null; const loadMaker = () => make ? Promise.resolve(make) : import('../graphx-it/qr.js').then(m => make = m.default);
const linkOf = t => { t = t.trim(); return /^[\w-]+(\.[\w-]+)+([/?#]\S*)?$/.test(t) ? 'https://' + t : t; };
async function qrShape(text) { const q = (await loadMaker())(0, 'M'); q.addData(unescape(encodeURIComponent(linkOf(text)))); q.make(); const n = q.getModuleCount(), l = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) { let e = x; while (e < n && q.isDark(y, e)) e++; l.push([[x, y], [e, y], [e, y + 1], [x, y + 1]].map(p => p.map(v => v * 100))); x = e; } const o = ownShape(theKit().weldLoops(l, 'nonzero')); return { d: o.d, w0: o.w0, h0: o.h0, n }; }

export const POINTPANELS = {
  'o:points': () => {
    const i = one(); if (!canNode(i)) return ['Edit the points', '<p class="pe-hint">Pick one shape or one set of words first.</p>'];
    if (!nodeOn()) return ['Edit the points', `<p class="pe-hint">${i.t === 'text' ? 'This turns the words into a shape, so you can change any letter by hand. You can’t type in them after that, but Undo brings the words back.' : i.fol ? 'This becomes a shape of its own, so it won’t follow what it was made from anymore.' : 'You’ll see a dot everywhere the edge changes direction.'}</p>${btn('dots', '', `${icon('nodes')} Show the points`, null, 'pe-main')}`];
    const q = all(i)[ed.node]?.q; return ['Edit the points', `<p class="pe-hint">Drag a dot to move it. Double-click the edge to add one.</p>${q ? `<div class="pe-seg">${btn('dotkind', 'curve', 'Smooth curve', !!(q.i || q.o) && !q.c)}${btn('dotkind', 'corner', 'Sharp corner', !(q.i || q.o))}</div><p class="pe-hint">${q.i || q.o ? 'Drag the round handles to change the curve.' : ''}</p>${btn('dotgone', '', `${icon('bin')} Take this dot out`, null, 'pe-line')}` : '<p class="pe-hint"><b>Click a dot to pick it.</b></p>'}<h3>The whole edge</h3><p class="pe-hint">${plural(i.np.l.reduce((n, l) => n + l.length, 0), 'dot')}</p>${btn('dotless', '', 'Fewer dots, smoother edge', null, 'pe-line')}`];
  },
  'o:copies': () => { const c = cpNow(); return ['Copies', `<div class="pe-seg">${btn('cpway', 'rows', 'Rows', c.way === 'rows')}${btn('cpway', 'ring', 'Circle', c.way === 'ring')}</div>${c.way === 'rows' ? num2('x', 'Across', c.x, 1, 20, 1, SAYC.x) + num2('y', 'Down', c.y, 1, 20, 1, SAYC.y) + num2('gap', 'Space between', c.gap, 0, inch(), inch() / 32, SAYC.gap) + btn('cpfill', '', 'Fill the page', null, 'pe-line') : num2('n', 'How many', c.n, 1, 36, 1, SAYC.n) + num2('far', 'How big around', c.far, inch() * .2, Math.max(ed.d.w, ed.d.h), inch() / 16, SAYC.far) + `<label class="pe-check"><input type="checkbox" data-ch="cp" data-k="turn" ${c.turn ? 'checked' : ''}> Turn each one as it goes around</label>`}${c.made.length ? `${btn('cpdone', '', 'Group them together', null, 'pe-main')}${btn('cpoff', '', 'Take the copies away', null, 'pe-line')}` : ''}`]; },
  qr: () => { const i = one()?.qr != null ? one() : null; return ['QR code', `<p class="pe-hint">People point their phone at it and it opens your page.</p><label class="pe-names">Web address or words<textarea data-ch="qr" rows="3" maxlength="600" spellcheck="false" placeholder="facebook.com/heavenlygraphx">${esc(i ? i.qr : '')}</textarea></label>${btn('qrmake', '', i ? 'Change it' : 'Add it to my design', null, 'pe-main')}<p class="pe-hint">Keep it dark on something light, and at least 1 inch wide. Try it with your phone before you make a bunch.</p>`]; }
};
export const DOTS = {
  dots: begin,
  dotgone: () => { if (ed.node == null) return; const l0 = one().np.l, w = whereIs(l0); if (!w) return; if (l0[w[0]].length < 3) { if (l0.length < 2) return toast('It needs at least 2 dots. Delete the whole shape instead.'); edit(l => { l.splice(w[0], 1); ed.node = null; }); return; } edit(l => { l[w[0]].splice(w[1], 1); ed.node = null; }); },
  dotkind: el => edit(l => { const w = whereIs(l); if (!w) return; const o = l[w[0]], q = o[w[1]]; if (el.dataset.v === 'corner') { delete q.i; delete q.o; q.c = 1; return; } const a = o[(w[1] + o.length - 1) % o.length], b = o[(w[1] + 1) % o.length], vx = b.x - a.x, vy = b.y - a.y, m = Math.hypot(vx, vy) || 1, ia = Math.hypot(q.x - a.x, q.y - a.y) / 3, ob = Math.hypot(b.x - q.x, b.y - q.y) / 3; q.i = [-vx / m * ia, -vy / m * ia]; q.o = [vx / m * ob, vy / m * ob]; delete q.c; }),
  dotless: () => edit((l, i) => { ed.node = null; const size = Math.min(i.w0, i.h0); return loopsOf(steps(i.d), 16).map(o => smooth(o, size * .006 * (i.np.soft = (i.np.soft || 0) + 1))); }),
  cpway: el => { const c = cpNow(); if (c.way === 'rows') c.home = c.src.map(id => [item(id).x, item(id).y]); else homeAgain(); c.way = el.dataset.v; fit(); if (c.way === 'ring' && c.n < 2) c.n = 6; lay(); again(); },
  cpfill: () => { const c = cpNow(), S = c.src.map(item), m = inch() * .125; let b = boxOf(S); change(() => S.forEach(i => { i.x += m - b[0]; i.y += m - b[1]; }), 'copies'); b = boxOf(S); c.x = Math.max(1, Math.min(40, Math.floor((ed.d.w - m * 2 + c.gap + .01) / (b[2] - b[0] + c.gap)))); c.y = Math.max(1, Math.min(40, Math.floor((ed.d.h - m * 2 + c.gap + .01) / (b[3] - b[1] + c.gap)))); while (c.x * c.y * S.length > 300) c.y--; lay(); again(); },
  cpdone: () => { const ids = [...cp.src, ...cp.made], g = newId(); change(d => d.items.forEach(i => { if (ids.includes(i.id)) i.g = g; })); cp = null; choose(ids); panel(''); }, cpoff: () => { change(d => { if (cp.way === 'ring') homeAgain(); d.items = d.items.filter(i => !cp.made.includes(i.id)); }); cp = null; again(); paint(); },
  qrmake: async () => { const t = $('[data-ch=qr]', ed.root).value.trim(); if (!t) return toast('Type where it should go first.'); const me = ed, now = one()?.qr != null ? one() : null; let q; try { q = await qrShape(t); } catch (e) { console.error(e); return toast('That’s too much for one code. Try something shorter.'); } if (ed !== me) return; if (now) { change(() => { Object.assign(now, { d: q.d, w0: q.w0, h0: q.h0, h: now.w, qr: t }); }); toast('Changed. Try it with your phone.'); return again(); }
    const s = ed.d.dpi > 150 ? inch() * 1.5 : Math.min(ed.d.w, ed.d.h) * .3, g = newId(), k = s / q.n, c = [ed.d.w / 2, ed.d.h / 2]; place([{ id: newId(), t: 'shape', sh: 'rect', name: 'White behind the code', x: 0, y: 0, w: s + k * 8, h: s + k * 8, r: 0, fill: '#FFFFFF', line: null, g }, { id: newId(), t: 'shape', sh: 'own', name: 'QR code', qr: t, d: q.d, w0: q.w0, h0: q.h0, x: 0, y: 0, w: s, h: s, r: 0, fill: '#000000', line: null, g }], c); toast('There it is. It’s the size you’ll want for a small sign.'); }
};
export function cpSlide(t) { const c = cpNow(), k = t.dataset.k; c[k] = k === 'turn' ? (t.checked ? 1 : 0) : +t.value; const o = $('output', t.closest('label')); if (o) o.textContent = SAYC[k](c[k]); lay(); }
export const cpSettled = t => { if (t.dataset.k === 'turn') cpSlide(t); again(); };
