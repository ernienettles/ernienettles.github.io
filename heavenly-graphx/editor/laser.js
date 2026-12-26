/* Red cuts, blue scores, black engraves. Marking pieces while she designs, seeing what the laser will do, and saving it for any program. */
import { ed, sel, one, change, again, bar, btn } from './editor.js';
import { render, sheet } from './draw.js';
import { designSvg, bigPicture, getReady, vectorOnly } from './svg.js';
import { JOBS, jobOf, setJob, laserParts, laserSvg } from './lines.js';
import { FORMATS, writeFiles } from './formats.js';
import { costBox } from './cutview.js';

Object.assign(ICON, { beam: '<path d="M12 2v9M8 2h8M12 14.500v.010M7.500 13l-2-1.500M16.500 13l2-1.500M8.500 17l-2 2M15.500 17l2 2M3 21.500h18"/>' });
const key = d => JSON.stringify([d.w, d.h, d.dpi, d.bg, d.items]), seen = { };
/* the drawing for this design, worked out once and kept until something changes */
export async function parts(d) { const k = key(d); if (seen.k === k) return seen.p; const p = await laserParts(d); seen.k = k; return seen.p = p; }
export const partsNow = d => seen.k === key(d) ? seen.p : null;
const dot = k => `<i class="pe-dot pe-job-${k}"></i>`, legend = p => `<ul class="pe-legend">${Object.entries(JOBS).filter(([k]) => p[k].length).map(([k, [n]]) => `<li>${dot(k)} ${n}</li>`).join('')}</ul>`;
const inch = v => +(v / 25.4).toFixed(2), file = d => slugOf(d.name) || 'design';

function look(p, d) {
  if (p.fail) return '<p class="pe-hint">That couldn’t be worked out. Close some other tabs and open this again.</p>'; const left = d.items.filter(i => !i.hide && !jobOf(i)).length;
  if (p.empty) return `<p class="pe-hint"><b>There’s nothing here the laser can follow yet.</b> ${p.pics ? 'A photo has no lines in it. Click it and press “Make layers” to turn it into shapes first.' : 'Add some words or a shape.'}</p>`;
  return `${laserSvg(p, 'pe-laser')}${legend(p)}<div class="pe-fin"><b>Finished size</b><strong>${inch(p.w)} × ${inch(p.h)} in</strong><span>${+p.w.toFixed(1)} × ${+p.h.toFixed(1)} mm in every program</span></div>
  <p class="pe-hint">${p.auto === 'edge' ? `You haven’t marked anything, so the outside gets cut and ${p.silent ? 'the shapes inside get scored' : p.engrave.length ? 'the darker parts get engraved' : 'nothing gets engraved'}. To pick for yourself, click a piece on your design and press “Laser”.` : p.auto === 'colors' ? 'It’s using the red, blue and black that were already in your file.' : left ? `${left === 1 ? 'One piece isn’t' : `${left} pieces aren’t`} marked, so the laser skips ${left === 1 ? 'it' : 'them'}.` : ''}${p.gone ? ` ${p.gone === 1 ? 'One doubled line was' : `${p.gone} doubled lines were`} taken out, so nothing gets cut twice.` : ''}${!p.cut.length ? ' <b>Nothing is marked to be cut.</b>' : ''}${p.emoji ? ' <b>Emoji can’t be cut, so they’re left out.</b> Use a shape instead.' : ''}${p.pics && !p.empty ? ' Photos only go in the PNG.' : ''}</p>`;
}
export const LASERPANELS = {
  'o:laser': () => { const S = sel(), k = S.length && S.every(i => jobOf(i) === jobOf(S[0])) ? jobOf(S[0]) : null, pic = S.every(i => i.t === 'pic'); return ['Laser', pic ? `<p class="pe-hint">A photo has no lines for the laser to follow. Turn it into shapes first, then you can mark each one.</p>${S.length === 1 && S[0].src ? btn('split', '', `${icon('layers')} Make layers`, null, 'pe-main') : ''}` : `<p class="pe-hint">What should the laser do with ${S.length > 1 ? 'these' : 'this'}?</p><div class="pe-ops pe-jobs">${Object.entries(JOBS).map(([v, [n, , t]]) => `<button data-do="job" data-v="${v}" aria-pressed="${k === v}">${dot(v)}<span><b>${n}</b>${t}</span></button>`).join('')}<button data-do="job" data-v="" aria-pressed="${k === ''}">${dot('none')}<span><b>Color only</b>The laser skips it</span></button></div><div class="pe-stack">${btn('panel', 'lasers', `${icon('eye')} See what the laser will do`, null, 'pe-line')}</div>`]; },
  lasers: () => { const d = ed.d, p = partsNow(d); if (!p) work(d); return ['Laser files', `<div class="pe-lasers">${p ? look(p, d) : '<p class="pe-hint" role="status">Working it out…</p>'}</div>${p && (p.empty || p.fail) ? '' : `${p ? btn('watch', '', `${icon('play')} Watch it cut and check it`, null, 'pe-main') + costBox(p, d) : ''}<h3>Save the files</h3>${btn('laserall', '', `${icon('down')} Save every kind in one zip`, null, 'pe-line')}<h3>Or just the one you need</h3><div class="pe-kinds2">${FORMATS.map(([k, n, t]) => `<button data-do="laserone" data-v="${k}"><b>${n}</b><span>${t}</span></button>`).join('')}</div>${vectorOnly(d) ? `<h3>Sell it</h3><p class="pe-hint">People pay, and download all of these.</p>${btn('site-files', '', 'Sell these files as a download')}` : ''}`}`]; }
};
let busy = 0; async function work(d) { const me = ed, k = key(d); if (busy === k) return; busy = k; await new Promise(r => setTimeout(r, 40)); try { await parts(d); } catch (e) { console.error(e); seen.k = k; seen.p = { fail: 1, cut: [], score: [], engrave: [] }; } if (busy === k) busy = 0; if (ed === me && ed.tab === 'lasers') { if (key(ed.d) === k) again(); else work(ed.d); } }

/* ---------- a design as a set of files ---------- */
/* just the part the laser drawing covers, so the picture and the lines are the same size and sit on top of each other */
export const trimmed = (d, p) => { const K = d.dpi / 25.4, x = p.x * K, y = p.y * K; return { ...d, w: p.w * K, h: p.h * K, items: d.items.map(i => ({ ...i, x: i.x - x, y: i.y - y })) }; };
export const colored = d => d.items.some(i => !i.hide && !jobOf(i)) || d.bg && d.bg !== 'none';
export async function designSet(d, want, name = 'Design') {
  await getReady(d); const p = await parts(d); if (p.empty) throw Object.assign(Error('empty'), { plain: 'There’s nothing here the laser can follow. Add some words or a shape.' }); const t = trimmed(d, p), c = render(t, 420 / Math.max(t.w, t.h), { paper: '#FFFFFF' }), out = await writeFiles(p, want, { title: name, cover: c.toDataURL('image/png') });
  if (want.includes('png')) { const { blob } = await bigPicture(t, d.dpi > 150 ? Math.max(1, Math.min(4, 300 / d.dpi)) : 2, {}, (q, dpi) => sizedPng(q, dpi)); out.png = new Uint8Array(await blob.arrayBuffer()); }
  if (want.includes('svg') && p.auto !== 'colors' && colored(d)) out.color = new TextEncoder().encode(await designSvg({ ...t, items: t.items.filter(i => !jobOf(i)) })); return { p, files: out };
}
export const named = (base, files) => FORMATS.flatMap(([k]) => [...(files[k] ? [[`${base}.${k}`, files[k]]] : []), ...(k === 'svg' && files.color ? [[`${base}-color.svg`, files.color]] : [])]);
/* how it'll look for real: the board in wood, the engraving burned in, and any color printed on top */
export async function onWood(d, max = 900, bare) {
  await getReady(d); const p = await parts(d); if (p.empty) return null; const m = bare ? 0 : max * .04, k = (max - 2 * m) / Math.max(p.w, p.h), c = sheet(p.w * k + 2 * m, p.h * k + 2 * m), x = c.getContext('2d'), P = l => new Path2D(l.map(q => q.map(([a, ...v]) => a + v.join(' ')).join('')).join('')), wood = (await load3d()).woodTile('light'), t = trimmed(d, p);
  const shut = p.cut.filter(q => q.at(-1)[0] === 'Z'), board = P(shut.length ? shut : [[['M', 0, 0], ['L', p.w, 0], ['L', p.w, p.h], ['L', 0, p.h], ['Z']]]); x.translate(m, m); x.scale(k, k); const f = x.createPattern(wood, 'repeat'), s = Math.max(p.w, p.h) * .7 / wood.width; f.setTransform(new DOMMatrix([s, 0, 0, s, 0, 0])); x.save(); if (!bare) x.shadowColor = 'rgba(70,46,30,.4)'; x.shadowBlur = max * .012; x.shadowOffsetY = max * .005; x.fillStyle = f; x.fill(board, 'evenodd'); x.restore();
  if (colored(d)) { x.save(); x.clip(board, 'evenodd'); const q = render({ ...t, items: t.items.filter(i => !jobOf(i)) }, k * 25.4 / d.dpi); x.drawImage(q, 0, 0, p.w, p.h); x.restore(); } if (!(bare && p.auto === 'edge')) { x.fillStyle = 'rgba(66,36,18,.86)'; x.fill(P(p.engrave), 'evenodd'); x.lineJoin = 'round'; x.lineWidth = Math.max(.35, 1.2 / k); x.strokeStyle = 'rgba(84,48,26,.8)'; x.stroke(P(p.score)); } x.lineJoin = 'round'; x.strokeStyle = 'rgba(84,48,26,.55)'; x.lineWidth = .8 / k; x.stroke(P(p.cut)); return c;
}
async function save(el, f) { const h = el.innerHTML; if (el.disabled) return; el.disabled = true; el.innerHTML = 'One moment…'; await new Promise(r => setTimeout(r, 30)); try { await f(); } catch (e) { if (!e.plain) console.error(e); toast(e.plain || 'That file couldn’t be made. Close some other tabs and try again.'); } if (el.isConnected) { el.disabled = false; el.innerHTML = h; } }
const MIME = { svg: 'image/svg+xml', png: 'image/png', pdf: 'application/pdf' };
export const LASER = {
  job: el => { const S = sel().filter(i => i.t !== 'pic' && !i.lock), v = el.dataset.v; if (!S.length) return; const ids = new Set(S.map(i => i.wid).filter(Boolean)); change(d => { for (const i of d.items) if (S.includes(i) || i.wid && ids.has(i.wid)) setJob(i, v, d.w); }); again(); bar(); },
  laserone: el => save(el, async () => { const d = ed.d, k = el.dataset.v, { p, files } = await designSet(d, [k], d.name); saveFile(new Blob([files[k]], { type: MIME[k] || 'application/octet-stream' }), `${file(d)}-${sizeTag(p.w, p.h)}.${k}`); toast(`Saved. It should measure ${sizeWords(p.w, p.h)}.`); }),
  laserall: el => save(el, async () => { const d = ed.d, { p, files } = await designSet(d, FORMATS.map(f => f[0]), d.name), n = `${file(d)}-${sizeTag(p.w, p.h)}`; saveFile(zipUp(named(n, files)), `${n}.zip`); toast('Saved to your downloads. Every kind is in there.'); })
};
