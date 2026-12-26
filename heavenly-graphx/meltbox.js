'use strict';
/* Wax melt boxes that spell something: the other half of the Wax Melt Bar.
   The 3D box is graphx-it/src/box.js. This file is the page around it, the prices, and how it gets into the cart. */

const MELTS = { heart: 'Hearts', star: 'Stars', daisy: 'Daisies', rose: 'Roses', butterfly: 'Butterflies', shell: 'Seashells', egg: 'Easter eggs', pumpkin: 'Pumpkins', tree: 'Christmas trees' };
const ONE_MELT = { heart: 'heart', star: 'star', daisy: 'daisy', rose: 'rose', butterfly: 'butterfly', shell: 'seashell', egg: 'Easter egg', pumpkin: 'pumpkin', tree: 'Christmas tree' };
/* shapes and finished boxes she adds herself: their outlines, and the pictures for the buttons */
const MOLDS = {}, MELT_PICS = {}, BOX_PICS = {}, meltImg = k => MELT_PICS[k] || `img/melt-${k}.webp`, boxImg = k => BOX_PICS[k] || `img/box-${k}.webp`;
const PAPER = '#F8F4EE'; /* the crinkle paper in every box */
const GLITTER = { none: 'None', some: 'On some', all: 'On all of them' };
const wc = n => [...S.waxColors, ...START.waxColors].find(c => c.name === n)?.color || '#F6EBD6';
/* finished boxes to start from. The picture for each one is img/box-<name>.webp, taken with the same 3D box people design with. */
const BOX_IDEAS = {
  birthday: ['Happy Birthday', { words: 'HAPPY BIRTHDAY', n: 12, kinds: ['star', 'heart'], colors: ['Lavender', 'Butter', 'Blush', 'Mint'], letter: 'Sky' }],
  mothersday: ['Happy Mother’s Day', { words: 'HAPPY MOTHERS DAY', n: 14, kinds: ['rose', 'daisy', 'heart'], colors: ['Blush', 'Cream', 'Rose'], letter: 'Blush', label: 'daisies' }],
  thanks: ['Thank You', { words: 'THANK YOU', n: 12, kinds: ['star', 'shell'], colors: ['Rose', 'Cream', 'Blush'], letter: 'Rose' }],
  mom: ['Mom', { words: 'MOM', n: 9, kinds: ['rose', 'daisy', 'heart'], colors: ['Rose', 'White', 'Blush'], letter: 'Blush' }],
  nana: ['Nana', { words: 'NANA', n: 8, kinds: ['heart'], colors: ['Cream', 'Rose'], letter: 'Blush' }],
  loveyou: ['I Love You', { words: 'I LOVE YOU', n: 10, kinds: ['heart', 'rose'], colors: ['Red', 'Blush'], letter: 'Blush' }],
  teacher: ['Best Teacher', { words: 'BEST TEACHER', n: 12, kinds: ['daisy', 'star'], colors: ['Butter', 'Cream', 'Sage'], letter: 'Sage', label: 'chalk', shine: 'none' }],
  baby: ['Welcome Baby', { words: 'WELCOME BABY', n: 12, kinds: ['star', 'butterfly'], colors: ['Mint', 'Butter', 'Sky'], letter: 'Sky' }],
  getwell: ['Get Well Soon', { words: 'GET WELL SOON', n: 10, kinds: ['daisy', 'butterfly'], colors: ['Butter', 'Lavender'], letter: 'Mint', shine: 'none', label: 'gingham' }],
  congrats: ['Congrats', { words: 'CONGRATS', n: 16, kinds: ['star'], colors: ['Butter', 'Cocoa', 'Cream'], letter: 'Cream', shine: 'all' }],
  thinking: ['Thinking of You', { words: 'THINKING OF YOU', n: 10, kinds: ['butterfly', 'daisy'], colors: ['Lavender', 'Cream', 'Sky'], letter: 'Lavender', shine: 'none', label: 'daisies' }],
  bemine: ['Be Mine', { words: 'BE MINE', n: 12, kinds: ['heart'], colors: ['Blush', 'Red', 'Rose'], letter: 'Rose' }],
  newyear: ['Happy New Year', { words: 'HAPPY NEW YEAR', n: 12, kinds: ['star'], colors: ['Butter', 'Cream'], letter: 'Black', shine: 'all', label: 'chalk' }],
  easter: ['Happy Easter', { words: 'HAPPY EASTER', n: 12, kinds: ['egg', 'daisy'], colors: ['Mint', 'Butter', 'Blush'], letter: 'Lavender', label: 'gingham' }],
  fall: ['Happy Fall', { words: 'HAPPY FALL', n: 10, kinds: ['pumpkin'], colors: ['Peach', 'Cream', 'Sage'], letter: 'Peach', label: 'kraft' }],
  christmas: ['Merry Christmas', { words: 'MERRY CHRISTMAS', n: 14, kinds: ['tree', 'star'], colors: ['Sage', 'Cream'], letter: 'Red', label: 'stripes' }]
};
const ideasOn = () => Object.keys(BOX_IDEAS).filter(k => on('boxes', k)), meltsOn = () => { const l = Object.keys(MELTS).filter(k => on('melts', k)); return l.length ? l : ['heart']; };
const fromIdea = id => { const [n, d] = BOX_IDEAS[id]; if (d.box) return { ...copy(d.box), scents: [scentsOn()[0]?.name].filter(Boolean), melter: 0 }; const ok = meltsOn(), kinds = d.kinds.filter(k => ok.includes(k)); return { words: d.words, n: d.n, kinds: kinds.length ? kinds : [ok[0]], colors: d.colors.map(wc), letter: wc(d.letter), shine: d.shine || 'some', scents: [scentsOn()[0]?.name].filter(Boolean), label: labelsOn().includes(d.label) ? d.label : labelsOn()[0], type: 'yeseva', note: n, line: '', melter: 0, odd: {} }; };

/* ---------- prices ---------- */
const MELT_PRICES = { one: ['1 wax melt', 1], six: ['6 wax melts', 6], twelve: ['12 wax melts', 12], two4: ['24 wax melts', 24], melter: ['Adding the white melter', 0] };
const meltCost = k => num((S.settings.meltPrices || {})[k], START.settings.meltPrices[k]);
/* the cheapest way to add up the packs, and never more than it would cost to get a few extra */
function meltsPrice(n) { const packs = Object.keys(MELT_PRICES).filter(k => MELT_PRICES[k][1]).map(k => [MELT_PRICES[k][1], meltCost(k)]), best = [0]; for (let i = 1; i <= n + 24; i++) best[i] = Math.min(...packs.filter(p => p[0] <= i).map(p => best[i - p[0]] + p[1])); return n ? Math.round(Math.min(...best.slice(n)) * 100) / 100 : 0; }

/* boxes of six from the pouring side: two or more cost what that many melts cost */
const trayPrice = n => meltsPrice(n * 6);

/* ---------- where everything goes ---------- */
/* The boxes she keeps on hand, by their size inside in inches: 7 by 5 for short messages, 11 by 8 for long ones, both 2 deep, and a deeper 12 by 9 for any order with the melter.
   "across" and "down" are how many melts fit side by side. */
const INCH = 1.1375, BOX_SIZES = { small: { name: 'small box', wide: 7, deep: 5, across: 7, down: 4 }, large: { name: 'large box', wide: 11, deep: 8, across: 11, down: 7 }, melter: { name: 'melter box', wide: 11.6, deep: 8.6, across: 11, down: 7 } }; /* a letter is .8 inch across */
/* what the letter mold can make. It has a plus sign instead of an &. */
const PITCH = 1.04, GAP = .55, roomIn = z => [z.wide * INCH - .45, z.deep * INCH - .45], moldText = t => t.toUpperCase().replace(/&/g, '+').replace(/[–—]/g, '-').replace(/[^A-Z0-9+=\- ]/g, ''), meltWords = d => moldText(d.words).split(/\s+/).filter(Boolean), lettersIn = d => meltWords(d).join('').length, meltCount = d => lettersIn(d) + d.n;
const wide = row => row.reduce((n, w) => n + w.length, 0) * PITCH + (row.length - 1) * GAP;
/* put the words in rows: a word to a row when there's room, and closer together when there isn't */
function wordRows(d, z) {
  const { down } = z, words = meltWords(d), W = z.across * PITCH + .02, pack = join => { const rows = []; for (const w of words) { const r = rows.at(-1); if (r && join(r, w) && wide([...r, w]) <= W) r.push(w); else rows.push([w]); } return rows; };
  let rows = pack((r, w) => r.join('').length < 3 && r.join('').length + w.length <= 6); if (rows.length > down) rows = pack(() => true); return rows.length > down || rows.some(r => wide(r) > W) ? null : rows;
}
/* how the shapes fill in: beside the shorter words first, the same on both sides, then rows above and below */
function fillBox(d, z) {
  const words = wordRows(d, z); if (!words) return null; const [W] = roomIn(z), lines = words.map(r => ({ r, side: 0 })), free = z.down - lines.length; let left = d.n;
  const beside = keep => { for (let on = true; on;) { on = false; for (const l of lines) if (left - 2 >= keep && l.side < Math.floor((W - wide(l.r)) / 2 / PITCH)) { l.side++; left -= 2; on = true; } } };
  /* save a few for above and below, unless the box needs the room */
  beside(free > 1 ? 6 : 0); if (left > free * z.across) beside(0); if (left > free * z.across) return null;
  const k = !left ? 0 : Math.max(Math.ceil(left / z.across), Math.min(free, lines.length ? left >= 4 ? 2 : 1 : Math.round(Math.sqrt(left * z.down / z.across)) || 1)), over = [], under = [];
  for (let i = 0; i < k; i++) { const n = Math.floor(left / k) + (i < left % k ? 1 : 0); if (over.length <= under.length && k > 1) over.unshift({ n }); else under.push({ n }); }
  return [...over, ...lines, ...under];
}
/* the smallest box it fits in. They're kept in order of size, with the melter's box last. */
const sizesOn = () => Object.keys(BOX_SIZES).filter(k => k !== 'melter'), bigBox = () => sizesOn().at(-1);
const boxSize = d => d.melter ? 'melter' : sizesOn().find(k => fillBox(d, BOX_SIZES[k])) || bigBox(), boxFits = d => !!fillBox(d, BOX_SIZES[bigBox()]);
/* a saved box with more in it than the large one holds still has to open */
function boxLayout(d) {
  const size = boxSize(d); let z = BOX_SIZES[size], all; while (!(all = fillBox(d, z))) z = { ...z, across: Math.max(z.across, ...meltWords(d).map(w => w.length)), down: z.down + 1, deep: z.deep + 1 };
  const [W, D] = roomIn(z), step = Math.min(D / all.length, PITCH * 1.7), z0 = -step * (all.length - 1) / 2, letters = [], spots = [];
  /* with room to spare, spread the letters out a little, all the rows alike */
  const airy = Math.max(1, Math.min(1.24, ...all.filter(l => l.r).map(l => (W - l.side * 2 * PITCH * 1.08) / wide(l.r))));
  all.forEach((l, i) => { const y = z0 + i * step; if (l.n) { const p = Math.min(W / l.n, PITCH * 2.2); for (let j = 0; j < l.n; j++) spots.push([(j - (l.n - 1) / 2) * p, y]); return; }
    const long = wide(l.r) * airy; let x = (PITCH * airy - long) / 2; for (const w of l.r) { for (const c of w) { letters.push({ k: c, x, z: y }); x += PITCH * airy; } x += GAP * airy; } const room = (W - long) / 2, s = l.side ? room / l.side : 0; for (let j = 0; j < l.side; j++) for (const m of [-1, 1]) spots.push([m * (W / 2 - s * (j + .5)), y]); });
  spots.sort((a, b) => a[1] - b[1] || a[0] - b[0]); const nk = d.kinds.length, nc = d.colors.length;
  letters.forEach((q, i) => Object.assign(q, { color: d.letter, id: 'L' + i }, d.odd['L' + i]));
  const melts = spots.map(([x, y], i) => { const o = d.odd['M' + i] || {}, q = { k: d.kinds[i % nk], color: d.colors[(i + (nk % nc && nc % nk ? 0 : Math.floor(i / Math.max(nk, nc)))) % nc], shine: d.shine === 'all' || d.shine === 'some' && i % 2 === 0, id: 'M' + i, x, z: y, s: .92, ...o }; q.r = q.k === 'daisy' || q.k === 'rose' ? i * .7 : 0; return q; });
  return { w: W + .45, d: D + .45, items: [...letters, ...melts], paper: PAPER, melter: d.melter, size };
}
const boxPrice = d => meltsPrice(meltCount(d)) + (d.melter ? meltCost('melter') : 0);

/* ---------- the page ---------- */
let mb = null; /* the box on screen: { api, past, at } */
const BOX = () => { const d = S.meltBox ||= fromIdea(ideasOn()[0] || 'thanks'); if (d.kinds.some(k => !MELTS[k])) { d.kinds = d.kinds.filter(k => MELTS[k]); if (!d.kinds.length) d.kinds = [meltsOn()[0]]; } for (const i in d.odd) if (d.odd[i].k && !MELTS[d.odd[i].k]) delete d.odd[i].k; return d; };
const boxModes = here => partOff('wax-bar') || partOff('melt-box') ? '' : `<nav class="modes" aria-label="Kinds of boxes">${[['wax-melt-bar', 'Pour a box of six'], ['wax-melt-bar/box', 'Spell it out in a box']].map(([h, t]) => `<a href="#/${h}" ${h === here ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
const swatches = (act, list, has) => `<div class="pours small-pours" role="group">${list.map(([n, c]) => `<button data-act="${act}" data-v="${esc(c)}" aria-pressed="${has(c)}" title="${esc(n)}"><i style="--c:${esc(c)}"></i><span>${esc(n)}</span></button>`).join('')}</div>`;
const waxList = () => S.waxColors.filter(c => c.on !== 0 && on('wax', c.name)).map(c => [c.name, c.color]), hueName = c => S.waxColors.find(x => x.color === c)?.name || 'Custom color';
const choices = (act, l, now) => `<div class="opts" role="group">${l.map(([v, t]) => `<button data-act="${act}" data-v="${esc(v)}" aria-pressed="${[].concat(now).includes(v)}"><span>${esc(t)}</span></button>`).join('')}</div>`;
const meltPics = (act, has) => `<div class="melt-kinds" role="group" aria-label="Shapes">${meltsOn().map(k => `<button data-act="${act}" data-v="${k}" aria-pressed="${has(k)}"><img src="${esc(meltImg(k))}" alt="" width="160" height="160"><span>${MELTS[k]}</span></button>`).join('')}</div>`;
const ideaRow = () => `<div class="box-ideas" role="group" aria-label="Finished boxes">${ideasOn().map(k => `<button data-act="mb-idea" data-v="${k}"><img src="${esc(boxImg(k))}" alt="" width="600" height="450" loading="lazy"><span>${BOX_IDEAS[k][0]}</span></button>`).join('')}</div>`;
function boxPage() {
  const d = BOX();
  return `<div class="tool-page wax-page box-page"><header class="wrap tool-head"><div><h1>Wax Melt Bar</h1><p>Spell out a message in wax melts, then fill in around it with shapes.</p></div>${boxModes('wax-melt-bar/box')}</header>
  <div class="wrap tool"><section class="tool-stage" aria-label="Your box of wax melts"><div class="stage-wrap wx-stage"><img class="poster dim" src="img/box-thanks.webp" alt="" width="1200" height="900"><div id="mb-stage" class="stage"></div><p class="stage-load" role="status">Loading…</p><div id="mb-spots" class="spots" role="group" aria-label="Wax melts"></div>
      <div class="stage-top"><button class="tool-btn" data-act="mb-undo" disabled aria-label="Undo">${icon('undo')}</button></div></div>
    <div class="stage-bar" id="mb-bar"><button class="tool-btn" data-act="mb-any">${icon('dice')}<span>Surprise me</span></button><div class="seg" id="mb-which" role="group" aria-label="What to change"><button data-act="mb-done" aria-pressed="true">Change all</button><button data-act="mb-single" aria-pressed="false">Just one</button></div>${soundButton()}</div></section>
  <section class="tool-side" aria-label="Your choices"><div id="mb-one" class="mb-one" hidden></div><h2 class="side-h">Start from a finished box</h2>${ideaRow()}
    <label class="field mb-words">What should it say?<input id="mb-words" data-in="mb-words" maxlength="34" autocomplete="off" spellcheck="false" placeholder="Happy Birthday"></label><p class="field-no" id="mb-no" role="status" hidden></p>
    <div class="mb-count"><div><b>Shapes around it</b><span id="mb-total"></span></div><span class="stepper"><button data-act="mb-n" data-by="-1" aria-label="One less shape">${icon('minus')}</button><b id="mb-n" aria-live="polite"></b><button data-act="mb-n" data-by="1" aria-label="One more shape">${icon('plus')}</button></span></div>
    <p class="mb-tip">These change all the shapes at once. To change just one, tap it in the box.</p>
    <div id="mb-kinds">${meltPics('mb-kind', k => d.kinds.includes(k))}</div>
    <h2 class="side-h">Shape colors</h2><div id="mb-colors">${swatches('mb-color', waxList(), c => d.colors.includes(c))}</div>
    <h2 class="side-h">Letter color</h2><div id="mb-letter">${swatches('mb-letter', waxList(), c => d.letter === c)}</div>
    <h2 class="side-h">Gold glitter</h2><div id="mb-shine">${choices('mb-shine', Object.entries(GLITTER), d.shine)}</div>
    <h2 class="side-h">Scent <small>Pick up to three</small></h2><div class="scents" id="mb-scents" role="group" aria-label="Scents">${scentsOn().map(s => `<button data-act="mb-scent" data-v="${esc(s.name)}" aria-pressed="${d.scents.includes(s.name)}"><i style="--c:${esc(s.color)}"></i><span><b>${esc(s.name)}</b>${esc(scentNote(s))}</span></button>`).join('')}</div>
    <h2 class="side-h">Inside the lid</h2><label class="field">Your message<input id="mb-note" data-in="mb-note" maxlength="26" autocomplete="off"></label><label class="field">Add a line under it (optional)<input id="mb-line" data-in="mb-line" maxlength="38" placeholder="Love, all of us" autocomplete="off"></label><div class="labels" id="mb-label">${choices('mb-label', labelsOn().map(k => [k, LABELS[k][0]]), d.label)}</div>
    ${on('boxes', 'melter') ? `<label class="mb-melter"><input type="checkbox" data-in="mb-melter" ${d.melter ? 'checked' : ''}><img src="img/melter.webp" alt="" width="300" height="300" loading="lazy"><span><b>Add a white magnolia melter</b>A ceramic warmer with flowers cut into the sides, so they can use their melts right away.</span><em>+${money(meltCost('melter'))}</em></label>` : ''}
    ${orderNote('melt-box')}${addRows('mb')}<div class="tool-buy"><div>${priceSpot('mb', 0)}<span id="mb-say"></span></div><span class="stepper mb-many"><button data-act="mb-n" data-by="-1" aria-label="One less melt">${icon('minus')}</button><span role="status"><b id="mb-many"></b><small id="mb-unit"></small></span><button data-act="mb-n" data-by="1" aria-label="One more melt">${icon('plus')}</button></span><button class="btn" data-act="mb-add">${goodsLine && S.cart.some(l => l.key === goodsLine && l.custom?.wax?.box) ? 'Save changes' : orderWords('melt-box')}</button></div>${mark}${S.maker ? `<div class="maker"><b>Only you see this</b><p>Like this one? Customers can start from it too.</p><button class="btn btn-line btn-small" data-act="mb-keep">${icon('plus')} Keep this as a finished box</button></div>` : ''}</section></div>
  <section class="wrap sec made"><div class="made-pic">${img('img/box-melter.webp', 'A box of wax melts beside a white ceramic melter with flowers cut into the sides', 1000)}</div><div><h2>How the price works</h2><ul class="melt-prices">${['one', 'six', 'twelve', 'two4'].map(k => `<li><span>${plural(MELT_PRICES[k][1], 'melt')}</span><b>${money(meltCost(k))}</b></li>`).join('')}</ul><p>Letters and shapes both count as melts. For any number in between, you get the lowest price those add up to.</p><p class="small">Use a warmer made for wax melts, and keep hot wax away from kids and pets.</p></div></section></div>`;
}
const drawLid = (x, w, h) => { const d = BOX(), [ink, small, sign] = LABELS[labelsOn().includes(d.label) ? d.label : labelsOn()[0]][1](x, w, h), fit = (t, size, f, y, max) => { let s = size; do { x.font = `${s}px ${f}`; s -= 4; } while (x.measureText(t).width > max && s > 30); x.fillText(t, w / 2, y); }; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = ink; fit(d.note || 'Made for you', 150, 'Yeseva, serif', h * (d.line ? .46 : .54), w - 340); x.fillStyle = small; if (d.line) fit(d.line, 74, 'Pacifico, cursive', h * .62, w - 340); x.fillStyle = sign; fit(S.settings.labelLine || 'Heavenly GraphX', 46, 'Pacifico, cursive', h * .8, w - 360); };
function mbMark() { const d = BOX(), p = (id, f) => $$(`#${id} button`).forEach(b => b.setAttribute('aria-pressed', f(b.dataset.v))); p('mb-kinds', v => d.kinds.includes(v)); p('mb-colors', v => d.colors.includes(v)); p('mb-letter', v => v === d.letter); p('mb-shine', v => v === d.shine); p('mb-scents', v => d.scents.includes(v)); p('mb-label', v => v === d.label); const m = $('[data-in="mb-melter"]'); if (m) m.checked = !!d.melter; }
function mbShow(o = {}) {
  if (!mb) return; const d = BOX(), l = mb.layout = boxLayout(d), n = l.items.length, L = lettersIn(d);
  if (!o.typing) for (const [id, v] of [['mb-words', d.words], ['mb-note', d.note], ['mb-line', d.line]]) if ($('#' + id).value !== v) $('#' + id).value = v;
  $('#mb-n').textContent = d.n; $('#mb-total').textContent = `${plural(n, 'melt')} in the ${BOX_SIZES[l.size].name}${L && d.n ? `, ${plural(L, 'letter')} and ${plural(d.n, 'shape')}` : ''}`; priceShow('mb', boxPrice(d)); $('#mb-say').textContent = d.melter ? 'with a melter' : ''; $('#mb-many').textContent = n; $('#mb-unit').textContent = n === 1 ? 'melt' : 'melts'; $('[data-act="mb-undo"]').disabled = !mb.past.length; mbMark();
  if (mb.at && !l.items.some(q => q.id === mb.at)) mbClose();
  const s = $('#mb-spots'); if (s.children.length !== n) s.innerHTML = l.items.map(() => '<button data-act="mb-pick"></button>').join(''); $$('button', s).forEach((b, i) => { const q = l.items[i]; b.dataset.id = q.id; b.setAttribute('aria-label', q.k.length === 1 ? `Letter ${q.k}, ${hueName(q.color)}` : `${ONE_MELT[q.k]}, ${hueName(q.color)}${q.shine ? ', gold glitter' : ''}`); });
  if (mb.api) { if (o.lid) mb.api.lid(false); mb.api.write(); mb.api.set(l, o.fast); if (mb.at) mb.api.pick(l.items.findIndex(q => q.id === mb.at)); mbLay(); } mbOne(); save();
}
const mbLay = () => { const r = mb?.api?.spots?.(); if (r) $$('#mb-spots button').forEach((b, i) => { const q = r[i]; if (q) Object.assign(b.style, { left: q.x * 100 + '%', top: q.y * 100 + '%', width: q.w * 100 + '%', height: q.h * 100 + '%' }); }); };
const mbKeep = tag => { if (tag && mb.tag === tag && Date.now() - mb.tagAt < 1500) { mb.tagAt = Date.now(); return; } mb.tag = tag; mb.tagAt = Date.now(); mb.past.push(copy(BOX())); if (mb.past.length > 60) mb.past.shift(); };
const mbDo = (f, o) => { mbKeep(o?.tag); f(BOX()); sound('tick'); mbShow({ lid: 1, ...o }); };
const mbClose = () => { mb.at = ''; mb.api?.pick(-1); mbOne(); };
/* the little panel for one melt */
function mbOne() {
  const el = $('#mb-one'), q = mb.at && mb.layout.items.find(i => i.id === mb.at); $$('#mb-which button').forEach((b, i) => b.setAttribute('aria-pressed', !!i === !!q)); el.hidden = !q; $$('#mb-spots button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === mb.at)); if (!q) { el.innerHTML = ''; return; } const letter = q.k.length === 1;
  el.innerHTML = `<header><h2>Just this ${letter ? 'letter' : ONE_MELT[q.k]}</h2><button class="btn btn-line btn-small" data-act="mb-done">Change all</button></header><p>Tap another one in the box to switch to it.</p>${letter ? '' : meltPics('mb-okind', k => k === q.k)}${swatches('mb-ocolor', waxList(), c => c === q.color)}<div class="row"><button class="btn btn-line btn-small" data-act="mb-oshine" aria-pressed="${!!q.shine}">${q.shine ? 'Take the glitter off' : 'Add gold glitter'}</button>${letter ? '' : '<button class="btn btn-line btn-small" data-act="mb-out">Take it out</button>'}</div>`;
}
/* bring the panel into view under the box, unless it's there already */
const mbSee = () => { const el = $('#mb-one'), top = innerWidth < 981 ? $('.tool-stage').getBoundingClientRect().bottom : $('.tool-stage').getBoundingClientRect().top, y = el.getBoundingClientRect().top; if (y < top - 4 || y > innerHeight - 260) scrollBy({ top: y - top - 10, behavior: calm() ? 'instant' : 'smooth' }); };
const mbChange = o => { if (mb.at) mbDo(d => { d.odd = { ...d.odd, [mb.at]: { ...d.odd[mb.at], ...o } }; }); };
function boxMount() {
  let dead = false; const box = $('#mb-stage'), wrap = box.closest('.stage-wrap'), here = { api: null, past: [], at: '', layout: null }; mb = here; mbShow({ fast: 1 });
  const ro = new ResizeObserver(() => requestAnimationFrame(mbLay)); ro.observe(box); const key = e => { if (e.key === 'Escape' && mb?.at) mbClose(); }; document.addEventListener('keydown', key);
  Promise.all([load3d().then(async m => { await needFonts([{ font: 'archivo-black' }]).catch(() => {}); return m; }), document.fonts.load('40px Yeseva'), document.fonts.load('40px Pacifico')]).then(([m]) => { if (dead) return; mb.api = m.createMeltBox(box, { fonts: { mold: m.fonts['archivo-black'], block: m.fonts.block }, stage: '#E9EEE8', label: drawLid, sound, molds: MOLDS }); mbShow({ fast: 1 }); return mb.api.begin().then(() => { if (!dead) { mbLay(); wrap.classList.add('ready'); } }); })
    .catch(() => { if (dead) return; noGl(box); wrap.classList.add('ready'); mb.api = null; mbShow(); });
  return () => { dead = true; ro.disconnect(); document.removeEventListener('keydown', key); here.api?.dispose(); mb = null; };
}
const toggled = (l, v, max, no) => { if (l.includes(v)) { if (l.length === 1) { toast(no); return null; } return l.filter(x => x !== v); } return [...l, v].slice(-max); };
Object.assign(ACT, {
  'mb-idea'(el) { const id = el.dataset.v; mb.at = ''; mbDo(() => { const { melter, scents } = BOX(); S.meltBox = { ...fromIdea(id), melter, scents }; }); $('#mb-no').hidden = true; if (innerWidth < 900) $('.wx-stage').scrollIntoView({ block: 'nearest', behavior: calm() ? 'instant' : 'smooth' }); },
  'mb-n'(el) { const d = BOX(), n = d.n + +el.dataset.by; if (n < 0 || n + lettersIn(d) < 1) return; if (n > d.n && !boxFits({ ...d, n })) return toast('That’s as many as our largest box can hold.'); mbDo(b => b.n = n, { tag: 'n' }); },
  'mb-kind'(el) { const l = toggled(BOX().kinds, el.dataset.v, 9, 'Pick another shape first, then you can take this one out.'); if (l) mbDo(d => { mb.at = ''; d.kinds = l; for (const k in d.odd) if (k[0] === 'M') delete d.odd[k].k; }); },
  'mb-color'(el) { const l = toggled(BOX().colors, el.dataset.v, 14, 'Pick another color first, then you can take this one out.'); if (l) mbDo(d => { mb.at = ''; d.colors = l; for (const k in d.odd) if (k[0] === 'M') delete d.odd[k].color; }); },
  'mb-letter'(el) { mbDo(d => { mb.at = ''; d.letter = el.dataset.v; for (const k in d.odd) if (k[0] === 'L') delete d.odd[k].color; }); }, 'mb-shine'(el) { mbDo(d => { mb.at = ''; d.shine = el.dataset.v; for (const k in d.odd) delete d.odd[k].shine; }); },
  'mb-scent'(el) { const l = toggled(BOX().scents, el.dataset.v, 3, 'Pick another scent first, then you can take this one out.'); if (l) mbDo(d => d.scents = l); },
  'mb-label'(el) { mbDo(d => d.label = el.dataset.v); },
  'mb-undo'() { if (!mb?.past.length) return; S.meltBox = mb.past.pop(); mb.tag = ''; mb.at = ''; sound('tick'); mbShow({ lid: 1 }); },
  'mb-pick'(el) { if (mb.at === el.dataset.id) return mbClose(); mb.at = el.dataset.id; sound('click'); mb.api?.lid(false); mb.api?.pick(mb.layout.items.findIndex(q => q.id === mb.at)); mbOne(); mbSee(); },
  'mb-single'() { if (mb.at) return; const l = $$('#mb-spots button'), b = l.find(b => b.dataset.id === 'M0') || l[0]; if (b) ACT['mb-pick'](b); }, 'mb-done'() { mbClose(); },
  'mb-okind'(el) { mbChange({ k: el.dataset.v }); }, 'mb-ocolor'(el) { mbChange({ color: el.dataset.v }); }, 'mb-oshine'() { mbChange({ shine: !mb.layout.items.find(q => q.id === mb.at)?.shine }); },
  /* everything else stays exactly the way it was */
  'mb-out'() { const d = BOX(), i = +mb.at.slice(1), was = mb.layout.items.filter(q => q.id[0] === 'M' && q.id !== mb.at); if (meltCount(d) < 2) return toast('The box needs at least one melt.'); mb.at = ''; mbDo(b => { const odd = {}; for (const k in b.odd) if (k[0] === 'L') odd[k] = b.odd[k]; was.forEach((q, j) => { if (j >= i || b.odd['M' + j]) odd['M' + j] = { k: q.k, color: q.color, shine: q.shine }; }); b.n--; b.odd = odd; }); },
  'mb-any'() { const pick = (l, n) => [...l].sort(() => Math.random() - .5).slice(0, n), sets = [['Blush', 'Rose', 'White'], ['Lavender', 'Plum', 'White'], ['Sage', 'Mint', 'Butter'], ['Sky', 'White', 'Lavender'], ['Peach', 'Butter', 'Blush'], ['Red', 'Blush', 'White'], ['Mint', 'Sky', 'Butter'], ['Cocoa', 'Cream', 'Peach']], have = waxList(), cs = sets.map(s => s.filter(n => have.some(w => w[0] === n))).filter(s => s.length > 1);
    mb.at = ''; mbDo(d => { const s = pick(cs, 1)[0] || have.slice(0, 2).map(w => w[0]); Object.assign(d, { kinds: pick(meltsOn().filter(k => !['egg', 'pumpkin', 'tree'].includes(k)), 1 + Math.floor(Math.random() * 3)), colors: s.map(wc), letter: pick(['Cream', 'White', s[0]].filter(n => have.some(w => w[0] === n)).map(wc), 1)[0] || have[0][1], shine: pick(Object.keys(GLITTER), 1)[0], n: 8 + Math.floor(Math.random() * 7), label: pick(labelsOn(), 1)[0], odd: {} }); if (!d.kinds.length) d.kinds = [meltsOn()[0]]; }); },
  'mb-add'(el) {
    const no = lineTaking({ custom: { wax: { box: 1 } } }); if (no) return closedNote(...no); const d = BOX(); if (mb.at) mbClose(); el.disabled = true; let shot = 'img/box-thanks.webp'; try { if (mb.api) shot = mb.api.snapshot(560, 560, 12).toDataURL('image/webp', .84); } catch { /* keep the stand-in photo */ }
    const l = withAdds('mb', { id: 'melt-box', custom: { wax: { box: copy(d) } }, title: `${boxTitle(d)} wax melt box`, note: boxSays(d), img: shot, price: boxPrice(d), edit: '#/wax-melt-bar/box' }); if (mb.api) mb.api.lid(true);
    setTimeout(() => { putInCart(l); if (el.isConnected) { el.disabled = false; el.textContent = orderWords('melt-box'); } }, mb.api && !calm() ? 1300 : 50);
  }
});
const boxTitle = d => { const w = meltWords(d).join(' '); return w ? `“${w}”` : 'Your own'; };
/* the order in words, the way she needs it to pour them */
const tally = l => { const m = new Map(); l.forEach(k => m.set(k, (m.get(k) || 0) + 1)); return [...m]; };
const boxPours = d => { const { items } = boxLayout(d), L = items.filter(q => q.k.length === 1), M = items.filter(q => q.k.length > 1), hue = q => hueName(q.color).toLowerCase() + (q.shine ? ' with gold glitter' : ''); return { letters: tally(L.map(hue)).map(([c]) => [c, tally(L.filter(q => hue(q) === c).map(q => q.k)).sort((a, b) => a[0].localeCompare(b[0]))]), shapes: tally(M.map(q => q.k + '|' + hue(q))).map(([k, n]) => [n, k.split('|')[0], k.split('|')[1]]).sort((a, b) => a[1].localeCompare(b[1])) }; };
const boxSays = d => { const p = boxPours(d), scents = d.scents.filter(Boolean); return [`${plural(meltCount(d), 'melt')} in the ${BOX_SIZES[boxSize(d)].name}${d.melter ? ' and the white magnolia melter' : ''}`, p.letters.length ? `Letters in ${p.letters.map(l => l[0]).join(' and ')}` : '', p.shapes.length ? p.shapes.map(([n, k, c]) => `${n} ${c.replace(' with gold glitter', '')} ${n === 1 ? ONE_MELT[k] : MELTS[k].replace(/^(?!Easter|Christmas)./, x => x.toLowerCase())}${/glitter/.test(c) ? ' with gold glitter' : ''}`).join(', ') : '', scents.length ? `Scent: ${scents.join(', ')}` : '', `Inside the lid: “${d.note || 'Made for you'}”${d.line ? `, “${d.line}”` : ''}, ${LABELS[d.label]?.[0].toLowerCase() || 'simple'} label`].filter(Boolean).join('. ') + '.'; };
INPUT['mb-words'] = el => { const most = BOX_SIZES[bigBox()].across, long = moldText(el.value).split(/\s+/).find(w => w.length > most), full = !long && !wordRows({ words: el.value }, BOX_SIZES[bigBox()]), odd = el.value.replace(/[A-Za-z0-9+=\-–— .,'’]/g, ''), no = $('#mb-no'); no.hidden = !long && !full && !odd; no.textContent = long ? `“${long}” is too long for one row. Each word can have up to ${most} letters.` : full ? 'That’s more than our largest box can hold. Try a shorter message.' : odd === '&' ? 'We use a plus sign for “and”.' : odd ? 'The box can use letters, numbers, and the signs + - and =.' : ''; if (long || full) return;
  mbKeep('words'); const d = BOX(), was = meltWords(d).join(' ').toLowerCase(); const same = !d.note || d.note.toLowerCase().replace(/[’']/g, '') === was; d.words = el.value; for (const k in d.odd) if (k[0] === 'L') delete d.odd[k]; if (!meltCount(d)) d.n = 1; while (d.n && !boxFits(d)) d.n--; if (same) { d.note = el.value.trim().slice(0, 26).toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase()); $('#mb-note').value = d.note; } mbShow({ typing: 1, lid: 1 }); };
for (const [id, k] of [['mb-note', 'note'], ['mb-line', 'line']]) INPUT[id] = el => { mbKeep(id); BOX()[k] = el.value.trim(); mbShow({ typing: 1, lid: 1 }); };
INPUT['mb-melter'] = el => mbDo(d => d.melter = el.checked ? 1 : 0);

PAGES['wax-melt-bar'] = (was => arg => { if (/^box/.test(arg || '')) { if (partOff('melt-box')) return notHere(); const id = arg.slice(4); if (BOX_IDEAS[id]) { S.meltBox = { ...fromIdea(id) }; goodsLine = null; } else if (id === 'melter') BOX().melter = 1; BOX(); return boxPage(); } if (partOff('wax-bar') && !partOff('melt-box')) return boxPage(); return was(arg).replace(/<\/header>/, boxModes('wax-melt-bar') + '</header>'); })(PAGES['wax-melt-bar']);
MOUNT['wax-melt-bar'] = (was => (el, arg) => $('.box-page', el) ? boxMount() : $('#wx-stage', el) ? was(el, arg) : null)(MOUNT['wax-melt-bar']);
ACT['edit-line'] = (was => (el, e) => { const l = S.cart.find(x => x.key === el.dataset.k); if (!l?.custom?.wax?.box) return was(el, e); S.meltBox = copy(l.custom.wax.box); ADDS.mb = l.adds || []; goodsLine = l.key; save(); if ($('#cart').open) $('#cart').close(); if (location.hash === l.edit) render(); })(ACT['edit-line']);

/* finished boxes on the shop page for wax melts */
const boxShelf = (ks, more) => `<ul class="box-shelf">${ks.filter(k => ideasOn().includes(k)).map(k => { const d = fromIdea(k); return `<li><a href="#/wax-melt-bar/box-${k}"><img src="${esc(boxImg(k))}" alt="Open gift box of wax melts that spells ${esc(BOX_IDEAS[k][0])}" width="900" height="675" loading="lazy"><b>${BOX_IDEAS[k][0]}</b><span>${plural(meltCount(d), 'melt')}, ${money(boxPrice(d))}</span></a></li>`; }).join('')}</ul>${more || ''}`;
PAGES.shop = (was => id => { const h = was(id); return id !== 'wax-melts' || partOff('melt-box') ? h : h.replace(/<\/div>$/, `<section class="shelf"><div class="sec-head"><h2>Boxes that spell it out</h2><a class="more" href="#/wax-melt-bar/box">Design your own</a></div><p>Start from one of these, then change the words, shapes, colors and scents.</p>${boxShelf(Object.keys(BOX_IDEAS))}</section></div>`); })(PAGES.shop);
