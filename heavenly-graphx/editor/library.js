/* Her library of ready-made designs. Every one is drawn from this shop's own shapes and free fonts, so she can sell what she makes with it.
   Each file in designs/ exports a list of { id, n: name, g: group, k: 'extra search words', f: a size from FORMATS, bg, make: m => {…} }. */
import { fitText, render, drawItem, drawBack } from './draw.js';
import { FORMATS, maker, newId } from './layouts.js';
import { FLORAL } from './designs/floral.js';
import { HOLIDAY } from './designs/holiday.js';
import { SHOP } from './designs/shop.js';
export const LIBRARY = [...SHOP, ...FLORAL, ...HOLIDAY];
/* 'art' ones have no background and no photos, so they come with a PNG and an SVG and can be sold as files */
export async function build(q) { const f = FORMATS[q.f || 'round'], m = maker(f.w, f.h); await needFonts((q.fonts || []).map(font => ({ font }))); q.make(m); return { w: f.w, h: f.h, dpi: f.dpi, bg: q.bg || 'none', bgk: q.bgk, items: m.items, name: q.n }; }

/* ---- looking through them ---- */
const HERS = ['Posts and stories', 'Print and mail', 'Labels and tags'], docs = new Map(), looks = new Map();
export const groups = () => { const g = [...new Set(LIBRARY.map(q => q.g))]; return [...HERS.filter(x => g.includes(x)), ...g.filter(x => !HERS.includes(x))]; };
export const libDoc = async id => { if (!docs.has(id)) docs.set(id, await build(LIBRARY.find(q => q.id === id))); return JSON.parse(JSON.stringify(docs.get(id))); };
export const search = (find, g) => { const q = find.trim().toLowerCase().split(/\s+/).filter(Boolean); return LIBRARY.filter(x => (!g || q.length || x.g === g) && q.every(w => `${x.n} ${x.g} ${x.k || ''}`.toLowerCase().includes(w.replace(/s$/, '')))); };
/* one small picture of a design, made once */
export async function libLook(id, max = 300) { if (looks.has(id)) return looks.get(id); const { needAll } = await import('./store.js'), d = await libDoc(id); await needAll(d); d.items.forEach(fitText); fillAll(d); const c = render(d, max / Math.max(d.w, d.h)), u = c.toDataURL('image/webp', .85); looks.set(id, u); return u; }
import { pics } from './draw.js';
export const fillAll = d => { for (const i of d.items) { const P = i.t === 'pic' && pics.get(i.src); if (!P) continue; const r = i.w / i.h, q = P.w / P.h, w = q > r ? r / q : 1, h = q > r ? 1 : q / r; i.crop = { w, h, x: (1 - w) / 2, y: (1 - h) / 2 }; } return d; };
/* draw the ones on screen, two at a time, so scrolling stays smooth */
export function showLooks(box, root = null) {
  let on = 0; const line = [], next = () => { if (on > 1 || !line.length) return; const el = line.shift(); if (!el.isConnected) return next(); on++; libLook(el.dataset.look).then(u => { el.innerHTML = `<img src="${u}" alt="">`; }).catch(e => { console.warn(el.dataset.look, e); el.closest('li,button')?.setAttribute('hidden', ''); }).finally(() => { on--; setTimeout(next, 0); }); };
  const io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); line.push(e.target); } }); next(); }, { root, rootMargin: '300px' }); $$('[data-look]', box).forEach(e => io.observe(e)); return () => io.disconnect();
}
let now = '';
export function readyPanel(ed, find) {
  const G = groups(), l = search(find, now); return ['Designs', `<label class="pe-find">${icon('search')}<input type="search" data-ch="find" value="${esc(find)}" placeholder="Christmas, cow, sale…" aria-label="Find a design"></label><button class="pe-line" data-do="panel" data-v="mytemps">${icon('stamp')} My templates</button><div class="pe-chips" role="group" aria-label="Kinds of designs">${['', ...G].map(g => `<button data-do="libgroup" data-v="${esc(g)}" aria-pressed="${now === g}">${g || 'All'}</button>`).join('')}</div>${l.length ? `<div class="pe-lib">${l.map(q => `<button data-do="lib" data-v="${q.id}" aria-label="Use ${esc(q.n)}"><span data-look="${q.id}" class="${q.bg && q.bg !== 'none' ? '' : 'clear'}"></span><b>${esc(q.n)}</b></button>`).join('')}</div>` : '<p class="pe-hint">Nothing by that name. Try a shorter word.</p>'}`, b => { showLooks(b, b); $('.pe-chips [aria-pressed=true]', b)?.scrollIntoView({ block: 'nearest', inline: 'center' }); }];
}
export const setGroup = g => { now = g; };
