/* Get a customer's picture ready: one step at a time, from the picture they sent to the two files for the laser.
   Every step can be skipped, and everything else in the editor still works while it's open. */
import { ed, change, choose, paint, again, item, panel, tidyView, fit, busy, toTab } from './editor.js';
import { pics, sheet, fitText, boxOf } from './draw.js';
import { cutPair } from './svg.js';
import { measure } from './desk.js';

const btn = (act, v, t, cls = 'pe-line', on) => `<button data-do="${act}" data-v="${esc(v)}" class="${cls}" ${on == null ? '' : `aria-pressed="${!!on}"`}>${t}</button>`, next = t => btn('jobnext', '', t || 'Next', 'pe-main');
export const STEPS = [['clean', 'Clean it up'], ['back', 'Take off the background'], ['layers', 'Change words or pieces'], ['line', 'Size and cut line'], ['save', 'Save the files']];
const job = () => ed.d.job, main = () => { const i = item(job().id); return i?.t === 'pic' && i.src ? i : null; };
/* what to trace, for this and for the regular save screen */
export const cutOpts = e => e.d.job ? (({ border = 0, solid = 0, only = 0, plug = 0, smooth = .55 }) => ({ border, solid, only, plug, smooth }))(e.d.job) : { border: +(e.border || 0) };

/* ---------- starting ---------- */
/* the same steps for a design that's already open */
export function startHere() {
  const l = ed.d.items.filter(i => i.t === 'pic' && i.src && !i.hide), big = l.sort((a, b) => b.w * b.h - a.w * a.h)[0], one = l.length === 1 && ed.d.items.length === 1;
  if (!ed.d.items.length) return toast('Add a picture first.'); change(d => { if (d.bg !== 'none') d.bg = 'none'; delete d.bgk; if (d.dpi <= 150) { const k = 1800 / Math.max(d.w, d.h); d.dpi = 300; grow(d, k); } }); ed.d.job = { step: one ? 'clean' : 'line', id: big?.id || '' }; touch(); fit(); toTab();
}
const touch = () => { ed.dirty = 1; import('./editor.js').then(m => m.saveNow()); };
function grow(d, k) { for (const i of d.items) { i.x *= k; i.y *= k; i.w *= k; i.h *= k; if (i.size) i.size *= k; } d.w *= k; d.h *= k; if (d.guides) d.guides = d.guides.map(g => ({ ...g, p: g.p * k })); }

/* ---------- the steps ---------- */
const clearNow = new Map(), isClear = i => { if (!clearNow.has(i.src)) { const P = pics.get(i.src); if (!P) return false; const c = sheet(64, 64), x = c.getContext('2d'); x.drawImage(P.bmp, 0, 0, 64, 64); const d = x.getImageData(0, 0, 64, 64).data; let n = 0; for (let q = 3; q < d.length; q += 4) if (d[q] < 40) n++; clearNow.set(i.src, n > 60); } return clearNow.get(i.src); };
const dpiOf = i => { const P = pics.get(i.src); return P ? Math.round(P.w * (i.crop?.w || 1) / (i.w / ed.d.dpi)) : 0; };
const inLayers = '<p class="pe-hint">Your picture is in layers now, so this part is done. Press Undo if you want the whole picture back.</p>';
const BODY = {
  clean: () => { const i = main(); if (!i) return [inLayers + next()]; if (i.raw && pics.get(i.raw)) { const [h, on] = tidyView(i); return [h.replaceAll('data-do="tidy" data-v="', 'data-do="jobdo" data-v="tidy|').replaceAll('data-do="untidy" data-v="', 'data-do="jobdo" data-v="untidy|') + next(), on]; }
    const P = pics.get(i.src), n = dpiOf(i); return [`<p class="pe-hint">${!P ? '' : n < 150 ? `This picture is small: ${P.w} × ${P.h} dots. Cleaning it up makes it bigger and sharper.` : `This picture is a good size: ${P.w} × ${P.h} dots. If it looks sharp to you, go to the next step.`}</p>${btn('jobdo', 'tidy|', `${icon('spark')} Clean it up`, n < 150 ? 'pe-main' : 'pe-line')}${btn('jobnext', '', n < 150 ? 'It’s fine, skip this' : 'It looks good, next', n < 150 ? 'pe-line' : 'pe-main')}`]; },
  back: () => { const i = main(); if (!i) return [inLayers + next()]; const P = pics.get(i.src); if (P?.from) return [`<p class="pe-hint">The background is off. Look at the edges. If a bit is missing or left behind, fix it by hand.</p>${next()}${btn('jobdo', 'fix|erase', `${icon('pen')} Fix it by hand`)}${btn('jobdo', 'cut|photo', 'Try again, looking for the main thing')}${btn('jobdo', 'cut|color', 'Try again, by color')}${btn('jobdo', 'uncut|', `${icon('undo')} Put the background back`)}`];
    const c = isClear(i); return [`<p class="pe-hint">${c ? 'This one already has a clear background, so you can skip this.' : 'The laser cuts around whatever is left.'}</p>${c ? next() : btn('jobdo', 'cut|', `${icon('wand')} Take off the background`, 'pe-main')}${btn('jobdo', 'fix|color', `${icon('drop')} Tap a color to take off`)}${btn('jobdo', 'fix|lasso', `${icon('lasso')} Draw around a part`)}${c ? '' : btn('jobnext', '', 'Keep the background, skip this')}`]; },
  layers: () => { const i = main(); return [i ? `<p class="pe-hint">Only if something needs to change, like a name or a date. This pulls the picture apart so you can click a piece and change it.</p>${btn('jobnext', '', 'Nothing to change, next', 'pe-main')}${btn('jobdo', 'split|', `${icon('layers')} Make layers`)}` : `<p class="pe-hint">Click any piece on your design to move it, delete it, or put new words in its place.</p>${btn('text', 'mid', `${icon('type')} Add words`)}${next()}`]; },
  line: () => { const j = job(), z = n => `<label><span>${n}</span><input data-ch="job${n[0].toLowerCase()}" inputmode="decimal" autocomplete="off" spellcheck="false"></label>`;
    return [`<h3>Finished size, in inches</h3><div class="pe-geo two">${z('Width')}${z('Height')}</div><div class="pe-seg three">${[2, 4, 5, 8, 10, 11.5].map(n => btn('jobbig', n, n + '″', '')).join('')}</div><p class="pe-hint">Type a size, or tap how long the longest side should be.</p>
    <h3>White border</h3><div class="pe-seg">${[[0, 'None'], [2, 'Thin'], [4, 'Wide']].map(([v, t]) => btn('jobedge', v, t, '', (j.border || 0) === v)).join('')}</div><label class="pe-slide"><span>Exact width<output>${edgeSay(j.border)}</output></span><input type="range" data-ch="jobedge" min="0" max="10" step=".5" value="${j.border || 0}"></label>
    <h3>Smooth out a rough edge</h3><div class="pe-seg">${[[0, 'Off'], [.55, 'A little'], [2.2, 'A lot']].map(([v, t]) => btn('jobsmooth', v, t, '', cutOpts(ed).smooth === v)).join('')}</div>
    <label class="pe-check"><input type="checkbox" data-ch="jobsolid" ${j.solid ? '' : 'checked'}> Cut out the holes inside it too</label><label class="pe-check"><input type="checkbox" data-ch="jobnocut" ${j.nocut ? 'checked' : ''}> I don’t need a cut line, just the picture</label>
    <h3>${j.nocut ? 'Before you print it' : 'Will this cut right?'}</h3><div class="pe-job-check">${checkHtml()}</div>${next()}`, () => sizes()]; },
  save: () => { const j = job(); return [`${finish()}<div class="pe-stack">${btn('get-print', '', `${icon('down')} ${j.nocut ? 'Get the picture' : '1. Get the picture to print'}`, 'pe-main')}${j.nocut ? '' : btn('get-cut', '', `${icon('down')} 2. Get the cut line`, 'pe-main')}</div><p class="pe-hint">${j.nocut ? '' : 'Bring both into xTool. They’re the same size, so they line up. '}Your printer doesn’t print white, so paint the wood white first if the design has white in it.</p>${btn('panel', 'get', 'Other kinds of files')}${j.order ? `<a class="pe-line" href="#/owner/orders">${icon('back')} Back to my orders</a>` : ''}`]; }
};
const edgeSay = b => b ? `${(b / 25.4).toFixed(2)} in` : 'None', finish = () => { const c = ed.cut; return `<div class="pe-fin">${fresh() && !c.none ? `<b>Finished size</b><strong>${inchOf(c.w)} × ${inchOf(c.h)} in</strong><span>${+c.w.toFixed(1)} × ${+c.h.toFixed(1)} mm. ${job().nocut ? 'It' : 'Both files'} should measure this in xTool.</span>` : c?.none && fresh() ? '<b>There’s nothing on this design yet.</b>' : '<b>Finished size</b><span>Measuring…</span>'}</div>`; };
export function jobPanel() {
  const j = job(); if (!j) return null; const at = Math.max(0, STEPS.findIndex(s => s[0] === j.step)), [h, on] = BODY[STEPS[at][0]](), done = j.done || []; if (at > 2) look();
  return ['Get it ready to cut', `<ol class="pe-steps">${STEPS.map(([k, n], q) => `<li class="${q === at ? 'on' : ''}"><button data-do="jobstep" data-v="${k}" ${q === at ? 'aria-current="step"' : ''}><i>${done.includes(k) && q !== at ? icon('check') : q + 1}</i>${n}</button>${q === at ? `<div>${h}</div>` : ''}</li>`).join('')}</ol>`, b => on?.($('.pe-steps li.on', b))];
}

/* ---------- the check ---------- */
const key = () => JSON.stringify(cutOpts(ed)), fresh = () => ed.cut?.base === ed.base && ed.cut.o === key(); let turn = 0;
/* trace it again a moment after anything changes */
function look() { if (fresh() || ed.cutting === ed.base + key()) return; ed.cutting = ed.base + key(); const n = ++turn, me = ed; setTimeout(async () => { if (ed !== me || n !== turn) return; const base = ed.base, o = key(); let r; try { r = await cutPair(ed.d, { ...cutOpts(ed), just: 1, check: 1 }); } catch (e) { if (!e.plain) console.warn(e); r = { none: 1 }; } if (ed !== me || n !== turn) return; me.cut = { ...r, base, o, path: r.lines && new Path2D(r.lines), spot: -1 }; me.cutting = ''; show(); paint(); }, 160); }
function show() { if (ed.tab !== 'job') return; const c = $('.pe-job-check', ed.root), f = $('.pe-steps .pe-fin', ed.root); if (c) c.innerHTML = checkHtml(); if (f) f.outerHTML = finish(); sizes(); }
function sizes() { const c = ed.cut; if (!c?.w) return; for (const [k, v] of [['jobw', c.w], ['jobh', c.h]]) { const e = $(`[data-ch=${k}]`, ed.root); if (e && document.activeElement !== e) e.value = inchOf(v); } }
const row = (ok, t, more = '') => `<li class="${ok ? 'ok' : 'no'}">${icon(ok ? 'check' : 'eye')}<div>${t}${more ? `<div>${more}</div>` : ''}</div></li>`, small = (a, v, t) => btn(a, v, t, 'link');
function checkHtml() {
  const c = ed.cut, j = job(); if (!c || !fresh()) return '<p class="pe-hint" role="status">Checking…</p>'; if (c.none) return '<p class="pe-hint">There’s nothing here to cut yet.</p>'; const l = [], i = main(), n = i ? dpiOf(i) : 0, thin = c.spots.filter(s => s.k === 'thin').length;
  if (!j.nocut) {
    l.push(c.pieces === 1 ? row(1, 'It cuts out in one piece.') : row(0, `It cuts into ${c.pieces} separate pieces.${c.pieces > 1 ? ' That’s fine if you’re gluing them on.' : ''}`, small('jobsee', 'loose', 'Show me') + small('jobjoin', '', 'Join them with a border') + small('jobflag', 'only', 'Keep only the biggest one')));
    if (j.only) l.push(row(1, 'The smaller loose pieces are left off.', small('jobflag', 'only', 'Bring them back')));
    l.push(thin ? row(0, `${thin === 1 ? 'One spot is' : `${c.more ? 'More than ' : ''}${thin} spots are`} thinner than 1/16 inch, so ${thin === 1 ? 'it' : 'they'} could snap.`, small('jobsee', 'thin', 'Show me') + ((j.border || 0) < 2 ? small('jobedge', '2', 'Add a thin border') : '')) : row(1, 'Nothing is too thin.'));
    if (c.tiny) l.push(row(0, `${c.tiny === 1 ? 'One hole is' : `${c.tiny} holes are`} tiny and may not cut clean.`, small('jobflag', 'plug', `Fill ${c.tiny === 1 ? 'it' : 'them'} in`))); else if (j.plug) l.push(row(1, 'The tiny holes are filled in.', small('jobflag', 'plug', 'Put them back')));
  }
  l.push(c.warn ? row(0, c.warn) : row(1, 'It fits your M2.')); if (n && n < 110) l.push(row(0, 'The picture could print blurry at this size.', i.raw ? 'It’s already cleaned up, so make it smaller if you can.' : small('jobstep', 'clean', 'Clean it up'))); else if (n) l.push(row(1, 'The picture is sharp enough to print.')); return `<ul>${l.join('')}</ul>`;
}
/* the white border goes under the design, and the red cut line goes over it */
export function jobUnder(x, Z, k) { const c = ed.cut; if (!shows() || !c.path || !cutOpts(ed).border) return; const m = ed.d.dpi / 25.4; x.save(); x.setTransform(Z * m, 0, 0, Z * m, ed.ox * k, ed.oy * k); x.fillStyle = '#fff'; x.fill(c.path, 'evenodd'); x.restore(); }
const shows = () => ed.tab === 'job' && ed.cut && !ed.drag?.live && ['line', 'save'].includes(job()?.step);
export function jobOver(x, Z, k) {
  if (ed.tab === 'job' && ['line', 'save'].includes(job()?.step)) look(); if (!shows() || job().nocut) return; const c = ed.cut, m = ed.d.dpi / 25.4; if (!c.path) return; x.save(); x.setTransform(Z * m, 0, 0, Z * m, ed.ox * k, ed.oy * k); x.strokeStyle = '#E0201B'; x.lineWidth = 1.6 * k / (Z * m); x.stroke(c.path); x.setTransform(k, 0, 0, k, 0, 0);
  c.spots.forEach((s, n) => { const r = Math.max(13, s.r * m * ed.z + 7), X = s.x * m * ed.z + ed.ox, Y = s.y * m * ed.z + ed.oy, now = n === c.spot; x.beginPath(); x.arc(X, Y, r, 0, 7); x.lineWidth = now ? 7 : 5; x.strokeStyle = '#fff'; x.stroke(); x.lineWidth = now ? 4 : 2.5; x.strokeStyle = s.k === 'thin' ? '#B35A00' : '#1F5FA8'; x.stroke(); }); x.restore();
}

/* ---------- what the buttons do ---------- */
const set = o => { Object.assign(job(), o); touch(); again(); paint(); }, finishStep = () => { const j = job(), d = new Set(j.done || []); d.add(j.step); j.done = [...d]; };
/* make the finished piece an exact size, border and all */
async function sizeTo(want, side) {
  busy('Changing the size…'); try { for (let n = 0; n < 3; n++) { const o = cutOpts(ed), r = await cutPair(ed.d, { ...o, just: 1 }), now = side === 'w' ? r.w : side === 'h' ? r.h : Math.max(r.w, r.h), b = o.border * 2; if (Math.abs(now - want) < .03) break; if (want - b < 3) { toast('That’s too small with this border. Make the border thinner first.'); break; } change(d => grow(d, (want - b) / (now - b)), 'jobsize'); ed.d.items.forEach(i => { if (i.t === 'text') { const { x, y } = i; fitText(i); i.x = x; i.y = y; } }); } fit(); } catch (e) { toast(e.plain || 'It couldn’t change the size. Try again.'); } finally { busy(''); again(); paint(); }
}
const typedSize = (el, side) => { const v = measure(el.value.replace(/^\s*([\d\s./½¼¾-]+)\s*$/, '$1 in')) / ed.d.dpi * 25.4; if (!(v >= 5 && v <= 1300)) { sizes(); el.value = inchOf(side === 'w' ? ed.cut?.w : ed.cut?.h); return toast('Type a size in inches, like 4 or 3 1/2.'); } sizeTo(v, side); };
export const JOB = {
  jobstart: () => startHere(), jobstep: el => { finishStep(); set({ step: el.dataset.v }); $('.pe-body', ed.root).scrollTop = 0; }, jobnext: () => { finishStep(); const n = STEPS.findIndex(s => s[0] === job().step); choose([]); set({ step: STEPS[Math.min(STEPS.length - 1, n + 1)][0] }); $('.pe-body', ed.root).scrollTop = 0; },
  /* the regular tools, pointed at the customer's picture */
  jobdo: (el, DO) => { const [act, v] = el.dataset.v.split('|'), i = main(); if (!i) return; choose([i.id]); return DO[act]({ dataset: { v } }); },
  jobbig: el => sizeTo(+el.dataset.v * 25.4), jobedge: el => set({ border: +el.dataset.v }), jobsmooth: el => set({ smooth: +el.dataset.v }), jobflag: el => set({ [el.dataset.v]: job()[el.dataset.v] ? 0 : 1 }),
  jobjoin: async () => { busy('Finding the thinnest border that joins them…'); try { const o = cutOpts(ed); for (const b of [1, 1.5, 2, 3, 4, 5, 6, 8, 10]) { if (b <= o.border) continue; const r = await cutPair(ed.d, { ...o, border: b, just: 1 }); if (r.pieces === 1) { set({ border: b }); return toast(`A ${(b / 25.4).toFixed(2)} inch border makes it one piece.`); } } toast('They’re too far apart for a border. Drag the pieces closer together first.'); } catch (e) { toast(e.plain || 'That didn’t work. Try again.'); } finally { busy(''); } },
  /* zoom in on the next spot that needs a look */
  jobsee: el => { const c = ed.cut, l = (c?.spots || []).map((s, n) => [s, n]).filter(([s]) => s.k === el.dataset.v); if (!l.length) return; const [s, n] = l.find(([, n]) => n > c.spot) || l[0], m = ed.d.dpi / 25.4, fitZ = Math.min(ed.sw / ed.d.w, ed.sh / ed.d.h); c.spot = n; ed.z = Math.min(fitZ * 8, Math.max(fitZ, Math.min(ed.sw, ed.sh) / 5 / (Math.max(3, s.r) * m))); ed.ox = ed.sw / 2 - s.x * m * ed.z; ed.oy = ed.sh / 2 - s.y * m * ed.z; ed.fit = false; choose([]); paint(); if (l.length > 1) toast(`${l.findIndex(q => q[1] === n) + 1} of ${l.length}. Press “Show me” again for the next one.`); }
};
export const JOBSET = { jobw: el => typedSize(el, 'w'), jobh: el => typedSize(el, 'h'), jobsolid: el => set({ solid: el.checked ? 0 : 1 }), jobnocut: el => set({ nocut: el.checked ? 1 : 0 }), jobedge: el => set({ border: +el.value }) };
export const jobSlide = el => { const o = $('output', el.closest('label')); if (o) o.textContent = edgeSay(+el.value); };
