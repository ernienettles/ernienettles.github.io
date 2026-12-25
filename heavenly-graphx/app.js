'use strict';
/* ---------- saved state (this browser only) ---------- */
const KEY = 'heavenly-graphx-preview-1';
const fresh = () => JSON.parse(JSON.stringify({ ...START, cart: [], wish: [], orders: [], account: null }));
let S = fresh();
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* start fresh */ }
S.reels = START.reels;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); return true; }
  catch { toast('This browser is out of room. Use a smaller photo.'); return false; }
}

/* ---------- helpers ---------- */
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '$' + (Number(n) || 0).toFixed(2).replace(/\.00$/, '');
const num = (v, d = 0) => { const n = parseFloat(v); return Number.isFinite(n) && n >= 0 ? n : d; };
const uid = p => p + '-' + Math.random().toString(36).slice(2, 8);
const prod = id => S.products.find(p => p.id === id);
const cat = id => S.categories.find(c => c.id === id);
const shown = () => S.products.filter(p => !p.hidden);
const inCat = id => shown().filter(p => p.cat === id);
const soldOut = p => !p.digital && num(p.stock) < 1;
let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 2600);
}
const ICON = {
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.7-6 7.5-6s6.7 2 7.5 6"/>',
  bag: '<path d="M5 8.5h14l1 12H4z"/><path d="M8.5 11V7a3.5 3.5 0 0 1 7 0v4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>'
};
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

/* ---------- drawings for sample items ---------- */
const petal = (cx, cy, r, n, f) => Array.from({ length: n }, (_, i) => `<ellipse cx="${cx}" cy="${cy - r}" rx="${r * .42}" ry="${r * .75}" fill="${f}" transform="rotate(${i * 360 / n} ${cx} ${cy})"/>`).join('');
const sprig = (x, y, rot, s = 1, f = '#777F72') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0V-92" stroke="${f}" stroke-width="3" fill="none"/>${[0, 1, 2, 3].map(i => `<ellipse cx="-13" cy="${-18 - i * 21}" rx="13" ry="7" fill="${f}" transform="rotate(32 -13 ${-18 - i * 21})"/><ellipse cx="13" cy="${-26 - i * 21}" rx="13" ry="7" fill="${f}" transform="rotate(-32 13 ${-26 - i * 21})"/>`).join('')}</g>`;
const hook = x => `<path d="M${x} 118c-2-34 26-40 26-18" fill="none" stroke="#8b8478" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="124" r="6" fill="none" stroke="#8b8478" stroke-width="4"/>`;
const ART = {
  leaf: ['#EAF0EB', [140, 260].map(x => hook(x) + `<path d="M${x} 132c52 48 52 118 0 172-52-54-52-124 0-172z" fill="#ACBEB2"/><path d="M${x} 150v140M${x} 190l24-20M${x} 190l-24-20M${x} 228l28-22M${x} 228l-28-22" stroke="#5E6F60" stroke-width="4" fill="none"/>`).join('')],
  daisy: ['#FBECE8', [130, 270].map(x => hook(x) + petal(x, 205, 44, 9, '#fff') + `<circle cx="${x}" cy="205" r="22" fill="#E2B75A"/>`).join('')],
  candle: ['#F5F1EC', `<ellipse cx="200" cy="322" rx="120" ry="14" fill="#D9D2CA"/><rect x="110" y="140" width="180" height="180" rx="18" fill="#C7A2A0"/><rect x="110" y="140" width="180" height="34" rx="12" fill="#FFF6EE"/><path d="M200 146v-24" stroke="#46502D" stroke-width="5"/><path d="M200 66c26 30 18 56 0 56s-26-26 0-56z" fill="#E9B55D"/><rect x="138" y="205" width="124" height="80" rx="8" fill="#FFFDFB"/>${sprig(200, 278, 0, .62)}`],
  melt: ['#EAF0EB', `<rect x="70" y="80" width="260" height="240" rx="26" fill="#fff" stroke="#D9D2CA" stroke-width="5"/>${['#F2C3BB', '#ACBEB2', '#EFE0C2', '#C7A2A0', '#99A8AD', '#F2C3BB'].map((c, i) => `<rect x="${92 + (i % 2) * 112}" y="${100 + (i / 2 | 0) * 70}" width="104" height="60" rx="13" fill="${c}"/>`).join('')}`],
  soap: ['#F5F1EC', `<rect x="70" y="190" width="260" height="110" rx="26" fill="#ACBEB2"/><rect x="70" y="180" width="260" height="96" rx="26" fill="#DCE6DE"/><path d="M96 224c34-22 62 22 98 0s66 20 110-4" stroke="#F2C3BB" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="122" cy="140" r="17" fill="none" stroke="#99A8AD" stroke-width="4"/><circle cx="162" cy="112" r="10" fill="none" stroke="#99A8AD" stroke-width="4"/>`],
  stand: ['#F5F1EC', `<g fill="none" stroke="#46502D" stroke-width="4">${Array.from({ length: 9 }, (_, i) => { const a = Math.PI + i * Math.PI / 8; return `<circle cx="${200 + 98 * Math.cos(a)}" cy="${180 + 98 * Math.sin(a)}" r="19"/>`; }).join('')}<path d="M102 180a98 98 0 0 1 196 0v130H102z" fill="#fff"/><path d="M232 190c-14-22-34 2 0 24 34-22 14-46 0-24zM226 214v96"/><rect x="76" y="310" width="248" height="24" rx="12"/></g>`],
  laurel: ['#F5F1EC', `<g fill="#46502D"><text x="200" y="245" text-anchor="middle" font-family="Yeseva,serif" font-size="130">H</text></g>${sprig(110, 286, -14, 1.7, '#46502D')}${sprig(290, 286, 14, 1.7, '#46502D')}`],
  bunny: ['#F5F1EC', `<g fill="none" stroke="#46502D" stroke-width="4"><path d="M160 190C120 90 160 60 188 170h24c28-110 68-80 28 20 50 40 30 130-40 130s-90-90-40-130z"/><circle cx="200" cy="140" r="7"/><path d="M150 262h100"/><path d="M200 246c-20-18-36 12 0 12s20-30 0-12z"/></g>`],
  gift: ['#FBECE8', `<rect x="60" y="115" width="280" height="180" rx="22" fill="#F2C3BB"/><path d="M60 205h280" stroke="#FFFDFB" stroke-width="20"/><path d="M200 205c-22-54-86-60-82-18s54 26 82 18c28 8 78 24 82-18s-60-36-82 18z" fill="#FFFDFB" stroke="#C7A2A0" stroke-width="5"/><path d="M196 208l-32 58M204 208l32 58" stroke="#FFFDFB" stroke-width="17"/>`]
};
const art = (k, label = '') => { const [bg, g] = ART[k] || ART.gift; return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}><rect width="400" height="400" fill="${bg}"/>${g}</svg>`; };
const pic = (p, decor) => p.img ? `<img src="${esc(p.img)}" alt="${decor ? '' : esc(p.alt || p.name)}" loading="lazy" width="520" height="520">` : p.clip ? clipSvg(p.clip) : art(p.art, decor ? '' : p.name + ' drawing');

/* The scalloped arch copies the wooden stand her clips are photographed on. */
function arch(inner, tone = '#F2C3BB', base = '#D9D2CA') {
  const c = [];
  for (let i = 0; i <= 13; i++) { const a = Math.PI + i * Math.PI / 13; c.push([240 + 198 * Math.cos(a), 240 + 198 * Math.sin(a)]); }
  for (let y = 288; y < 590; y += 47.5) c.push([42, y], [438, y]);
  return `<svg viewBox="0 0 480 640" role="presentation"><defs><clipPath id="archclip"><path d="M44 240a196 196 0 0 1 392 0v360H44z"/></clipPath></defs>${c.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="31" fill="${tone}"/>`).join('')}<g clip-path="url(#archclip)"><rect x="40" y="40" width="400" height="570" fill="#FBECE8"/>${inner}</g><rect x="4" y="594" width="472" height="34" rx="17" fill="${base}"/></svg>`;
}

/* ---------- name clip maker ---------- */
const FRONTS = { Leopard: '#E9D3B8', Eucalyptus: '#F8FAF6', Daisies: '#F2C3BB', Plain: '#FFFDFB' };
const LETTERS = { Pink: '#EE9AA6', Sage: '#8FAE8E', White: '#FFFFFF', Wood: '#C08B4E' };
const CLAWS = { Clear: '#E3E6E6', Blush: '#E3B1AD', Sage: '#9DB3A2', Black: '#35322F' };
const SWATCH = { Leopard: 'radial-gradient(circle at 35% 35%,#6b4a30 22%,#E9D3B8 24%)', Eucalyptus: '#ACBEB2', Daisies: '#F2C3BB', Plain: '#FFFDFB' };
let maker = { name: 'Yaya', front: 'Leopard', letters: 'Pink', claw: 'Clear' };
function clipSvg(m) {
  const spots = [[14, 16, 0], [52, 10, 40], [34, 42, 80], [70, 48, 15], [10, 66, 120], [50, 74, 60]].map(([x, y, r]) => `<path d="M${x - 8} ${y}a8 7 0 1 1 9 7" transform="rotate(${r} ${x} ${y})" fill="#C99C6B" stroke="#5B3F2A" stroke-width="4.5" stroke-linecap="round"/>`).join('');
  const defs = {
    Leopard: `<pattern id="pt" width="82" height="86" patternUnits="userSpaceOnUse"><rect width="82" height="86" fill="#F1DFC8"/>${spots}</pattern>`,
    Eucalyptus: `<pattern id="pt" width="150" height="160" patternUnits="userSpaceOnUse"><rect width="150" height="160" fill="#F8FAF6"/>${sprig(30, 130, 24, 1, '#9DB5A4')}${sprig(118, 150, -30, .9, '#B9CABD')}</pattern>`,
    Daisies: `<pattern id="pt" width="120" height="110" patternUnits="userSpaceOnUse"><rect width="120" height="110" fill="#F2C3BB"/>${petal(30, 32, 14, 8, '#fff')}<circle cx="30" cy="32" r="7" fill="#E2B75A"/>${petal(90, 82, 14, 8, '#fff')}<circle cx="90" cy="82" r="7" fill="#E2B75A"/></pattern>`,
    Plain: `<pattern id="pt" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#FFFDFB"/></pattern>`
  };
  const name = (m.name || 'Name').slice(0, 10), size = Math.min(112, 760 / Math.max(name.length, 4));
  const claw = CLAWS[m.claw] || CLAWS.Clear, edge = m.claw === 'Black' ? '#1f1d1b' : '#a9a39b';
  const t = (attrs, dy) => `<text font-family="Pacifico,cursive" font-size="${size}" text-anchor="middle" ${attrs}><textPath href="#curve" startOffset="50%"><tspan dy="${dy}">${esc(name)}</tspan></textPath></text>`;
  return `<svg viewBox="0 0 640 320" role="img" aria-label="${esc(`${m.claw} claw clip, ${m.front.toLowerCase()} front, ${name} in ${m.letters.toLowerCase()} letters`)}"><defs>${defs[m.front] || defs.Plain}<path id="curve" d="M50 196Q320 156 590 196"/></defs>
  <path d="M250 74q0-46 28-46h84q28 0 28 46v20H250z" fill="${claw}" stroke="${edge}" stroke-width="3"/>
  ${Array.from({ length: 9 }, (_, i) => `<path d="M${78 + i * 56} 232l10 56q14 12 26 0l8-56z" fill="${claw}" stroke="${edge}" stroke-width="2.5"/>`).join('')}
  <path d="M46 92Q320 48 594 92q18 4 18 22l4 112q0 20-18 17Q320 200 42 243q-18 3-18-17l4-112q0-18 18-22z" fill="${claw}" stroke="${edge}" stroke-width="3"/>
  <path d="M60 106Q320 66 580 106q12 2 13 14l3 92q0 14-13 12Q320 186 57 224q-13 2-13-12l3-92q1-12 13-14z" fill="url(#pt)" stroke="#8A6A4A" stroke-width="2.5"/>
  ${t('fill="#5B4028" stroke="#5B4028" stroke-width="15" stroke-linejoin="round"', size * .22 - 12)}${t(`fill="${LETTERS[m.letters]}"`, size * .22 - 14)}</svg>`;
}
const swatches = (legend, key, opts, css = {}) => `<fieldset><legend class="legend">${legend}</legend><div class="swatches">${Object.keys(opts).map(o => `<label class="swatch"><input type="radio" name="${key}" value="${o}" ${maker[key] === o ? 'checked' : ''}><span><i style="background:${css[o] || opts[o]}"></i>${o}</span></label>`).join('')}</div></fieldset>`;
const makerBlock = () => `<div class="maker"><div class="maker-stage" id="stage">${clipSvg(maker)}</div>
  <form data-form="maker"><label class="field"><span>Name on the clip</span><input name="name" maxlength="10" autocomplete="off" value="${esc(maker.name)}"><small class="hint">Up to 10 letters</small></label>
  ${swatches('Front', 'front', FRONTS, SWATCH)}${swatches('Letters', 'letters', LETTERS)}${swatches('Claw', 'claw', CLAWS)}
  <div><button class="btn">Add to cart, ${money(S.settings.customClip)}</button></div><p class="hint">The drawing shows the layout. The real clip is cut and painted by hand. Price is a placeholder.</p></form></div>`;

/* ---------- cart ---------- */
const lineProduct = l => l.custom || prod(l.id);
const lineTotal = l => l.price * l.qty;
const cartCount = () => S.cart.reduce((n, l) => n + l.qty, 0);
function addLine(id, qty = 1, note = '', custom = null, price = null) {
  const p = custom || prod(id); if (!p) return false;
  const have = S.cart.filter(l => l.id === id && !l.custom).reduce((n, l) => n + l.qty, 0);
  if (!custom && !p.digital && have + qty > num(p.stock)) { toast(`Only ${num(p.stock)} in stock`); return false; }
  const price2 = price ?? num(p.price);
  const same = S.cart.find(l => l.id === id && l.note === note && l.price === price2 && !custom && !l.custom);
  same ? same.qty += qty : S.cart.push({ key: uid('line'), id, qty, note, custom, price: price2 });
  save(); header(); openCart(); return true;
}
function totals(opts = {}) {
  const sub = S.cart.reduce((n, l) => n + lineTotal(l), 0);
  const physical = S.cart.some(l => !lineProduct(l)?.digital);
  const c = S.codes.find(x => x.code === opts.code);
  const pct = c?.type === 'percent' ? Math.min(sub, sub * num(c.value) / 100) : 0;
  const ship = !physical || opts.pickup || sub - pct >= num(S.settings.freeOver) ? 0 : num(S.settings.shipping);
  const gift = c?.type === 'gift' ? Math.min(num(c.value), sub + ship) : 0;
  return { sub, pct, ship, gift, physical, total: sub - pct + ship - gift };
}
function cartView() {
  const t = totals();
  $('#cart').innerHTML = `<div class="drawer-head"><h2 id="cart-title">Cart</h2><button class="icon" data-act="close" aria-label="Close cart">${icon('close')}</button></div>` + (S.cart.length ? S.cart.map(l => {
    const p = lineProduct(l); if (!p) return '';
    return `<div class="line"><div class="pic">${pic(p, true)}</div><div><strong>${esc(p.name)}</strong>${l.note ? `<span class="hint">${esc(l.note)}</span><br>` : ''}<div class="qty"><button data-act="qty" data-key="${l.key}" data-by="-1" aria-label="One less ${esc(p.name)}">&minus;</button><span>${l.qty}</span><button data-act="qty" data-key="${l.key}" data-by="1" aria-label="One more ${esc(p.name)}">+</button></div></div><b>${money(lineTotal(l))}</b></div>`;
  }).join('') + `<div class="totals"><div class="grand"><span>Subtotal</span><span>${money(t.sub)}</span></div></div><a class="btn" href="#/checkout" data-act="close">Go to checkout</a><p class="hint" style="margin-top:.8rem">Shipping, pickup and discount codes come next.</p>`
    : `<p>Your cart is empty.</p><p style="margin-top:1.2rem"><a class="btn" href="#/shop/hair-clips" data-act="close">Shop hair clips</a></p>`);
}
function openCart() { cartView(); const d = $('#cart'); if (!d.open) d.showModal(); }

/* ---------- shared pieces ---------- */
const NAV = [['#/', 'Home'], ['#/shop', 'Shop'], ['#/wax-melt-bar', 'Wax Melt Bar'], ['#/shop/laser-files', 'Digital Downloads'], ['#/vlog', 'Vlog'], ['#/about', 'About Me'], ['#/contact', 'Contact']];
const activeNav = h => { const r = location.hash || '#/'; return h === '#/' ? r === '#/' : h === '#/shop' ? /^#\/(shop(?!\/laser-files)|product)/.test(r) : r.startsWith(h); };
let searching = false;
function header() {
  const n = cartCount();
  $('#header').innerHTML = `<div class="wrap"><div class="head-in"><button class="icon menu-btn" data-act="menu" aria-label="Open menu">${icon('menu')}</button><a class="brand" href="#/"><img src="img/logo.png" width="118" height="78" alt="Heavenly GraphX home"></a>
  <nav class="nav" aria-label="Main">${NAV.map(([h, t]) => `<a href="${h}" ${activeNav(h) ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
  <div class="tools"><button class="icon hide-s" data-act="search" aria-label="Search" aria-expanded="${searching}">${icon('search')}</button><a class="icon hide-s" href="#/account" aria-label="Account">${icon('user')}</a><a class="icon hide-s" href="#/wishlist" aria-label="Wishlist, ${S.wish.length} saved">${icon('heart')}${S.wish.length ? `<span class="count">${S.wish.length}</span>` : ''}</a><button class="icon" data-act="cart" aria-label="Cart, ${n} items">${icon('bag')}${n ? `<span class="count">${n}</span>` : ''}</button></div></div>
  ${searching ? `<div class="search-row"><form data-form="search" role="search"><label class="vh" for="q">Search the shop</label><input id="q" name="q" type="search" placeholder="Search clips, earrings, signs"><button class="btn btn-small">Search</button></form></div>` : ''}</div>`;
}
function footer() {
  $('#footer').className = 'site-foot scallop';
  $('#footer').innerHTML = `<div class="wrap foot-in"><div><img src="img/logo.png" width="170" height="113" alt="Heavenly GraphX" loading="lazy"><p>Handmade in Macclenny, Florida.</p></div>
  <div><h3>Shop</h3><ul>${S.categories.slice(0, 6).map(c => `<li><a href="#/shop/${c.id}">${esc(c.name)}</a></li>`).join('')}<li><a href="#/product/gift-card">Gift cards</a></li></ul></div>
  <div><h3>More</h3><ul><li><a href="https://www.facebook.com/heavenlygraphx" target="_blank" rel="noopener">Facebook</a></li><li><a href="https://heavenlygraphxrents.rentalsetup.com/" target="_blank" rel="noopener">Party rentals</a></li><li><a href="#/contact">Contact</a></li><li><a href="#/owner">Owner dashboard</a></li></ul></div></div>`;
}
const card = p => `<li class="card"><div class="pic">${pic(p)}</div>${soldOut(p) ? '<span class="flag">Sold out</span>' : p.sample ? '<span class="flag">Sample item</span>' : ''}
  <button class="icon heart" data-act="wish" data-id="${p.id}" aria-pressed="${S.wish.includes(p.id)}" aria-label="Save ${esc(p.name)} to wishlist">${icon('heart')}</button>
  <h3><a href="#/product/${p.id}">${esc(p.name)}</a></h3><p class="price">${p.gift ? 'From ' : ''}${money(p.price)}</p></li>`;
const grid = list => `<ul class="grid">${list.map(card).join('')}</ul>`;

/* ---------- wax bar ---------- */
let wax = Array(6).fill(null);
function waxBlock() {
  const full = wax.every(Boolean);
  return `<div class="wax"><div class="clam" role="group" aria-label="Your clamshell">${wax.map((s, i) => `<button class="cell ${s ? 'full' : ''}" data-act="wax-clear" data-i="${i}" ${s ? `style="background:${s.color}" aria-label="Remove ${s.name}"` : `disabled aria-label="Empty cube ${i + 1}"`}>${s ? s.name : ''}</button>`).join('')}</div>
  <div class="stack"><fieldset><legend class="legend">Pick a scent for each cube</legend><div class="swatches">${S.scents.map((s, i) => `<button class="swatch" style="border:0;background:none;padding:0" data-act="wax-add" data-i="${i}" ${full ? 'disabled' : ''}><span><i style="background:${s.color}"></i>${s.name}</span></button>`).join('')}</div></fieldset>
  <p aria-live="polite">${full ? 'Your clamshell is full. Tap a cube to swap it.' : `${wax.filter(Boolean).length} of 6 cubes filled. Repeat a scent as often as you like.`}</p>
  <div class="actions"><button class="btn" data-act="wax-cart" ${full ? '' : 'disabled'}>Add to cart, ${money(S.settings.waxBar)}</button><button class="btn btn-line" data-act="wax-reset">Start over</button></div><p class="hint">Scents and price are placeholders until the real list is ready.</p></div></div>`;
}

/* ---------- pages ---------- */
const PAGES = {
  '': () => {
    const clips = inCat('hair-clips').slice(0, 4), ear = shown().find(p => p.id === 'state-earrings'), rest = shown().filter(p => p.featured && !['hair-clips', 'earrings'].includes(p.cat)).concat(inCat('other')).filter((p, i, a) => a.indexOf(p) === i && !p.gift).slice(0, 4);
    return `<section class="wrap hero"><div><h1>${esc(S.settings.headline)}</h1><p>${esc(S.settings.intro)}</p><div class="actions"><a class="btn" href="#/shop/hair-clips">Shop hair clips</a><a class="btn btn-line" href="#/shop/earrings">Shop earrings</a></div></div>
    <div class="hero-art">${arch('<image href="img/hero.jpg" x="8" y="36" width="464" height="598" preserveAspectRatio="xMidYMid slice"/>')}${prod('bow-clip') && !prod('bow-clip').hidden ? `<a class="hero-tag" href="#/product/bow-clip">${esc(prod('bow-clip').name)}<span>${money(prod('bow-clip').price)}</span></a>` : ''}</div></section>
    <section class="wrap" style="padding-bottom:clamp(3rem,6vw,5rem)"><div class="head-row"><h2>Made by Yaya hair clips</h2><a href="#/shop/hair-clips">See all ${inCat('hair-clips').length} clips</a></div>${grid(clips)}</section>
    <section class="section scallop band-blush"><div class="wrap"><div class="head-row"><div><h2>Put a name on it</h2><p>Mama, Nanny, Coach, your best friend. Type a name and see it on a clip.</p></div></div>${makerBlock()}</div></section>
    ${ear ? `<section class="section"><div class="wrap feature"><div class="pic">${pic(ear)}</div><div><h2>${esc(ear.name)}</h2><p>${esc(ear.desc)}</p><p class="price">${money(ear.price)}</p><div class="actions"><a class="btn" href="#/product/${ear.id}">Choose your state</a><a class="btn btn-line" href="#/shop/earrings">See all earrings</a></div></div></div></section>` : ''}
    <section class="wrap" style="padding-bottom:clamp(3rem,6vw,5rem)"><div class="head-row"><h2>For the porch, the stove and the Easter basket</h2><a href="#/shop">See the whole shop</a></div>${grid(rest)}</section>
    <section class="section scallop band-sage"><div class="wrap feature"><div><h2>Build a clamshell at the Wax Melt Bar</h2><p>Six cubes, any mix of scents. Keep it simple with one favorite or fill every cube with something different.</p><a class="btn" href="#/wax-melt-bar">Start mixing</a></div><div class="clam" aria-hidden="true">${[0, 4, 5, 6, 7, 2].map(i => `<div class="cell full" style="background:${S.scents[i].color}">${S.scents[i].name}</div>`).join('')}</div></div></section>
    <section class="section"><div class="wrap"><div class="head-row"><h2>Everything in the shop</h2></div><ul class="cats">${S.categories.map(c => `<li><a href="#/shop/${c.id}"><strong>${esc(c.name)}</strong><span>${esc(c.blurb)}</span><span class="n">${inCat(c.id).length}</span></a></li>`).join('')}</ul></div></section>`;
  },
  shop: (id, qs) => {
    const c = cat(id), q = (qs.get('q') || '').trim().toLowerCase(), sort = qs.get('sort') || 'featured';
    let list = c ? inCat(c.id) : shown();
    if (q) list = list.filter(p => [p.name, p.desc, p.alt, cat(p.cat)?.name].join(' ').toLowerCase().includes(q));
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return `<div class="wrap"><div class="page-head"><h1>${q ? `Results for “${esc(q)}”` : c ? esc(c.name) : 'Shop'}</h1><p>${c ? esc(c.blurb) : q ? '' : 'Hair clips and earrings first, then everything else that comes off the workbench.'}</p></div>
    <ul class="chips"><li><a href="#/shop" ${!c && !q ? 'aria-current="page"' : ''}>All</a></li>${S.categories.map(x => `<li><a href="#/shop/${x.id}" ${x === c ? 'aria-current="page"' : ''}>${esc(x.name)}</a></li>`).join('')}</ul>
    <div class="shop-bar"><span>${list.length} ${list.length === 1 ? 'item' : 'items'}</span><label>Sort by <select data-act-change="sort"><option value="featured">Featured</option>${[['low', 'Price, low to high'], ['high', 'Price, high to low'], ['name', 'Name']].map(([v, t]) => `<option value="${v}" ${sort === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
    ${list.length ? grid(list) : `<div class="empty"><p>${q ? 'Nothing matches that search. Try a shorter word, like “clip” or “sign”.' : 'Nothing here yet. Add a product to this category on the owner dashboard.'}</p><a class="btn" href="#/shop">See everything</a></div>`}
    ${c?.id === 'hair-clips' ? `<section class="section"><div class="head-row"><h2>Or make your own</h2></div>${makerBlock()}</section>` : ''}${c?.id === 'wax-melts' ? '<p style="margin-top:2.5rem"><a class="btn" href="#/wax-melt-bar">Mix your own at the Wax Melt Bar</a></p>' : ''}</div>`;
  },
  product: id => {
    const p = prod(id); if (!p || p.hidden) return PAGES.missing();
    const out = soldOut(p), more = inCat(p.cat).filter(x => x !== p).slice(0, 4);
    return `<div class="wrap"><div class="pdp"><div class="pic">${pic(p)}</div><div class="pdp-info"><p class="crumbs"><a href="#/shop/${p.cat}">${esc(cat(p.cat)?.name || 'Shop')}</a></p><h1>${esc(p.name)}</h1><p class="price">${p.gift ? 'Choose an amount' : money(p.price)}${p.priceTBD ? ' <small>placeholder price</small>' : ''}</p>
    <p>${esc(p.desc || 'A sample listing that shows how this category will look. The real photo and description go here.')}</p>
    <form class="stack" data-form="buy" data-id="${p.id}">${p.gift ? `<fieldset><legend class="legend">Amount</legend><div class="swatches">${[10, 25, 50, 100].map(a => `<label class="swatch"><input type="radio" name="amount" value="${a}" ${a === 25 ? 'checked' : ''}><span style="padding-left:.9rem">$${a}</span></label>`).join('')}</div></fieldset>` : ''}
    ${p.personal ? `<label class="field"><span>${esc(p.personalLabel || 'Name to put on it')} (optional)</span><input name="note" maxlength="40" autocomplete="off"></label>` : ''}
    <div class="buy"><label class="field"><span>Quantity</span><input name="qty" type="number" min="1" max="${p.digital ? 20 : Math.max(1, num(p.stock))}" value="1" inputmode="numeric"></label><button class="btn" ${out ? 'disabled' : ''}>${out ? 'Sold out' : 'Add to cart'}</button><button type="button" class="btn btn-line" data-act="wish" data-id="${p.id}" aria-pressed="${S.wish.includes(p.id)}">${S.wish.includes(p.id) ? 'Saved' : 'Save'}</button></div></form>
    <div class="facts">${p.digital ? `<p>${p.gift ? 'Arrives by email.' : 'Comes as SVG, DXF and PNG files, ready to download after checkout.'}</p>` : `<p>${out ? 'More on the way.' : num(p.stock) < 4 ? `Only ${num(p.stock)} left.` : 'In stock.'}</p><p>Ships for ${money(S.settings.shipping)}, free over ${money(S.settings.freeOver)}, or pick up in Macclenny.</p>`}</div></div></div>
    ${more.length ? `<section><div class="head-row"><h2>More ${esc(cat(p.cat)?.name.toLowerCase())}</h2></div>${grid(more)}</section>` : ''}</div>`;
  },
  'wax-melt-bar': () => `<div class="wrap"><div class="page-head"><h1>Wax Melt Bar</h1><p>Fill six cubes with any scents you like. We pour it, let it set and send it your way.</p></div></div><section class="section scallop band-sage" style="margin-top:2rem"><div class="wrap" id="wax">${waxBlock()}</div></section>`,
  vlog: () => `<div class="wrap"><div class="page-head"><h1>Vlog</h1><p>Short videos from the workbench and the market table. These open on Facebook for now.</p></div><ul class="reels">${S.reels.map(r => `<li><a href="${r.url}" target="_blank" rel="noopener"><span class="pic"><img src="${r.img}" alt="" loading="lazy"></span><strong>${r.title}</strong></a></li>`).join('')}</ul></div>`,
  about: () => `<div class="wrap feature" style="padding-top:clamp(2rem,5vw,4rem)"><div class="about-art">${arch('<image href="img/wildflower-large.jpg" x="8" y="36" width="464" height="598" preserveAspectRatio="xMidYMid slice"/>', '#ACBEB2')}</div><div><h1>About Me</h1><p style="font-size:1.12rem">${esc(S.settings.about)}</p><p class="note">This page is waiting on a photo and a few words in your own voice. The text can be changed on the <a href="#/owner">owner dashboard</a>.</p><div class="actions"><a class="btn" href="#/shop">Visit the shop</a><a class="btn btn-line" href="#/contact">Say hello</a></div></div></div>`,
  contact: () => `<div class="wrap"><div class="page-head"><h1>Contact</h1><p>Ask about a custom order, a market date or something you saw on Facebook.</p></div><div class="two"><form class="stack" data-form="contact"><label class="field"><span>Your name</span><input name="name" autocomplete="name" required></label><label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required></label><label class="field"><span>What is it about?</span><select name="topic"><option>A custom order</option><option>An order I placed</option><option>Local pickup</option><option>Something else</option></select></label><label class="field"><span>Message</span><textarea name="msg" required></textarea></label><div><button class="btn">Send message</button></div></form>
    <div class="panel stack"><h2 style="font-size:1.5rem">Other ways to reach us</h2><p>Email<br><a href="mailto:heavenlygraphx@gmail.com">heavenlygraphx@gmail.com</a></p><p>Facebook<br><a href="https://www.facebook.com/heavenlygraphx" target="_blank" rel="noopener">Heavenly GraphX</a></p><p>Local pickup<br>Macclenny, Florida, by arrangement</p></div></div></div>`,
  wishlist: () => { const l = S.wish.map(prod).filter(p => p && !p.hidden); return `<div class="wrap"><div class="page-head"><h1>Wishlist</h1></div>${l.length ? grid(l) : '<div class="empty"><p>Tap the heart on anything you like and it will wait for you here.</p><a class="btn" href="#/shop">Browse the shop</a></div>'}</div>`; },
  account: () => S.account ? `<div class="wrap"><div class="page-head"><h1>Hello, ${esc(S.account.name)}</h1><p>Your orders and saved items live here.</p></div><h2 style="font-size:1.5rem;margin-bottom:.8rem">Orders</h2>${ordersTable(S.orders)}<p style="margin:1.5rem 0"><a href="#/wishlist">Wishlist (${S.wish.length})</a></p><button class="btn btn-line" data-act="sign-out">Sign out</button></div>`
    : `<div class="wrap"><div class="page-head"><h1>Account</h1><p>The real shop will have secure sign in. For the preview, a first name is enough, and it stays in this browser.</p></div><form class="stack" data-form="account" style="max-width:420px"><label class="field"><span>First name</span><input name="name" autocomplete="given-name" required maxlength="30"></label><div><button class="btn">Open my account</button></div></form></div>`,
  checkout: () => {
    if (!S.cart.length) return `<div class="wrap"><div class="page-head"><h1>Checkout</h1></div><div class="empty"><p>Your cart is empty.</p><a class="btn" href="#/shop">Go to the shop</a></div></div>`;
    const phys = totals().physical;
    return `<div class="wrap"><div class="page-head"><h1>Checkout</h1></div><div class="two"><form class="stack" data-form="order" id="order"><p class="note">This is a practice checkout. No payment is taken and nothing leaves this browser.</p><label class="field"><span>First name (optional)</span><input name="name" autocomplete="off" maxlength="30"></label>
    ${phys ? `<fieldset><legend class="legend" style="margin-bottom:.5rem">How should it get to you?</legend><label class="radio"><input type="radio" name="how" value="ship" checked>Ship it<b id="ship-cost"></b></label><label class="radio"><input type="radio" name="how" value="pickup">Local pickup in Macclenny<b>Free</b></label></fieldset>` : '<p>Digital items are sent by email, so there is no shipping.</p>'}
    <div class="field"><label for="code"><span class="legend">Discount code or gift card</span></label><div class="code"><input id="code" name="code" autocomplete="off" autocapitalize="characters"><button type="button" class="btn btn-line" data-act="apply">Apply</button></div><p class="hint" id="code-msg" role="status">Try WELCOME10 or GIFT25.</p></div>
    <div><button class="btn">Place practice order</button></div></form><aside class="panel" id="summary"></aside></div></div>`;
  },
  thanks: id => { const o = S.orders.find(x => x.id === id); return o ? `<div class="wrap"><div class="page-head"><h1>Thank you${o.name ? ', ' + esc(o.name) : ''}!</h1><p>Practice order ${o.id} is in, for ${money(o.total)}. ${o.how === 'pickup' ? 'In the real shop, we would message you to set a pickup time.' : o.how === 'digital' ? 'In the real shop, your files would be on their way to your email.' : 'In the real shop, you would get an email when it ships.'}</p></div><div class="actions"><a class="btn" href="#/shop">Keep shopping</a><a class="btn btn-line" href="#/owner/orders">See it on the owner dashboard</a></div></div>` : PAGES.missing(); },
  owner: (tab = 'products') => {
    const tabs = [['products', 'Products'], ['orders', 'Orders'], ['discounts', 'Discounts'], ['words', 'Words and shipping'], ['categories', 'Categories']];
    if (!tabs.some(t => t[0] === tab)) tab = 'products';
    return `<div class="wrap"><div class="page-head"><h1>Owner dashboard</h1><p>A working model of the page that runs the shop. Change something, then look at the shop to see it. Changes save by themselves and stay in this browser.</p></div>
    <div class="tabs" role="tablist">${tabs.map(([k, t]) => `<button role="tab" aria-selected="${k === tab}" data-act="tab" data-tab="${k}">${t}</button>`).join('')}</div><div role="tabpanel">${OWNER[tab]()}</div><p style="margin-top:2.5rem"><button class="text-btn" data-act="reset">Put everything back to how it started</button></p></div>`;
  },
  missing: () => `<div class="wrap"><div class="page-head"><h1>That page is not here</h1><p>It may have been moved or hidden.</p></div><a class="btn" href="#/shop">Go to the shop</a></div>`
};
const ordersTable = l => l.length ? `<div class="scroll"><table><thead><tr><th>Order</th><th>Items</th><th>Delivery</th><th>Total</th><th>Status</th></tr></thead><tbody>${l.map(o => `<tr><td>${o.id}</td><td>${esc(o.items)}</td><td>${{ ship: 'Ship', pickup: 'Pickup', digital: 'Email' }[o.how]}</td><td>${money(o.total)}</td><td>${o.done ? 'Complete' : 'New'}</td></tr>`).join('')}</tbody></table></div>` : '<p>No orders yet. Place a practice order to see one here.</p>';
const catOptions = sel => S.categories.map(c => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${esc(c.name)}</option>`).join('');
const OWNER = {
  products: () => `<form class="add" data-form="add-product"><label class="field"><span>New product</span><input name="name" required maxlength="60" placeholder="Name"></label><label class="field"><span>Category</span><select name="cat">${catOptions()}</select></label><label class="field"><span>Price</span><input name="price" type="number" min="0" step="0.01" required></label><button class="btn">Add product</button></form>
    <div class="owner-list">${S.products.map(p => `<div class="owner-row" data-id="${p.id}"><label class="thumb">${pic(p, true)}<b>Photo</b><input type="file" accept="image/*" data-edit="photo" aria-label="Change photo of ${esc(p.name)}"></label><label class="field name"><span>Name</span><input data-edit="name" value="${esc(p.name)}" maxlength="60"></label><label class="field"><span>Price</span><input data-edit="price" type="number" min="0" step="0.01" value="${num(p.price)}"></label>${p.digital ? '<div class="field"><span>In stock</span><span class="check">No limit</span></div>' : `<label class="field"><span>In stock</span><input data-edit="stock" type="number" min="0" step="1" value="${num(p.stock)}"></label>`}<label class="check"><input type="checkbox" data-edit="show" ${p.hidden ? '' : 'checked'}>In shop</label><button class="text-btn" data-act="delete" data-id="${p.id}" aria-label="Delete ${esc(p.name)}">Delete</button></div>`).join('')}</div>`,
  orders: () => S.orders.length ? `<div class="owner-list">${S.orders.map(o => `<div class="panel"><strong>${o.id}${o.name ? ', ' + esc(o.name) : ''}</strong><p>${esc(o.items)}</p><p>${{ ship: 'Ship', pickup: 'Local pickup', digital: 'Email' }[o.how]}, ${money(o.total)}</p><label class="check"><input type="checkbox" data-edit="done" data-id="${o.id}" ${o.done ? 'checked' : ''}>Complete</label></div>`).join('')}</div>` : '<p>No orders yet. Add something to the cart and place a practice order.</p>',
  discounts: () => `<form class="add" data-form="add-code"><label class="field"><span>Code</span><input name="code" required maxlength="20" pattern="[A-Za-z0-9]+" title="Letters and numbers only"></label><label class="field"><span>Type</span><select name="type"><option value="percent">Percent off</option><option value="gift">Gift card, dollars</option></select></label><label class="field"><span>Amount</span><input name="value" type="number" min="1" required></label><button class="btn">Add code</button></form><table><thead><tr><th>Code</th><th>What it does</th><th><span class="vh">Remove</span></th></tr></thead><tbody>${S.codes.map(c => `<tr><td><strong>${esc(c.code)}</strong></td><td>${c.type === 'percent' ? num(c.value) + '% off' : money(c.value) + ' gift card'}</td><td><button class="text-btn" data-act="del-code" data-code="${esc(c.code)}">Remove</button></td></tr>`).join('')}</tbody></table>`,
  words: () => `<div class="stack" style="max-width:700px"><label class="field"><span>Home page headline</span><input data-set="headline" value="${esc(S.settings.headline)}" maxlength="90"></label><label class="field"><span>Home page introduction</span><textarea data-set="intro">${esc(S.settings.intro)}</textarea></label><label class="field"><span>About Me</span><textarea data-set="about" style="min-height:170px">${esc(S.settings.about)}</textarea></label><div class="actions">${[['shipping', 'Shipping price'], ['freeOver', 'Free shipping over'], ['customClip', 'Name clip price'], ['waxBar', 'Wax Melt Bar price']].map(([k, t]) => `<label class="field" style="width:160px"><span>${t}</span><input data-set="${k}" type="number" min="0" step="0.01" value="${num(S.settings[k])}"></label>`).join('')}</div></div>`,
  categories: () => `<form class="add" data-form="add-cat"><label class="field"><span>New category</span><input name="name" required maxlength="40" placeholder="Bracelets"></label><label class="field" style="grid-column:span 2"><span>Short description</span><input name="blurb" maxlength="100"></label><button class="btn">Add category</button></form><ul class="cats">${S.categories.map(c => `<li><a href="#/shop/${c.id}"><strong>${esc(c.name)}</strong><span>${esc(c.blurb)}</span><span class="n">${inCat(c.id).length}</span></a></li>`).join('')}</ul>`
};

/* ---------- router ---------- */
let codeUsed = '';
function route() { const [path, q = ''] = (location.hash.slice(2) || '').split('?'); const [page = '', arg] = path.split('/'); return { page, arg, qs: new URLSearchParams(q) }; }
function render(keep) {
  const { page, arg, qs } = route(), fn = Object.hasOwn(PAGES, page) ? PAGES[page] : PAGES.missing;
  $('#main').innerHTML = fn(arg, qs); header(); footer();
  if (page === 'checkout') { codeUsed = ''; summary(); }
  document.title = (page ? ($('h1')?.textContent || 'Shop') + ' | ' : '') + 'Heavenly GraphX' + (page ? '' : ' | Handmade hair clips and earrings');
  if (!keep) { window.scrollTo({ top: 0, behavior: 'instant' }); $('#main').focus({ preventScroll: true }); }
}
function summary() {
  const f = $('#order'); if (!f) return;
  const pickup = f.elements.how?.value === 'pickup', t = totals({ pickup, code: codeUsed });
  if ($('#ship-cost')) { const s = totals({ code: codeUsed }).ship; $('#ship-cost').textContent = s ? money(s) : 'Free'; }
  $('#summary').innerHTML = `<h2 style="font-size:1.5rem">Your order</h2>${S.cart.map(l => `<p style="display:flex;justify-content:space-between;gap:1rem;margin-top:.7rem"><span>${l.qty} × ${esc(lineProduct(l)?.name)}</span><span>${money(lineTotal(l))}</span></p>`).join('')}<div class="totals"><div><span>Subtotal</span><span>${money(t.sub)}</span></div>${t.pct ? `<div><span>${esc(codeUsed)}</span><span>−${money(t.pct)}</span></div>` : ''}${t.physical ? `<div><span>${pickup ? 'Pickup' : 'Shipping'}</span><span>${t.ship ? money(t.ship) : 'Free'}</span></div>` : ''}${t.gift ? `<div><span>Gift card</span><span>−${money(t.gift)}</span></div>` : ''}<div class="grand"><span>Total</span><span>${money(t.total)}</span></div></div>`;
}
function setMaker(f) { maker = { name: f.elements.name.value.trim(), front: f.elements.front.value, letters: f.elements.letters.value, claw: f.elements.claw.value }; $('#stage').innerHTML = clipSvg(maker); }

/* ---------- events ---------- */
document.addEventListener('click', e => {
  if (e.target.matches('dialog')) return e.target.close();
  if (e.target.closest('#menu a')) $('#menu').close();
  const b = e.target.closest('[data-act]'); if (!b) return;
  const d = b.dataset;
  const refocus = sel => $(sel)?.focus();
  ({
    cart: openCart, close: () => b.closest('dialog').close(),
    menu: () => { $('#menu').innerHTML = `<div class="drawer-head"><img src="img/logo.png" width="110" height="73" alt="Heavenly GraphX"><button class="icon" data-act="close" aria-label="Close menu">${icon('close')}</button></div><form data-form="search" role="search" class="code" style="margin-bottom:.8rem"><label class="vh" for="mq">Search the shop</label><input id="mq" name="q" type="search" placeholder="Search the shop"></form><nav aria-label="Menu">${NAV.concat([['#/wishlist', `Wishlist (${S.wish.length})`], ['#/account', 'Account']]).map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>`; $('#menu').showModal(); },
    search: () => { searching = !searching; header(); searching ? $('#q').focus() : refocus('[data-act=search]'); },
    wish: () => { const on = S.wish.includes(d.id); S.wish = on ? S.wish.filter(x => x !== d.id) : [...S.wish, d.id]; save(); header(); toast(on ? 'Removed from wishlist' : 'Saved to wishlist'); if (route().page === 'wishlist') return render(true); $$(`[data-act=wish][data-id="${d.id}"]`).forEach(x => { x.setAttribute('aria-pressed', !on); if (x.classList.contains('btn')) x.textContent = on ? 'Save' : 'Saved'; }); },
    qty: () => { const l = S.cart.find(x => x.key === d.key), by = +d.by, p = lineProduct(l); const all = S.cart.filter(x => x.id === l.id && !x.custom).reduce((n, x) => n + x.qty, 0); if (by > 0 && !l.custom && !p.digital && all >= num(p.stock)) return toast(`Only ${num(p.stock)} in stock`); l.qty += by; if (l.qty < 1) S.cart = S.cart.filter(x => x !== l); save(); header(); cartView(); ($(`[data-key="${d.key}"][data-by="${d.by}"]`) || $('#cart [data-act=close]')).focus(); if (route().page === 'checkout') S.cart.length ? summary() : render(true); },
    'wax-add': () => { wax[wax.indexOf(null)] = S.scents[+d.i]; $('#wax').innerHTML = waxBlock(); (wax.includes(null) ? $(`[data-act=wax-add][data-i="${d.i}"]`) : $('[data-act=wax-cart]')).focus({ preventScroll: true }); },
    'wax-clear': () => { wax[+d.i] = null; $('#wax').innerHTML = waxBlock(); refocus('[data-act=wax-add]'); },
    'wax-reset': () => { wax = Array(6).fill(null); $('#wax').innerHTML = waxBlock(); refocus('[data-act=wax-add]'); },
    'wax-cart': () => { const n = {}; wax.forEach(s => n[s.name] = (n[s.name] || 0) + 1); addLine('wax-bar', 1, Object.entries(n).map(([k, v]) => v > 1 ? `${k} x${v}` : k).join(', '), { name: 'Wax Melt Bar clamshell', art: 'melt' }, num(S.settings.waxBar)); },
    apply: () => { const v = $('#code').value.trim().toUpperCase(), c = S.codes.find(x => x.code === v), m = $('#code-msg'); codeUsed = c ? v : ''; m.className = c ? 'hint' : 'error'; m.textContent = c ? `${v} applied.` : v ? 'That code is not active. Check the spelling and try again.' : 'Type a code first.'; summary(); },
    'sign-out': () => { S.account = null; save(); render(); },
    tab: () => { location.hash = '#/owner/' + d.tab; },
    delete: () => { const p = prod(d.id); if (d.sure) { S.products = S.products.filter(x => x !== p); S.wish = S.wish.filter(x => x !== p.id); S.cart = S.cart.filter(l => l.custom || l.id !== p.id); save(); render(true); toast(`${p.name} deleted`); } else { b.dataset.sure = 1; b.textContent = 'Really delete?'; } },
    'del-code': () => { S.codes = S.codes.filter(c => c.code !== d.code); save(); render(true); },
    reset: () => { if (d.sure) { S = fresh(); save(); render(); toast('Everything is back to how it started'); } else { b.dataset.sure = 1; b.textContent = 'This clears your changes. Tap again to go ahead.'; } }
  }[d.act] || (() => {}))();
});
document.addEventListener('input', e => { const f = e.target.closest('[data-form=maker]'); if (f) setMaker(f); });
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.actChange === 'sort') { const r = route(); r.qs.set('sort', t.value); location.hash = `#/shop${r.arg ? '/' + r.arg : ''}?${r.qs}`; return; }
  if (t.name === 'how') return summary();
  if (t.dataset.set) { const k = t.dataset.set, v = t.type === 'number' ? num(t.value, S.settings[k]) : t.value.trim(); if (v === '') { t.value = S.settings[k]; return toast('That cannot be empty'); } S.settings[k] = v; if (save()) toast('Saved'); return; }
  const k = t.dataset.edit; if (!k) return;
  if (k === 'done') { S.orders.find(o => o.id === t.dataset.id).done = t.checked; if (save()) toast('Saved'); return; }
  const p = prod(t.closest('[data-id]').dataset.id);
  if (k === 'photo') return usePhoto(t.files[0], p);
  if (k === 'name') { if (!t.value.trim()) { t.value = p.name; return toast('A product needs a name'); } p.name = t.value.trim(); }
  if (k === 'price') { p.price = num(t.value, p.price); t.value = p.price; delete p.priceTBD; }
  if (k === 'stock') { p.stock = Math.floor(num(t.value, p.stock)); t.value = p.stock; }
  if (k === 'show') p.hidden = !t.checked;
  if (save()) toast('Saved');
});
async function usePhoto(file, p) {
  if (!file) return;
  try {
    const bmp = await createImageBitmap(file), side = Math.min(bmp.width, bmp.height), c = document.createElement('canvas'); c.width = c.height = 640;
    c.getContext('2d').drawImage(bmp, (bmp.width - side) / 2, (bmp.height - side) / 2, side, side, 0, 0, 640, 640);
    const before = p.img; p.img = c.toDataURL('image/jpeg', .82); p.alt = p.name;
    if (save()) { render(true); toast('Photo changed'); } else { p.img = before; }
  } catch { toast('That file did not open as a photo. Try a JPG or PNG.'); }
}
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
  const v = n => (f.elements[n]?.value || '').trim();
  ({
    search: () => { if (!v('q')) return; const q = v('q'); searching = false; if ($('#menu').open) $('#menu').close(); location.hash = '#/shop?q=' + encodeURIComponent(q); },
    maker: () => { setMaker(f); if (!maker.name) { toast('Type a name first'); return f.elements.name.focus(); } addLine('name-clip', 1, `${maker.name}, ${maker.front.toLowerCase()} front, ${maker.letters.toLowerCase()} letters, ${maker.claw.toLowerCase()} claw`, { name: 'Name clip', clip: { ...maker } }, num(S.settings.customClip)); },
    buy: () => { const p = prod(f.dataset.id); addLine(p.id, Math.max(1, Math.floor(num(v('qty'), 1))), p.gift ? `$${v('amount')} card` : v('note'), null, p.gift ? num(v('amount'), 25) : null); },
    contact: () => { f.reset(); toast('The form works. Messages will send once the real shop is live.'); },
    account: () => { S.account = { name: v('name') }; save(); render(); },
    order: () => {
      const pickup = v('how') === 'pickup', t = totals({ pickup, code: codeUsed }), id = 'HG-' + (1001 + S.orders.length);
      S.orders.unshift({ id, name: v('name'), how: !t.physical ? 'digital' : pickup ? 'pickup' : 'ship', total: t.total, items: S.cart.map(l => `${l.qty} × ${lineProduct(l).name}${l.note ? ` (${l.note})` : ''}`).join(', ') });
      S.cart.forEach(l => { const p = !l.custom && prod(l.id); if (p && !p.digital) p.stock = Math.max(0, num(p.stock) - l.qty); });
      S.cart = []; save(); location.hash = '#/thanks/' + id;
    },
    'add-product': () => { S.products.unshift({ id: uid('item'), name: v('name'), cat: v('cat'), price: num(v('price')), stock: 1, art: 'gift', desc: '' }); if (save()) { render(true); toast(`${v('name') || 'Product'} added`); } },
    'add-code': () => { const code = v('code').toUpperCase(); if (S.codes.some(c => c.code === code)) return toast('That code already exists'); S.codes.push({ code, type: v('type'), value: num(v('value')) }); save(); render(true); toast('Code added'); },
    'add-cat': () => { S.categories.push({ id: uid('cat'), name: v('name'), blurb: v('blurb') || 'New in the shop.' }); save(); render(true); toast('Category added'); }
  }[f.dataset.form] || (() => {}))();
});
addEventListener('hashchange', () => render());
render(true);
