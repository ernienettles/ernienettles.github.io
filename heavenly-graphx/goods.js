'use strict';
/* Things for other small businesses (their logo on hair claw clips, and scan to pay signs), and which parts of the shop are turned on. */

/* ---------- parts of the shop ---------- */
const partOff = k => k.startsWith('p:') ? !!prod(k.slice(2))?.hidden || !prod(k.slice(2)) : k.startsWith('pg:') ? !!(S.settings.pages || {})[k.slice(3)] : rule(k).st === 'hide';
/* where each part shows up: links to it, and whole sections about it */
const PART_SPOTS = { 'logo-clip': 'a[href="#/graphx-it/logo"]', drawing: 'a[href="#/graphx-it/drawing"]', nursery: 'a[href="#/graphx-it/nursery"]', 'wax-bar': 'a[href="#/wax-melt-bar"]', 'melt-box': 'a[href^="#/wax-melt-bar/box"]', 'p:wildflower-kit': 'a[href="#/product/wildflower-kit"]', 'p:hanger-kit': 'a[href="#/product/hanger-kit"]', 'p:gift-card': 'a[href="#/product/gift-card"]', 'pg:events': 'a[href="#/events"]', 'pg:blog': 'a[href="#/blog"]', 'pg:reviews': '.reviews, a[href="#/reviews"]', 'pg:files': 'a[href="#/shop/laser-files"]' };
const payOff = () => partOff('pay-wood') && partOff('pay-acrylic');
/* the front page, in the order she wants it */
const HOME_PARTS = { pic: 'My own big picture', clips: 'Ready-made hair claw clips', cats: 'Shop by category', yaya: 'Handmade in Macclenny, Florida', names: 'Name clips for Mama, Gigi, Nana and more', drawing: 'Turn your drawings into a masterpiece', nursery: 'Personalized nursery signs', biz: 'For your business', ears: 'Earrings', wax: 'Make your own wax melts', events: 'Where I’ll be next', reviews: 'From people who ordered', kits: 'Paint your own wildflowers', blog: 'From the blog' };
/* kept short on purpose. She can turn any of these back on under Arrange my front page. */
const HOME_OFF = ['names', 'drawing', 'nursery', 'biz', 'ears', 'wax', 'kits', 'blog'], homeOff = () => S.settings.home?.off || HOME_OFF;
const homeName = k => WORDS.home[k] ? wordsFor('home', k).t : HOME_PARTS[k];
const homeOrder = () => { const there = k => HOME_PARTS[k] && (k !== 'pic' || S.settings.homePic), h = (S.settings.home?.order || []).filter(there); return [...h, ...Object.keys(HOME_PARTS).filter(k => !h.includes(k) && there(k))]; };
/* a picture she made in the editor and put on the front page. Only there once she adds one. */
const homePic = () => { const p = S.settings.homePic, pic = p && `<img src="${esc(p.img)}" alt="${esc(p.alt || p.say || '')}" width="${num(p.w) || 1400}" height="${num(p.h) || 875}">`; return p ? `<section class="wrap sec home-pic" data-home="pic">${p.to ? `<a href="#/${esc(p.to)}">${pic}${p.say ? `<span>${esc(p.say)}</span>` : ''}</a>` : `${pic}${p.say ? `<span>${esc(p.say)}</span>` : ''}`}</section>` : ''; };
function arrangeHome() { if (ROUTE.page === '' && S.settings.homePic && !$('.home-pic')) $('.hero')?.insertAdjacentHTML('afterend', homePic()); if (ROUTE.page !== '') return; const main = $('#main'); for (const k of homeOrder()) { const e = $(`[data-home="${k}"]`, main); if (e) homeOff().includes(k) ? e.remove() : main.append(e); } }
function sweepParts() {
  if (ROUTE.page === 'owner') return; arrangeHome(); const gone = Object.entries(PART_SPOTS).filter(([k]) => partOff(k)).map(([, q]) => q); if (payOff()) gone.push('a[href="#/graphx-it/pay"]');
  for (const k of [...Object.keys(PART_SPOTS), ...(payOff() ? ['pay'] : [])]) if (k === 'pay' || partOff(k)) $$(`[data-part="${k}"]`).forEach(e => e.remove());
  if (gone.length) $$(gone.join(',')).forEach(e => (e.closest('.cats li') || e).remove()); $$('[data-part=biz]').forEach(e => { if (!$('.promo', e)) e.remove(); });
}
ACT.menu = (was => el => { was(el); sweepParts(); })(ACT.menu);
const notHere = () => `<div class="wrap page"><div class="empty"><h1>This isn’t available right now</h1><p>Take a look at everything else in the shop.</p><a class="btn" href="#/shop">Go to the shop</a></div></div>`;
const bizCards = () => { const card = (h, pic, k, t, p) => `<a class="promo" href="#/graphx-it/${h}"><img src="img/${pic}.webp" alt="" width="560" height="350" loading="lazy"><span><b>${t}</b>${p}${k ? fullFlag(k) : ''}</span></a>`;
  return card('logo', 'on-logo', 'logo-clip', 'Your logo on a hair claw clip', `Hair claw clips with your logo for the whole team. ${money(toolPrice('logo-clip'))} each.`) + card('pay', 'on-pay', partOff('pay-wood') ? 'pay-acrylic' : 'pay-wood', 'Scan to pay sign', `Customers scan it with a phone and pay you directly. From ${money(Math.min(...['pay-wood', 'pay-acrylic'].filter(k => !partOff(k)).map(toolPrice)))}.`); };

/* ---------- shared bits ---------- */
const lumOf = c => { const n = parseInt(c.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11; };
const loadPic = async src => { const im = new Image(); im.src = src; await im.decode(); return im; };
const newCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return c; };
const pathOf = {}; /* lettering outlines, kept so typing stays quick */
const wordWide = (f, t) => [...t].reduce((n, c) => n + (GLYPHS[f][c]?.a || 0), 0);
const canSay = (t, max) => [...String(t || '')].map(c => c === '’' ? "'" : c).filter(c => /[A-Za-z0-9 &'\-.!#]/.test(c)).join('').slice(0, max);
/* words centered on x, sitting on y, as tall as `tall` unless they have to shrink to fit */
function sayOn(c, font, text, x, y, tall, wide, color, edge) {
  text = text.trim(); if (!text || !GLYPHS) return 0; const f = GLYPHS[font] ? font : 'brush', w = wordWide(f, text), k = Math.min(tall / 760, wide / w); c.save(); c.translate(x - w * k / 2, y); c.scale(k, -k); c.fillStyle = color;
  if (edge) { c.save(); c.strokeStyle = edge; c.lineWidth = 130; c.lineJoin = 'round'; for (const ch of text) { const g = GLYPHS[f][ch]; if (!g) continue; if (g.p) c.stroke(pathOf[f + ch] ||= new Path2D(g.p)); c.translate(g.a, 0); } c.restore(); }
  for (const ch of text) { const g = GLYPHS[f][ch]; if (!g) continue; if (g.p) c.fill(pathOf[f + ch] ||= new Path2D(g.p)); c.translate(g.a, 0); } c.restore(); return k * 760;
}
/* bring something into the open space between the picture and the price bar, which both stay put on phones */
const showSpot = e => { if (!e) return; const box = e.closest('label') || e, side = $('.tool-stage'), top = innerWidth < 900 ? side.getBoundingClientRect().height + ($('.site-head, header')?.getBoundingClientRect().height || 0) : 140; box.scrollIntoView({ block: 'center' }); const r = box.getBoundingClientRect(), low = $('.tool-buy').getBoundingClientRect().height + 16; if (r.top < top || r.bottom > innerHeight - low) scrollBy(0, r.top - Math.max(top, 0) - 12); };
/* long names go on two lines when that makes them bigger */
function twoLines(font, text, tall, wide) { const f = GLYPHS[font] ? font : 'brush', w = t => wordWide(f, t) || 1, one = Math.min(tall, wide / w(text) * 760), words = text.trim().split(' '); let best = [one * 1.08, [text]], wide2 = 0; for (let i = 1; i < words.length; i++) { const a = words.slice(0, i).join(' '), b = words.slice(i).join(' '), k = Math.min(tall * .52, wide / Math.max(w(a), w(b)) * 760); const long = Math.max(w(a), w(b)); if (k > best[0] + .01 || (best[1][1] && k > best[0] - .01 && long < wide2)) { best = [k, [a, b]]; wide2 = long; } } return best[1][1] ? best : [one, best[1]]; }
let looks = null; /* wood and pattern pictures, from the 3D engine */
const fillPic = (id, m) => { const f = finOf(id); return f.k === 'wood' ? (looks ||= {})[id] ||= m.woodTile(id === 'walnut' ? 'walnut' : 'light') : f.k === 'pattern' ? (looks ||= {})[id] ||= m.front(f.p, 1).color : null; };
function coat(c, id, w, h, m) { const p = fillPic(id, m); if (p) { const k = Math.max(w / p.width, h / p.height); c.drawImage(p, (w - p.width * k) / 2, (h - p.height * k) / 2, p.width * k, p.height * k); } else { c.fillStyle = finOf(id).c; c.fillRect(0, 0, w, h); } }
const chipRow = (act, list, now, none) => `<div class="fins" role="group">${list.filter(id => id === 'none' || id === now || id[0] === '#' || finOn(id)).map(id => { const f = id === 'none' ? { n: none || 'None' } : finOf(id); return `<button data-act="${act}" data-v="${id}" aria-pressed="${now === id}" aria-label="${f.n}" title="${f.n}">${id === 'none' ? '<i class="fin none"></i>' : swatch(id, f)}</button>`; }).join('')}<label class="any ${now?.[0] === '#' && !list.includes(now) ? 'on' : ''}" title="Any color"><i class="fin wheel"></i><input type="color" data-in="${act}-any" value="${now?.[0] === '#' ? now : '#E8A0A8'}" aria-label="Any color"></label></div>`;
const pressed = (act, v) => $$(`[data-act="${act}"]`).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(v)));
const slugOf = t => (t || 'design').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'design';
/* The page is written at 96 dots an inch as well as in millimeters, so a program that skips the millimeters still opens it at the right size. */
const PX = 96 / 25.4, svgSheet = (w, h, body) => `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}mm" height="${h}mm" viewBox="0 0 ${+(w * PX).toFixed(3)} ${+(h * PX).toFixed(3)}">\n<g transform="scale(${PX.toFixed(6)})">${body}</g>\n</svg>\n`;
PAGES['graphx-it'] = (was => arg => arg === 'logo' ? partOff('logo-clip') ? notHere() : logoPage() : arg === 'pay' ? payOff() ? notHere() : payPage() : arg === 'drawing' && partOff('drawing') ? notHere() : was(arg))(PAGES['graphx-it']);
MOUNT['graphx-it'] = (was => (el, arg) => $('.goods-page', el) ? arg === 'logo' ? logoMount() : payMount() : $('.tool-page', el) ? was(el, arg) : null)(MOUNT['graphx-it']);
PAGES['wax-melt-bar'] = (was => arg => partOff('wax-bar') ? notHere() : was(arg))(PAGES['wax-melt-bar']);
MOUNT['wax-melt-bar'] = (was => (el, arg) => partOff('wax-bar') ? null : was(el, arg))(MOUNT['wax-melt-bar']);
let goodsLine = null; /* the cart line being changed */
ACT['edit-line'] = (was => (el, e) => { const l = S.cart.find(x => x.key === el.dataset.k), k = l?.custom?.logo ? 'logo' : l?.custom?.pay ? 'pay' : ''; if (!k) return was(el, e); S[k] = copy(l.custom[k]); ADDS[k === 'logo' ? 'lg' : 'py'] = l.adds || []; if (k === 'logo') S.logo.qty = l.qty; goodsLine = l.key; save(); if ($('#cart').open) $('#cart').close(); if (location.hash === l.edit) render(); })(ACT['edit-line']);
function putInCart(l) { const was = goodsLine && S.cart.find(x => x.key === goodsLine); if (was) { const no = lineTaking(l); if (no) return closedNote(...no); Object.assign(was, l); goodsLine = null; save(); header(); } else if (addLine(l) === false) return; sound('snap'); openCart(); }

/* what to know before printing these on her machine */
const whiteNote = d => d.mat === 'acrylic' ? 'Spray the primer on first and let it dry, print it, cut it, then seal it.' : d.fill === 'wood' ? 'Print this one right on the wood.' : 'Paint the front white and let it dry, then print the color on top. Your printer doesn’t print white, so the paint is what makes the code easy to scan.';

/* ==================== a business logo on a hair claw clip ==================== */
const LOGO_WAYS = { mid: ['Just the logo', '<rect x="22" y="6" width="16" height="12" rx="2"/>'], words: ['Logo and words', '<rect x="6" y="6" width="14" height="12" rx="2"/><path d="M26 10h26M26 15h18"/>'], names: ['A name on each one', '<rect x="6" y="6" width="14" height="12" rx="2"/><path d="M27 12h22"/><circle cx="54" cy="7" r="1.6"/>'], row: ['All the way across', '<rect x="5" y="7" width="13" height="10" rx="2"/><rect x="23.5" y="7" width="13" height="10" rx="2"/><rect x="42" y="7" width="13" height="10" rx="2"/>'] };
const LOGO_START = { src: '', biz: '', clean: 1, way: 'mid', size: 1, fill: 'white', ink: 'black', font: 'block', claw: 'clear', words: '', names: '', qty: 1, sample: 0, len: 'in4' };
const logoPrice = d => Math.max(0, toolPrice('logo-clip') + clipPrice(d) - clipPrice({}));
const LOGO_FILLS = ['white', 'cream', 'blush', 'pink', 'hotpink', 'red', 'mustard', 'butter', 'mint', 'sage', 'teal', 'sky', 'navy', 'lavender', 'black', 'wood', 'walnut', 'p-leopard', 'p-cow', 'p-gingham'];
/* and any paint or pattern she added */
const fillsNow = () => [...LOGO_FILLS, ...Object.keys(FIN).filter(k => !BUILT.fin[k])];
let lg = null; /* {api, art, tones, i, v} while the page is open */
const LOGO = () => { const d = { ...LOGO_START, ...S.logo }; d.claw = clawFit(lenOf(d), d.claw); return d; }, logoNames = d => d.way === 'names' ? d.names.split('\n').map(n => canSay(n, 14).trim()).filter(Boolean).slice(0, 40) : [];
const logoCount = d => d.way === 'names' ? Math.max(1, logoNames(d).length) : Math.max(1, d.qty);
const logoMaker = (d, i = 0) => d.way === 'words' ? d.words : d.way === 'names' ? logoNames(d)[i] || '' : '';
/* keep the see-through parts of a logo, and keep the file small */
let logoSoft = '';
async function keepLogo(file) {
  const url = URL.createObjectURL(file); let im; try { im = await loadPic(url); } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
  const w = im.naturalWidth || 900, h = im.naturalHeight || 900, k = Math.min(1, 900 / Math.max(w, h)) * (file.type === 'image/svg+xml' ? Math.max(1, 900 / Math.max(w, h)) : 1), c = newCanvas(w * k, h * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  logoSoft = file.type === 'image/svg+xml' ? '' : softPic(im); const u = c.toDataURL('image/webp', .9); return u.startsWith('data:image/webp') ? u : c.toDataURL('image/png');
}
/* take a plain background off by soaking in from the edges, then trim to what is left. Also finds the logo's main colors. */
function logoArt(im, clean) {
  const c = newCanvas(im.naturalWidth, im.naturalHeight), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); const W = c.width, H = c.height, I = x.getImageData(0, 0, W, H), P = I.data, at = (a, b) => (b * W + a) * 4;
  const corners = [at(1, 1), at(W - 2, 1), at(1, H - 2), at(W - 2, H - 2)], bg = [0, 1, 2].map(i => corners.reduce((n, q) => n + P[q + i], 0) / 4), plain = corners.every(q => P[q + 3] > 240 && Math.hypot(P[q] - bg[0], P[q + 1] - bg[1], P[q + 2] - bg[2]) < 26);
  if (clean && plain) {
    const far = i => Math.hypot(P[i] - bg[0], P[i + 1] - bg[1], P[i + 2] - bg[2]), seen = new Uint8Array(W * H), L = []; const add = i => { if (!seen[i]) { seen[i] = 1; L.push(i); } };
    for (let i = 0; i < W; i++) { add(i); add((H - 1) * W + i); } for (let j = 0; j < H; j++) { add(j * W); add(j * W + W - 1); }
    while (L.length) { const i = L.pop(), d = far(i * 4); if (d > 90) continue; P[i * 4 + 3] = d < 34 ? 0 : Math.min(P[i * 4 + 3], (d - 34) / 56 * 255); if (d >= 34) continue; const a = i % W; if (a) add(i - 1); if (a < W - 1) add(i + 1); if (i >= W) add(i - W); if (i < W * (H - 1)) add(i + W); }
    x.putImageData(I, 0, 0);
  }
  let a = W, b = -1, t = H, u = -1; const seenC = {}; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const q = at(i, j); if (P[q + 3] < 24) continue; if (i < a) a = i; if (i > b) b = i; if (j < t) t = j; if (j > u) u = j; if (!(i % 3) && !(j % 3) && P[q + 3] > 200) { const k = (P[q] >> 5) << 10 | (P[q + 1] >> 5) << 5 | P[q + 2] >> 5, s = seenC[k] ||= [0, 0, 0, 0]; s[0]++; s[1] += P[q]; s[2] += P[q + 1]; s[3] += P[q + 2]; } }
  if (b < a) return logoArt(im, 0); const o = newCanvas(b - a + 1, u - t + 1); o.getContext('2d').drawImage(c, -a, -t);
  const tones = []; for (const s of Object.values(seenC).sort((p, q) => q[0] - p[0])) { const v = s.slice(1).map(n => Math.round(n / s[0])); if (tones.every(w => Math.hypot(w[0] - v[0], w[1] - v[1], w[2] - v[2]) > 70)) tones.push(v); if (tones.length === 4) break; }
  return { c: o, plain, tones: tones.map(v => '#' + v.map(n => n.toString(16).padStart(2, '0')).join('').toUpperCase()) };
}
/* the flat picture for the front of one clip. `print` leaves bare wood out, because that part is the wood itself. */
const logoCanvas = (len, c = newCanvas(8, 8)) => { const q = plateOf(len); c.width = 2048; c.height = Math.round(2048 * q.H / q.W); return c; };
function drawLogoFront(d, art, text, m, print, c) {
  c = logoCanvas(lenOf(d), c); const q = plateOf(lenOf(d)), x = c.getContext('2d'), W = c.width, high = c.height, H = high * q.mid / q.H, mid = X => high / 2 - q.lift((X / W - .5) * q.W) / q.H * high; x.clearRect(0, 0, W, high); if (!(print && finOf(d.fill).k === 'wood')) coat(x, d.fill, W, high, m); if (!art) return c;
  const put = (cx, w, h) => { const k = Math.min(w / art.width, h / art.height) * d.size, a = art.width * k, b = art.height * k; x.drawImage(art, cx - a / 2, mid(cx) - b / 2, a, b); }; x.imageSmoothingQuality = 'high';
  if (d.way === 'row') for (const i of [1, 3, 5]) put(W * i / 6, W * .27, H * .7); else if (d.way === 'mid' || !text.trim()) put(W / 2, W * .86, H * .78);
  else { const wide = art.width / art.height, w = Math.min(W * .42, H * .78 * wide); put(W * .05 + w / 2, w, H * .78); const l = W * .05 + w + W * .035, room = W * .955 - l, [tall, lines] = twoLines(d.font, text, H * .42, room), ink = finOf(d.ink).c, edge = finOf(d.fill).k === 'pattern' ? lumOf(ink) < 140 ? '#FFFFFF' : '#2B2522' : ''; for (const pass of edge ? [1, 0] : [0]) lines.forEach((t, i) => sayOn(x, d.font, t, l + room / 2, mid(l + room / 2) + tall * (lines.length === 1 ? .4 : i ? 1.05 : -.2), tall, room * (edge ? .95 : 1), ink, pass && edge)); }
  return c;
}
const logoSay = d => { const n = logoCount(d); return `${lenSay(d)}, ${finOf(d.fill).n} front, ${GX.claws[d.claw][0].toLowerCase()} claw${n > 1 ? `, ${n} clips` : ''}`; };
function logoPage() {
  const d = LOGO();
  return `<div class="tool-page goods-page logo-page"><header class="wrap tool-head"><div>${allItems}${toolSay('lg')}</div></header>
  <div class="wrap tool"><section class="tool-stage" aria-label="Your clip"><div class="stage-wrap gx-stage"><div id="lg-stage" class="stage" role="img" aria-label="3D view of your clip. Drag to turn it."></div><p class="stage-load" role="status">Loading…</p><p class="stage-hint">Drag to turn it</p></div>
    <div class="stage-bar"><div class="seg" role="group" aria-label="View">${[['front', 'Front'], ['angle', 'Angle'], ['back', 'Back']].map(([v, t]) => `<button data-act="lg-view" data-v="${v}" aria-pressed="${v === 'front'}">${t}</button>`).join('')}</div><button class="tool-btn" data-act="lg-squeeze">${icon('pinch')}<span>Squeeze</span></button><button class="tool-btn" data-act="gx-ruler" aria-pressed="false">${icon('ruler')}<span>Ruler</span></button>${soundButton()}</div><div id="lg-who" class="lg-who"></div></section>
  <section class="tool-side" aria-label="Choices"><ol class="how now"><li id="lg-up">${logoUp(d)}</li>
    <li><b>How should it look?</b><div class="ways" role="group" aria-label="How should it look?">${Object.entries(LOGO_WAYS).map(([k, [t, s]]) => `<button data-act="lg-way" data-v="${k}" aria-pressed="${d.way === k}"><svg viewBox="0 0 60 24" aria-hidden="true">${s}</svg><span>${t}</span></button>`).join('')}</div><div id="lg-words">${logoWords(d)}</div><div class="slides"><label>Logo size<input type="range" data-in="lg-size" min=".5" max="1.15" step=".01" value="${d.size}"></label></div></li>
    <li><b>Pick the background</b><div id="lg-fills">${logoFills(d)}</div></li>
    <li><b>Pick the size</b>${lenPicks('data-act="lg-len"', lenOf(d), logoPrice)}</li>
    <li><b>Pick the claw</b><p class="claw-note" id="lg-swap" role="status" hidden></p><div id="lg-claws">${clawPicks('data-act="lg-claw"', lenOf(d), d.claw)}</div></li>
    <li id="lg-many" ${d.way === 'names' ? 'hidden' : ''}><b>How many do you need?</b>${logoQty(d)}</li></ol>
    ${S.maker ? `<div class="maker"><b>Only you see this</b><p>${FILE_HELP}</p><div class="row">${fileButtons('data-act="lg-file" data-v="print"', 'data-act="lg-file" data-v="cut"')}</div></div>` : ''}
    <label class="agree"><input type="checkbox" id="lg-ok"><span>This is my business’s logo, or I have permission to use it.</span></label>
    ${orderNote('logo-clip')}${addRows('lg')}<div class="tool-buy"><div>${priceSpot('lg', 0)}<span id="lg-say"></span></div><button class="btn" data-act="lg-add">${orderWords('logo-clip')}</button></div>${mark}</section></div></div>`;
}
const logoUp = d => `<b>Add your logo</b><p class="small">A PNG or JPG works. The biggest one you have will print the best.</p>${d.src ? `<div class="lg-have"><img src="${d.src}" alt="${d.sample ? 'Our example logo' : 'Your logo'}">${lg?.art?.plain ? `<label class="agree"><input type="checkbox" data-in="lg-clean" ${d.clean ? 'checked' : ''}><span>Take off the plain background</span></label>` : ''}</div>${d.soft ? `<p class="small pic-soft">${esc(d.soft)}</p>` : ''}` : ''}<div class="row"><label class="btn ${d.src && !d.sample ? 'btn-line btn-small' : ''}">${d.src && !d.sample ? 'Use a different logo' : 'Choose your logo'}<input class="sr" type="file" accept="image/*" data-in="lg-file"></label>${d.src ? '' : '<button class="btn btn-line" data-act="lg-sample">Try our example</button>'}</div><label class="field">Name of your business<input data-in="lg-biz" maxlength="50" value="${esc(d.biz)}" autocomplete="organization"></label>`;
const fontPicks = (act, now, text) => `<div class="fonts" role="group" aria-label="Lettering">${fontRow(act, now, text)}</div>`;
const inkList = d => [...new Set(['black', 'white', ...(lg?.art?.tones || []), 'red', 'hotpink', 'navy', 'forest', 'walnut'])];
const logoWords = d => d.way === 'words' || d.way === 'names' ? `${d.way === 'words' ? `<label class="field">What should it say?<input data-in="lg-text" maxlength="26" value="${esc(d.words)}" autocomplete="off"></label>` : `<label class="field">Everybody’s name, one on each line<textarea data-in="lg-names" rows="5" spellcheck="false" placeholder="Kayla&#10;Brooke&#10;Emma">${esc(d.names)}</textarea></label><p class="small">You get one clip for each name.</p>`}${fontPicks('lg-font', d.font, d.way === 'words' ? canSay(d.words, 10) : logoNames(d)[0])}<h3>Lettering color</h3>${chipRow('lg-ink', inkList(d), d.ink)}` : '';
const logoFills = d => `${lg?.art?.tones?.length ? `<p class="small">Colors from your logo</p>${chipRow('lg-fill', lg.art.tones, d.fill)}<p class="small">Or one of ours</p>` : ''}${chipRow('lg-fill', fillsNow(), d.fill)}`;
const logoQty = d => `<span class="stepper big-step"><button data-act="lg-qty" data-by="-1" aria-label="One less">${icon('minus')}</button><input data-in="lg-qty" inputmode="numeric" value="${d.qty}" aria-label="How many clips"><button data-act="lg-qty" data-by="1" aria-label="One more">${icon('plus')}</button></span>`;
const logoSet = (o, keepPic) => { S.logo = { ...LOGO(), ...o }; clearTimeout(lg.t); lg.t = setTimeout(save, 400); logoShow(keepPic); };
let logoQ = 0;
function logoShow(keepPic) {
  const d = LOGO(), n = logoCount(d), names = logoNames(d); priceShow('lg', logoPrice(d) * n, n); $('#lg-say').textContent = logoSay(d); lg.i = Math.min(lg.i || 0, Math.max(0, names.length - 1));
  $('#lg-who').innerHTML = d.way === 'names' && names.length > 1 ? `<div class="chips tight" role="group" aria-label="Whose clip to look at">${names.map((t, i) => `<button class="chip" data-act="lg-who" data-v="${i}" aria-pressed="${lg.i === i}">${esc(t)}</button>`).join('')}</div>` : '';
  if (keepPic) return; cancelAnimationFrame(logoQ); logoQ = requestAnimationFrame(logoPaint);
}
function logoPaint() { if (!lg?.m) return; const d = LOGO(); drawLogoFront(d, lg.art?.c, logoMaker(d, lg.i), lg.m, 0, lg.cv); lg.v = (lg.v || 0) + 1; lg.api?.set({ ...sane(GX.start), name: '', back: 'none', extra: 'none', claw: d.claw, len: lenOf(d), front: 'own', own: 'logo' + lg.v }); }
async function logoLoad() { const d = LOGO(); if (!d.src) { lg.art = null; return; } const im = await loadPic(d.src); if (lg) lg.art = logoArt(im, d.clean); }
const logoRedo = async () => { await logoLoad(); if (!lg) return; $('#lg-up').innerHTML = logoUp(LOGO()); $('#lg-fills').innerHTML = logoFills(LOGO()); $('#lg-words').innerHTML = logoWords(LOGO()); logoShow(); };
function logoMount() {
  let dead = false; const box = $('#lg-stage'), wrap = box.closest('.stage-wrap'); lg = { i: 0, cv: logoCanvas(lenOf(LOGO())) }; const mine = lg; logoShow();
  Promise.all([load3d(), needFonts(LOGO())]).then(async ([m]) => { if (dead) return; GLYPHS = m.fonts; lg.m = m; await logoRedo().catch(() => {}); if (dead) return; drawLogoFront(LOGO(), lg.art?.c, logoMaker(LOGO()), m, 0, lg.cv);
    try { lg.api = m.createStudio(box, { fonts: m.fonts, options: { ...GX, ruler: 1, stage: '#F3EDE6', own: () => mine.cv }, design: { ...sane(GX.start), name: '', back: 'none', extra: 'none', claw: LOGO().claw, front: 'own', own: 'logo0' } }); lg.api.view('front'); box.addEventListener('gx-drag', () => { wrap.classList.add('touched'); $$('[data-act="lg-view"]').forEach(b => b.setAttribute('aria-pressed', false)); }); lg.api.ready.then(() => dead || wrap.classList.add('ready')); }
    catch { mine.cv.className = 'lg-flat'; box.replaceChildren(mine.cv); wrap.classList.add('ready', 'flat'); }
  }).catch(e => { console.error(e); if (!dead) $('.stage-load').textContent = 'The preview couldn’t load. Check your connection and refresh the page.'; });
  return () => { dead = true; clearTimeout(mine.t); save(); mine.api?.dispose(); lg = null; };
}
/* every clip in the order on one sheet: the picture to print, and the lines to cut */
async function logoFile(d, kind) {
  try {
    const m = await load3d(); GLYPHS = m.fonts; await needFonts(d); d = { ...LOGO_START, ...d }; const art = logoArt(await loadPic(d.src), d.clean).c, w = clipWide(d), q = plateOf(lenOf(d)), h = Math.round(w * q.H / q.W * 100) / 100, ring = m.plateRing(q).map(o => [(o.X / 1000 / q.W + .5) * w, (.5 - o.Y / 1000 / q.H) * h]), gap = 6, names = logoNames(d), all = Math.max(1, names.length) * 2 /* one for each side */, most = Math.max(1, Math.floor((284 + gap) / (h + gap))) * 2, sheets = Math.ceil(all / most);
    let last; for (let page = 0; page < sheets; page++) { const first = page * most, n = Math.min(most, all - first), cols = n > 3 ? 2 : 1, rows = Math.ceil(n / cols), SW = cols * (w + gap) - gap, SH = Math.round((rows * (h + gap) - gap) * 100) / 100, k = 300 / 25.4, sheet = newCanvas(SW * k, SH * k), x = sheet.getContext('2d'); let cuts = ''; last = [SW, SH];
    for (let i = 0; i < n; i++) { const X = i % cols * (w + gap), Y = Math.floor(i / cols) * (h + gap); x.drawImage(drawLogoFront(d, art, logoMaker(d, first + i >> 1), m, 1), X * k, Y * k, w * k, h * k); cuts += `<path d="M${ring.map(([a, b]) => `${(X + a).toFixed(2)} ${(Y + b).toFixed(2)}`).join('L')}Z"/>`; }
    const name = `heavenly-graphx-${slugOf(d.biz || 'logo')}-clips${sheets > 1 ? `-sheet-${page + 1}` : ''}-${sizeTag(SW, SH)}`; if (kind === 'print') saveFile(await sizedPng(sheet, 300), name + '-1-print.png'); else saveFile(new Blob([svgSheet(SW, SH, `<g id="Cut" fill="none" stroke="#FF0000" stroke-width="0.1">${cuts}</g>`)], { type: 'image/svg+xml' }), name + '-2-cut.svg'); if (page < sheets - 1) await new Promise(r => setTimeout(r, 400)); }
    toast(sheets > 1 ? `Saved ${sheets} files to your downloads. Each name has its finished size.` : `Saved. In xTool it should measure ${sizeWords(last[0], last[1])}.`);
  } catch (e) { console.error(e); toast('The file couldn’t be made. Refresh the page and try again.'); }
}
Object.assign(INPUT, {
  'lg-file': async el => { const f = el.files[0]; if (!f) return; try { const src = await keepLogo(f); logoSet({ src, clean: 1, sample: 0, soft: logoSoft }, 1); await logoRedo(); sound('sprinkle'); } catch (e) { console.error(e); toast('That picture wouldn’t open. Try a PNG or JPG.'); } },
  'lg-clean': el => { logoSet({ clean: el.checked ? 1 : 0 }, 1); logoRedo(); }, 'lg-biz': el => logoSet({ biz: el.value }, 1), 'lg-size': el => logoSet({ size: +el.value }), 'lg-text': el => { const v = canSay(el.value, 26); if (v !== el.value) el.value = v; logoSet({ words: v }); }, 'lg-names': el => { const at = el.value.slice(0, el.selectionStart).split('\n').length - 1; lg.i = at; logoSet({ names: el.value }); },
  'lg-qty': el => logoSet({ qty: Math.min(200, Math.max(1, parseInt(el.value, 10) || 1)) }, 1), 'lg-fill-any': el => { logoSet({ fill: el.value.toUpperCase() }); pressed('lg-fill', ''); }, 'lg-ink-any': el => { logoSet({ ink: el.value.toUpperCase() }); pressed('lg-ink', ''); }
});
Object.assign(ACT, {
  'lg-sample': async () => { try { const b = await (await fetch('img/logo-example.webp')).blob(); logoSet({ src: await keepLogo(b), clean: 1, sample: 1, soft: '', fill: LOGO().fill === 'white' ? 'blush' : LOGO().fill }, 1); await logoRedo(); sound('sprinkle'); } catch { toast('The example didn’t load. Try again.'); } },
  'lg-way': el => { sound('tick'); logoSet({ way: el.dataset.v }); pressed('lg-way', el.dataset.v); $('#lg-words').innerHTML = logoWords(LOGO()); $('#lg-many').hidden = el.dataset.v === 'names'; },
  'lg-font': el => { sound('tick'); logoSet({ font: el.dataset.v }); pressed('lg-font', el.dataset.v); }, 'lg-ink': el => { sound('tick'); logoSet({ ink: el.dataset.v }); pressed('lg-ink', el.dataset.v); }, 'lg-claw': el => { sound('tick'); logoSet({ claw: el.dataset.v }); pressed('lg-claw', el.dataset.v); },
  'lg-fill': el => { sound('tick'); const v = el.dataset.v, dark = lumOf(finOf(v).c) < 110, ink = LOGO().ink; logoSet({ fill: v, ...(ink === 'black' && dark ? { ink: 'white' } : ink === 'white' && !dark ? { ink: 'black' } : {}) }); pressed('lg-fill', v); pressed('lg-ink', LOGO().ink); },
  'lg-who': el => { lg.i = +el.dataset.v; sound('tick'); logoShow(); $(`[data-act="lg-who"][data-v="${lg.i}"]`)?.focus({ preventScroll: true }); }, 'lg-qty': el => { logoSet({ qty: Math.min(200, Math.max(1, LOGO().qty + +el.dataset.by)) }, 1); $('[data-in="lg-qty"]').value = LOGO().qty; sound('tick'); },
  'lg-view': el => { lg.api?.view(el.dataset.v); pressed('lg-view', el.dataset.v); }, 'lg-squeeze': () => { sound('click'); lg.api?.squeeze(); setTimeout(() => sound('snap'), 420); }, 'lg-file': el => LOGO().src ? logoFile(LOGO(), el.dataset.v) : toast('Add a logo first.'),
  'lg-len': el => { $$('[data-act="lg-len"]').forEach(b => b.setAttribute('aria-pressed', b === el)); sound('tick'); const was = LOGO().claw; logoSet({ len: el.dataset.v }); const d = LOGO(), p = $('#lg-swap'); logoSet({ claw: d.claw }); $('#lg-claws').innerHTML = clawPicks('data-act="lg-claw"', d.len, d.claw); p.hidden = d.claw === was; if (!p.hidden) p.textContent = clawSwap(was, d); },
  'lg-add': el => {
    const d = LOGO(), stop = (msg, q) => { toast(msg); const e = $(q); showSpot(e); e.focus({ preventScroll: true }); }; const no = lineTaking({ custom: { logo: d } }); if (no) return closedNote(...no);
    if (!d.src) return stop('Add your logo first.', '[data-in="lg-file"]'); if (d.sample) return stop('That’s our example. Add your own logo before you order.', '[data-in="lg-file"]'); if (d.way === 'words' && !d.words.trim()) return stop('Type the words you want on it.', '[data-in="lg-text"]'); if (d.way === 'names' && !logoNames(d).length) return stop('Type the names, one on each line.', '[data-in="lg-names"]'); if (!$('#lg-ok').checked) return stop('Check the box to say you can use this logo.', '#lg-ok');
    busyBtn(el, () => { const names = logoNames(d), n = names.length; logoPaint(); let pic; try { pic = lg.api.snapshot(540, 405, 'front', 10).toDataURL('image/webp', .8); } catch { const t = newCanvas(540, 173); t.getContext('2d').drawImage(lg.cv, 0, 0, 540, 173); pic = t.toDataURL('image/webp', .8); }
      putInCart(withAdds('lg', { id: 'custom-logo', custom: { logo: { ...d, count: n || 1, qty: 1 } }, title: `${n ? `Set of ${plural(n, 'logo hair claw clip')}` : 'Logo hair claw clip'}${d.biz.trim() ? ` for ${d.biz.trim()}` : ''}`, note: `${logoSay({ ...d, qty: 1, names: '' })}.${n ? ` Names: ${names.join(', ')}.` : d.way === 'words' ? ` Says “${d.words.trim()}”.` : ''}`, img: pic, price: logoPrice(d) * (n || 1), qty: n ? 1 : d.qty, edit: '#/graphx-it/logo' }, n || 1)); });
  }
});

/* ==================== scan to pay signs ==================== */
/* Sizes are in millimeters. at: where things go, measured from the top left. */
const PAY_SHAPES = {
  arch: { n: 'Counter arch', size: '6 by 8 inches', w: 152, h: 203, stand: 1, name: [76, 43, 21, 108], say: [76, 66, 9, 120], qr: [[76, 122, 90]], art: [[16, 122, 19], [136, 122, 19]] },
  round: { n: 'Round with a stand', size: '8 inches wide', w: 203, h: 196, stand: 1, name: [101.5, 41, 21, 120], say: [101.5, 64, 9, 140], qr: [[101.5, 114, 82]], art: [[33, 114, 24], [170, 114, 24]] },
  duo: { n: 'Two ways to pay', size: '10 by 7 inches', w: 254, h: 178, stand: 1, name: [127, 32, 19, 170], say: [127, 53, 9, 190], qr: [[73, 101, 82], [181, 101, 82]], art: [[22, 26, 17], [232, 26, 17]] },
  tag: { n: 'Hanging booth tag', size: '4 by 6 inches', w: 102, h: 152, hole: [51, 13, 4], name: [51, 35, 13, 78], say: [51, 49.5, 6.5, 86], qr: [[51, 88, 66]], art: [[16, 40, 0], [86, 40, 0]] }
};
const PAY_FILLS = { wood: ['wood', 'white', 'cream', 'black', 'blush', 'sage', 'sky', 'navy', 'hotpink'], acrylic: ['white', 'cream', 'blush', 'sage', 'sky'] };
/* Her printer has no white ink. A sign that isn't painted first can only have words and pictures darker than what they're printed on. */
const payBare = d => d.mat === 'acrylic' || d.fill === 'wood', payPale = c => lumOf(finOf(c).c) > 150, payInks = d => PAY_INKS.filter(k => !payBare(d) || !payPale(k)), payTints = d => PAY_TINTS.filter(k => !payBare(d) || !payPale(k));
const PAY_KINDS = { cash: ['Cash App', 'Your $Cashtag', '$yourname', 'https://cash.app/$'], venmo: ['Venmo', 'Your Venmo name', '@yourname', 'https://venmo.com/u/'], paypal: ['PayPal', 'Your PayPal.Me name', 'yourname', 'https://paypal.me/'], link: ['A payment link', 'Paste the link, like one from Square', 'https://', ''], pic: ['A picture of my code', '', '', ''] };
const PAY_ART = ['none', 'heart', 'daisy', 'sunflower', 'bow', 'star', 'coffee', 'cupcake', 'icecream', 'strawberry', 'paw', 'boot'];
const PAY_INKS = ['black', 'white', 'cream', 'walnut', 'red', 'hotpink', 'navy', 'forest', 'mustard'];
const PAY_TINTS = ['hotpink', 'red', 'coral', 'mustard', 'sage', 'teal', 'navy', 'lavender', 'white', 'black'];
const PAY_START = { shape: 'arch', mat: 'wood', fill: 'wood', ink: 'black', art: 'heart', tint: 'hotpink', font: 'brush', name: '', say: 'Scan to pay', codes: [{ k: 'cash', v: '', label: '' }, { k: 'venmo', v: '', label: '' }] };
let py = null; const PAY = () => { const d = { ...copy(PAY_START), ...S.pay }; if (!on('pays', d.shape)) d.shape = Object.keys(PAY_SHAPES).find(k => on('pays', k)) || d.shape; if (partOff('pay-' + d.mat)) d.mat = d.mat === 'wood' ? 'acrylic' : 'wood'; if (!PAY_FILLS[d.mat].includes(d.fill) && (d.fill[0] !== '#' || d.mat === 'acrylic')) d.fill = PAY_FILLS[d.mat][0]; if (payBare(d)) { if (payPale(d.ink)) d.ink = 'black'; if (payPale(d.tint)) d.tint = 'hotpink'; } return d; };
const payCodes = d => d.codes.slice(0, PAY_SHAPES[d.shape].qr.length);
/* turn what they typed into the address the code opens */
function payLink(c) {
  const v = (c.v || '').trim(); if (!v) return ''; if (c.k === 'pic') return v; if (c.k === 'link' || /^https?:|^www\.|\.(com|me|app|link)\b/i.test(v)) { try { const u = new URL(/^https?:/i.test(v) ? v : 'https://' + v); return /^https?:$/.test(u.protocol) && u.hostname.includes('.') ? u.href : ''; } catch { return ''; } }
  const n = v.replace(/^[@$\s]+/, ''); return /^[\w.-]{1,60}$/.test(n) ? PAY_KINDS[c.k][3] + n : '';
}
const payLabel = c => c.label.trim() || { cash: 'Cash App', venmo: 'Venmo', paypal: 'PayPal' }[c.k] || '', payWho = c => { const l = payLink(c); if (!l) return ''; const n = decodeURIComponent(l.split('?')[0].replace(/\/$/, '').split('/').pop()); return c.k === 'cash' ? '$' + n.replace(/^\$/, '') : c.k === 'venmo' ? '@' + n : c.k === 'paypal' ? 'paypal.me/' + n : ''; };
function payShape(s) { /* the outline, as a list of points */
  const S0 = PAY_SHAPES[s], { w, h } = S0, o = [], arc = (x, y, r, a, b, n = 24) => { for (let i = 0; i <= n; i++) { const t = (a + (b - a) * i / n) * Math.PI / 180; o.push([x + r * Math.cos(t), y + r * Math.sin(t)]); } };
  if (s === 'arch') { arc(w / 2, w / 2, w / 2, 180, 360, 72); arc(w - 5, h - 5, 5, 0, 90, 8); arc(5, h - 5, 5, 90, 180, 8); }
  else if (s === 'round') { const r = w / 2, a = Math.asin((h - r) / r) * 180 / Math.PI; arc(r, r, r, 180 - a, 360 + a, 120); }
  else if (s === 'duo') { const r = 13; arc(0, 0, r, 90, 0, 14); arc(w, 0, r, 180, 90, 14); arc(w, h, r, 270, 180, 14); arc(0, h, r, 360, 270, 14); }
  else { const c = 20; o.push([c, 0], [w - c, 0], [w, c]); arc(w - 5, h - 5, 5, 0, 90, 8); arc(5, h - 5, 5, 90, 180, 8); o.push([0, c]); }
  return o;
}
const trail = (c, pts) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); };
const artPic = {}; /* little pictures from the shape drawer */
function artOn(c, id, x, y, size, color) { if (id === 'none' || !size) return; const key = id + color, s = GXS.shapes[id]; if (!s) return; if (!artPic[key]) { const p = s.add.flat(), X = p.map(q => q[0]), Y = p.map(q => q[1]), a = Math.min(...X), b = Math.min(...Y), w = Math.max(...X) - a, h = Math.max(...Y) - b, k = 400 / Math.max(w, h), v = newCanvas(w * k, h * k), g = v.getContext('2d'); g.setTransform(k, 0, 0, -k, -a * k, (b + h) * k); g.fillStyle = color; for (const l of s.add) { trail(g, l); g.fill(); } g.globalCompositeOperation = 'destination-out'; for (const l of s.cut || []) { trail(g, l); g.fill(); } artPic[key] = v; } const v = artPic[key], k = size / Math.max(v.width, v.height); c.drawImage(v, x - v.width * k / 2, y - v.height * k / 2, v.width * k, v.height * k); }
const qrBits = text => { const q = qrNow(0, 'M'); q.addData(text); q.make(); return q; };
/* draws the face of the sign at k pixels to a millimeter. `print` leaves out bare wood and acrylic. */
function drawPay(c, d, k, m, print) {
  const s = PAY_SHAPES[d.shape], f = finOf(d.fill), pts = payShape(d.shape), ink = finOf(d.ink).c; c.save(); c.scale(k, k); trail(c, pts); if (s.hole) c.arc(...s.hole, 0, Math.PI * 2, true); c.clip('evenodd');
  if (!print) { c.save(); if (f.k === 'acrylic') c.globalAlpha = d.fill === 'clear' ? .5 : .75; if (f.k === 'wood') { c.translate(s.w, 0); c.rotate(Math.PI / 2); coat(c, d.fill, s.h, s.w, m); } else coat(c, d.fill, s.w, s.h, m); c.restore(); } else if (f.k !== 'wood' && d.mat === 'wood') coat(c, d.fill, s.w, s.h, m);
  const [nx, ny, nt, nw] = s.name, [sx, sy, st, sw] = s.say, name = d.name.trim(), art = finOf(d.tint).c;
  if (name) { const [tall, lines] = twoLines(d.font, name, nt, nw); lines.forEach((t, i) => sayOn(c, d.font, t, nx, ny - (lines.length > 1 ? (i ? 0 : 1.2) * tall : (nt - tall) * .3), tall, nw, ink)); sayOn(c, 'block', d.say, sx, sy, st, sw, ink); } else sayOn(c, d.font, d.say, sx, sy - 3, nt * .95, nw, ink);
  for (const [x, y, z] of s.art) artOn(c, d.art, x, y, z, art);
  payCodes(d).forEach((q, i) => { const [x, y, z] = s.qr[i], link = payLink(q), b = qrBits(link || siteLink('graphx-it/pay')), n = b.getModuleCount(), u = z / (n + 8); if (!payBare(d)) { c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(x - z / 2, y - z / 2, z, z, z * .05); c.fill(); } c.fillStyle = link ? '#000000' : '#C9BFB5'; for (let r = 0; r < n; r++) for (let j = 0; j < n; j++) if (b.isDark(r, j)) c.fillRect(x - z / 2 + (j + 4) * u - .01, y - z / 2 + (r + 4) * u - .01, u + .02, u + .02);
    if (!link) { c.fillStyle = '#FFFFFF'; c.fillRect(x - z * .4, y - z * .1, z * .8, z * .2); c.fillStyle = '#5A3A24'; c.font = `800 ${z * .075}px Mulish, sans-serif`; c.textAlign = 'center'; c.fillText('Your code goes here', x, y + z * .025, z * .76); }
    const t = payLabel(q), who = payWho(q), base = y + z / 2, big = z * .095; c.fillStyle = ink; c.textAlign = 'center'; if (t) { c.font = `800 ${big}px Mulish, sans-serif`; c.fillText(t, x, base + big * 1.15, z * 1.15); } if (who) { c.font = `600 ${big * .8}px Mulish, sans-serif`; c.fillText(who, x, base + big * (t ? 2.15 : 1.1), z * 1.15); } });
  c.restore();
}
/* the sign standing on a counter, or hanging up */
function drawPayScene(cv, d, m) {
  const c = cv.getContext('2d'), W = cv.width, H = cv.height, s = PAY_SHAPES[d.shape], k = Math.min(W * .84 / s.w, H * (s.stand ? .8 : .78) / s.h), X = (W - s.w * k) / 2, Y = s.stand ? H * .9 - s.h * k : H * .15, pts = payShape(d.shape), clear = finOf(d.fill).k === 'acrylic'; c.setTransform(1, 0, 0, 1, 0, 0);
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#F7F1EA'); g.addColorStop(1, '#EADFD4'); c.fillStyle = g; c.fillRect(0, 0, W, H); if (s.stand) { const t = c.createLinearGradient(0, H * .84, 0, H); t.addColorStop(0, '#D9C8B6'); t.addColorStop(1, '#E9DCCD'); c.fillStyle = t; c.fillRect(0, H * .84, W, H * .16); }
  if (s.stand) { const bw = s.w * k * .66, by = Y + s.h * k; c.save(); c.shadowColor = 'rgba(70,45,30,.4)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.fillStyle = finOf(d.fill).k === 'wood' || d.mat === 'acrylic' ? finOf(d.fill).c : finOf('wood').c; c.globalAlpha = clear ? .75 : 1; c.beginPath(); c.roundRect((W - bw) / 2, by - 8, bw, H * .035, 8); c.fill(); c.restore(); }
  else { c.strokeStyle = '#B58F5E'; c.lineWidth = Math.max(3, k * 1.1); c.beginPath(); const hx = X + s.hole[0] * k, hy = Y + s.hole[1] * k; c.moveTo(hx, hy); c.bezierCurveTo(hx - 34, hy - 60, hx - 20, hy - 130, hx, -10); c.moveTo(hx, hy); c.bezierCurveTo(hx + 34, hy - 60, hx + 20, hy - 130, hx, -10); c.stroke(); }
  c.save(); c.translate(X, Y); c.save(); c.scale(k, k); trail(c, pts); if (s.hole) { c.moveTo(s.hole[0] + s.hole[2], s.hole[1]); c.arc(...s.hole, 0, Math.PI * 2, true); } c.shadowColor = 'rgba(70,45,30,.42)'; c.shadowBlur = 30; c.shadowOffsetX = 5; c.shadowOffsetY = 9; c.fillStyle = clear ? 'rgba(255,255,255,.55)' : d.mat === 'wood' ? '#5A3520' : finOf(d.fill).c; c.fill('evenodd'); c.restore();
  drawPay(c, d, k, m); c.scale(k, k); trail(c, pts); c.lineWidth = d.mat === 'wood' ? .9 : .7; c.strokeStyle = d.mat === 'wood' ? 'rgba(74,44,24,.85)' : 'rgba(255,255,255,.9)'; c.stroke(); if (s.hole) { c.beginPath(); c.arc(...s.hole, 0, 7); c.stroke(); }
  if (d.mat === 'acrylic') { trail(c, pts); c.clip(); const q = c.createLinearGradient(0, 0, s.w, s.h * .7); q.addColorStop(.1, 'rgba(255,255,255,0)'); q.addColorStop(.22, 'rgba(255,255,255,.14)'); q.addColorStop(.3, 'rgba(255,255,255,.05)'); q.addColorStop(.32, 'rgba(255,255,255,0)'); c.fillStyle = q; c.fillRect(0, 0, s.w, s.h * .26); }
  c.restore();
}
const payKey = d => 'pay-' + d.mat, paySay = d => `${PAY_SHAPES[d.shape].n}, ${PAY_SHAPES[d.shape].size}`;
const payIcon = k => { const s = PAY_SHAPES[k], p = payShape(k); return `<svg viewBox="-6 -6 ${s.w + 12} ${s.h + 12}" aria-hidden="true"><path d="M${p.map(q => q.map(n => n.toFixed(1)).join(' ')).join('L')}Z"/>${s.qr.map(([x, y, z]) => `<rect x="${x - z / 2}" y="${y - z / 2}" width="${z}" height="${z}" rx="4"/>`).join('')}</svg>`; };
const payCodeForm = (c, i, two) => `<fieldset class="pay-code">${two ? `<legend>${i ? 'Second' : 'First'} code</legend>` : ''}<label class="field">How do they pay you?<select data-in="py-kind" data-i="${i}">${Object.entries(PAY_KINDS).map(([k, v]) => `<option value="${k}" ${c.k === k ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label>
  ${c.k === 'pic' ? `<p class="small">Save the code from your bank or payment app as a picture, then add it here. We read it and draw a clean new one.</p><div class="row"><label class="btn btn-line btn-small">${c.v ? 'Use a different picture' : 'Choose the picture'}<input class="sr" type="file" accept="image/*" data-in="py-pic" data-i="${i}"></label></div>${c.v ? `<p class="pay-ok">${icon('check')} Got it. We could read your code.</p>` : ''}` : `<label class="field">${PAY_KINDS[c.k][1]}<input data-in="py-val" data-i="${i}" value="${esc(c.v)}" maxlength="300" placeholder="${PAY_KINDS[c.k][2]}" autocomplete="off" autocapitalize="none" spellcheck="false"></label>`}${c.k === 'pic' || c.k === 'link' ? `<label class="field">Words under the code (optional)<input data-in="py-label" data-i="${i}" value="${esc(c.label)}" maxlength="24" placeholder="Zelle" autocomplete="off"></label>` : ''}</fieldset>`;
const payTry = d => { const l = payCodes(d).map(payLink).filter(Boolean); return l.length ? `<div class="pay-try"><b>Try it before you order</b><p>Point your phone’s camera at the sign in the picture. It should open ${l.map(u => `<span>${esc(u.replace(/^https?:\/\//, '').slice(0, 60))}</span>`).join(' and ')}.</p><label class="agree"><input type="checkbox" id="py-ok"><span>I checked. It goes to the right place.</span></label></div>` : ''; };
function payPage() {
  const d = PAY(), s = PAY_SHAPES[d.shape];
  return `<div class="tool-page goods-page pay-page"><header class="wrap tool-head"><div>${allItems}${toolSay('py')}</div></header>
  <div class="wrap tool"><section class="tool-stage" aria-label="Your sign"><div class="stage-wrap pay-stage"><canvas id="py-stage" width="1400" height="1050" role="img" aria-label="A picture of your sign"></canvas><p class="stage-load" role="status">Loading…</p></div></section>
  <section class="tool-side" aria-label="Choices"><ol class="how now"><li><b>Pick a sign</b><div class="ways pay-ways" role="group" aria-label="Pick a sign">${Object.entries(PAY_SHAPES).filter(([k]) => on('pays', k)).map(([k, v]) => `<button data-act="py-shape" data-v="${k}" aria-pressed="${d.shape === k}">${payIcon(k)}<span>${v.n}<small>${v.size}</small></span></button>`).join('')}</div>
      <div class="seg wide" role="group" aria-label="Wood or acrylic">${[['wood', 'Wood'], ['acrylic', 'Acrylic']].filter(([k]) => !partOff('pay-' + k)).map(([k, t]) => `<button data-act="py-mat" data-v="${k}" aria-pressed="${d.mat === k}">${t}, ${money(toolPrice('pay-' + k))}${taking('pay-' + k).ok ? '' : `<small>${isSoon('pay-' + k) ? 'coming soon' : 'full right now'}</small>`}</button>`).join('')}</div></li>
    <li><b>Add your code</b><div id="py-codes">${payForms(d)}</div></li>
    <li><b>Put your name on it</b><label class="field">Name of your business<input data-in="py-name" maxlength="30" value="${esc(d.name)}" autocomplete="organization" spellcheck="false"></label><label class="field">What it says<input data-in="py-say" maxlength="26" value="${esc(d.say)}" autocomplete="off"></label><div class="chips tight">${['Scan to pay', 'Scan to tip', 'Tips are appreciated', 'Scan to order'].map(t => `<button class="chip" data-act="py-say" data-v="${t}" aria-pressed="${d.say === t}">${t}</button>`).join('')}</div><div id="py-fonts">${fontPicks('py-font', d.font, canSay(d.name, 10) || 'Name')}</div></li>
    <li><b>Make it yours</b><h3>Color of the sign</h3><div id="py-fills">${payFills(d)}</div><h3>Color of the words</h3><div id="py-inks">${chipRow('py-ink', payInks(d), d.ink)}</div><h3>Little pictures</h3><div class="shapes pay-art">${PAY_ART.filter(k => k === 'none' || GXS.shapes[k]).map(k => `<button data-act="py-art" data-v="${k}" aria-pressed="${d.art === k}" aria-label="${k === 'none' ? 'None' : GXS.shapes[k].name}" title="${k === 'none' ? 'None' : GXS.shapes[k].name}">${k === 'none' ? 'None' : GXS.svg(GXS.shapes[k].add, GXS.shapes[k].cut)}</button>`).join('')}</div><p class="small" id="py-tagnote" ${d.shape === 'tag' ? '' : 'hidden'}>The booth tag is small, so it doesn’t have room for pictures.</p><h3>Color of the pictures</h3><div id="py-tints">${chipRow('py-tint', payTints(d), d.tint)}</div></li></ol>
    ${S.maker ? `<div class="maker"><b>Only you see this</b><p>Print the picture, let it dry, then cut. The two files are the same size, so put them on the same spot, right on top of each other. The slot in the stand fits wood or acrylic that’s 1/8 inch thick.</p><p>${whiteNote(d)}</p><div class="row">${fileButtons('data-act="py-file" data-v="print"', 'data-act="py-file" data-v="cut"')}</div></div>` : ''}
    <div id="py-try">${payTry(d)}</div><div id="py-note">${orderNote(payKey(d))}</div>${addRows('py')}<div class="tool-buy"><div>${priceSpot('py', toolPrice(payKey(d)))}<span id="py-saying">${paySay(d)}</span></div><button class="btn" data-act="py-add">${orderWords(payKey(d))}</button></div>${mark}</section></div></div>`;
}
const payFills = d => { const row = chipRow('py-fill', PAY_FILLS[d.mat], d.fill); return d.mat === 'acrylic' ? row.replace(/<label class="any[\s\S]*<\/label>/, '') : row; };
const payColors = () => { const d = PAY(); $('#py-fills').innerHTML = payFills(d); $('#py-inks').innerHTML = chipRow('py-ink', payInks(d), d.ink); $('#py-tints').innerHTML = chipRow('py-tint', payTints(d), d.tint); };
const payForms = d => payCodes(d).map((c, i, a) => payCodeForm(c, i, a.length > 1)).join('');
let payQ = 0;
function paySet(o, redo) { S.pay = { ...PAY(), ...o }; clearTimeout(py.t); py.t = setTimeout(save, 400); const d = PAY(); if (redo) $('#py-codes').innerHTML = payForms(d); if (redo || 'codes' in o) $('#py-try').innerHTML = payTry(d);
  priceShow('py', toolPrice(payKey(d))); $('#py-saying').textContent = paySay(d); $('#py-note').innerHTML = orderNote(payKey(d)); $('[data-act="py-add"]').textContent = orderWords(payKey(d)); payPaint(); }
const payPaint = () => { cancelAnimationFrame(payQ); payQ = requestAnimationFrame(() => { if (py?.m) drawPayScene($('#py-stage'), PAY(), py.m); }); };
function payMount() { let dead = false; const mine = py = {}; Promise.all([load3d(), loadQr(), document.fonts?.load('800 20px Mulish'), needFonts(PAY())]).then(([m]) => { if (dead) return; GLYPHS = m.fonts; mine.m = m; $('#py-fonts').innerHTML = fontPicks('py-font', PAY().font, canSay(PAY().name, 10) || 'Name'); payPaint(); $('.pay-stage').classList.add('ready'); }).catch(e => { console.error(e); if (!dead) $('.stage-load').textContent = 'The preview couldn’t load. Check your connection and refresh the page.'; }); return () => { dead = true; clearTimeout(mine.t); save(); py = null; }; }
const payCode = (el, o) => { const l = copy(PAY().codes); Object.assign(l[+el.dataset.i], o); return l; };
let readQr; /* reads the code out of a picture */
async function qrFrom(file) { readQr ||= import('./graphx-it/readqr.js').then(m => m.default); const read = await readQr, url = URL.createObjectURL(file); let im; try { im = await loadPic(url); } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
  for (const max of [1000, 500, 1800]) { const k = Math.min(max === 1800 ? 2 : 1, max / Math.max(im.width, im.height)), c = newCanvas(im.width * k + 60, im.height * k + 60), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 30, 30, im.width * k, im.height * k); const hit = read(x.getImageData(0, 0, c.width, c.height).data, c.width, c.height); if (hit?.data) return hit.data; } return ''; }
/* the sign, its stand and the picture, at real size */
async function payFile(d, kind) {
  try {
    const [m] = await Promise.all([load3d(), loadQr(), document.fonts?.load('800 20px Mulish'), needFonts(d)]); GLYPHS = m.fonts; const s = PAY_SHAPES[d.shape], gap = 6, k = 300 / 25.4, tab = d.shape === 'round' ? 58 : Math.round(s.w * .5), bw = Math.round(s.w * .66), SW = s.w, SH = s.h + (s.stand ? 3.2 + gap + 60 : 0), sheet = newCanvas(SW * k, SH * k), c = sheet.getContext('2d'); drawPay(c, d, k, m, 1);
    let p = payShape(d.shape); const f = l => 'M' + l.map(q => q.map(n => +n.toFixed(2)).join(' ')).join('L') + 'Z';
    if (s.stand) { const low = s.h, a = s.w / 2 + tab / 2, b = a - tab, i = p.findIndex((q, j) => Math.abs(q[1] - low) < .3 && Math.abs(p[(j + 1) % p.length][1] - low) < .3 && Math.abs(q[0] - p[(j + 1) % p.length][0]) > tab * .9), t = [[a, low], [a, low + 3.2], [b, low + 3.2], [b, low]]; p = i < 0 ? [...p, ...t] : [...p.slice(0, i + 1), ...t, ...p.slice(i + 1)]; }
    const by = s.h + 3.2 + gap, bx = (SW - bw) / 2; if (s.stand && !payBare(d)) { c.save(); c.scale(k, k); c.fillStyle = finOf(d.fill).c; c.fillRect(bx, by, bw, 60); c.restore(); }
    const cuts = `<path d="${f(p)}"/>${s.hole ? `<circle cx="${s.hole[0]}" cy="${s.hole[1]}" r="${s.hole[2]}"/>` : ''}${s.stand ? `<rect x="${bx}" y="${by}" width="${bw}" height="60" rx="8"/><rect x="${(SW - tab - .3) / 2}" y="${by + 28.4}" width="${tab + .3}" height="3.2"/>` : ''}`, name = `heavenly-graphx-${slugOf(d.name || 'scan-to-pay')}-sign-${sizeTag(SW, SH)}`;
    if (kind === 'print') saveFile(await sizedPng(sheet, 300), name + '-1-print.png'); else saveFile(new Blob([svgSheet(SW, SH, `<g id="Cut" fill="none" stroke="#FF0000" stroke-width="0.1">${cuts}</g>`)], { type: 'image/svg+xml' }), name + '-2-cut.svg'); toast(`Saved. In xTool it should measure ${sizeWords(SW, SH)}.`);
  } catch (e) { console.error(e); toast('The file couldn’t be made. Refresh the page and try again.'); }
}
Object.assign(INPUT, {
  'py-kind': el => paySet({ codes: payCode(el, { k: el.value, v: '', label: '' }) }, 1), 'py-val': el => paySet({ codes: payCode(el, { v: el.value }) }), 'py-label': el => paySet({ codes: payCode(el, { label: el.value }) }),
  'py-pic': async el => { const f = el.files[0]; if (!f) return; try { const v = await qrFrom(f); if (!v) return toast('We couldn’t read a code in that picture. Crop it close to the code and try again.'); paySet({ codes: payCode(el, { v }) }, 1); sound('sprinkle'); } catch (e) { console.error(e); toast('That picture wouldn’t open. Try a PNG or JPG.'); } },
  'py-name': el => { const v = canSay(el.value, 30); if (v !== el.value) el.value = v; paySet({ name: v }); }, 'py-say': el => { const v = canSay(el.value, 26); if (v !== el.value) el.value = v; paySet({ say: v }); pressed('py-say', v); },
  'py-fill-any': el => { paySet({ fill: el.value.toUpperCase() }); pressed('py-fill', ''); }, 'py-ink-any': el => { paySet({ ink: el.value.toUpperCase() }); pressed('py-ink', ''); }, 'py-tint-any': el => { paySet({ tint: el.value.toUpperCase() }); pressed('py-tint', ''); }
});
Object.assign(ACT, {
  'py-shape': el => { sound('click'); paySet({ shape: el.dataset.v }, 1); pressed('py-shape', el.dataset.v); $('#py-tagnote').hidden = el.dataset.v !== 'tag'; }, 'py-mat': el => { sound('tick'); paySet({ mat: el.dataset.v, fill: PAY_FILLS[el.dataset.v].includes(PAY().fill) ? PAY().fill : PAY_FILLS[el.dataset.v][0] }); pressed('py-mat', el.dataset.v); payColors(); },
  'py-say': el => { sound('tick'); $('[data-in="py-say"]').value = el.dataset.v; paySet({ say: el.dataset.v }); pressed('py-say', el.dataset.v); }, 'py-font': el => { sound('tick'); paySet({ font: el.dataset.v }); pressed('py-font', el.dataset.v); }, 'py-ink': el => { sound('tick'); paySet({ ink: el.dataset.v }); pressed('py-ink', el.dataset.v); }, 'py-art': el => { sound('tick'); paySet({ art: el.dataset.v }); pressed('py-art', el.dataset.v); }, 'py-tint': el => { sound('tick'); paySet({ tint: el.dataset.v }); pressed('py-tint', el.dataset.v); },
  'py-fill': el => { sound('tick'); const v = el.dataset.v, dark = lumOf(finOf(v).c) < 110, ink = lumOf(finOf(PAY().ink).c) < 110; paySet({ fill: v, ...(dark === ink ? { ink: dark ? 'white' : 'black' } : {}) }); payColors(); $(`[data-act="py-fill"][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  'py-file': el => payFile(PAY(), el.dataset.v),
  'py-add': el => {
    const d = PAY(), stop = (msg, q) => { toast(msg); const e = $(q); showSpot(e); e?.focus({ preventScroll: true }); }, no = lineTaking({ custom: { pay: d } }); if (no) return closedNote(...no); const bad = payCodes(d).findIndex(c => !payLink(c));
    if (bad >= 0) return stop(d.codes[bad].v.trim() ? 'Check that name or link. Something about it doesn’t look right.' : 'Add your code first.', `[data-in="py-val"][data-i="${bad}"],[data-in="py-pic"][data-i="${bad}"]`); if (!$('#py-ok')?.checked) return stop('Scan it with your phone first, then check the box.', '#py-ok');
    busyBtn(el, () => { const big = newCanvas(1000, 1000), t = newCanvas(420, 420); drawPayScene(big, d, py.m); const x = t.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(big, 0, 0, 420, 420);
      putInCart(withAdds('py', { id: 'custom-pay', custom: { pay: { ...d, codes: payCodes(d) } }, title: `Scan to pay sign${d.name.trim() ? ` for ${d.name.trim()}` : ''}`, note: `${paySay(d)}, ${d.mat}, ${finOf(d.fill).n.toLowerCase()}. Goes to ${payCodes(d).map(c => payWho(c) || payLink(c).replace(/^https?:\/\//, '').slice(0, 40)).join(' and ')}.`, img: t.toDataURL('image/webp', .8), price: toolPrice(payKey(d)), qty: 1, edit: '#/graphx-it/pay' })); });
  }
});
ACT['own-print'] = el => { const c = S.orders.find(x => x.no === +el.dataset.no)?.items[el.dataset.i]; if (c?.logo) logoFile(c.logo, 'print'); else if (c?.pay) payFile(c.pay, 'print'); else if (c?.board) boardCut(c.board, 'print'); else if (c?.clip) cutFor(c.clip, 'print'); };
