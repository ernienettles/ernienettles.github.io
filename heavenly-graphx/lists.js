'use strict';
/* Everything she picks from when she sells: scents, colors, clip sizes, melt shapes, boxes and extra charges.
   Each one is a plain list in S (S.scents, S.waxColors and S.lists), changed from a form on her dashboard.
   relist() puts the lists to work in the design tools, so nothing here ever needs a change to the code. */

const BUILT = { claws: { ...GX.claws }, clawsFor: { ...GX.clawsFor }, lens: { ...GX.lens }, plates: { ...GX.plates }, colors: { ...GX.colors }, backs: { ...GX.backs }, fronts: { ...GX.fronts }, extras: { ...GX.extras }, melts: { ...MELTS }, one: { ...ONE_MELT }, tops: { ...TOPPINGS }, labels: { ...LABELS }, ideas: { ...BOX_IDEAS }, boxes: { ...BOX_SIZES } };
const refill = (o, l) => { for (const k in o) delete o[k]; Object.assign(o, l); }, mine = k => (S.lists ||= {})[k];

/* where each list comes from until she changes it */
const LIST = {
  claws: () => mine('claws') || Object.keys(BUILT.claws).map(id => ({ id, name: BUILT.claws[id][0], color: BUILT.claws[id][1], see: BUILT.claws[id][2] || 0, sizes: Object.keys(BUILT.clawsFor).filter(s => BUILT.clawsFor[s].includes(id) && clawOn(s, id)) })).filter(c => Object.values(BUILT.clawsFor).some(l => l.includes(c.id))),
  sizes: () => mine('sizes') || Object.keys(BUILT.lens).map(id => ({ id, name: BUILT.lens[id][0], long: BUILT.lens[id][1] * 4, like: id })),
  colors: () => mine('colors') || Object.entries(BUILT.colors).map(([id, [name, color]]) => ({ id, name, color })),
  backs: () => mine('backs') || Object.entries(BUILT.backs).filter(([id]) => id !== 'none').map(([id, [name, color]]) => ({ id, name, color })),
  fronts: () => mine('fronts') || Object.entries(BUILT.fronts).map(([id, [name]]) => ({ id, name })),
  shapes: () => mine('shapes') || Object.entries(BUILT.melts).map(([id, name]) => ({ id, name, one: BUILT.one[id] })),
  tops: () => mine('tops') || Object.entries(BUILT.tops).map(([id, [name, color]]) => ({ id, name, color, like: id })),
  labels: () => mine('labels') || Object.entries(BUILT.labels).map(([id, [name]]) => ({ id, name })),
  ideas: () => mine('ideas') || Object.entries(BUILT.ideas).map(([id, [name]]) => ({ id, name })),
  boxes: () => mine('boxes') || Object.entries(BUILT.boxes).map(([id, b]) => ({ id, name: b.name, wide: b.wide, deep: b.deep })),
  adds: () => mine('adds') || []
};
const woodIn = z => { const mm = clipWide({ len: z.id }), wide = +(mm / 25.4).toFixed(2), q = BUILT.plates[z.id] || BUILT.plates[z.like] || BUILT.plates.in4; return { wide, tall: z.tall || +(wide * q.h / q.w).toFixed(2) }; };

/* a label made from her own picture */
const picLabel = r => (x, w, h) => { const im = PICS.get(r.src); x.fillStyle = r.words === 'light' ? '#2E3230' : '#FFFDFB'; x.fillRect(0, 0, w, h); if (im) { const k = Math.max(w / im.width, h / im.height); x.drawImage(im, (w - im.width * k) / 2, (h - im.height * k) / 2, im.width * k, im.height * k); } return r.words === 'light' ? ['#FFFFFF', '#FFFFFF', '#FFFFFF'] : ['#2B2826', '#2B2826', '#2B2826']; };

function relist() {
  { const l = [...LIST.sizes()].sort((a, b) => b.long - a.long), lens = {}, plates = { ...BUILT.plates }; for (const z of l) { lens[z.id] = [z.name, z.long / 4]; const p = BUILT.plates[z.like] || BUILT.plates.in4, h = z.tall ? 9.7 * z.tall / woodIn(z).wide : p.h; plates[z.id] = { ...p, h: Math.max(1.8, Math.min(6.4, h)), like: z.like }; } GX.lens = lens; GX.plates = plates; }
  { const l = LIST.claws(), all = { ...BUILT.claws }, by = {}; for (const c of l) all[c.id] = [c.name, c.color, ...(c.see ? [1] : [])]; for (const z in GX.lens) { by[z] = l.filter(c => c.sizes.includes(z)).map(c => c.id); if (!by[z].length) by[z] = ['clear']; } GX.claws = all; GX.clawsFor = by; }
  /* anything built in that she took off the list stays known, so older designs still open. It just isn't offered. */
  const flat = (set, base, put) => { const l = LIST[set](), o = {}; for (const r of l) o[r.id] = put(r); for (const k in base) if (!(k in o)) o[k] = base[k]; return o; };
  GX.colors = flat('colors', BUILT.colors, r => [r.name, r.color]); GX.backs = { none: BUILT.backs.none, ...flat('backs', BUILT.backs, r => [r.name, r.color]) };
  GX.fronts = flat('fronts', BUILT.fronts, r => [r.name, r.color || BUILT.fronts[r.id]?.[1] || '#EADFD3', ...(r.src ? [r.src] : [])]);
  { const l = LIST.shapes(); refill(MELTS, { ...Object.fromEntries(l.map(r => [r.id, r.name])) }); refill(ONE_MELT, Object.fromEntries(l.map(r => [r.id, r.one || r.name.toLowerCase()]))); refill(MOLDS, Object.fromEntries(l.filter(r => r.loops).map(r => [r.id, r.loops]))); refill(MELT_PICS, Object.fromEntries(l.filter(r => r.src).map(r => [r.id, r.src]))); }
  refill(TOPPINGS, flat('tops', BUILT.tops, r => [r.name, r.color, r.like]));
  refill(LABELS, flat('labels', BUILT.labels, r => BUILT.labels[r.id] ? [r.name, BUILT.labels[r.id][1]] : [r.name, picLabel(r)]));
  { const l = LIST.ideas(); refill(BOX_IDEAS, Object.fromEntries(l.map(r => [r.id, [r.name, r.box ? { box: r.box } : BUILT.ideas[r.id][1]]]))); refill(BOX_PICS, Object.fromEntries(l.filter(r => r.src).map(r => [r.id, r.src]))); }
  { const o = {}; for (const b of [...LIST.boxes()].sort((a, b) => (a.id === 'melter') - (b.id === 'melter') || a.wide * a.deep - b.wide * b.deep)) { const was = BUILT.boxes[b.id], same = was && was.wide === b.wide && was.deep === b.deep; o[b.id] = { name: b.name, wide: b.wide, deep: b.deep, across: same ? was.across : Math.floor(Math.min(b.wide, (b.wide * INCH - .43) / PITCH)), down: same ? was.down : Math.max(1, Math.floor(b.deep) - 1) }; } refill(BOX_SIZES, o); }
  picsReady();
}

/* ---------- the forms ---------- */
const TOOL_KINDS = { gx: 'Name clips', lg: 'Logo clips', wx: 'Poured wax melts', mb: 'Message boxes', ns: 'Nursery signs', bd: 'From scratch designs', py: 'Scan to pay signs' };
const SEASONS = { '': 'Until I turn it off', spring: 'March to May', summer: 'June to August', fall: 'September to November', winter: 'December to February' };
const CLAW_STYLES = { in4: 'Long, flared top', in5: 'Long, slanted teeth', in2: 'Short and tall' };
const FIELD = {
  color: (f, v) => `<input type="color" data-f="${f.k}" value="${esc(v || '#E7C9B5')}" aria-label="${f.t || 'Color'}">`,
  text: (f, v, r) => `<label class="row-text ${f.label ? '' : 'bare'}">${f.label ? `<span>${f.label}</span>` : ''}<input data-f="${f.k}" value="${esc(v ?? '')}" maxlength="${f.max || 40}" placeholder="${f.eg || ''}" ${f.label ? '' : `aria-label="${f.t || 'Name'}"`}></label>`,
  num: (f, v) => `<label class="row-text"><span>${f.label}</span><span class="row-num"><input data-f="${f.k}" inputmode="decimal" value="${esc(v ?? '')}" data-low="${f.low}" data-high="${f.high}" data-say="${esc(f.label)}"> inches</span></label>`,
  cash: (f, v) => `<label class="row-text"><span>${f.label || 'Price'}</span><span class="cash"><i>$</i><input data-f="${f.k}" inputmode="decimal" value="${esc(v ?? '')}" data-low="0" data-high="999" data-say="price"></span></label>`,
  pick: (f, v) => `<label class="row-text"><span>${f.label}</span><select data-f="${f.k}">${Object.entries(typeof f.list === 'function' ? f.list() : f.list).map(([k, t]) => `<option value="${k}" ${k === (v || '') ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`,
  many: (f, v) => `<fieldset class="row-many" data-many="${f.k}"><legend>${f.label}</legend>${Object.entries(f.list()).map(([k, t]) => `<label><input type="checkbox" value="${k}" ${(v || []).includes(k) ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}</fieldset>`,
  check: (f, v) => `<label class="row-check"><input type="checkbox" data-f="${f.k}" ${v ? 'checked' : ''}> ${f.label}</label>`,
  pic: (f, v) => `<img class="row-pic" data-f="${f.k}" src="${esc(v)}" alt="" width="64" height="64">`
};
const switchBox = (on, name) => `<label class="on-switch"><input type="checkbox" data-f="on" role="switch" ${on ? 'checked' : ''} aria-label="${name ? `Sell ${esc(name)}` : 'Sell this'}"><i></i><span></span></label>`;
const NAME = { k: 'name', type: 'text' }, COLOR = { k: 'color', type: 'color' };
/* set: where its on and off switch is kept. add: what the button says. pic: the picture for ones that came with the site */
const FORMS = {
  claws: { t: 'Claw colors', say: 'Check the sizes you have each color in. Uncheck them all when you run out.', add: 'Add a claw color', fields: [COLOR, NAME, { k: 'sizes', type: 'many', label: 'I have it in', list: () => Object.fromEntries(Object.entries(GX.lens).map(([k, v]) => [k, v[0]])) }, { k: 'see', type: 'check', label: 'See-through' }], fresh: () => ({ color: '#E3A7B4', sizes: Object.keys(GX.lens) }), see: 'graphx-it/clip', cards: 1 },
  sizes: { t: 'Clip sizes', say: 'Measure the wood, not the claw. Your print and cut files come out exactly this size.', add: 'Add a clip size', set: 'lens', keep: 'lens', fields: [{ ...NAME, label: 'What do you call it?', eg: '3 inch' }, { k: 'long', type: 'num', label: 'How long is the claw?', low: 1, high: 5 }, { k: 'wide', type: 'num', label: 'How wide is the wood?', low: .75, high: 8 }, { k: 'tall', type: 'num', label: 'How tall is the wood in the middle?', low: .3, high: 5 }, { k: 'like', type: 'pick', label: 'Which claw is it like?', list: CLAW_STYLES }, { k: 'price', type: 'cash', label: 'Price of a name clip' }], load: z => ({ ...z, ...woodIn(z), price: clipPrice({ len: z.id }) }), fresh: () => ({ name: '', long: 3, wide: 2.95, tall: .94, like: 'in4', price: clipPrice({}) }), see: 'graphx-it/clip', cards: 1 },
  colors: { t: 'Letter colors', add: 'Add a letter color', set: 'colors', fields: [COLOR, NAME], see: 'graphx-it/clip' },
  backs: { t: 'Edge colors', say: 'The layer that shows around the letters.', add: 'Add an edge color', set: 'backs', fields: [COLOR, NAME], see: 'graphx-it/clip' },
  fronts: { t: 'Clip patterns', say: 'Add any pattern you’ve made or have the rights to sell. Wide pictures fit best.', addPic: 'Add a pattern from a picture', set: 'fronts', fields: [{ k: 'src', type: 'pic' }, NAME], pic: id => `img/fronts/${id}.webp`, see: 'graphx-it/clip' },
  shapes: { t: 'Wax melt shapes', say: 'To add one, use a dark shape on a plain light background. A photo of your mold’s outline or a cut file picture works.', addPic: 'Add a shape from a picture', set: 'melts', fields: [{ k: 'src', type: 'pic' }, { ...NAME, eg: 'Snowmen' }, { k: 'one', type: 'text', label: 'Just one is a', eg: 'snowman' }], pic: id => `img/melt-${id}.webp`, see: 'wax-melt-bar/box' },
  tops: { t: 'Toppings', add: 'Add a topping', set: 'tops', fields: [COLOR, NAME, { k: 'like', type: 'pick', label: 'It looks like', list: { petals: 'Petals', lavender: 'Little buds', shimmer: 'Glitter' } }], fresh: () => ({ like: 'petals' }), see: 'wax-melt-bar' },
  labels: { t: 'Wax melt labels', say: 'For your own, leave the middle of the picture plain so the words are easy to read.', addPic: 'Add a label from a picture', set: 'labels', fields: [{ k: 'src', type: 'pic', own: 1 }, NAME, { k: 'words', type: 'pick', label: 'The words are', list: { dark: 'Dark', light: 'White' }, own: 1 }], see: 'wax-melt-bar' },
  ideas: { t: 'Finished wax melt boxes', say: 'Customers can start from any of these. To add one, design it like a customer would, then press “Keep this as a finished box”.', link: ['wax-melt-bar/box', 'Design a new one'], set: 'boxes', fields: [{ k: 'src', type: 'pic' }, NAME], pic: id => `img/box-${id}.webp`, see: 'wax-melt-bar/box' },
  boxes: { t: 'Box sizes', say: 'Measure the inside. The site uses the smallest box the message fits in.', add: 'Add a box size', keep: 'boxes', fields: [{ ...NAME, label: 'What do you call it?', eg: 'medium box' }, { k: 'wide', type: 'num', label: 'Wide inside', low: 4, high: 16 }, { k: 'deep', type: 'num', label: 'Front to back inside', low: 3, high: 14 }], fresh: () => ({ wide: 9, deep: 6 }), see: 'wax-melt-bar/box', cards: 1 },
  adds: { t: 'Extras that cost more', say: 'Things people can add for a little more, like gift wrap. They show up right above the price.', add: 'Add an extra', set: 'adds', fields: [{ ...NAME, label: 'What is it?', eg: 'Gift wrap', max: 50 }, { k: 'price', type: 'cash', label: 'How much more?' }, { k: 'for', type: 'many', label: 'Offer it on', list: () => TOOL_KINDS }], fresh: () => ({ price: '', for: ['gx'] }), cards: 1, after: '<p class="own-tip">For something in your shop, like a sign, press “Change something I sell” and fill in “An extra they can add”.</p>' },
  extras: { t: 'Clay bows and other add-ons', only: 1, set: 'extras' }, fonts: { t: 'Lettering styles', only: 1, set: 'fonts' }
};
const HUB = [['Hair claw clips', [['claws', 'Claw colors', 'And which sizes they come in'], ['sizes', 'Clip sizes', 'Measurements and prices'], ['fronts', 'Patterns', 'Add your own too'], ['colors', 'Letter colors', ''], ['backs', 'Edge colors', 'Around the letters'], ['fonts', 'Lettering styles', ''], ['extras', 'Clay bows and add-ons', '']]],
  ['Wax melts', [['scents', 'Scents', 'Everyday and seasonal'], ['wax', 'Wax colors', ''], ['shapes', 'Shapes', 'Add one from a picture'], ['tops', 'Toppings', ''], ['boxes', 'Box sizes', 'And the melter'], ['ideas', 'Finished boxes', 'What people can start from'], ['labels', 'Labels', '']]],
  ['Everything', [['adds', 'Extras that cost more', 'Like gift wrap']]]];
OWN_VIEWS.tools = () => shell('My design tools', HUB.map(([t, l]) => `<h2>${t}</h2><div class="own-picks">${l.map(([k, n, say]) => `<a href="#/owner/list/${k}"><b>${n}</b>${say ? `<span>${say}</span>` : ''}</a>`).join('')}</div>`).join(''), 'Pick what you want to change.');
const toolShell = (t, body, say) => shell(t, body, say).replace(/href="#\/owner">(<svg.*?<\/svg>) Back to my dashboard/, 'href="#/owner/tools">$1 Back to my design tools');

function rowOf(k, r = {}) {
  const F = FORMS[k], own = !!(r.src || !r.id), built = r.id && r.id in ({ claws: BUILT.claws, sizes: BUILT.lens, colors: BUILT.colors, backs: BUILT.backs, fronts: BUILT.fronts, shapes: BUILT.melts, tops: BUILT.tops, labels: BUILT.labels, ideas: BUILT.ideas, boxes: BUILT.boxes }[k] || {}), v = F.load && r.id ? F.load(r) : r;
  return `<li class="own-row ${F.cards ? 'card-row' : ''}" data-id="${r.id || ''}">${F.fields.filter(f => !f.own || own).map(f => FIELD[f.type](f, f.type === 'pic' && !r.src && F.pic ? F.pic(r.id) : v[f.k], r)).join('')}<span class="row-end">${F.set ? switchBox(!r.id || on(F.set, r.id), r.name) : ''}${built && (F.keep || F.set) ? '' : '<button type="button" class="link" data-act="row-out">Remove</button>'}</span></li>`;
}
let rowData = {}; /* outlines and boxes that go with a row but don't show in the form */
OWN_VIEWS.list = k => {
  if (k === 'scents') return scentPage(); if (k === 'wax') return waxPage(); const F = FORMS[k]; if (!F) return OWN_VIEWS.tools(); rowData = {};
  if (F.only) return toolShell(F.t, `<form data-form="own-only" data-k="${k}"><fieldset class="own-checks"><legend class="sr">${F.t}</legend>${Object.entries(GX[F.set]).filter(([id]) => id !== 'none').map(([id, v]) => `<label><input type="checkbox" name="on" value="${id}" ${on(F.set, id) ? 'checked' : ''}><span>${Array.isArray(v) ? v[0] : v}</span></label>`).join('')}</fieldset><div class="own-savebar"><button class="btn">Save</button></div></form>`, 'Take the check mark off and customers won’t see it.');
  const l = LIST[k](); l.forEach(r => rowData[r.id] = r);
  return toolShell(F.t, `<form data-form="own-list" data-k="${k}" novalidate>${F.addPic ? `<label class="btn btn-line own-addpic">${icon('plus')} ${F.addPic}<input class="sr" type="file" accept="image/*" data-in="row-pic"></label>` : F.link ? `<a class="btn btn-line own-addpic" href="#/${F.link[0]}">${icon('plus')} ${F.link[1]}</a>` : ''}<ul class="own-rows ${F.cards ? 'cards' : ''}">${l.map(r => rowOf(k, r)).join('')}</ul>${F.add ? `<button type="button" class="btn btn-line" data-act="row-add">${icon('plus')} ${F.add}</button>` : ''}${k === 'boxes' ? `<p class="own-gap">${switchLine('melter', 'Offer the white magnolia melter', on('boxes', 'melter'))}</p>` : ''}${F.after || ''}<div class="own-savebar"><button class="btn">Save</button></div></form>`, F.say || 'Switch one off and customers won’t see it. Your older orders keep it.');
};
const switchLine = (name, t, on) => `<label class="on-switch wide"><input type="checkbox" name="${name}" role="switch" ${on ? 'checked' : ''}><i></i><b>${t}</b></label>`;
ACT['row-out'] = el => { el.closest('.own-row').remove(); dirty = true; };
ACT['row-add'] = el => { const f = el.closest('form'), k = f.dataset.k, u = $('.own-rows', f); u.insertAdjacentHTML('beforeend', rowOf(k, FORMS[k].fresh?.() || {})); $('[data-f="name"]', u.lastElementChild).focus(); dirty = true; };
INPUT['row-pic'] = async el => {
  const file = el.files[0], f = el.closest('form'), k = f.dataset.k; el.value = ''; if (!file) return; let src, tmp = uid('n'), more = {};
  try { src = await shrink(file, k === 'labels' ? 1240 : 900); } catch { return toast('That picture wouldn’t open. Try a different one.'); }
  if (k === 'shapes') { try { const m = await load3d(), im = new Image(); im.src = src; await im.decode(); const loops = m.trace(im, { mode: 'solid', bold: 0 }), big = loops?.sort((a, b) => b.length - a.length); if (!big?.length) return toast('I couldn’t find a shape in that one. Try a dark shape on plain white.'); if (big.length > 6) return toast('That picture has too many pieces in it. Try one shape by itself.'); more.loops = big; src = m.meltPic(big).toDataURL('image/webp', .85); } catch (e) { console.error(e); return toast('That one couldn’t be turned into a shape. Try a different picture.'); } }
  if (!f.isConnected) return; rowData[tmp] = { src, ...more }; const u = $('.own-rows', f); u.insertAdjacentHTML('afterbegin', rowOf(k, { src, name: '' })); u.firstElementChild.dataset.tmp = tmp; $('[data-f="name"]', u.firstElementChild).focus(); dirty = true; toast('Got it. Now give it a name.');
};
const rowStop = (el, msg) => { toast(msg); el.scrollIntoView({ block: 'center' }); el.focus({ preventScroll: true }); return null; };
function rowsFrom(f, k) {
  const out = []; for (const li of $$('.own-row', f)) {
    const r = { ...(rowData[li.dataset.id || li.dataset.tmp] || {}), id: li.dataset.id || uid('x') };
    for (const e of $$('[data-f]', li)) { const key = e.dataset.f; if (e.tagName === 'IMG') continue; if (e.type === 'checkbox') { r[key] = e.checked ? 1 : 0; continue; } let v = e.value.trim(); if (key === 'name' && !v) return rowStop(e, 'Give this one a name.'); if (e.dataset.low !== undefined) { v = Number(v.replace(/^\./, '0.')); if (!e.value.trim() || !(v >= +e.dataset.low && v <= +e.dataset.high)) return rowStop(e, `Check this number. It can be ${e.dataset.low} to ${e.dataset.high}.`); } r[key] = v; }
    for (const m of $$('[data-many]', li)) r[m.dataset.many] = $$(':checked', m).map(b => b.value); out.push(r);
  } return out;
}
/* the switches are kept with all the others */
const flip = (set, rows) => { S.settings.off = S.settings.off.filter(v => !v.startsWith(set + ':') || v === 'boxes:melter'); for (const r of rows) if (r.on === 0) S.settings.off.push(`${set}:${r.id}`); };
FORM['own-list'] = f => {
  const k = f.dataset.k, F = FORMS[k], rows = rowsFrom(f, k); if (!rows) return; const before = copy(S); if (F.set && k !== 'adds' && !rows.some(r => r.on)) return toast('Leave at least one switched on.');
  if (k === 'claws') { const none = Object.keys(GX.lens).find(z => on('lens', z) && !rows.some(r => r.sizes.includes(z))); if (none) return toast(`The ${GX.lens[none][0]} clip needs at least one claw color.`); S.settings.off = S.settings.off.filter(v => !/^claws[.:]/.test(v)); }
  if (k === 'sizes') { const T = S.settings, old = Object.fromEntries(LIST.sizes().map(z => [z.id, { ...woodIn(z), price: clipPrice({ len: z.id }) }])); T.clipPrices ||= {}; T.clipWidths ||= {};
    const claws = copy(LIST.claws()); for (const z of rows) { const o = old[z.id]; if (!o || o.wide !== z.wide) { T.clipWidths[z.id] = +(z.wide * 25.4).toFixed(2); } if (o && o.tall === z.tall && o.wide === z.wide && !rowData[z.id]?.tall) delete z.tall; if (!o || o.price !== z.price) { if (z.id === 'in4') T.customClip = z.price; else T.clipPrices[z.id] = z.price; sureOf(z.id === 'in4' ? 'name-clip' : 'clip-' + z.id); } if (!o) claws.forEach(c => c.sizes.includes(z.like) && c.sizes.push(z.id)); delete z.wide; delete z.price; }
    /* the other sizes keep the price they had when the 4 inch one changes */
    for (const id in old) if (id !== 'in4' && T.clipPrices[id] === undefined) T.clipPrices[id] = old[id].price; if (rows.some(z => !old[z.id])) { S.lists.claws = claws; S.settings.off = S.settings.off.filter(v => !/^claws[.:]/.test(v)); } }
  if (k === 'boxes') S.settings.off = [...S.settings.off.filter(v => v !== 'boxes:melter'), ...(f.melter.checked ? [] : ['boxes:melter'])];
  if (k === 'shapes') rows.forEach(r => { if (!r.one) r.one = r.name.toLowerCase().replace(/s$/, ''); });
  if (F.set) { flip(F.set, rows); rows.forEach(r => delete r.on); }
  (S.lists ||= {})[k] = rows; keep(before, `${F.t.replace(/^./, c => c.toUpperCase())} saved`, F.see);
};
FORM['own-only'] = f => { const F = FORMS[f.dataset.k], boxes = $$('[name="on"]', f); if (!boxes.some(b => b.checked)) return toast('Leave at least one checked.'); const before = copy(S); S.settings.off = S.settings.off.filter(v => !v.startsWith(F.set + ':') || v === F.set + ':none'); boxes.forEach(b => b.checked || S.settings.off.push(`${F.set}:${b.value}`)); keep(before, `${F.t} saved`, 'graphx-it/clip'); };

/* ---------- scents and wax colors ---------- */
const scentRow = (s = {}) => `<li class="own-row" data-season="${s.season ? 1 : ''}"><input type="color" data-f="color" value="${esc(s.color || '#E7C9B5')}" aria-label="Wax color"><label class="row-text bare"><input data-f="name" value="${esc(s.name || '')}" maxlength="40" aria-label="Scent name" placeholder="Scent name"></label>${s.season ? `<label class="row-text"><span>Sell it</span><select data-f="when">${Object.entries(SEASONS).map(([k, t]) => `<option value="${k}" ${k === (s.when || '') ? 'selected' : ''}>${t}</option>`).join('')}</select></label>` : ''}<span class="row-end">${switchBox(s.on !== 0, s.name)}<button type="button" class="link" data-act="row-out">Remove</button></span></li>`;
const scentPage = () => toolShell('Wax melt scents', `<form data-form="own-scents" novalidate><h2>Everyday scents</h2><ul class="own-rows">${S.scents.filter(s => !s.season).map(scentRow).join('')}</ul><button type="button" class="btn btn-line" data-act="scent-add">${icon('plus')} Add a scent</button>
  <h2>Seasonal scents</h2>${switchLine('seasonal', 'Sell my seasonal scents', S.settings.seasonal)}<ul class="own-rows">${S.scents.filter(s => s.season).map(scentRow).join('')}</ul><button type="button" class="btn btn-line" data-act="scent-add" data-season="1">${icon('plus')} Add a seasonal scent</button>
  <br><br>${big('What it says at the bottom of the label', 'labelLine', S.settings.labelLine, 'maxlength="34"')}<div class="own-savebar"><button class="btn">Save</button></div></form>`, 'Switch one off and customers won’t see it. The color is what the wax looks like when they don’t pick one.');
ACT['scent-add'] = el => { const u = el.previousElementSibling, season = el.dataset.season; u.insertAdjacentHTML('beforeend', scentRow({ season })); if (season && !$('.own-row:nth-child(2)', u)) el.form.seasonal.checked = true; $('[data-f="name"]', u.lastElementChild).focus(); dirty = true; };
FORM['own-scents'] = f => {
  const rows = []; for (const li of $$('.own-row', f)) { const g = k => $(`[data-f="${k}"]`, li), name = g('name').value.trim(); if (!name) return rowStop(g('name'), 'Give this scent a name.'); if (rows.some(r => r.name.toLowerCase() === name.toLowerCase())) return rowStop(g('name'), 'You already have that scent.'); const was = S.scents.find(s => s.name === name); rows.push({ name, color: g('color').value, on: g('on').checked ? 1 : 0, ...(was?.note ? { note: was.note } : {}), ...(li.dataset.season ? { season: 1, when: g('when').value } : {}) }); }
  if (!rows.some(r => r.on && !r.season)) return toast('Leave at least one everyday scent on.'); const before = copy(S); S.scents = rows; S.settings.seasonal = f.seasonal.checked ? 1 : 0; S.settings.labelLine = f.labelLine.value.trim(); keep(before, 'Your scents are saved', 'wax-melt-bar');
};
const waxRow = (c = {}) => `<li class="own-row"><input type="color" data-f="color" value="${esc(c.color || '#C7A2A0')}" aria-label="Wax color"><label class="row-text bare"><input data-f="name" value="${esc(c.name || '')}" maxlength="24" aria-label="Color name" placeholder="Color name"></label><span class="row-end">${switchBox(c.on !== 0 && on('wax', c.name), c.name)}<button type="button" class="link" data-act="row-out">Remove</button></span></li>`;
const waxPage = () => toolShell('Wax colors', `<form data-form="own-wax" novalidate><ul class="own-rows">${S.waxColors.map(waxRow).join('')}</ul><button type="button" class="btn btn-line" data-act="wax-row">${icon('plus')} Add a wax color</button><div class="own-savebar"><button class="btn">Save</button></div></form>`, 'Customers can pick one of these for each pour, or let the color match the scent.');
ACT['wax-row'] = el => { const u = el.previousElementSibling; u.insertAdjacentHTML('beforeend', waxRow()); $('[data-f="name"]', u.lastElementChild).focus(); dirty = true; };
FORM['own-wax'] = f => { const rows = []; for (const li of $$('.own-row', f)) { const n = $('[data-f="name"]', li), name = n.value.trim(); if (!name) return rowStop(n, 'Give this color a name.'); rows.push({ name, color: $('[data-f="color"]', li).value, on: $('[data-f="on"]', li).checked ? 1 : 0 }); } if (!rows.some(r => r.on)) return toast('Leave at least one color on.'); const before = copy(S); S.settings.off = S.settings.off.filter(v => !v.startsWith('wax:')); S.waxColors = rows; keep(before, 'Your wax colors are saved', 'wax-melt-bar'); };

/* a box she designed herself becomes one customers can start from */
ACT['mb-keep'] = () => { const d = BOX(), a = $('#ask'); a.innerHTML = `<form data-form="mb-keep"><h2 id="ask-title">Keep this as a finished box</h2><label class="field">What is it called?<input name="name" maxlength="30" required value="${esc(d.note || '')}"></label><div class="row"><button class="btn">Keep it</button><button type="button" class="btn btn-line" data-act="close">Not now</button></div></form>`; a.showModal(); };
FORM['mb-keep'] = f => { const name = f.name.value.trim(); if (!name || !mb?.api) return; if (mb.at) mbClose(); const l = LIST.ideas(), box = copy(BOX()); delete box.melter; (S.lists ||= {}).ideas = [{ id: uid('x'), name, box, src: mb.api.snapshot(600, 450, 12).toDataURL('image/webp', .84) }, ...l]; $('#ask').close(); if (save()) { relist(); render(true); toast('Added. It’s the first one customers see.'); } };

relist();
