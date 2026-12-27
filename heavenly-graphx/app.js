'use strict';
/* Heavenly GraphX preview: shop pages, cart and routing.
   tools.js holds GraphX It and the Wax Melt Bar, pages.js the blog and store pages, owner.js the dashboard. */

/* ---------- saved state (this browser only) ---------- */
const KEY = 'heavenly-graphx-preview-2';
const copy = v => JSON.parse(JSON.stringify(v));
const fresh = () => copy({ ...START, cart: [], wish: [], orders: [], designs: [], seen: [], account: '', code: '', ship: 'ship', gift: '', sound: true });
let S = fresh();
try { const old = JSON.parse(localStorage.getItem(KEY) || '{}'); S = { ...S, ...old, settings: { ...S.settings, ...old.settings } }; } catch { /* start fresh */ }
{ /* swap old starting wording for the current wording */
  const print = s => { let n = 7; for (const c of s) n = (n * 31 + c.codePointAt(0)) | 0; return n; }, renew = (mine, now) => { if (mine && now) for (const k in now) if (typeof mine[k] === 'string' && mine[k] !== now[k] && OLD_WORDS.includes(print(mine[k]))) mine[k] = now[k]; };
  renew(S.settings, START.settings); for (const g of ['posts', 'products', 'categories']) S[g].forEach(x => renew(x, START[g].find(y => y.id === x.id)));
}
{ /* things added or taken out after somebody already opened the shop in this browser. Each happens once. */
  const got = S.got ||= [], once = (k, f) => { if (!got.includes(k)) { f(); got.push(k); } };
  once('hanger-kit', () => { if (!S.products.some(p => p.id === 'hanger-kit')) S.products.splice(S.products.findIndex(p => p.id === 'wildflower-kit') + 1, 0, copy(START.products.find(p => p.id === 'hanger-kit'))); });
  once('dollhouse', () => { for (const id of ['dollhouse-kit', 'dollhouse-file']) if (!S.products.some(p => p.id === id)) S.products.push(copy(START.products.find(p => p.id === id))); });
  once('no-parties', () => { S.posts = S.posts.filter(p => p.id !== 'paint-party'); S.events = S.events.filter(e => !(e.demo && e.kind === 'party')); S.inbox = S.inbox.filter(m => !(m.demo && m.type === 'A paint party')); });
  once('printed', () => { const e = S.categories.find(c => c.id === 'earrings'); if (e?.blurb.startsWith('Laser cut, hand painted')) e.blurb = START.categories.find(c => c.id === 'earrings').blurb; for (const id of ['bow-earrings', 'strawberry-clip']) { const p = S.products.find(x => x.id === id); if (p && /painted by hand in two pinks|Cute on kids/.test(p.desc)) p.desc = START.products.find(x => x.id === id).desc; } });
  once('extras', () => { for (const id of ['highland-sign', 'wildflower-kit']) { const p = S.products.find(x => x.id === id), q = START.products.find(x => x.id === id); if (p && !p.extra) { p.extra = copy(q.extra); if (q.personal && !p.personal) { p.personal = 1; p.personalLabel = q.personalLabel; } } } });
  /* prices from her Facebook page, and closer guesses for the rest. Anything she already changed stays the way she set it. */
  once('prices-12-26', () => { const T = S.settings, old = { 'hanger-kit': 30, 'noodle-board': 65, 'biscuit-board': 65, 'sunflower-pair': 7, 'rose-pair': 7, 'cross-earrings': 5 }; if (T.customClip === 18) T.customClip = START.settings.customClip; if (T.waxBar === 7) T.waxBar = START.settings.waxBar;
    for (const p of S.products) { const q = START.products.find(x => x.id === p.id); if (q && p.price === (old[p.id] ?? (p.cat === 'hair-clips' ? 15 : -1))) { p.price = q.price; p.tbd = q.tbd || 0; } if (q?.more && ['noodle-board', 'biscuit-board', 'easter-tags', 'ribbon-earrings'].includes(p.id) && p.img === q.img && !p.more?.length || p.id === 'ribbon-earrings' && p.img === q.img) p.more = copy(q.more); if (p.id === 'hanger-kit' && p.img === 'img/kit-hanger.webp') Object.assign(p, { img: q.img, more: copy(q.more), alt: q.alt }); } });
  once('melts-12-26', () => { const T = S.settings; if (T.waxBar !== START.settings.waxBar) T.meltPrices = { ...START.settings.meltPrices, six: T.waxBar }; const c = S.categories.find(c => c.id === 'wax-melts'); if (c?.blurb.startsWith('Six cubes to a box')) c.blurb = START.categories.find(c => c.id === 'wax-melts').blurb; });
  once('scents-12-26', () => { const old = ['Magnolia', 'Sweet tea', 'Lavender', 'Clean linen', 'Eucalyptus', 'Vanilla', 'Berry patch', 'Sea salt'], now = copy(START.scents); if (S.scents.every(s => old.includes(s.name)) || !S.scents.some(s => now.some(n => n.name === s.name))) S.scents = [...now, ...S.scents.filter(s => !old.includes(s.name))]; if (S.meltBox) S.meltBox.scents = S.meltBox.scents.filter(n => S.scents.some(s => s.name === n)); });
  once('soon', () => { if (!S.settings.messages.some(m => m.id === 'soon')) S.settings.messages.push(copy(START.settings.messages.find(m => m.id === 'soon'))); });
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); return true; }
  catch { toast('This browser is out of room. Try a smaller photo.'); return false; }
}

/* ---------- helpers ---------- */
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '$' + (Number(n) || 0).toFixed(2).replace(/\.00$/, '');
const num = (v, d = 0) => { const n = parseFloat(v); return Number.isFinite(n) && n >= 0 ? n : d; };
const uid = p => p + '-' + Math.random().toString(36).slice(2, 8);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const prod = id => S.products.find(p => p.id === id);
const cat = id => S.categories.find(c => c.id === id);
const shown = () => S.products.filter(p => !p.hidden);
const inCat = id => shown().filter(p => p.cat === id);
const soldOut = p => !p.digital && num(p.stock) < 1;
const price = p => p.gift ? p.price : Math.round(p.price * (100 - num(S.settings.sale))) / 100;
const priceTag = p => price(p) < p.price ? `<span class="price"><s>${money(p.price)}</s> ${money(price(p))}</span>` : `<span class="price">${money(p.price)}</span>`;
const paras = t => String(t || '').split(/\n{2,}/).map(x => `<p>${esc(x)}</p>`).join('');
const go = to => { location.hash = '#/' + to; };
let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; if (t.showPopover) { t.matches(':popover-open') && t.hidePopover(); t.showPopover(); } t.classList.add('on'); /* a popover sits above open drawers */
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.classList.remove('on'); t.hidePopover?.(); }, 3400);
}
/* a plain yes or no question, used in place of browser pop-ups */
function ask(title, text, yes, no) {
  const d = $('#ask'); d.innerHTML = `<h2 id="ask-title">${esc(title)}</h2><p>${esc(text)}</p><div class="row"><button class="btn" value="yes">${esc(yes)}</button><button class="btn btn-line" value="no">${esc(no)}</button></div>`;
  d.showModal();
  return new Promise(done => { let r = false; $$('button', d).forEach(b => b.onclick = () => { r = b.value === 'yes'; d.close(); }); d.onclose = () => done(r); });
}
const ICON = { curve: '<path d="M3 13a10.5 10.5 0 0 1 18 0"/><path d="M3 19h18"/>',
  up: '<path d="M7 18.500a4.500 4.500 0 0 1-.6-8.960A6 6 0 0 1 18 10.500a4 4 0 0 1-.5 8"/><path d="M12 20v-8m-3 3 3-3 3 3"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.7-6 7.5-6s6.7 2 7.5 6"/>',
  bag: '<path d="M5 8.5h14l1 12H4z"/><path d="M8.5 11V7a3.5 3.5 0 0 1 7 0v4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  undo: '<path d="M8 5 4 9l4 4"/><path d="M4 9h10a5.5 5.5 0 0 1 0 11h-3"/>', redo: '<path d="m16 5 4 4-4 4"/><path d="M20 9H10a5.5 5.5 0 0 0 0 11h3"/>',
  share: '<path d="M12 15V4M8 7.5 12 4l4 3.5"/><path d="M6 11H5v9h14v-9h-1"/>', fold: '<path d="m6 9.5 6 6 6-6"/>', down: '<path d="M12 4v11M8 11.5l4 3.5 4-3.5M5 20h14"/>',
  two: '<rect x="3.5" y="6" width="10" height="13" rx="2.5" transform="rotate(-8 8 12)"/><path d="m14.6 5.2 4.3.6a2.2 2.2 0 0 1 1.8 2.5l-1.3 8.8a2.2 2.2 0 0 1-2.5 1.8l-1.5-.2"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r=".8"/><circle cx="15" cy="15" r=".8"/><circle cx="12" cy="12" r=".8"/>',
  ruler: '<rect x="3" y="8" width="18" height="8" rx="1.500"/><path d="M7 8v3.500M11 8v2.500M15 8v3.500M19 8v2.500"/>', spin: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 3.5V8h-4.5"/>', sound: '<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>', mute: '<path d="M4 10v4h3l5 4V6L7 10z"/><path d="m16 10 4 4M20 10l-4 4"/>',
  play: '<path d="M8 5.5v13l11-6.5z"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>', pinch: '<path d="M7 4c0 5 2 6 5 8M17 4c0 5-2 6-5 8M12 12v8"/>', gift: '<rect x="4" y="10" width="16" height="10" rx="1.5"/><path d="M12 10v10M3 7h18v3H3zM12 7C9 2 5 4 7.5 7M12 7c3-5 7-3 4.5 0"/>',
  tag: '<path d="M4 12V4h8l8 8-8 8z"/><circle cx="8.5" cy="8.5" r="1.3"/>', pen: '<path d="m5 19 1-4L16 5l3 3L9 18z"/>', box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="m4 8 8 4 8-4M12 12v8"/>', words: '<path d="M4 6h16M4 11h16M4 16h9"/>', truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>', shelf: '<path d="M4 4v16M20 4v16M4 10h16M4 17h16"/>', help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 16.5v.1"/>', wand: '<path d="m5 19 10-10M17 4v4M15 6h4M19 12v3M17.5 13.5h3"/>'
};
const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const img = (src, alt = '', w = 852, h = w, eager) => `<img src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

/* pages, page start-up code, and what buttons and forms do. The other files add to these. */
const PAGES = {}, MOUNT = {}, ACT = {}, FORM = {}, INPUT = {}, TITLE = {}, OWN_LATER = []; /* OWN_LATER: dashboard screens from files that load before the dashboard does */

/* ---------- cart ---------- */
function addLine(l) {
  const p = prod(l.id), same = !l.custom && S.cart.find(x => x.id === l.id && (x.note || '') === (l.note || '') && x.price === l.price);
  if (p && !p.digital) {
    const have = S.cart.filter(x => x.id === l.id).reduce((n, x) => n + x.qty, 0), left = num(p.stock) - have;
    if (left < 1) { toast(have ? 'You already have every one we made in your cart.' : 'That one is sold out right now.'); return false; }
    if (l.qty > left) { l.qty = left; toast(`We only have ${left} more, so we added ${left}.`); }
  }
  if (same) same.qty += l.qty; else S.cart.push({ key: uid('line'), qty: 1, ...l });
  save(); header(); return true;
}
const shipHow = () => !pickOn() ? 'ship' : !mailOn() ? 'pickup' : S.ship;
const count = () => S.cart.reduce((n, l) => n + l.qty, 0);
const lineName = l => l.title || prod(l.id)?.name || 'Item no longer sold';
const lineImg = l => l.img || prod(l.id)?.img || 'img/logo.png';
const shipsOut = () => S.cart.some(l => l.custom || !prod(l.id)?.digital);
function totals() {
  const sub = S.cart.reduce((n, l) => n + l.price * l.qty, 0), c = S.codes.find(x => x.code === S.code && !couponNo(x)), T = S.settings;
  const off = c && c.type !== 'gift' ? Math.min(sub, c.type === 'percent' ? sub * c.value / 100 : c.value) : 0;
  const ship = !S.cart.length || !shipsOut() || shipHow() === 'pickup' || c?.ship || sub - off >= T.freeOver ? 0 : num(T.shipping);
  const card = c?.type === 'gift' ? Math.min(c.value, sub + ship) : 0;
  return { sub, off, ship, card, total: sub - off + ship - card, code: c };
}
const stepper = (key, q, name) => `<span class="stepper"><button data-act="qty" data-k="${key}" data-by="-1" aria-label="One less ${esc(name)}">${icon('minus')}</button><b aria-live="polite">${q}</b><button data-act="qty" data-k="${key}" data-by="1" aria-label="One more ${esc(name)}">${icon('plus')}</button></span>`;
const lineView = l => `<li class="line"><img src="${esc(lineImg(l))}" alt="" width="84" height="84"><div><h3>${esc(lineName(l))}</h3>${prod(l.id)?.digital && !prod(l.id).gift ? '<p class="small"><b>Digital download.</b> Nothing gets mailed.</p>' : ''}${l.note ? `<p class="small">${esc(l.note)}</p>` : ''}${l.edit ? `<a class="small" href="${esc(l.edit)}" data-act="edit-line" data-k="${l.key}">Edit design</a>` : ''}<div class="line-foot">${stepper(l.key, l.qty, lineName(l))}<button class="link small" data-act="drop" data-k="${l.key}">Remove</button></div></div><b>${money(l.price * l.qty)}</b></li>`;
function sums() {
  const t = totals();
  return `<dl class="sums"><div><dt>Subtotal</dt><dd>${money(t.sub)}</dd></div>${t.off ? `<div><dt>Coupon ${esc(t.code.code)}</dt><dd>-${money(t.off)}</dd></div>` : ''}${shipsOut() ? `<div><dt>${shipHow() === 'pickup' ? `Pickup in ${esc(pickWhere())}` : 'Shipping'}</dt><dd>${t.ship ? money(t.ship) : 'Free'}</dd></div>` : ''}${t.card ? `<div><dt>Gift card</dt><dd>-${money(t.card)}</dd></div>` : ''}<div class="total"><dt>Total</dt><dd>${money(t.total)}</dd></div></dl>`;
}
const codeForm = () => S.code && totals().code ? `<p class="code-on">${icon('tag')} ${esc(S.code)} is on <button class="link" data-act="uncode">Remove</button></p>` : `<form class="inline" data-form="code"><label class="sr" for="code">Coupon or gift card</label><input id="code" name="code" placeholder="Coupon or gift card" autocomplete="off" required><button class="btn btn-line">Apply</button></form>`;
function cartView() {
  const d = $('#cart'), t = totals(), left = S.settings.freeOver - (t.sub - t.off), pct = Math.min(100, (t.sub - t.off) / (S.settings.freeOver || 1) * 100);
  d.innerHTML = `<header><h2 id="cart-title">Your cart</h2><button class="ico" data-act="close" aria-label="Close cart">${icon('close')}</button></header>` + (S.cart.length ? `
    ${shipsOut() && shipHow() === 'ship' ? `<div class="meter"><p>${left > 0 ? `${money(left)} more and shipping is free.` : 'Your order ships free.'}</p><div><i style="width:${pct}%"></i></div></div>` : ''}
    <ul class="lines">${S.cart.map(lineView).join('')}</ul>
    <footer>${shipsOut() && orderBy() ? `<p class="small">${esc(orderBySay())}</p>` : ''}${codeForm()}${sums()}<a class="btn btn-wide" href="#/checkout" data-act="close">Check out</a><button class="link center" data-act="close">Keep shopping</button></footer>` : `
    <div class="empty"><p>Nothing in here yet.</p><a class="btn" href="#/shop/hair-clips" data-act="close">See the hair claw clips</a><a class="btn btn-line" href="#/shop" data-act="close">See everything</a><a class="btn btn-line" href="#/graphx-it/clip" data-act="close">Design your own</a></div>`);
}
function openCart() { cartView(); const d = $('#cart'); if (!d.open) d.showModal(); }
const cartChanged = () => { save(); header(); if ($('#cart').open) cartView(); if (ROUTE.page === 'checkout') { const b = $('#summary'); if (b) b.innerHTML = summary(b.classList.contains('open')); if ($('#due')) $('#due').textContent = money(totals().total); } };
Object.assign(ACT, {
  cart: openCart,
  close: el => el.closest('dialog')?.close(),
  qty(el) {
    const l = S.cart.find(x => x.key === el.dataset.k), p = prod(l.id), by = +el.dataset.by;
    if (by > 0 && p && !p.digital && S.cart.filter(x => x.id === l.id).reduce((n, x) => n + x.qty, 0) >= num(p.stock)) return toast('That is every one we have.');
    l.qty += by; if (l.qty < 1) S.cart = S.cart.filter(x => x !== l); cartChanged();
    $(`[data-k="${el.dataset.k}"][data-by="${by}"]`)?.focus();
  },
  drop(el) { S.cart = S.cart.filter(x => x.key !== el.dataset.k); cartChanged(); },
  uncode() { S.code = ''; cartChanged(); },
  add(el) {
    const p = prod(el.dataset.id); if (picky(p)) return go('product/' + p.id);
    if (addLine({ id: p.id, qty: 1, price: price(p) })) openCart();
  },
  wish(el) {
    const id = el.dataset.id, on = !S.wish.includes(id); S.wish = on ? [...S.wish, id] : S.wish.filter(x => x !== id); save(); header();
    $$(`[data-act="wish"][data-id="${id}"]`).forEach(b => b.setAttribute('aria-pressed', on)); toast(on ? 'Saved to your wishlist.' : 'Taken off your wishlist.');
    if (ROUTE.page === 'wishlist') render(true);
  },
  menu() { const d = $('#menu'); d.innerHTML = `<header><img src="img/logo.png" alt="Heavenly GraphX" width="96" height="64"><button class="ico" data-act="close" aria-label="Close menu">${icon('close')}</button></header><nav aria-label="Menu">${menuNow().map(([h, t]) => `<a href="#/${h}" data-act="close">${esc(t)}</a>`).join('')}<hr>${S.categories.filter(c => inCat(c.id).length).map(c => `<a class="sub" href="#/shop/${c.id}" data-act="close">${esc(c.name)}</a>`).join('')}<hr><a class="sub" href="#/account" data-act="close">Your account</a><a class="sub" href="#/faq" data-act="close">Questions and answers</a></nav>`; d.showModal(); }
});
FORM.code = f => {
  const c = f.code.value.trim().toUpperCase(), hit = S.codes.find(x => x.code === c);
  if (!hit) { f.code.setAttribute('aria-invalid', 'true'); return toast(`We don’t have a code called ${c}. Check the spelling and try again.`); }
  if (couponNo(hit)) return toast(couponNo(hit)); S.code = c; cartChanged(); toast(hit.type === 'gift' ? `Gift card added. It covers up to ${money(hit.value)}.` : +hit.value === 100 && hit.type === 'percent' ? 'Your coupon is on. This one’s free!' : 'Your discount is on.');
};

/* ---------- header, footer, search ---------- */
function header() {
  const here = location.hash.replace(/^#\/?/, ''), n = count(), top = h => h === '' ? here === '' : h === 'shop' ? /^(shop|product)/.test(here) && here !== 'shop/laser-files' : here.startsWith(h);
  $('#header').innerHTML = `<div class="head wrap"><button class="ico only-small" data-act="menu" aria-label="Open menu">${icon('menu')}</button>
    <a class="logo" href="#/"><img src="img/logo.png" alt="Heavenly GraphX, home" width="90" height="60"></a>
    <nav class="nav" aria-label="Main">${menuNow().map(([h, t]) => `<a href="#/${h}" ${h === 'graphx-it' ? 'class="nav-pill"' : ''} ${top(h) ? 'aria-current="page"' : ''}>${esc(t)}</a>`).join('')}</nav>
    <div class="icons"><button class="ico" data-act="search" aria-label="Search">${icon('search')}</button><a class="ico not-tiny" href="#/account" aria-label="Your account">${icon('user')}</a><a class="ico" href="#/wishlist" aria-label="Wishlist, ${plural(S.wish.length, 'item')}">${icon('heart')}${S.wish.length ? `<b>${S.wish.length}</b>` : ''}</a><button class="ico" data-act="cart" aria-label="Cart, ${plural(n, 'item')}">${icon('bag')}${n ? `<b>${n}</b>` : ''}</button></div></div>`;
  sweepParts();
}
const PHONE = matchMedia('(max-width:760px)');
ACT.foot = el => el.setAttribute('aria-expanded', el.closest('nav').classList.toggle('open'));
function footer() {
  const c = footCoupon(), top = t => PHONE.matches ? `<h3><button type="button" data-act="foot" aria-expanded="false">${t}${icon('fold')}</button></h3>` : `<h3>${t}</h3>`; $('#footer').innerHTML = `<div class="wrap foot"><div class="foot-news"><h2>${c ? `Get ${c.code === 'WELCOME10' ? `${couponSay(c).toLowerCase()} your first order` : couponSay(c).toLowerCase()}` : 'New designs and sales'}</h2><p>${c ? `Use code ${esc(c.code)} at checkout. ` : ''}Sign up and we’ll email you about new designs and sales.</p><form class="inline" data-form="news"><label class="sr" for="news">Email address</label><input id="news" type="email" placeholder="Email address" required><button class="btn">Sign up</button></form></div>
    <nav aria-label="Shop">${top('Shop')}${S.categories.slice(0, 7).map(c => `<a href="#/shop/${c.id}">${esc(c.name)}</a>`).join('')}</nav>
    <nav aria-label="Make your own">${top('Make your own')}<a href="#/graphx-it/clip">Name clips</a><a href="#/graphx-it/drawing">Turn a drawing into wood</a><a href="#/graphx-it/scratch">Design from scratch</a><a href="#/graphx-it/nursery">Nursery signs</a><a href="#/graphx-it/logo">Your logo on hair claw clips</a><a href="#/graphx-it/pay">Scan to pay signs</a><a href="#/wax-melt-bar">Wax Melt Bar</a><a href="#/product/hanger-kit">Door hanger paint kit</a><a href="#/product/wildflower-kit">Wildflower paint kit</a><a href="#/product/gift-card">Gift cards</a></nav>
    <nav aria-label="Help">${top('Help')}<a href="#/faq">Questions and answers</a><a href="#/shipping">Shipping and pickup</a><a href="#/returns">Returns</a><a href="#/care">Care</a><a href="#/contact">Contact</a></nav>
    <nav aria-label="More">${top('More')}<a href="#/reviews">Reviews</a>${(S.lists?.links || LINKS).filter(l => on('links', l.id)).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.name)}</a>`).join('')}<a href="#/events">Markets and events</a><a href="#/blog">Blog</a><a href="#/privacy">Privacy</a><a href="#/owner">Owner dashboard</a></nav></div>
    <p class="wrap foot-end">© ${new Date().getFullYear()} Heavenly GraphX. Handmade in Macclenny, Florida.<span>Website designed by <a href="https://ernienettles.github.io/" target="_blank" rel="noopener">Ernie Nettles</a></span></p>`;
}
ACT.search = () => {
  const d = $('#search'); d.innerHTML = `<form data-form="search" role="search"><label class="sr" for="q">Search the shop</label>${icon('search')}<input id="q" type="search" data-in="search" placeholder="Try leopard, earrings or Easter" autocomplete="off"><button type="button" class="ico" data-act="close" aria-label="Close search">${icon('close')}</button></form><div id="hits" aria-live="polite"></div>`;
  d.showModal(); hits('');
};
const words = p => `${p.name} ${p.desc || ''} ${p.alt || ''} ${cat(p.cat)?.name || ''}`.toLowerCase();
/* names for grandmas, and other words people use for the same thing */
const KIN = new Set('mama mom mommy momma mother gigi nana yaya mimi granny grandma grandmother grammy nonna nanny memaw meemaw mawmaw mamaw nanna abuela lola oma honey lolli lovey'.split(' ')), kin = q => q.trim().toLowerCase().split(/\s+/).some(w => KIN.has(w));
const ALSO = { 'door hanger': 'door sign', 'door hangers': 'door sign', 'stove cover': 'noodle board', 'stove board': 'noodle board', barrette: 'clip', scrunchie: 'clip', 'claw clip': 'clip' };
const find = q => { const plain = findIn(q), t = q.trim().toLowerCase(), more = ALSO[t] ? findIn(ALSO[t]) : kin(q) ? shown().filter(p => p.cat === 'hair-clips' && p.personal && !p.choices) : []; return [...new Set([...plain, ...more])]; };
const findIn = q => { const w = q.toLowerCase().split(/\s+/).filter(Boolean).map(x => x.length > 3 ? x.replace(/s$/, '') : x); return shown().filter(p => w.every(x => words(p).includes(x))).sort((a, b) => w.some(x => b.name.toLowerCase().includes(x)) - w.some(x => a.name.toLowerCase().includes(x))); };
function hits(q) {
  const list = q ? find(q) : [], posts = q ? S.posts.filter(p => (p.title + p.body).toLowerCase().includes(q.toLowerCase())).slice(0, 2) : [];
  $('#hits').innerHTML = !q ? `<p class="small">Popular</p><div class="chips">${['Mama', 'Leopard', 'Earrings', 'Sunflower', 'Easter', 'Noodle board'].map(t => `<button class="chip" data-act="hint">${t}</button>`).join('')}</div>`
    : `${list.length ? `<ul class="hits">${list.slice(0, 6).map(p => `<li><a href="#/product/${p.id}" data-act="close"><img src="${esc(p.img)}" alt="" width="64" height="64"><span>${esc(p.name)}</span><b>${money(price(p))}</b></a></li>`).join('')}</ul>${list.length > 6 ? `<a class="more" href="#/search/${encodeURIComponent(q)}" data-act="close">See all ${list.length}</a>` : ''}` : `<p>Nothing in the shop matches “${esc(q)}”.</p>`}
      ${q.length <= GX.max ? `<a class="hit-gx" href="${gxLink({ ...GX.start, name: q })}" data-act="close"><b>GraphX it</b><span>Put “${esc(q)}” on a hair claw clip</span></a>` : ''}${posts.map(p => `<a class="more" href="#/blog/${p.id}" data-act="close">From the blog: ${esc(p.title)}</a>`).join('')}`;
}
ACT.hint = el => { $('#q').value = el.textContent; hits(el.textContent); $('#q').focus(); };
INPUT.search = el => hits(el.value.trim());
FORM.search = f => { const q = $('#q', f).value.trim(); $('#search').close(); if (q) go('search/' + encodeURIComponent(q)); };

/* ---------- shared pieces ---------- */
const FLAT = p => (p.more || []).find(x => x.includes('/flat-'));
const picky = p => !!(p.personal || p.gift || p.choices?.length || p.extra?.name);
/* what to ask for. "Name; Shape: Carrot, Bunny" makes a box to type in and a list to pick from */
const asks = p => p.choices?.length ? [{ n: 'Which one?', pick: p.choices }] : !p.personal ? [] : !p.personalLabel ? [{ n: 'Name or word (optional)', free: 1 }] : p.personalLabel.split(';').map(t => t.trim()).filter(Boolean).map(t => { const [n, l] = t.split(/:\s*/); return { n, pick: l && l.split(',').map(v => v.trim()).filter(Boolean), free: /\(optional\)/i.test(t) }; });
const askBoxes = p => asks(p).map((q, i) => `<label class="field">${esc(q.n)}${q.pick ? `<select name="ask${i}">${q.pick.map(c => `<option>${esc(c)}</option>`).join('')}</select>` : `<input name="ask${i}" maxlength="40" ${q.free ? (p.personalLabel ? '' : 'placeholder="Leave blank to get it as shown"') : 'required'}>`}</label>`).join('') + (p.extra?.name ? `<label class="add-on"><input type="checkbox" name="extra" data-in="extra"> ${esc(p.extra.name)}, ${money(p.extra.price)} more</label>` : '');
const card = p => `<li class="card ${soldOut(p) ? 'out' : ''}"><a class="card-pic" href="#/product/${p.id}">${img(p.img, p.alt || p.name)}${FLAT(p) ? `<img class="alt" src="${esc(FLAT(p))}" alt="" loading="lazy" width="852" height="852">` : ''}${soldOut(p) ? '<span class="flag">Sold out</span>' : !taking('p:' + p.id).ok ? '<span class="flag">Full right now</span>' : p.sample ? '<span class="flag">Sample item</span>' : price(p) < p.price ? '<span class="flag">On sale</span>' : ''}${p.digital && !p.gift ? '<span class="flag flag-dl">Digital download</span>' : ''}</a>
  <button class="ico wish" data-act="wish" data-id="${p.id}" aria-pressed="${S.wish.includes(p.id)}" aria-label="Save ${esc(p.name)} to wishlist">${icon('heart')}</button>
  <div class="card-text"><h3><a href="#/product/${p.id}">${esc(p.name)}</a></h3>${priceTag(p)}</div>
  ${soldOut(p) ? '' : `<button class="btn btn-line btn-small" data-act="add" data-id="${p.id}" aria-label="${picky(p) ? 'Choose options for' : 'Add'} ${esc(p.name)}${picky(p) ? '' : ' to cart'}">${picky(p) ? 'Choose options' : 'Add to cart'}</button>`}</li>`;
const grid = list => `<ul class="grid">${list.map(card).join('')}</ul>`;
const crumbs = (...c) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${[['', 'Home'], ...c].map(([h, t], i, a) => `<li>${i === a.length - 1 ? `<span aria-current="page">${esc(t)}</span>` : `<a href="#/${h}">${esc(t)}</a>`}</li>`).join('')}</ol></nav>`;

/* ---------- home ---------- */
const SHOW = [['leopard-clip', 'leopard', '#F2C3BB'], ['sage-clip', 'sage', '#ACBEB2'], ['wildflower-clip', 'wildflower', '#E6DCE8'], ['sunflower-clip', 'sunflower', '#D9D2CA'], ['twins-clip', 'twins', '#C7A2A0'], ['praying-clip', 'praying', '#99A8AD']];
PAGES[''] = () => {
  const T = S.settings, d = DESIGN(), five = ['Mama', 'Gigi', 'Nana', 'Yaya', 'Mimi'], show = (S.settings.homeClips || SHOW.map(x => x[0])).filter(id => prod(id) && !prod(id).hidden).map((id, i) => SHOW.find(x => x[0] === id) || [id, '', SHOW[i % 6][2]]);
  return `<a class="star-link" href="#/wax-melt-bar"><img src="img/box-thanks.webp" alt="" width="600" height="450"><span><b>${esc(wordsFor('home', 'star').t)}</b>${esc(wordsFor('home', 'star').p)}</span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></a>
  <section class="hero"><div class="wrap hero-in"><div class="hero-text"><h1>${esc(T.headline)}</h1><p>${esc(T.intro)}</p>
      <form class="hero-form" data-form="hero"><label for="hero-name">Name on your clip</label><div><input id="hero-name" data-in="hero" maxlength="${GX.max}" value="${d.lines ? '' : esc(d.name)}" autocomplete="off" spellcheck="false"><button class="btn">Design my clip</button></div></form>
      <div class="swatches" role="group" aria-label="Pattern">${[...LIST.fronts().filter(r => r.src).map(r => r.id).slice(0, 2), 'leopard', 'cow', 'eucalyptus', 'wildflower', 'sunflower', 'gingham'].filter(k => on('fronts', k)).slice(0, 6).map(k => `<button type="button" class="sw" data-act="hero-front" data-v="${k}" aria-pressed="${d.front === k}" aria-label="${GX.fronts[k][0]}"><img src="${esc(frontPic(k))}" alt="" width="44" height="44"></button>`).join('')}</div>
      <p class="hero-more">Custom name clips are ${money(S.settings.customClip)}. You can also <a class="hero-link" href="#/shop/hair-clips">shop ready-made clips</a>.</p></div>
    <div class="hero-stage"><img class="poster" src="img/hero-clip.webp?v=635972" alt="A clear hair claw clip with a leopard front and the name Yaya in pink" width="1200" height="1000" fetchpriority="high"><div id="hero-stage" class="stage"></div></div></div></section>

  <section class="names" data-home="names"><div class="wrap names-in"><div class="names-pic">${img('img/names.webp', 'Five cowhide print claw clips that say Mama, Gigi, Nana, Yaya and Mimi')}</div><div>${homeSay('names')}<div class="name-list">${five.map(n => `<a href="${gxLink({ ...(GX.ideas.find(x => x.id === 'howdy') || GX.ideas[0]).d, name: n.toUpperCase(), claw: 'black' })}">${n}</a>`).join('')}<a href="#/graphx-it/clip">Something else</a></div></div></div></section>

  <section class="wrap sec drawn" data-home="drawing" data-part="drawing"><div class="drawn-pics"><figure>${img('img/draw-before.webp', 'A child’s pen drawing of a dog on paper', 1000, 750)}<figcaption>Her drawing</figcaption></figure><figure>${img('img/draw-after.webp', 'The same drawing as a painted wood ornament', 1000, 1000)}<figcaption>Your ornament</figcaption></figure></div><div class="drawn-text">${homeSay('drawing')}${itemTiles('draw-on', '', 6)}<div class="row"><a class="btn" href="#/graphx-it/drawing">Upload a drawing</a><a class="btn btn-line" href="#/graphx-it/scratch">Design from scratch</a></div></div></section>

  <section class="wrap sec nur-home" data-home="nursery" data-part="nursery"><div class="nur-pics">${['woodland', 'moon', 'garden'].map(k => img(`img/nursery-${k}.webp`, `${GX.nursery.themes[k].n} nursery sign`, 560, 560)).join('')}</div><div>${homeSay('nursery')}<a class="btn" href="#/graphx-it/nursery">Make a nursery sign</a></div></section>
  <section class="wrap sec" data-home="clips"><div class="sec-head">${homeSay('clips')}<a class="more" href="#/shop/hair-clips">All ${inCat('hair-clips').length} hair claw clips</a></div>
    <ul class="tray">${show.map(([id, f, c]) => { const p = prod(id); return `<li style="--c:${c}"><a href="#/product/${id}"><img ${f ? `src="img/cut-${f}.webp"` : `class="whole" src="${esc(p.img)}"`} alt="${esc(p.alt || p.name)}" width="900" height="520" loading="lazy"><span>${esc(p.name)}</span>${priceTag(p)}</a></li>`; }).join('')}</ul></section>

  <section class="wrap sec yaya" data-home="yaya"><figure>${img('img/studio.webp', 'Painted signs on rope-hung shelves')}<figcaption>The original paint studio</figcaption></figure><figure>${img('img/market.webp', 'A market board full of handmade hair clips')}<figcaption>Hair claw clips at the market</figcaption></figure><div>${homeSay('yaya')}<a class="btn" href="#/about">Read the story</a></div></section>

  <section class="wrap sec" data-home="biz" data-part="biz"><div class="sec-head">${homeSay('biz')}</div><div class="pick-two">${bizCards()}</div></section>

  <section class="wrap sec ears" data-home="ears"><div class="ears-text">${homeSay('ears')}<a class="btn" href="#/shop/earrings">Shop earrings</a></div>
    ${[['ribbon-earrings', 'ear-ribbon'], ['bow-earrings', 'ear-bow'], ['state-earrings', 'ear-florida'], ['cross-earrings', 'ear-cross']].filter(([id]) => prod(id)).map(([id, f], i) => `<a class="ears-${i}" href="#/product/${id}">${img(`img/${f}.webp`, prod(id).alt)}</a>`).join('')}</section>

  <section class="band" data-home="wax" data-part="wax-bar"><div class="wrap band-in"><div>${homeSay('wax')}<div class="row"><a class="btn" href="#/wax-melt-bar">Open the Wax Melt Bar</a><a class="btn btn-line" href="#/wax-melt-bar/box">Spell something out</a></div></div><a class="band-pic" href="#/wax-melt-bar" tabindex="-1" aria-hidden="true">${img('img/wax-band.webp', '', 1200, 900)}</a></div></section>

  <section class="wrap sec kit" data-home="kits" data-part="p:wildflower-kit"><div class="kit-a">${img('img/kit-box.webp', 'Gift box with plain wood flowers, six paints and a glass bottle')}</div><div class="kit-b">${img('img/kit-vase.webp', 'The painted wood wildflowers standing in a glass bottle')}</div><div class="kit-text">${homeSay('kits')}<p class="kit-price">${prod('wildflower-kit') ? money(price(prod('wildflower-kit'))) : ''}</p><div class="row"><a class="btn" href="#/product/wildflower-kit">See the kit</a>${prod('hanger-kit') && !prod('hanger-kit').hidden ? '<a class="btn btn-line" href="#/product/hanger-kit">See the door hanger kit</a>' : ''}</div></div></section>

  <section class="wrap sec" data-home="cats"><div class="sec-head">${homeSay('cats')}<a class="more" href="#/shop">Shop everything</a></div><ul class="cats">${S.categories.filter(c => inCat(c.id).length).map(c => `<li><a href="#/shop/${c.id}">${img(c.img || inCat(c.id)[0].img, '')}<span>${esc(c.name)}</span></a></li>`).join('')}<li><a href="#/graphx-it/nursery">${img('img/nursery-woodland.webp', '')}<span>Nursery Signs</span></a></li><li><a href="#/graphx-it/drawing">${img('img/draw-after.webp', '')}<span>From Your Drawing</span></a></li></ul></section>

  <section class="wrap sec last" data-home="blog" data-part="pg:blog"><div class="sec-head">${homeSay('blog')}<a class="more" href="#/blog">Read the blog</a></div><ul class="posts">${S.posts.slice(0, 3).map(postCard).join('')}</ul></section>`;
};

/* ---------- shop ---------- */
let sort = 'featured', filter = new Set();
const FILTERS = { personal: ['Can be personalized', p => p.personal], under: ['$10 and under', p => price(p) <= 10], stock: ['In stock', p => !soldOut(p)] };
function listing(list) {
  const f = list.filter(p => [...filter].every(k => FILTERS[k][1](p))), by = { featured: (a, b) => (b.featured || 0) - (a.featured || 0), low: (a, b) => price(a) - price(b), high: (a, b) => price(b) - price(a), name: (a, b) => a.name.localeCompare(b.name) }[sort];
  return `<div class="tools"><div class="chips" role="group" aria-label="Filters">${Object.entries(FILTERS).map(([k, [t]]) => `<button class="chip" data-act="filter" data-v="${k}" aria-pressed="${filter.has(k)}">${t}</button>`).join('')}</div><p class="small" role="status">${plural(f.length, 'item')}</p><label class="sort">Sort by <select data-in="sort">${[['featured', 'Favorites first'], ['low', 'Price, low to high'], ['high', 'Price, high to low'], ['name', 'Name']].map(([v, t]) => `<option value="${v}" ${sort === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>` + (f.length ? grid([...f].sort(by)) : `<div class="empty"><p>Nothing fits all of those filters.</p><button class="btn btn-line" data-act="clear">Clear the filters</button></div>`);
}
ACT.filter = el => { const v = el.dataset.v; filter.has(v) ? filter.delete(v) : filter.add(v); render(true); $(`[data-act="filter"][data-v="${v}"]`)?.focus(); };
ACT.clear = () => { filter.clear(); render(true); };
INPUT.sort = el => { sort = el.value; render(true); $('[data-in="sort"]').focus(); };
PAGES.shop = id => {
  const c = id && cat(id); if (id && !c) return PAGES.missing();
  const tabs = `<nav class="shop-cats" aria-label="Categories"><a href="#/shop" ${id ? '' : 'aria-current="page"'}>Everything</a>${S.categories.filter(k => inCat(k.id).length || k.id === id).map(k => `<a href="#/shop/${k.id}" ${k.id === id ? 'aria-current="page"' : ''}>${esc(k.name)}</a>`).join('')}</nav>`;
  const promo = !id || ['earrings', 'seasonal', 'other'].includes(id) ? `<a class="promo" href="#/graphx-it/drawing"><img src="img/draw-after.webp" alt="" width="560" height="420"><span><b>Turn your drawings into a masterpiece</b>Upload a child’s drawing or a loved one’s handwriting and see it in wood before you order.</span></a>` : id === 'hair-clips' ? `<a class="promo" href="#/graphx-it/clip"><img src="img/idea-nana.webp?v=635972" alt="" width="560" height="420"><span><b>Need a different name?</b>Design a custom clip with any name up to 10 letters, from ${money(S.settings.customClip)}.</span></a>` : id === 'wax-melts' ? `<a class="promo" href="#/wax-melt-bar"><img src="img/wax-band.webp" alt="" width="560" height="420"><span><b>Mix your own scents</b>Fill a box of six at the Wax Melt Bar for ${money(meltCost('six'))}.</span></a>` : id === 'laser-files' ? `<ol class="steps3"><li><b>Buy the file</b>Pay once and keep it.</li><li><b>Download it</b>Your download link comes by email.</li><li><b>Cut and paint</b>Files open in most laser software.</li></ol>` : '';
  return `<div class="wrap page">${crumbs(...(c ? [['shop', 'Shop'], ['', c.name]] : [['', 'Shop']]))}<header class="page-head"><h1>${esc(c ? c.name : 'Shop everything')}</h1><p>${esc(c ? c.blurb : 'Handmade hair claw clips, earrings, door signs and personalized gifts.')}</p></header>${tabs}${promo}${listing(id ? inCat(id) : shown())}</div>`;
};
PAGES.search = q => { q = decodeURIComponent(q || ''); return `<div class="wrap page">${crumbs(['', 'Search'])}<header class="page-head"><h1>Results for “${esc(q)}”</h1></header>${find(q).length ? listing(find(q)) : `<div class="empty"><p>Nothing matches yet. Try a shorter word, or make it yourself.</p><a class="btn" href="#/graphx-it">Open GraphX It</a></div>`}</div>`; };

/* ---------- product ---------- */
const acc = (t, h, open) => `<details class="acc" ${open ? 'open' : ''}><summary>${t}${icon('plus')}</summary><div>${h}</div></details>`;
PAGES.product = id => {
  const p = prod(id); if (!p || p.hidden) return PAGES.missing();
  const c = cat(p.cat), pics = [p.img, ...(p.more || [])], out = soldOut(p), like = inCat(p.cat).filter(x => x.id !== id).slice(0, 4), seen = S.seen.filter(x => x !== id && prod(x) && !prod(x).hidden).slice(0, 4).map(prod);
  const care = { 'hair-clips': 'Wipe with a soft dry cloth. Keep it out of water, and take it out before you swim or shower.', earrings: 'Wipe with a soft dry cloth and keep them away from water and hairspray.' }[p.cat] || (p.digital ? '' : 'Dust with a soft dry cloth. Keep painted wood out of rain and direct sun when you can.');
  return `<div class="wrap page">${crumbs(['shop', 'Shop'], ['shop/' + p.cat, c?.name || 'Shop'], ['', p.name])}<div class="prod"><div class="gallery"><button class="main-pic" data-act="zoom" aria-label="See a larger photo">${img(pics[0], p.alt || p.name, 852, 852, 1)}</button>${pics.length > 1 ? `<div class="thumbs" role="group" aria-label="Photos">${pics.map((s, i) => `<button data-act="thumb" data-v="${esc(s)}" aria-pressed="${!i}" aria-label="Photo ${i + 1}">${img(s, '', 96)}</button>`).join('')}</div>` : ''}</div>
  <div class="buy"><h1>${esc(p.name)}</h1><p class="buy-price">${priceTag(p)}</p>${paras(p.desc || (START.products.some(x => x.id === p.id) ? 'This is a sample item. The real one will get its own photos and description.' : ''))}
    <form data-form="buy" data-id="${p.id}">${p.gift ? `<fieldset class="amounts"><legend>Amount</legend>${[10, 25, 50, 75].map((v, i) => `<label><input type="radio" name="amount" value="${v}" ${i === 1 ? 'checked' : ''}><span>${money(v)}</span></label>`).join('')}</fieldset>` : ''}${askBoxes(p)}
    ${out ? '<p class="notice">Sold out right now. Save it to your wishlist, or ask us to make another.</p>' : !taking('p:' + p.id).ok ? `${orderNote('p:' + p.id).replace('You can still design one and save it.', '')}<button type="button" class="btn btn-wide" data-act="closed-note" data-k="p:${p.id}">Notify me when it’s back</button>` : `${orderNote('p:' + p.id)}<div class="buy-row">${p.digital ? '' : `<label class="qty">Quantity<select name="qty">${Array.from({ length: Math.min(10, num(p.stock)) }, (_, i) => `<option>${i + 1}</option>`).join('')}</select></label>`}<button class="btn btn-wide">Add to cart</button></div>`}</form>
    <button class="link wish-link" data-act="wish" data-id="${p.id}" aria-pressed="${S.wish.includes(p.id)}">${icon('heart')} Save to wishlist</button>
    ${!p.digital && !out && num(p.stock) < 4 ? `<p class="small">Only ${p.stock} left.</p>` : ''}
    ${p.id === 'hanger-kit' ? `<p class="buy-gx"><a href="#/graphx-it/scratch" data-act="kit-own">Want a different design? Make one in GraphX It and get it as a kit.</a></p>` : ''}
    ${p.cat === 'hair-clips' ? `<p class="buy-gx"><a href="#/graphx-it/clip">Want a different name or pattern? Design your own.</a></p>` : ''}
    <div class="accs">${p.digital ? acc('How you get it', p.gift ? '<p>By email, with a code to type in at checkout.</p>' : '<p>A download link comes by email as soon as you pay. The file is for your own projects.</p>', 1) : acc('Shipping and pickup', `<p>${mailOn() ? `${money(S.settings.shipping)} to ship, and free over ${money(S.settings.freeOver)}.` : ''}${pickOn() ? ` ${mailOn() ? 'Or pick' : 'Pick'} it up in ${esc(pickWhere())} at no charge.` : ''}</p><p><a href="#/shipping">More about shipping</a></p>`, 1)}${care ? acc('Care', `<p>${care}</p>`) : ''}${acc('Something wrong?', '<p>Send us a photo and we’ll make it right. <a href="#/returns">How returns work</a></p>')}</div></div></div>
  ${like.length ? `<section class="sec"><div class="sec-head"><h2>More ${esc((c?.name || 'like this').toLowerCase())}</h2></div>${grid(like)}</section>` : ''}${seen.length > 1 ? `<section class="sec"><div class="sec-head"><h2>You looked at these</h2></div>${grid(seen)}</section>` : ''}</div>${out ? '' : `<div class="stick"><span><b>${esc(p.name)}</b>${priceTag(p)}</span><button class="btn" data-act="buy-now">Add to cart</button></div>`}`;
};
MOUNT.product = (el, id) => { if (!taking('p:' + id).ok) $('.stick')?.remove();
  if (prod(id)) { S.seen = [id, ...S.seen.filter(x => x !== id)].slice(0, 8); save(); }
  const b = $('.buy .btn-wide'), s = $('.stick'); if (!b || !s) return;
  const io = new IntersectionObserver(([e]) => s.classList.toggle('on', !e.isIntersecting)); io.observe(b); return () => io.disconnect();
};
ACT.thumb = el => { const m = $('.main-pic img'); m.src = el.dataset.v; $$('.thumbs button').forEach(b => b.setAttribute('aria-pressed', b === el)); };
ACT.zoom = el => { const d = $('#zoom'); d.innerHTML = `<button class="ico" data-act="close" aria-label="Close photo">${icon('close')}</button><img src="${esc($('img', el).src)}" alt="${esc($('img', el).alt)}">`; d.showModal(); };
ACT['buy-now'] = () => { const f = $('[data-form="buy"]'); if (f.reportValidity()) f.requestSubmit(); };
INPUT.extra = el => { const p = prod(el.form.dataset.id); $('.buy-price').innerHTML = el.checked ? `<b>${money(price(p) + num(p.extra.price))}</b>` : priceTag(p); };
FORM.buy = f => {
  const p = prod(f.dataset.id), g = p.gift && +new FormData(f).get('amount'), more = f.extra?.checked, l = asks(p), said = l.map((q, i) => { const v = f['ask' + i].value.trim(); return v && (l.length > 1 ? `${q.n.replace(/\s*\(optional\)/i, '')}: ${v}` : v); }).filter(Boolean);
  if (addLine({ id: p.id, qty: +(f.qty?.value || 1), note: [...said, ...(more ? [p.extra.name] : [])].join(', '), price: g || price(p) + (more ? num(p.extra.price) : 0) })) { f.reset(); openCart(); }
};

/* ---------- wishlist, account, checkout ---------- */
PAGES.wishlist = () => { const w = S.wish.map(prod).filter(p => p && !p.hidden); return `<div class="wrap page">${crumbs(['', 'Wishlist'])}<header class="page-head"><h1>Your wishlist</h1></header>${w.length ? grid(w) : `<div class="empty"><p>Tap the heart on any item to save it here.</p><a class="btn" href="#/shop">Start looking</a></div>`}</div>`; };
PAGES.account = () => {
  const mine = S.designs.length ? `<ul class="saved">${S.designs.map(x => `<li>${x.board ? `<button data-act="bd-open" data-id="${x.id}"><img src="${x.img}" alt="" width="280" height="210"><span>Custom ${esc(GX.blanks[x.board.blank].n.toLowerCase())}</span></button>` : `<a href="${gxLink(x.d)}"><img src="${x.img}" alt="" width="280" height="210"><span>${esc(x.d.name || 'No name')}</span></a>`}<button class="link small" data-act="gx-forget" data-id="${x.id}">Remove</button></li>`).join('')}</ul>` : '<p>Designs you save in GraphX It show up here. <a href="#/graphx-it/clip">Make one</a></p>';
  return `<div class="wrap page narrow">${crumbs(['', 'Your account'])}<header class="page-head"><h1>${S.account ? `Hi, ${esc(S.account)}` : 'Your account'}</h1></header>
  ${S.account ? '' : `<form class="panel" data-form="signin"><p>In this preview, a first name is all you need. The real site will use a secure sign-in.</p><label class="field">First name<input name="first" autocomplete="given-name" required maxlength="30"></label><button class="btn">Sign in</button></form>`}
  <section class="panel"><h2>Orders</h2>${S.orders.length ? `<ul class="olist">${S.orders.map(o => `<li><b>Order ${o.no}</b><span>${o.items.map(i => `${i.qty} × ${esc(i.name)}`).join(', ')}</span><span>${money(o.total)}</span><span>${o.done ? { ship: 'Sent', pickup: 'Picked up' }[o.how] || 'Ready' : o.stage === 'ready' && o.how === 'pickup' ? 'Ready to pick up' : 'Being made'}</span></li>`).join('')}</ul>` : '<p>Nothing ordered yet.</p>'}</section>
  <section class="panel"><h2>Saved designs</h2>${mine}</section>${S.account ? '<button class="link" data-act="signout">Sign out</button>' : ''}</div>`;
};
FORM.signin = f => { S.account = f.first.value.trim(); save(); render(true); };
ACT.signout = () => { S.account = ''; save(); render(true); };
/* the note about colors, on design tools, product pages and checkout */
const COLOR_NOTE = 'Colors may look a little different in person, since every screen shows them differently. If anything comes up with your order, I’ll contact you.';
const colorNote = () => { const t = S.settings.colorNote ?? COLOR_NOTE; return t ? `<p class="color-note">${esc(t)}</p>` : ''; };
/* on a phone the order folds up at the top of checkout, with the total showing */
const summary = open => `<button type="button" class="sum-top" data-act="sum" aria-expanded="${!!open}"><span><b>Your order</b>${plural(S.cart.reduce((n, l) => n + l.qty, 0), 'item')}</span><strong>${money(totals().total)}</strong>${icon('fold')}</button><div class="sum-in"><h2>Your order</h2><ul class="lines">${S.cart.map(lineView).join('')}</ul>${codeForm()}${sums()}</div>`;
ACT.sum = el => el.setAttribute('aria-expanded', $('#summary').classList.toggle('open'));
PAGES.checkout = () => {
  if (!S.cart.length) return `<div class="wrap page">${crumbs(['', 'Checkout'])}<div class="empty"><h1>Your cart is empty</h1><a class="btn" href="#/shop">Find something</a></div></div>`;
  const T = S.settings, ships = shipsOut(); S.ship = shipHow();
  return `<div class="wrap page">${crumbs(['', 'Checkout'])}<header class="page-head"><h1>Check out</h1></header><div class="check"><form data-form="order"><p class="notice">Preview only. Nothing is charged or sent. What you type only stays in this browser. <button type="button" class="link" data-act="sample">Fill in sample details</button></p>
    <fieldset class="panel"><legend>1. Who is it from?</legend><label class="field">Full name<input name="name" autocomplete="off" required></label><label class="field">Email, for the receipt<input name="email" type="email" autocomplete="off" required></label><label class="agree"><input type="checkbox" name="news"><span>Email me about new things and sales. I can stop any time.</span></label></fieldset>
    ${ships ? `<fieldset class="panel"><legend>2. How should it get there?</legend><div class="choice">${[['ship', 'Ship it', `${totals().sub - totals().off >= T.freeOver ? 'Free' : money(T.shipping)}, by USPS`], ['pickup', 'Pick it up', `Free, in ${esc(pickWhere())}`]].filter(([v]) => v === 'ship' ? mailOn() : pickOn()).map(([v, t, s]) => `<label><input type="radio" name="ship" value="${v}" data-in="ship" ${S.ship === v ? 'checked' : ''}><span><b>${t}</b>${s}</span></label>`).join('')}</div>${orderBy() ? `<p class="small">${esc(orderBySay())}</p>` : ''}<div id="addr" ${S.ship === 'pickup' ? 'hidden' : ''}><label class="field">Street address<input name="street" autocomplete="off" ${S.ship === 'pickup' ? 'disabled' : ''} required></label><div class="three"><label class="field">City<input name="city" autocomplete="off" ${S.ship === 'pickup' ? 'disabled' : ''} required></label><label class="field">State<input name="state" autocomplete="off" maxlength="2" ${S.ship === 'pickup' ? 'disabled' : ''} required></label><label class="field">ZIP<input name="zip" inputmode="numeric" autocomplete="off" pattern="[0-9]{5}" title="Five numbers" ${S.ship === 'pickup' ? 'disabled' : ''} required></label></div></div></fieldset>` : ''}
    <fieldset class="panel"><legend>${ships ? 3 : 2}. ${ships ? 'A note for the box' : 'A note with your order'}</legend><label class="field">Gift note or special instructions (optional)<textarea name="note" rows="2" maxlength="200"></textarea></label></fieldset>
    <fieldset class="panel"><legend>${ships ? 4 : 3}. Payment</legend><p class="pay">Card, Apple Pay and Google Pay appear here on the real shop, handled by the store platform so card numbers never touch this site.${totals().total ? '' : ' This order is free, so there’s nothing to pay.'}</p></fieldset>
    ${colorNote()}<p class="due"><span>Total</span><b id="due">${money(totals().total)}</b></p><button class="btn btn-wide">Place a practice order</button></form><aside class="panel" id="summary">${summary()}</aside></div></div>`;
};
/* typing on a phone: the picture shrinks and sits right above the box, so both show over the keyboard */
{ let off; const box = e => PHONE.matches && matchMedia('(pointer:coarse)').matches && e.target.matches?.('.tool-side :is(input:not([type=checkbox],[type=radio],[type=range],[type=file],[type=color]),textarea)') && $('.tool-stage');
  addEventListener('focusin', e => { const st = box(e); if (!st) return; clearTimeout(off); document.body.classList.add('typing'); const near = () => { if (document.activeElement !== e.target) return; const gap = e.target.getBoundingClientRect().top - st.getBoundingClientRect().bottom; if (gap < 34 || gap > 90) scrollBy({ top: gap - 44, behavior: 'instant' }); }; setTimeout(near, 320); setTimeout(near, 400); });
  addEventListener('focusout', () => { clearTimeout(off); off = setTimeout(() => document.body.classList.remove('typing'), 280); }); }
INPUT.ship = el => { S.ship = el.value; const off = S.ship === 'pickup'; $('#addr').hidden = off; $$('#addr input').forEach(i => i.disabled = off); cartChanged(); };
ACT.sample = () => { const f = $('[data-form="order"]'); Object.entries({ name: 'Sample Customer', email: 'sample@example.com', street: '123 Sample Street', city: 'Macclenny', state: 'FL', zip: '32063' }).forEach(([k, v]) => f[k] && (f[k].value = v)); };
function placeOrder(items, total, how, note, who) {
  const o = { no: Math.max(1000, ...S.orders.map(x => x.no)) + 1, at: Date.now(), items, total, how, note, who, done: false }; S.orders.unshift(o); if (who) clawsOut(o); return o;
}
FORM.order = f => {
  const t = totals(); S.cart.forEach(l => { const p = prod(l.id); if (p && !p.digital) p.stock = Math.max(0, num(p.stock) - l.qty); });
  const o = placeOrder(S.cart.map(l => ({ name: lineName(l), qty: l.qty, note: l.note || '', img: lineImg(l), id: l.custom ? '' : l.id, clip: l.custom?.clip, wax: l.custom?.wax, board: l.custom?.board, logo: l.custom?.logo, pay: l.custom?.pay })), t.total, shipsOut() ? S.ship : 'email', f.note.value.trim(), { name: f.elements.name.value.trim(), email: f.elements.email.value.trim(), street: f.elements.street?.disabled ? '' : f.elements.street?.value.trim() || '', place: f.elements.street && !f.elements.street.disabled ? `${f.elements.city.value.trim()}, ${f.elements.state.value.trim().toUpperCase()} ${f.elements.zip.value.trim()}` : '' });
  if (t.code) { o.code = t.code.code; if (t.code.type !== 'gift') t.code.used = num(t.code.used) + 1; }
  S.cart = []; S.code = ''; save(); go('thanks/' + o.no);
};
PAGES.thanks = no => `<div class="wrap page narrow center-text"><div class="empty"><h1>Thank you!</h1><p>Practice order ${esc(no)} is in. On the real shop a receipt would be on its way, and the order would be waiting on the dashboard.</p><div class="row"><a class="btn" href="#/owner/orders">See it on the dashboard</a><a class="btn btn-line" href="#/shop">Keep shopping</a></div></div></div>`;
PAGES.missing = () => `<div class="wrap page"><div class="empty"><h1>That page isn’t here</h1><p>It may have sold out or moved.</p><a class="btn" href="#/shop">Go to the shop</a></div></div>`;

/* ---------- routing ---------- */
let ROUTE = { page: null, arg: '' }, cleanup = null;
const parse = () => { const [page = '', ...rest] = location.hash.replace(/^#\/?/, '').split('/'); return { page: page === 'vlog' ? 'blog' : page, arg: rest.join('/') }; };
function render(keep) {
  const was = ROUTE, y = scrollY; ROUTE = parse(); cleanup?.(); cleanup = null;
  const { page, arg } = ROUTE, make = PAGES[page] || PAGES.missing, main = $('#main');
  document.body.classList.toggle('is-owner', page === 'owner'); document.body.classList.toggle('is-gift', page === 'gift'); document.body.dataset.page = page || 'home';
  syncItems(); main.innerHTML = make(arg); header(); openBar(); if (page !== 'owner') footer();
  $('#preview').innerHTML = topLine() && page !== 'owner' ? esc(topLine()) : `This is a preview. <span class="long">Nothing can be bought yet.</span> ${page === 'owner' ? '' : '<a href="#/owner">Try the owner dashboard</a>'}`;
  const seo = seoFor(page, decodeURIComponent(ROUTE.arg || '')); document.title = seo.title || `${$('h1', main)?.textContent || 'Shop'} | Heavenly GraphX`; $('meta[name=description]').content = seo.say || SEO[''].say;
  if (keep) scrollTo({ top: y, behavior: 'instant' }); else { scrollTo({ top: 0, behavior: 'instant' }); if (was.page !== null) main.focus({ preventScroll: true }); if (page === 'shop') $('.shop-cats [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' }); }
  cleanup = MOUNT[page]?.(main, arg) || null; sweepParts(); if (typeof helpBtn === 'function') helpBtn();
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (el) { const f = ACT[el.dataset.act]; f?.(el, e); }
  if (e.target.matches('dialog[open]')) e.target.close();
});
document.addEventListener('input', e => { const f = e.target.dataset?.in; if (f && !e.target.matches('select,[type=radio],[type=checkbox],[type=file]')) INPUT[f]?.(e.target); });
document.addEventListener('change', e => { const f = e.target.dataset?.in; if (f && e.target.matches('select,[type=radio],[type=checkbox],[type=file]')) INPUT[f]?.(e.target); });
document.addEventListener('submit', e => { const f = e.target.dataset?.form; if (f) { e.preventDefault(); FORM[f]?.(e.target, e); } });
document.addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input,textarea,select,dialog')) { e.preventDefault(); ACT.search(); } });
