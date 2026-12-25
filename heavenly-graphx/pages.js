'use strict';
/* The gift page, blog, about, contact and store pages. */

/* ---------- a present to unwrap ---------- */
const GIFT = { name: 'Mom', font: 'brush', front: 'wildflower', color: 'white', back: 'walnut', claw: 'sage', extra: 'none' };
PAGES.gift = () => `<section class="gift"><h1 class="sr">A present for you</h1>
  <button class="present" data-act="unwrap" aria-label="Open your present"><span class="p-lid"><i class="p-bow"></i></span><span class="p-box"></span><span class="p-tag">To: Mom<br>From: Ernie</span><span class="p-hint">Tap to open</span></button>
  <div class="gift-in" hidden><div class="gift-stage stage-wrap"><div id="gift-stage" class="stage" role="img" aria-label="A hair clip that says Mom. Drag to turn it."></div></div>
    <div class="gift-note"><h2>Merry Christmas, Mom.</h2><p>This is your new shop. There’s a workbench in it that nobody else has, because it was built just for you.</p><p>Type any name and you can see the clip before you cut it. When you like it, it hands you the file for your laser.</p><p class="sign">Love, Ernie</p>
      <div class="gift-go"><a class="btn" href="#/graphx-it">Make your first clip</a><a class="btn btn-line" href="#/graphx-it/drawing">Turn a drawing into wood</a><a class="btn btn-line" href="#/wax-melt-bar">Pour some wax melts</a><a class="btn btn-line" href="#/">See your shop</a><a class="btn btn-line" href="#/owner">Run your shop</a></div></div></div></section>`;
let giftApi = null, giftEngine = null;
MOUNT.gift = () => { giftEngine = load3d().catch(() => null); return () => { giftApi?.dispose(); giftApi = null; }; };
ACT.unwrap = async el => {
  if (el.classList.contains('open')) return; el.classList.add('open'); S.maker = true; save(); sound('snap');
  if (!calm()) { const c = ['#F2C3BB', '#ACBEB2', '#C7A2A0', '#99A8AD', '#EDB52B', '#FFFDFB']; for (let i = 0; i < 46; i++) { const b = document.createElement('i'); b.className = 'bit'; const a = Math.random() * Math.PI, r = 160 + Math.random() * 320; b.style.cssText = `--x:${Math.cos(a) * r}px;--y:${-Math.sin(a) * r}px;--r:${Math.random() * 900}deg;--d:${Math.random() * .15}s;background:${c[i % 6]}`; el.append(b); } }
  const [m] = await Promise.all([giftEngine, new Promise(r => setTimeout(r, calm() ? 50 : 1150))]); if (ROUTE.page !== 'gift') return;
  el.hidden = true; const inn = $('.gift-in'); inn.hidden = false; const box = $('#gift-stage'), wrap = box.parentElement; $('.gift-note h2').tabIndex = -1; $('.gift-note h2').focus({ preventScroll: true });
  try { giftApi = m.createStudio(box, { fonts: m.fonts, options: { ...GX, stage: '#EEF2EC' }, design: GIFT }); await giftApi.ready; wrap.classList.add('ready'); if (!calm()) { giftApi.spin(true); setTimeout(() => giftApi?.spinning && giftApi.view('angle'), 10500); } } catch { box.innerHTML = '<img src="img/names.webp" alt="">'; wrap.classList.add('ready'); }
  sound('sprinkle');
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
  return `<div class="wrap page">${crumbs(['', 'Blog'])}<header class="page-head"><h1>From the workbench</h1><p>What I’m making, where I’m selling it, and how it’s done.</p></header>${a ? `<a class="post-lead" href="#/blog/${a.id}">${img(a.img, a.alt || '', 852, 852, 1)}<div><h2>${esc(a.title)}</h2><p>${esc(a.blurb || '')}</p><span class="more">Read it</span></div></a>` : ''}<ul class="posts">${rest.map(postCard).join('')}</ul><section class="sec"><div class="sec-head"><h2>Watch her work</h2><a class="more" href="https://www.facebook.com/heavenlygraphx/reels" target="_blank" rel="noopener">More on Facebook</a></div><ul class="videos">${S.videos.map(video).join('')}</ul></section></div>`;
};
ACT.play = el => { const u = el.dataset.url, li = el.closest('li'); li.innerHTML = `<iframe title="${esc($('b', el).textContent)}" src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(u)}&show_text=false&width=320&height=560" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen scrolling="no"></iframe><a class="small" href="${esc(u)}" target="_blank" rel="noopener">Not playing? Watch it on Facebook</a>`; $('iframe', li).focus(); };

/* ---------- about and contact ---------- */
PAGES.about = () => `<div class="wrap page about">${crumbs(['', 'About Me'])}<div class="about-top"><div><h1>Made by Yaya, in Macclenny</h1>${paras(S.settings.about)}<a class="btn" href="#/shop">Shop her work</a></div><div class="about-pic">${img('img/market.webp', 'A market board full of handmade hair clips', 852, 852, 1)}</div></div>
  <section class="sec then"><figure>${img('img/studio.webp', 'Painted signs on rope-hung shelves')}<figcaption>Then: the old paint studio, with shelves her husband built.</figcaption></figure><figure>${img('img/ear-all.webp', 'Hand-painted earrings on heart shaped cards')}<figcaption>Now: laser cut, still painted by hand.</figcaption></figure></section>
  <section class="sec about-gx"><h2>Even the website is handmade</h2><p>GraphX It and the Wax Melt Bar weren’t bought off a shelf. They were built from scratch for this one shop, so you can see your clip or your wax melts before she makes them.</p><div class="row"><a class="btn" href="#/graphx-it">Try GraphX It</a><a class="btn btn-line" href="#/wax-melt-bar">Try the Wax Melt Bar</a></div></section></div>`;
PAGES.contact = () => `<div class="wrap page contact">${crumbs(['', 'Contact'])}<div class="two"><div><h1>Ask for something</h1><p>Need a name that isn’t in the shop, a sign for your business, or a pile of tags for a class? Write it down here.</p><p>You can also find the shop on <a href="https://www.facebook.com/heavenlygraphx" target="_blank" rel="noopener">Facebook</a>.</p><div class="contact-pic">${img('img/signs-table.webp', 'Painted signs with bows on a table')}</div></div>
  <form class="panel" data-form="contact"><label class="field">Your name<input name="n" autocomplete="name" required></label><label class="field">Email<input name="e" type="email" autocomplete="email" required></label><label class="field">What is it about?<select name="t"><option>A custom order</option><option>An order I placed</option><option>A paint party</option><option>A sign for my business</option><option>Something else</option></select></label><label class="field">Message<textarea name="m" rows="5" required></textarea></label><button class="btn">Send message</button></form></div></div>`;
FORM.contact = f => { f.innerHTML = '<h2 tabindex="-1">Got it</h2><p>This is a preview, so nothing was sent. On the real shop your message goes straight to her inbox.</p>'; $('h2', f).focus(); };

/* ---------- store pages ---------- */
const paper = (title, body) => `<div class="wrap page narrow">${crumbs(['', title])}<header class="page-head"><h1>${title}</h1></header><p class="notice">Draft wording for the owner to read and approve.</p><div class="prose">${body}</div></div>`;
PAGES.faq = () => paper('Questions and answers', [
  ['How long does an order take?', 'Ready-made pieces go out within a few days. Anything with a name on it is made after you order, so give it about a week before it ships.'],
  ['Will my clip look exactly like the picture in GraphX It?', 'Very close. The colors, lettering and layout are what we work from. Paint and wood grain are never the same twice, so expect small differences.'],
  ['Can I get a name that isn’t in the shop?', 'Yes. Design it in <a href="#/graphx-it">GraphX It</a>, or <a href="#/contact">send a message</a> if you want something it can’t do.'],
  ['Do the clips hold thick hair?', 'The claws are the large size, about as wide as your palm. They hold most hair half up, and medium hair all the way up.'],
  ['Can I pick up my order?', 'Yes, in Macclenny, at no charge. Choose pickup at checkout and we will set a time.'],
  ['Do you make signs for businesses?', 'Yes. Counter signs, menu QR blocks, welcome gifts and more. <a href="#/contact">Tell us what you need</a>.'],
  ['How do gift cards work?', 'The code comes by email. Type it in at checkout and it comes off the total.']
].map(([q, a], i) => acc(q, `<p>${a}</p>`, !i)).join(''));
PAGES.shipping = () => paper('Shipping and pickup', `<h2>Shipping</h2><p>Shipping is ${money(S.settings.shipping)}, and free on orders over ${money(S.settings.freeOver)}. We ship by USPS inside the United States, and you get a tracking number by email.</p><h2>Pickup</h2><p>Pick up in Macclenny, Florida for free. Choose it at checkout and we will message you to set a time.</p><h2>Downloads</h2><p>Laser files and gift cards come by email. There is nothing to ship.</p>`);
PAGES.returns = () => paper('Returns', '<h2>If it arrives broken</h2><p>Send a photo within 7 days and we will fix it, replace it or refund it.</p><h2>If you changed your mind</h2><p>Ready-made pieces can come back within 14 days if they haven’t been worn. You cover the return postage.</p><h2>Personalized pieces</h2><p>Anything made with a name can’t be returned unless we made a mistake, so check the spelling before you order. Downloads can’t be returned.</p>');
PAGES.care = () => paper('Care', '<h2>Hair clips</h2><p>The fronts are real wood and paint. Keep them dry, take them out before you swim, and don’t leave them on a hot dashboard.</p><h2>Earrings</h2><p>Put them on after your hairspray and perfume. Wipe them with a dry cloth.</p><h2>Signs and noodle boards</h2><p>Dust with a dry cloth. Hang signs on a covered porch, out of the rain. Take a noodle board off before you turn on the stove, every time.</p><h2>Candles and wax melts</h2><p>Trim the wick to a quarter inch. Never leave a flame or a warmer alone.</p>');
PAGES.privacy = () => paper('Privacy', '<h2>In this preview</h2><p>Everything stays in your own browser. Your cart, wishlist, designs and any picture you add are never sent anywhere. Facebook videos only load if you press play, and then Facebook’s own rules apply.</p><h2>On the real shop</h2><p>We will keep your name, address and email so we can send your order. Card details go straight to the payment company and are never seen or stored by us. We don’t sell your information.</p>');
