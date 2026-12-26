'use strict';
/* The nursery sign maker: a name, a theme and a few taps. The art and themes are in graphx-it/nursery.js.
   Also the small matching clip that goes in the box, which only shows on the owner's dashboard. Loads after goods.js. */

const NUR = GX.nursery, NUR_START = { name: 'Rosie', line: '', theme: 'rainbow', colors: 'blush', base: 'circle', font: 'dancing-script', mm: 406 };
const NURSERY = () => { const d = { ...NUR_START, ...S.nursery }; if (!nurThemes().includes(d.theme)) d.theme = nurThemes()[0]; if (!nurColors().includes(d.colors)) d.colors = nurColors().includes(NUR.themes[d.theme].colors) ? NUR.themes[d.theme].colors : nurColors()[0]; if (!GXS.bases[d.base] && d.base !== 'hug') d.base = 'circle'; if (!canFont(d.font)) d.font = 'brush'; if (!nurMm().includes(+d.mm)) d.mm = nurMm().includes(406) ? 406 : nurMm()[0]; return d; };
const NUR_FONTS = ['dancing-script', 'great-vibes', 'sacramento', 'fredoka', 'amatic-sc', 'playfair-display', 'chewy', 'brush'];
/* sizes, themes and colors she's offering */
const nurOn = (set, l) => { const o = l.filter(k => on(set, k)); return o.length ? o : l; }, nurMm = () => nurOn('nsizes', NUR.sizes.map(s => s[0])), nurThemes = () => nurOn('nthemes', Object.keys(NUR.themes)), nurColors = () => nurOn('ncolors', Object.keys(NUR.colors));
const nurserySize = mm => NUR.sizes.find(s => s[0] === +mm) || [+mm, `${+(mm / 25.4).toFixed(1)} inches`, NUR.sizes.at(-1)[2]], nurseryPrice = mm => { const [z, , p] = nurserySize(mm); return num((S.settings.nurserySizes || {})[z], z === nurMm()[0] ? blankPrice('nursery') : p); };

/* turn the choices into pieces on a board, so it can be changed, ordered and cut like any other design */
const nurseryInk = (id, c) => id?.[0] === '@' ? c[id.slice(1)] : id;
function nurseryBoard(d) {
  const t = NUR.themes[d.theme], c = NUR.colors[d.colors], [cx, cy, W, H] = d.base === 'hug' ? [0, 0, 5.6, 5.2] : roomOf({ base: d.base }), wide = W / H > 1.7, out = [], line = [...d.line.trim()].filter(q => !GLYPHS || (GLYPHS['playfair-display'] || GLYPHS.classic)[q]).join(''), text = [...d.name.trim()].filter(q => !GLYPHS || (GLYPHS[d.font] || GLYPHS.brush)[q]).join('');
  const art = (list, x, y, k) => list.forEach(q => out.push({ ...q, id: nid(), x: x + q.x * k, y: y + q.y * k, s: Math.round(q.s * k * 1000) / 1000, fill: nurseryInk(q.fill, c), edge: nurseryInk(q.edge, c) })), say = (words, o, w, tall) => { const s = Math.min(tall, w / (GLYPHS && bd2 ? bd2.wordWidth(GLYPHS, o.font, words) : words.length * .75)); out.push({ id: nid(), type: 'text', text: words, r: 0, ...o, s: Math.round(s * 1000) / 1000 }); };
  if (wide) { const k = Math.min(H / 2.7, W * .36 / 4.4), has = t.top.length, x = has ? cx - W / 2 + 2.2 * k : 0, left = has ? cx - W / 2 + 4.6 * k : cx - W / 2, w = cx + W / 2 - left; art(t.top, x, cy, k); if (text) say(text, { font: d.font, fill: c.ink, edge: c.edge, x: left + w / 2, y: cy + (line ? .2 : 0) }, w * .96, 1.2); if (line) say(line, { font: 'playfair-display', fill: c.ink, edge: 'none', x: left + w / 2, y: cy - H * .36 }, w * .7, .3); }
  else { const k = Math.min(W, H) / 4.9, has = t.top.length; art(t.top, cx, cy + 1.22 * k, k * .98); if (text) say(text, { font: d.font, fill: c.ink, edge: c.edge, x: cx, y: cy - (has ? .85 * k : line ? -.2 : 0) }, W * (has ? .98 : 1), 1.35 * k); if (line) say(line, { font: 'playfair-display', fill: c.ink, edge: 'none', x: cx, y: cy - (has ? 1.86 : 1.2) * k }, W * .62, .34 * k); else art(t.low, cx, cy - 2.05 * k, k * .92); }
  return { blank: 'nursery', base: d.base, fill: c.fill, mm: +d.mm, pieces: out, nursery: { name: text, line, theme: d.theme, colors: d.colors, base: d.base, font: d.font, mm: +d.mm } };
}
let ns = null, bd2 = null; /* ns: the page while it's open. bd2: the 3D engine, once it's here */
const nurserySay = d => `${NUR.themes[d.theme].n}, ${nurserySize(d.mm)[1]}`;
const nurserySwatch = (k, c) => `<button type="button" data-act="ns-set" data-k="colors" data-v="${k}" aria-pressed="${NURSERY().colors === k}"><span class="pal">${[c.fill, c.ink, c.a, c.c].map(i => { const f = finOf(i); return `<i style="${f.k === 'pattern' ? `background:url(${frontPic(f.p)}) center/60px` : `background:${f.c}`}"></i>`; }).join('')}</span><span>${esc(c.n)}</span></button>`;
const nurseryFonts = () => { const d = NURSERY(), row = [...new Set([...(GX.fonts[d.font] || NUR_FONTS.includes(d.font) ? [] : [d.font]), ...clipFonts(), ...NUR_FONTS])].filter(k => GLYPHS?.[k]).slice(0, 9); return row.map(k => `<button type="button" data-act="ns-set" data-k="font" data-v="${k}" aria-pressed="${d.font === k}" aria-label="${esc(fontName(k))}">${wordSvg(GLYPHS[k], d.name || 'Name')}<span>${esc(fontName(k))}</span></button>`).join('') + `<button type="button" class="more-fonts" data-act="more-fonts" data-text="${esc(d.name)}">${icon('words')}<span>See all 400+ styles</span></button>`; };
const nurserySizes = () => { const d = NURSERY(); return NUR.sizes.filter(z => nurMm().includes(z[0])).map(([mm, n]) => `<button type="button" data-act="ns-set" data-k="mm" data-v="${mm}" aria-pressed="${+d.mm === mm}"><b>${n}</b>${money(nurseryPrice(mm))}</button>`).join(''); };
const nurseryBig = d => +d.mm > 300 ? '<p class="small">This size is cut in a few pieces that lock together like a puzzle, so you may see a thin line where they meet.</p>' : '';
function nurseryPage() {
  const d = NURSERY();
  return `<div class="tool-page goods-page nursery-page"><header class="wrap tool-head"><div>${allItems}${toolSay('ns')}</div></header>
  <div class="wrap tool"><section class="tool-stage" aria-label="Your sign"><div class="stage-wrap bd-stage"><div id="ns-stage" class="stage" role="img" aria-label="A picture of your sign. Drag to tilt it."></div><p class="stage-load" role="status">Loading…</p></div><div class="stage-bar"><button class="tool-btn" data-act="ns-any">${icon('dice')}<span>Surprise me</span></button><button class="tool-btn" data-act="ns-open">${icon('pen')}<span>Move things around</span></button></div></section>
  <section class="tool-side" aria-label="Choices"><ol class="how now"><li><b>Whose room is it?</b><label class="field big">Name<input data-in="ns-name" maxlength="16" value="${esc(d.name)}" autocomplete="off" spellcheck="false"></label><label class="field">A small line under it (optional)<input data-in="ns-line" maxlength="24" value="${esc(d.line)}" placeholder="June 4, 2026" autocomplete="off"></label></li>
    <li><b>Pick a theme</b><div class="starts nur-themes" role="group" aria-label="Theme">${nurThemes().map(k => [k, NUR.themes[k]]).map(([k, t]) => `<button type="button" data-act="ns-set" data-k="theme" data-v="${k}" aria-pressed="${d.theme === k}"><img src="img/nursery-${k}.webp" alt="" width="280" height="280" loading="lazy"><span>${t.n}</span></button>`).join('')}</div></li>
    <li><b>Pick the colors</b><div class="pals" role="group" aria-label="Colors">${nurColors().map(k => nurserySwatch(k, NUR.colors[k])).join('')}</div></li>
    <li><b>Lettering</b><div class="fonts" id="ns-fonts" role="group" aria-label="Lettering">${nurseryFonts()}</div></li>
    <li><b>Shape and size</b><div class="shapes" role="group" aria-label="Shape">${GX.blanks.nursery.bases.filter(b => b === 'hug' || on('bases', b)).map(b => b === 'hug' ? `<button type="button" class="hug" data-act="ns-set" data-k="base" data-v="hug" aria-pressed="${d.base === 'hug'}">Cut around the picture</button>` : `<button type="button" data-act="ns-set" data-k="base" data-v="${b}" aria-pressed="${d.base === b}" aria-label="${GXS.bases[b][0]}" title="${GXS.bases[b][0]}">${GXS.svg(GXS.bases[b][1], GXS.bases[b][2])}</button>`).join('')}</div><div class="sizes" id="ns-sizes" role="group" aria-label="Size">${nurserySizes()}</div><div id="ns-big">${nurseryBig(d)}</div></li></ol>
    ${S.maker ? `<div class="maker"><b>Only you see this</b><p>${FILE_HELP}</p><div class="row">${fileButtons('data-act="ns-file" data-v="print"', 'data-act="ns-file" data-v="cut"')}</div></div>` : ''}
    <div id="ns-note">${orderNote('nursery')}</div>${addRows('ns')}<div class="tool-buy"><div>${priceSpot('ns', nurseryPrice(d.mm))}<span id="ns-say">${nurserySay(d)}</span></div><button class="btn" data-act="ns-add">${orderWords('nursery')}</button></div>${mark}</section></div></div>`;
}
function nurseryMount() {
  let dead = false; const box = $('#ns-stage'), wrap = box.closest('.stage-wrap'), mine = ns = { api: null, t: 0, q: 0 };
  Promise.all([load3d(), needFonts(NURSERY(), NUR_FONTS.map(font => ({ font })))]).then(([m]) => { if (dead) return; GLYPHS = m.fonts; bd2 = m; mine.api = m.createBoard(box, { lib: LIB(), stage: '#F1EAE2', sound, fixed: 1 }); mine.api.load(nurseryBoard(NURSERY()), true); $('#ns-fonts').innerHTML = nurseryFonts(); mine.api.ready.then(() => dead || wrap.classList.add('ready')); })
    .catch(e => { console.error(e); if (!dead) $('.stage-load').textContent = 'The preview needs a newer browser or a better connection. Refresh to try again.'; });
  return () => { dead = true; clearTimeout(mine.t); save(); mine.api?.dispose(); ns = null; };
}
function nurserySet(o) {
  S.nursery = { ...NURSERY(), ...o }; clearTimeout(ns.t); ns.t = setTimeout(save, 400); const d = NURSERY(); cancelAnimationFrame(ns.q); ns.q = requestAnimationFrame(() => ns?.api?.load(nurseryBoard(NURSERY()), 'name' in o || 'line' in o));
  priceShow('ns', nurseryPrice(d.mm)); $('#ns-say').textContent = nurserySay(d); $('#ns-big').innerHTML = nurseryBig(d); for (const k of ['theme', 'colors', 'base', 'font', 'mm']) $$(`[data-act="ns-set"][data-k="${k}"]`).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(d[k])));
}
INPUT['ns-name'] = el => { nurserySet({ name: el.value }); clearTimeout(ns.f); ns.f = setTimeout(() => { if (ns) $('#ns-fonts').innerHTML = nurseryFonts(); }, 350); };
INPUT['ns-line'] = el => nurserySet({ line: el.value });
const nurseryPic = (w, h) => ns.api.snapshot(w * 1.5, h * 1.5, 12).toDataURL('image/webp', .82);
Object.assign(ACT, {
  /* a theme brings colors that suit it, unless they've already picked their own */
  'ns-set': el => { const { k, v } = el.dataset, d = NURSERY(); sound(k === 'theme' ? 'sprinkle' : 'tick'); if (k === 'colors') ns.own = 1; nurserySet({ [k]: k === 'mm' ? +v : v, ...(k === 'theme' && !ns.own ? { colors: NUR.themes[v].colors } : {}) }); if (k === 'theme' && matchMedia('(max-width:760px)').matches) return; },
  'ns-any': () => { const r = l => l[Math.random() * l.length | 0], t = r(nurThemes().filter((k, i, a) => a.length < 3 || k !== 'plain' && k !== NURSERY().theme)), f = r(NUR_FONTS.filter(k => GLYPHS?.[k])); sound('sprinkle'); nurserySet({ theme: t, colors: Math.random() < .6 ? NUR.themes[t].colors : r(nurColors()), base: r(['circle', 'scallop', 'round', 'arch', 'shoulder', 'cloud', 'circle']), ...(f ? { font: f } : {}) }); },
  'ns-open': () => { S.board = nurseryBoard(NURSERY()); save(); go('graphx-it/scratch'); toast('Now you can tap and drag every piece.'); },
  'ns-file': el => boardCut(nurseryBoard(NURSERY()), el.dataset.v),
  'ns-add': el => { const d = NURSERY(), stop = (m, q) => { toast(m); const e = $(q); showSpot(e); e.focus({ preventScroll: true }); }; if (!d.name.trim()) return stop('Type the name first.', '[data-in="ns-name"]'); if (!ns.api) return; const board = nurseryBoard(d), no = lineTaking({ custom: { board } }); if (no) return closedNote(...no); busyBtn(el, () => putInCart(withAdds('ns', { id: 'custom-board', custom: { board }, title: `Nursery sign “${board.nursery.name}”`, note: `${nurserySay(d)}, ${NUR.colors[d.colors].n.toLowerCase()} colors${board.nursery.line ? `. Small line: ${board.nursery.line}` : ''}. Made to order.`, img: nurseryPic(360, 360), price: nurseryPrice(d.mm), qty: 1, edit: '#/graphx-it/nursery' }))); }
});
PAGES['graphx-it'] = (was => arg => arg === 'nursery' ? partOff('nursery') ? notHere() : nurseryPage() : was(arg))(PAGES['graphx-it']);
MOUNT['graphx-it'] = (was => (el, arg) => $('.nursery-page', el) ? nurseryMount() : was(el, arg))(MOUNT['graphx-it']);
ACT['edit-line'] = (was => (el, e) => { const l = S.cart.find(x => x.key === el.dataset.k); if (l?.edit !== '#/graphx-it/nursery') return was(el, e); S.nursery = copy(l.custom.board.nursery); ADDS.ns = l.adds || []; goodsLine = l.key; save(); if ($('#cart').open) $('#cart').close(); if (location.hash === l.edit) render(); })(ACT['edit-line']);
/* tapping the nursery sign anywhere opens this instead of the empty board */
ACT['make-item'] = (was => el => el.dataset.v === 'nursery' ? go('graphx-it/nursery') : was(el))(ACT['make-item']);
ACT['bd-mm'] = el => { bd.d.mm = +el.dataset.v; if (bd.d.nursery) bd.d.nursery.mm = bd.d.mm; sound('tick'); boardKeep(); boardBar(); };
const boardSizes = d => `<div class="sizes" role="group" aria-label="Size">${NUR.sizes.filter(z => nurMm().includes(z[0])).map(([mm, n]) => `<button type="button" data-act="bd-mm" data-v="${mm}" aria-pressed="${(d.mm || 406) === mm}"><b>${n}</b>${money(nurseryPrice(mm))}</button>`).join('')}</div>`;

/* ---------- the surprise that goes in the box ---------- */
/* A 2 inch clip that matches the sign, on a little card. Customers never see a word about it, so keep it out of the cart, emails and packing slips. */
const CARD_WORDS = { top: 'A little surprise for', mid: 'Because you deserve something sweet too.', end: 'Love, Heavenly GraphX' }, CARD = [76.2, 114.3]; /* 3 by 4.5 inches */
const giftClip = () => ({ on: true, word: 'Mama', ...CARD_WORDS, ...S.settings.giftClip });
const giftName = i => i.gift || giftClip().word;
/* the sign's colors and theme, even if they moved things around after */
const signLook = b => { const n = b.nursery || {}; return { n, c: NUR.colors[n.colors] || { fill: b.fill, ink: b.pieces.find(p => p.type === 'text')?.fill || 'black', edge: 'white' }, t: NUR.themes[n.theme], font: GLYPHS?.[n.font] ? n.font : 'brush' }; };
const signBit = b => { const { t, c } = signLook(b), q = t?.low.find(p => p.x === 0) || b.pieces.filter(p => p.type === 'shape').sort((x, y) => x.s - y.s)[0]; return q && { ...q, fill: nurseryInk(q.fill, c), edge: 'none', r: 0, y: 0 }; };
function matchClip(board, name) {
  const { c, font } = signLook(board), bit = signBit(board), out = [];
  out.push({ id: nid(), type: 'text', text: name, font, fill: c.ink, edge: c.edge === c.fill ? 'none' : c.edge, x: 0, y: 0, r: 0, s: Math.min(1.05, (bit ? 3.7 : 5.6) / bd2.wordWidth(GLYPHS, font, name)) });
  if (bit) for (const x of [-2.55, 2.55]) out.push({ ...bit, id: nid(), x, s: .4, flip: x > 0 });
  return { blank: 'miniclip', base: 'cliptop', fill: c.fill, pieces: out };
}
const flatPaths = list => list.map(p => `<path d="${p.d}" fill="${p.f.c}" fill-rule="evenodd"/>`).join('');
const flatBoard = (m, d) => { const { w, h, list } = m.flatParts(d, LIB()); return { w, h, g: flatPaths(list) }; };
const shade = c => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(c.slice(i, i + 2), 16) / 255; return v <= .04 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
/* one line of lettering as outlines, in millimeters, centered on x. It shrinks if it's too wide. */
function cardLine(text, font, size, x, y, color, wide) { const l = letters(GLYPHS[font], text), k = Math.min(size / 1000, wide / l.w); return `<g transform="translate(${x - l.w * k / 2} ${y}) scale(${k} ${-k})" fill="${color}" style="color:${color}">${l.g}</g>`; }
function wrapLine(text, font, size, wide) { const out = []; let now = ''; for (const w of text.trim().split(/\s+/)) { const next = now ? now + ' ' + w : w; if (now && letters(GLYPHS[font], next).w * size / 1000 > wide) { out.push(now); now = w; } else now = next; } return now ? [...out, now] : out; }
/* The card. The slit near the top is what the clip holds on to. clip: true draws the clip in place, for the picture on her screen. */
function giftCard(m, board, name, clip) {
  const { c, t, font } = signLook(board), g = giftClip(), [W, H] = CARD, mid = W / 2, col = id => finOf(id).c, dark = [c.ink, c.edge, c.fill, c.a, c.b].filter(id => id && id !== 'none').map(col).filter(q => /^#/.test(q)).find(q => shade(q) < .17) || '#4A3428', tint = [c.a, c.c, c.fill].map(col).find(q => /^#/.test(q)) || '#E8B9B4', plain = 'playfair-display';
  const art = t?.top.length ? m.flatParts({ blank: 'nursery', base: 'circle', fill: c.fill, mm: 50, pieces: t.top.map(q => ({ ...q, id: nid(), fill: nurseryInk(q.fill, c), edge: nurseryInk(q.edge, c) })) }, LIB(), true) : null, k = art ? Math.min(44 / art.w, 25 / art.h) : 0;
  const mids = wrapLine(g.mid, plain, 4.6, 58), y0 = art ? 80.5 : 70, bits = [...Array(13)].map((_, i) => `<circle cx="${4.2 + i * (W - 8.4) / 12}" cy="${H - 3.6}" r="1.15" fill="${tint}"/>`).join('');
  return `<rect width="${W}" height="${H}" fill="#FFFDF9"/><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="3.4" fill="none" stroke="${tint}" stroke-width=".9"/>${bits.replace(/cy="[\d.]+"/g, `cy="${H - 6}"`).replace(/^<circle[^>]+>|<circle[^>]+>$/g, '')}
    ${cardLine(g.top, plain, 5.2, mid, 43, dark, 60)}${cardLine(name, font, 17, mid, 60, dark, 60)}
    ${mids.map((l, i) => cardLine(l, plain, 4.6, mid, (art ? 69 : 74) + i * 5.8, dark, 60)).join('')}
    ${art ? `<g transform="translate(${mid - art.w * k / 2} ${(art ? 72 : 0) + mids.length * 5.8 - 5}) scale(${Math.min(k, (99 - (67 + mids.length * 5.8)) / art.h)})">${flatPaths(art.list)}</g>` : ''}
    ${cardLine(g.end, plain, 3.9, mid, 105, dark, 58)}
    ${clip ? (() => { const q = flatBoard(m, matchClip(board, name)); return `<g transform="translate(${mid - q.w / 2} 9)" style="filter:drop-shadow(0 .8px .9px rgba(70,45,30,.45))">${q.g}</g>`; })() : ''}`;
}
const SLIT = [[18.1, 24], [58.1, 24]], cardEdge = `<path d="M3 0H${CARD[0] - 3}A3 3 0 0 1 ${CARD[0]} 3V${CARD[1] - 3}A3 3 0 0 1 ${CARD[0] - 3} ${CARD[1]}H3A3 3 0 0 1 0 ${CARD[1] - 3}V3A3 3 0 0 1 3 0Z M${SLIT[0].join(' ')}L${SLIT[1].join(' ')}" fill="none" stroke="#000" stroke-width=".1"/>`;
const cardSvg = (inside, more = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CARD.join(' ')}" ${more}>${inside}</svg>`;
const hasGift = (o, k) => o?.items[k]?.board?.blank === 'nursery' && giftClip().on;
const clipRow = (o, k) => { if (!hasGift(o, k)) return ''; const at = `data-no="${o.no}" data-i="${k}"`, name = giftName(o.items[k]); return `<div class="gift-box"><b>A surprise to put in the box</b><p>A 2 inch clip and a card that match this sign. The customer doesn’t know about it.</p><div class="gift-pic" ${at}></div><label class="own-field"><span>Who is it for?</span><input data-in="gift-name" ${at} value="${esc(name)}" maxlength="12" autocomplete="off"></label>
  <h4>The clip</h4><div class="own-files">${fileButtons('data-act="gift-file" data-v="print"', 'data-act="gift-file" data-v="cut"', at)}</div><h4>The card</h4><div class="own-files"><button class="btn btn-line btn-small" data-act="gift-card" data-v="paper" ${at}>Print the card</button><a class="link" href="#/owner/nursery">Change the words on it</a></div>
  <details class="own-more"><summary>Make the card on the M2 instead</summary><div><p>Put card stock in, print the picture, then cut. The two files are the same size.</p><div class="own-files">${fileButtons('data-act="gift-card" data-v="print"', 'data-act="gift-card" data-v="cut"', at)}</div></div></details></div>`; };
async function clipReady(board) { const m = await load3d(); GLYPHS = m.fonts; bd2 = m; await needFonts(board, { font: 'playfair-display' }); return m; }
const giftOf = el => { const i = orderNo(el.dataset.no).items[el.dataset.i]; return [i.board, giftName(i)]; }, giftFail = e => { console.error(e); toast('The file couldn’t be made. Refresh the page and try again.'); };
ACT['gift-file'] = async el => { const [b, name] = giftOf(el); try { const m = await clipReady(b); await saveSheets(m.boardSheets(matchClip(b, name), LIB()), el.dataset.v, `heavenly-graphx-${slugOf(name)}-clip-for-${slugOf(b.nursery?.name || 'order')}`); } catch (e) { giftFail(e); } };
ACT['gift-card'] = async el => { const [b, name] = giftOf(el), v = el.dataset.v, file = `heavenly-graphx-${slugOf(name)}-card-for-${slugOf(b.nursery?.name || 'order')}`, size = `width="${CARD[0]}mm" height="${CARD[1]}mm"`;
  try { const m = await clipReady(b), art = giftCard(m, b, name);
    if (v === 'paper') return printSheet(`<section class="sheet-card">${cardSvg(art + `<g opacity=".45" stroke-dasharray="1.2 1">${cardEdge.replace('stroke-width=".1"', 'stroke-width=".25"')}</g>`, size)}<p>1. Print this on card stock at 100% size. 2. Cut around the edge, then cut the short line near the top. 3. Open the clip, put it over the top of the card, and let the teeth close through the slit.</p></section>`);
    if (v === 'cut') return saveFile(new Blob([cardSvg(cardEdge, size)], { type: 'image/svg+xml' }), file + '-2-cut.svg');
    const pic = new Image(); pic.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(cardSvg(art, `width="1800" height="2700"`)); await pic.decode(); const k = document.createElement('canvas'); k.width = 1800; k.height = 2700; k.getContext('2d').drawImage(pic, 0, 0, 1800, 2700); saveFile(await sizedPng(k, 600), file + '-1-print.png');
  } catch (e) { giftFail(e); } };
async function giftPics(only) { for (const s of $$('.gift-pic')) if (!only || (s.dataset.no === only.no && s.dataset.i === only.i)) try { const [b, name] = giftOf(s), m = await clipReady(b); s.innerHTML = cardSvg(giftCard(m, b, name, true), 'role="img" aria-label="The clip on its card"'); } catch (e) { console.warn(e); s.innerHTML = ''; } }
INPUT['gift-name'] = el => { const i = orderNo(el.dataset.no).items[el.dataset.i]; i.gift = [...el.value].filter(q => GLYPHS?.brush?.[q] || /[a-z ]/i.test(q)).join('').trim(); save(); dirty = false; clearTimeout(giftPics.t); giftPics.t = setTimeout(() => giftPics({ ...el.dataset }), 250); };
OWN_LATER.push(() => {
  OWN_VIEWS.nursery = () => { const g = giftClip(); return shell('Nursery signs', `<p><a class="btn" href="#/graphx-it/nursery">${icon('plus')} Make a nursery sign</a></p><form data-form="own-nursery"><div class="own-picks">${[['nsizes', 'Sizes and prices'], ['nthemes', 'Themes'], ['ncolors', 'Colors']].map(([k, n]) => `<a href="#/owner/list/${k}"><b>${n}</b></a>`).join('')}</div><h2>The surprise in the box</h2><p>Every nursery sign order comes with a little 2 inch clip on a card, made to match. It shows on the order in your dashboard with its own files. Customers never see it.</p>${yesNo('Make one with each nursery sign?', 'on', g.on)}${big('What name does it start with?', 'word', g.word, 'maxlength="12" required', 'You can change it on each order.')}
    ${big('Top of the card', 'top', g.top, 'maxlength="40"', 'The name goes right under this.')}${big('Under the name', 'mid', g.mid, 'maxlength="80"')}${big('Bottom of the card', 'end', g.end, 'maxlength="40"')}<div class="own-savebar"><button class="btn">Save</button></div></form>`); };
  FORM['own-nursery'] = f => { const before = copy(S), v = new FormData(f), T = S.settings; const w = k => v.get(k).trim(); T.giftClip = { on: v.get('on') === '1', word: w('word') || 'Mama', top: w('top'), mid: w('mid'), end: w('end') }; keep(before, 'Nursery signs are saved', 'graphx-it/nursery'); };
  HOWTO.nursery = ['Press “Sizes and prices” to change what each size costs.', 'When a nursery sign order comes in, open Orders. The surprise clip and card are right under the sign.', 'Type who it’s for, then get the files.'];
  MOUNT.owner = (was => (el, arg) => { const done = was?.(el, arg); if ($('.gift-pic', el)) giftPics(); return done; })(MOUNT.owner);
});
