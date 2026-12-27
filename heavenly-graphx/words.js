'use strict';
/* The words that come with the site. She can change any of them from "Change the words" on her dashboard.
   Only what she changed is saved, in S.settings.say, and everything else keeps coming from here. */
const WORDS = {
  /* t: the heading. p: the text under it. n: what the dashboard calls it. */
  tools: {
    pick: { n: 'GraphX It, the first page', t: 'GraphX It', p: 'What do you want to make? Pick one and you can design it yourself.' },
    gx: { n: 'Name clips', t: 'GraphX It', p: 'Add a name, choose a pattern and see your clip in 3D. It’s the same on both sides.' },
    lg: { n: 'Business logo clips', t: 'Your logo on a hair claw clip', p: 'Custom clips for salons, restaurants and any crew that keeps its hair up. Add your logo, see it in 3D and order a set for the whole team.' },
    ns: { n: 'Nursery signs', t: 'Nursery sign', p: 'Add a name, choose a theme and see the sign before you order.' },
    py: { n: 'Scan to pay signs', t: 'Scan to pay sign', p: 'A wood sign for your counter or booth. Customers scan it with their phone to pay you.' },
    bd: { n: 'Design from scratch', t: 'GraphX It', p: 'Design your own sign, gift or keepsake. Tap a piece to change it, or drag to move it.' },
    dr: { n: 'Drawings and handwriting', t: 'GraphX It', p: 'Turn your drawings into a masterpiece. Choose an item, upload a photo and see it in wood before you order.' },
    wx: { n: 'Wax Melt Bar, box of six', t: 'Wax Melt Bar', p: 'Pick a scent, then tap a cube to pour it. Pour a second scent on top and it swirls.' },
    mb: { n: 'Wax Melt Bar, message boxes', t: 'Wax Melt Bar', p: 'Spell out a message in wax melts, then fill in around it with shapes.' },
    use: { n: 'How to use wax melts', t: 'How to use them', p: 'Break one off: Pop a cube out of the box and set it in your wax warmer.\nLet it melt: One cube scents most rooms for an evening.\nSwap it: When the scent fades, let it cool, pop it out and pick another.', rows: 6 }
  },
  home: {
    star: { n: 'The Wax Melt Bar link at the top', t: 'Wax Melt Bar', p: 'Pour your own, or spell out a message in a gift box' },
    clips: { t: 'Ready-made hair claw clips' }, cats: { t: 'Shop by category' },
    yaya: { t: 'Handmade in Macclenny, Florida', p: 'Heavenly GraphX started as a small paint studio making hand-painted signs. Today the shop makes hair claw clips, earrings, door signs and personalized gifts.\n\nEvery order is designed, cut, put together and packed by the owner.', rows: 6 },
    names: { t: 'Name clips for Mama, Gigi, Nana and more', p: 'Every front is cut from real wood and set on a claw clip. Choose a name to get started, or type in your own.' },
    drawing: { t: 'Turn your drawings into a masterpiece', p: 'Upload a child’s drawing or a loved one’s handwriting, and we’ll turn it into a wood sign, ornament, keychain or magnet. You’ll see a preview before you order.' },
    nursery: { t: 'Personalized nursery signs', p: 'Add the baby’s name, then choose a theme and colors to match the room. You’ll see the finished sign as you design it.' },
    biz: { t: 'For your business' },
    ears: { t: 'Wood and clay earrings', p: 'Choose from bows, crosses, flowers and your home state. Most are cut from thin wood, so they’re light and comfortable to wear.' },
    wax: { t: 'Make your own wax melts', p: 'Choose your scents and colors, swirl two together, and add toppings like rose petals. Fill a box of six, or a gift box that spells out a name or a message.' },
    kits: { t: 'Paint your own wildflowers', p: 'Everything you need is in the box: wood flowers, paint, a glass bottle, directions and a color mixing chart. It’s a good gift for anyone who likes to paint.' },
    blog: { t: 'From the blog' }
  },
  /* Whole pages. "## " starts a heading. The words in [brackets] are filled in from her shipping page. */
  pages: {
    shipping: { n: 'Shipping and pickup', p: '## Shipping\n\nShipping is [shipping], and free on orders over [free shipping amount]. We ship by USPS inside the United States, and you get a tracking number by email.\n\n## Pickup\n\nPick up in [pickup place] for free. Choose it at checkout and we’ll message you to set a time.\n\n## Downloads\n\nLaser files and gift cards come by email. Nothing gets mailed.' },
    returns: { n: 'Returns', p: '## If it arrives broken\n\nSend a photo within 7 days and we’ll fix it, replace it or refund it.\n\n## If you changed your mind\n\nReady-made pieces can come back within 14 days if they haven’t been worn. You cover the return postage.\n\n## Personalized pieces\n\nAnything made with a name can’t be returned unless we made a mistake, so check the spelling before you order. Downloads can’t be returned.' },
    care: { n: 'Care', p: '## Hair clips\n\nThe fronts are real wood. Keep them dry, take them out before you swim, and don’t leave them on a hot dashboard.\n\n## Earrings\n\nPut them on after your hairspray and perfume. Wipe them with a dry cloth.\n\n## Signs and noodle boards\n\nDust with a dry cloth. Hang signs on a covered porch, out of the rain. Always take a noodle board off before you turn on the stove.\n\n## Candles and wax melts\n\nTrim the wick to a quarter inch. Don’t leave a candle or a warmer on when nobody is around.' }
  }
};
const wordsFor = (set, k) => ({ ...WORDS[set][k], ...S.settings.say?.[set]?.[k] });
const toolSay = k => { const w = wordsFor('tools', k); return `<h1>${esc(w.t)}</h1>${w.p ? `<p>${esc(w.p)}</p>` : ''}`; };
const homeSay = k => { const w = wordsFor('home', k); return `<h2>${esc(w.t)}</h2>${paras(w.p)}`; };
/* "Name: the rest" on each line becomes a step with a bold name */
const stepsSay = t => t.split('\n').filter(l => l.trim()).map(l => { const [, b, rest] = l.match(/^([^:]{1,40}):\s*(.+)$/) || [0, '', l]; return `<li>${b ? `<b>${esc(b)}</b>` : ''}${esc(rest)}</li>`; }).join('');

/* ---------- pickup, order-by dates, the menu and links ---------- */
const pickOn = () => S.settings.pickup?.on !== 0, mailOn = () => S.settings.pickup?.mail !== 0, pickWhere = () => S.settings.pickup?.where || 'Macclenny', pickSay = () => S.settings.pickup?.where || 'Macclenny, Florida';
/* the Pickup or Shipping part drops off the page when she isn't doing that one */
const dropPart = (t, h) => t.split(/\n(?=## )/).filter(b => !b.startsWith(`## ${h}\n`)).join('\n');
const pageSay = k => story([[pickOn(), 'Pickup'], [mailOn(), 'Shipping']].reduce((t, [yes, h]) => yes || k !== 'shipping' ? t : dropPart(t, h), wordsFor('pages', k).p).replaceAll('[shipping]', money(S.settings.shipping)).replaceAll('[free shipping amount]', money(S.settings.freeOver)).replaceAll('[pickup place]', pickSay()));
/* the next "order by" day, from six weeks out until the day passes */
const orderBy = () => (S.lists?.cutoffs || []).filter(c => isDay(c.by) && endOf(c.by) > new Date() && endOf(c.by) - Date.now() < 45 * 864e5 && on('cutoffs', c.id)).sort((a, b) => a.by < b.by ? -1 : 1)[0];
const orderBySay = () => { const c = orderBy(); return c ? `Order by ${sayDay(startOf(c.by))} to have it for ${c.name}.` : ''; };
const topLine = () => { const T = S.settings; return T.notice && !(isDay(T.noticeTo) && new Date() > endOf(T.noticeTo)) ? T.notice : orderBySay(); };
const MENU = [['', 'Home'], ['shop', 'Shop'], ['graphx-it', 'GraphX It'], ['wax-melt-bar', 'Wax Melt Bar'], ['shop/laser-files', 'Digital Downloads'], ['blog', 'Blog'], ['about', 'About'], ['contact', 'Contact']];
const menuNow = () => (S.lists?.menu?.filter(m => on('menu', m.id)).map(m => [m.to, m.name]) || MENU).filter(([to]) => !to.startsWith('shop/') || cat(to.slice(5)));
const GO_TO = () => ({ '': 'Front page', shop: 'Everything in my shop', ...Object.fromEntries(S.categories.map(c => ['shop/' + c.id, `Category: ${c.name}`])), 'graphx-it': 'GraphX It', 'graphx-it/clip': 'Name clips', 'graphx-it/logo': 'Business logo clips', 'graphx-it/nursery': 'Nursery signs', 'graphx-it/drawing': 'Drawings and handwriting', 'graphx-it/scratch': 'Design from scratch', 'graphx-it/pay': 'Scan to pay signs', 'wax-melt-bar': 'Wax Melt Bar', 'wax-melt-bar/box': 'Wax melt message boxes', 'product/gift-card': 'Gift cards', events: 'Markets and events', reviews: 'Reviews', blog: 'Blog', about: 'About', faq: 'Questions and answers', shipping: 'Shipping and pickup', contact: 'Contact' });
const LINKS = [{ id: 'fb', name: 'Facebook', url: 'https://www.facebook.com/heavenlygraphx' }, { id: 'rent', name: 'Party rentals', url: 'https://heavenlygraphxrents.rentalsetup.com' }];
/* the coupon at the bottom of every page. If it runs out or she deletes it, the offer goes away too. */
const footCoupon = () => { const w = S.settings.footCode ?? 'WELCOME10', c = w && S.codes.find(x => x.code === w); return c && c.type !== 'gift' && !couponNo(c) ? c : null; };
const melterIs = () => ({ name: 'white magnolia melter', say: 'A ceramic warmer with flowers cut into the sides, so they can use their melts right away.', img: '', ...S.settings.melter }), melterImg = () => melterIs().img || 'img/melter.webp';
const ideaImg = x => x.src || `img/idea-${x.id}.webp?v=635972`;
