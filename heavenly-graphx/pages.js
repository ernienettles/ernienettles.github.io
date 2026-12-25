'use strict';
/* The gift page, blog, about, contact and store pages. */

/* ---------- a present to unwrap ---------- */
const GIFT = { name: 'Mom', font: 'brush', front: 'wildflower', color: 'white', back: 'walnut', claw: 'sage', extra: 'none' };
/* once it is open, the clip shows off for a moment and then settles back on Mom */
const GIFT_SHOW = [{ name: 'Yaya', font: 'brush', front: 'leopard', color: 'pink', back: 'walnut', claw: 'blush', extra: 'none' }, { name: 'Mama', font: 'brush', front: 'gingham', color: 'white', back: 'walnut', claw: 'sage', extra: 'none' }, GIFT];
const bulbs = Array.from({ length: 13 }, (_, i) => `<i style="--i:${i};--c:${['#F7C9A8', '#F2C3BB', '#CFE3D4', '#F6DE9B'][i % 4]}"></i>`).join('');
PAGES.gift = () => `<section class="gift"><h1 class="sr">A present for you</h1><div class="lights" aria-hidden="true">${bulbs}</div><canvas class="snow" aria-hidden="true"></canvas>
  <div class="present-wrap"><p class="p-top">For the best mom ever</p><button class="present" data-act="unwrap" aria-label="Open your present"><span class="p-rays"></span><span class="p-glow"></span><span class="p-lid"><i class="p-bow"></i></span><span class="p-box"></span><span class="p-tag">To: Mom<br>From: Ernie</span></button><p class="p-hint" role="status">Tap to open</p></div>
  <div class="gift-in" hidden><div class="gift-stage stage-wrap"><div id="gift-stage" class="stage" role="img" aria-label="A hair clip that says Mom. Drag to turn it."></div><p class="gift-tip">You can spin it</p></div>
    <div class="gift-note"><h2>Merry Christmas Mom</h2><p>You already knew about the website, but I added something you didn’t know about. It has its own design tools, and they were made just for you, so nobody else has them.</p><p>You can type in any name, see how the clip will look, and download the file for your laser. Your customers can even upload a drawing and order it on an ornament or a sign. Go play with it and tell me what you think!</p><p class="sign">Love, Ernie</p>
      <div class="gift-go"><a class="btn" href="#/graphx-it">Make your first clip</a><a class="btn btn-line" href="#/graphx-it/drawing">Try it with a drawing</a><a class="btn btn-line" href="#/wax-melt-bar">Make some wax melts</a><a class="btn btn-line" href="#/">See your website</a><a class="btn btn-line" href="#/owner">Run your shop</a></div></div></div></section>`;
let giftApi = null, giftEngine = null, sky = null;
/* snow and confetti share one small canvas, so even an old phone keeps up */
function giftSky() {
  const c = $('.snow'), x = c.getContext('2d'); let w = 0, h = 0, raf = 0, last = 0, bits = []; const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; }; size(); addEventListener('resize', size);
  const flakes = Array.from({ length: innerWidth < 700 ? 38 : 80 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.4, v: 16 + Math.random() * 30, p: Math.random() * 6 }));
  const frame = t => {
    raf = requestAnimationFrame(frame); const dt = Math.min(.05, (t - last) / 1000); last = t; x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(255,252,246,.75)'; x.beginPath();
    for (const f of flakes) { f.y += f.v * dt; f.x += Math.sin(t / 1400 + f.p) * 9 * dt; if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; } x.moveTo(f.x + f.r, f.y); x.arc(f.x, f.y, f.r, 0, 7); } x.fill();
    bits = bits.filter(b => b.y < h + 20 && b.life > 0); for (const b of bits) { b.vx *= 1 - 1.6 * dt; b.vy = b.vy * (1 - 1.6 * dt) + 520 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.s * dt; b.life -= dt; x.save(); x.translate(b.x, b.y); x.rotate(b.a); x.scale(1, Math.cos(b.a * 1.7)); x.globalAlpha = Math.min(1, b.life); x.fillStyle = b.c; if (b.heart) { x.font = '22px serif'; x.fillText('♥', -8, 8); } else x.fillRect(-5, -3.5, 10, 7); x.restore(); }
  };
  raf = requestAnimationFrame(frame);
  return { burst(px, py, n, push = 1) { const C = ['#F2C3BB', '#F6DE9B', '#E9B949', '#ACBEB2', '#FFFDFB', '#E58AA6']; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.5, v = (300 + Math.random() * 900) * push; bits.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: Math.random() * 6, s: (Math.random() - .5) * 12, life: 2.2 + Math.random() * 1.8, c: C[i % 6], heart: i % 9 === 0 }); } }, stop() { cancelAnimationFrame(raf); removeEventListener('resize', size); } };
}
MOUNT.gift = () => { giftEngine = load3d().catch(() => null); sky = calm() ? null : giftSky(); return () => { sky?.stop(); sky = null; giftApi?.dispose(); giftApi = null; }; };
/* three taps: a wiggle, a bigger wiggle with light coming out, then the lid flies off */
ACT.unwrap = async el => {
  if (el.classList.contains('open')) return; const n = calm() ? 3 : +(el.dataset.taps || 0) + 1, r = el.getBoundingClientRect(); el.dataset.taps = n;
  if (n < 3) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); sound(n === 1 ? 'click' : 'snap'); navigator.vibrate?.(n * 25); sky?.burst(r.left + r.width / 2, r.top + r.height * .3, n * 9, .45); $('.p-hint').textContent = n === 1 ? 'Tap it again!' : 'One more!'; return; }
  el.classList.add('open'); $('.gift').classList.add('opened'); $('.p-hint').textContent = ''; S.maker = true; save(); sound('snap'); sound('carol'); navigator.vibrate?.([30, 40, 90]); const px = r.left + r.width / 2, py = r.top + r.height * .3; sky?.burst(px, py, innerWidth < 700 ? 90 : 150);
  const [m] = await Promise.all([giftEngine, new Promise(q => setTimeout(q, calm() ? 50 : 1500))]); if (ROUTE.page !== 'gift') return;
  $('.present-wrap').hidden = true; const inn = $('.gift-in'); inn.hidden = false; scrollTo(0, 0); const box = $('#gift-stage'), wrap = box.parentElement; $('.gift-note h2').tabIndex = -1; $('.gift-note h2').focus({ preventScroll: true });
  try {
    giftApi = m.createStudio(box, { fonts: m.fonts, options: { ...GX, stage: '#24392F', shade: 0 }, design: GIFT }); await giftApi.ready; if (!giftApi) return; wrap.classList.add('ready'); if (calm()) return;
    const b = box.getBoundingClientRect(); sky?.burst(b.left + b.width / 2, b.top + b.height * .6, 40, .7); let held = false; box.addEventListener('gx-drag', () => { held = true; }, { once: true }); giftApi.spin('sway'); giftApi.twirl(GIFT);
    GIFT_SHOW.forEach((d, i) => setTimeout(() => { if (!giftApi || held) return; giftApi.twirl({ ...d }); sound('sprinkle'); }, 4600 + i * 3400)); setTimeout(() => { if (giftApi && !held) giftApi.view('angle'); }, 15500);
  } catch (e) { console.error(e); box.innerHTML = '<img src="img/names.webp" alt="">'; wrap.classList.add('ready'); }
};

/* ---------- blog ---------- */
const when = p => p.approx ? p.date.slice(0, 4) : new Date(p.date + 'T12:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const mins = p => Math.max(1, Math.round(p.body.split(/\s+/).length / 200));
const postCard = p => `<li class="post"><a href="#/blog/${p.id}">${img(p.img || 'img/market.webp', p.alt || '')}<h3>${esc(p.title)}</h3></a><p>${esc(p.blurb || '')}</p></li>`;
/* the little bit of formatting the post editor offers: headings, lists, photos and *italics* */
const inline = t => esc(t).replace(/\*([^*]+)\*/g, '<em>$1</em>');
const story = t => String(t || '').split(/\n{2,}/).map(b => {
  const pic = b.match(/^!\[(.*)\]\((.+)\)$/); if (pic) return `<figure>${img(pic[2], pic[1])}${pic[1] ? `<figcaption>${esc(pic[1])}</figcaption>` : ''}</figure>`;
  if (b.startsWith('## ')) return `<h2>${inline(b.slice(3))}</h2>`;
  if (/^- /.test(b)) return `<ul>${b.split('\n').map(l => `<li>${inline(l.replace(/^- /, ''))}</li>`).join('')}</ul>`;
  return `<p>${inline(b).replace(/\n/g, '<br>')}</p>`;
}).join('');
const video = v => `<li><button data-act="play" data-url="${esc(v.url)}">${img(v.img, '')}<span class="play">${icon('play')}</span><b>${esc(v.title)}</b></button></li>`;
PAGES.blog = id => {
  if (id) {
    const p = S.posts.find(x => x.id === id); if (!p) return PAGES.missing(); const s = p.shop && prod(p.shop), more = S.posts.filter(x => x.id !== id).slice(0, 3);
    return `<article class="wrap page article">${crumbs(['blog', 'Blog'], ['', p.title])}<header><h1>${esc(p.title)}</h1><p class="small">${when(p)}. ${plural(mins(p), 'minute')} to read.</p></header><div class="lead">${img(p.img || 'img/market.webp', p.alt || '', 852, 852, 1)}</div><div class="prose">${story(p.body)}${p.video ? `<ul class="videos one">${video({ title: 'Watch the video', img: p.img, url: p.video })}</ul>` : ''}${s && !s.hidden ? `<a class="shop-this" href="#/product/${s.id}"><img src="${esc(s.img)}" alt="" width="110" height="110"><span><b>${esc(s.name)}</b>${money(price(s))}</span></a>` : ''}</div></article><section class="wrap sec last"><div class="sec-head"><h2>Keep reading</h2><a class="more" href="#/blog">All posts</a></div><ul class="posts">${more.map(postCard).join('')}</ul></section>`;
  }
  const [a, ...rest] = S.posts;
  return `<div class="wrap page">${crumbs(['', 'Blog'])}<header class="page-head"><h1>From the blog</h1><p>What I’ve been making and where I’ll be selling it.</p></header>${a ? `<a class="post-lead" href="#/blog/${a.id}">${img(a.img, a.alt || '', 852, 852, 1)}<div><h2>${esc(a.title)}</h2><p>${esc(a.blurb || '')}</p><span class="more">Read it</span></div></a>` : ''}<ul class="posts">${rest.map(postCard).join('')}</ul><section class="sec"><div class="sec-head"><h2>Watch her work</h2><a class="more" href="https://www.facebook.com/heavenlygraphx/reels" target="_blank" rel="noopener">More on Facebook</a></div><ul class="videos">${S.videos.map(video).join('')}</ul></section></div>`;
};
ACT.play = el => { const u = el.dataset.url, li = el.closest('li'); li.innerHTML = `<iframe title="${esc($('b', el).textContent)}" src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(u)}&show_text=false&width=320&height=560" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen scrolling="no"></iframe><a class="small" href="${esc(u)}" target="_blank" rel="noopener">Not playing? Watch it on Facebook</a>`; $('iframe', li).focus(); };

/* ---------- about and contact ---------- */
PAGES.about = () => `<div class="wrap page about">${crumbs(['', 'About Me'])}<div class="about-top"><div><h1>Made by Yaya, in Macclenny</h1>${paras(S.settings.about)}<a class="btn" href="#/shop">Shop her work</a></div><div class="about-pic">${img('img/market.webp', 'A market board full of handmade hair clips', 852, 852, 1)}</div></div>
  <section class="sec then"><figure>${img('img/studio.webp', 'Painted signs on rope-hung shelves')}<figcaption>The old paint studio, with the shelves her husband built.</figcaption></figure><figure>${img('img/ear-all.webp', 'Hand-painted earrings on heart shaped cards')}<figcaption>Some of her hand-painted earrings.</figcaption></figure></section>
  <section class="sec about-gx"><h2>Made just for this shop</h2><p>GraphX It and the Wax Melt Bar were built for Heavenly GraphX, so you won’t find them on any other site. Use them to see what your clip or wax melts will look like before you order.</p><div class="row"><a class="btn" href="#/graphx-it">Try GraphX It</a><a class="btn btn-line" href="#/wax-melt-bar">Try the Wax Melt Bar</a></div></section></div>`;
PAGES.contact = () => `<div class="wrap page contact">${crumbs(['', 'Contact'])}<div class="two"><div><h1>Contact me</h1><p>If you want a name that isn’t in the shop, a sign for your business, or tags for a whole class, send me a message and I’ll get back to you.</p><p>You can also find the shop on <a href="https://www.facebook.com/heavenlygraphx" target="_blank" rel="noopener">Facebook</a>.</p><div class="contact-pic">${img('img/signs-table.webp', 'Painted signs with bows on a table')}</div></div>
  <form class="panel" data-form="contact"><label class="field">Your name<input name="n" autocomplete="name" required></label><label class="field">Email<input name="e" type="email" autocomplete="email" required></label><label class="field">What is it about?<select name="t"><option>A custom order</option><option>An order I placed</option><option>A paint party</option><option>A sign for my business</option><option>Something else</option></select></label><label class="field">Message<textarea name="m" rows="5" required></textarea></label><button class="btn">Send message</button></form></div></div>`;
FORM.contact = f => { f.innerHTML = '<h2 tabindex="-1">Got it</h2><p>This is a preview, so nothing was sent. On the real shop your message goes straight to her inbox.</p>'; $('h2', f).focus(); };

/* ---------- store pages ---------- */
const paper = (title, body) => `<div class="wrap page narrow">${crumbs(['', title])}<header class="page-head"><h1>${title}</h1></header><p class="notice">Draft wording for the owner to read and approve.</p><div class="prose">${body}</div></div>`;
PAGES.faq = () => paper('Questions and answers', [
  ['How long does an order take?', 'Ready-made pieces go out within a few days. Anything with a name on it is made after you order, so give it about a week before it ships.'],
  ['Will my clip look exactly like the picture in GraphX It?', 'It will be very close. We use the same colors, lettering and layout you picked, but every clip is painted by hand, so there will be small differences.'],
  ['Can I get a name that isn’t in the shop?', 'Yes. Design it in <a href="#/graphx-it">GraphX It</a>, or <a href="#/contact">send a message</a> if you want something it can’t do.'],
  ['Do the clips hold thick hair?', 'The claws are the large size, about as wide as your palm. They hold most hair half up, and medium hair all the way up.'],
  ['Can I pick up my order?', 'Yes, in Macclenny, at no charge. Choose pickup at checkout and we’ll set a time.'],
  ['Do you make signs for businesses?', 'Yes. Counter signs, menu QR blocks, welcome gifts and more. <a href="#/contact">Tell us what you need</a>.'],
  ['How do gift cards work?', 'The code comes by email. Type it in at checkout and it comes off the total.']
].map(([q, a], i) => acc(q, `<p>${a}</p>`, !i)).join(''));
PAGES.shipping = () => paper('Shipping and pickup', `<h2>Shipping</h2><p>Shipping is ${money(S.settings.shipping)}, and free on orders over ${money(S.settings.freeOver)}. We ship by USPS inside the United States, and you get a tracking number by email.</p><h2>Pickup</h2><p>Pick up in Macclenny, Florida for free. Choose it at checkout and we’ll message you to set a time.</p><h2>Downloads</h2><p>Laser files and gift cards come by email. Nothing gets mailed.</p>`);
PAGES.returns = () => paper('Returns', '<h2>If it arrives broken</h2><p>Send a photo within 7 days and we’ll fix it, replace it or refund it.</p><h2>If you changed your mind</h2><p>Ready-made pieces can come back within 14 days if they haven’t been worn. You cover the return postage.</p><h2>Personalized pieces</h2><p>Anything made with a name can’t be returned unless we made a mistake, so check the spelling before you order. Downloads can’t be returned.</p>');
PAGES.care = () => paper('Care', '<h2>Hair clips</h2><p>The fronts are real wood and paint. Keep them dry, take them out before you swim, and don’t leave them on a hot dashboard.</p><h2>Earrings</h2><p>Put them on after your hairspray and perfume. Wipe them with a dry cloth.</p><h2>Signs and noodle boards</h2><p>Dust with a dry cloth. Hang signs on a covered porch, out of the rain. Always take a noodle board off before you turn on the stove.</p><h2>Candles and wax melts</h2><p>Trim the wick to a quarter inch. Don’t leave a candle or a warmer on when nobody is around.</p>');
PAGES.privacy = () => paper('Privacy', '<h2>In this preview</h2><p>Everything stays in your own browser. Your cart, wishlist, designs and any picture you add are never sent anywhere. Facebook videos only load if you press play, and then Facebook’s own rules apply.</p><h2>On the real shop</h2><p>We’ll keep your name, address and email so we can send your order. Card details go straight to the payment company and are never seen or stored by us. We don’t sell your information.</p>');
