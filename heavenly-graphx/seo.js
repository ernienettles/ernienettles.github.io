'use strict';
/* What search engines show for each page: a title of about 60 letters and a description of about 155.
   People look for "hair claw clips", "claw clips" and "hair clips", so the clip pages use all three.
   These carry over to the real store: they go in the search engine listing of the page with the same name. */
const SEO = {
  '': { title: 'Hair Claw Clips and Custom Wax Melts | Heavenly GraphX', say: 'Personalized hair claw clips with your name, wax melts that spell out a message, and handmade gifts. Design your own hair clip and see it before you order.' },
  shop: { title: 'Shop Handmade Gifts and Hair Clips | Heavenly GraphX', say: 'Handmade hair claw clips, earrings, wax melts, door signs and personalized gifts, made in Macclenny, Florida and shipped to you.' },
  'shop/hair-clips': { title: 'Hair Claw Clips with Names and Prints | Heavenly GraphX', say: 'Hair claw clips with real wood fronts in leopard, cowhide, floral and name designs. Ready-made hair clips from $5, or add any name to make it yours.' },
  'shop/earrings': { title: 'Handmade Wood and Clay Earrings | Heavenly GraphX', say: 'Lightweight handmade earrings in wood and clay. Choose from bows, crosses, flowers, hearts, Florida and holiday designs, most of them $5 a pair.' },
  'shop/candles': { title: 'Hand-Poured Candles | Heavenly GraphX', say: 'Hand-poured scented candles in glass jars with wood lids. A simple gift for a birthday, a teacher or a new home.' },
  'shop/wax-melts': { title: 'Scented Wax Melts and Gift Boxes | Heavenly GraphX', say: 'Scented wax melts for your wax warmer. Pour your own box of six, or order a gift box with wax melt letters that spell out a name or message.' },
  'shop/soaps': { title: 'Handmade Soap Bars | Heavenly GraphX', say: 'Small-batch handmade soap bars for the sink and shower. Pair one with a candle or wax melts for an easy gift.' },
  'shop/laser-files': { title: 'Laser Cut Files, SVG and DXF | Heavenly GraphX', say: 'Digital laser cut files in SVG, DXF, PNG and more, ready for xTool, LightBurn and other machines. Download original designs and make them yourself.' },
  'shop/seasonal': { title: 'Holiday Tags, Door Signs and Decor | Heavenly GraphX', say: 'Personalized Easter basket tags, Christmas ornaments, door signs and holiday decor, made to order with the names you choose.' },
  'shop/other': { title: 'Door Signs, Noodle Boards and Paint Kits | Heavenly GraphX', say: 'Handmade door signs, noodle board stove covers, paint your own kits and custom wood gifts for the kitchen, porch and craft table.' },
  'graphx-it': { title: 'Design a Custom Hair Clip or Sign | GraphX It', say: 'Design your own hair claw clip, sign, ornament or keychain online. Add a name, pick the colors and see it in 3D before you order.' },
  'graphx-it/clip': { title: 'Custom Name Hair Claw Clips, Design Yours | GraphX It', say: 'Make a personalized hair claw clip with any name or word. Choose the pattern, lettering and claw color, and see your custom hair clip in 3D.' },
  'graphx-it/drawing': { title: 'Turn a Child’s Drawing into a Gift | GraphX It', say: 'Upload a child’s drawing or a loved one’s handwriting and have it made into a wood sign, ornament, keychain or magnet. See it before you order.' },
  'graphx-it/scratch': { title: 'Design a Custom Wood Sign or Keychain | GraphX It', say: 'Start with a blank sign, ornament, keychain, magnet or cutting board and add your own words, shapes and colors.' },
  'graphx-it/nursery': { title: 'Personalized Nursery Name Signs | GraphX It', say: 'Design a wood nursery sign with the baby’s name. Pick a theme like woodland, moon or garden, choose colors to match the room and see it finished.' },
  'graphx-it/logo': { title: 'Logo Hair Clips for Businesses and Teams | GraphX It', say: 'Hair claw clips with your business logo for salons, coffee shops, schools and teams. Upload your logo and see it on a hair clip.' },
  'graphx-it/pay': { title: 'Scan to Pay Signs for Small Businesses | GraphX It', say: 'Custom QR code scan to pay signs in wood or acrylic for market booths, salons and shops. Customers scan it and pay you directly.' },
  'wax-melt-bar': { title: 'Make Your Own Wax Melts | Wax Melt Bar', say: 'Choose your scents and colors, swirl two together and add toppings. Design a custom box of six scented wax melts and see it before you order.' },
  'wax-melt-bar/box': { title: 'Wax Melt Letters, Custom Gift Boxes | Wax Melt Bar', say: 'Spell out Happy Birthday, Thank You or any message in letter wax melts. Pick the shapes, colors and scents for a personalized wax melt gift box.' },
  about: { title: 'About Heavenly GraphX, Macclenny, Florida', say: 'The story behind Heavenly GraphX, from hand-painted signs to hair claw clips, earrings and personalized gifts made in Macclenny, Florida.' },
  blog: { title: 'Blog | Heavenly GraphX', say: 'New hair clips, market days and what’s being made in the Heavenly GraphX shop in Macclenny, Florida.' },
  reviews: { title: 'Customer Reviews | Heavenly GraphX', say: 'Reviews and photos from people who ordered hair clips, signs, earrings and gifts from Heavenly GraphX.' },
  faq: { title: 'Questions and Answers | Heavenly GraphX', say: 'Answers about hair claw clip sizes and colors, custom orders, wax melts, shipping and care from Heavenly GraphX.' },
  care: { title: 'How to Care for Wood Hair Clips and Signs | Heavenly GraphX', say: 'Simple care tips for wood hair claw clips, earrings, door signs and candles so they stay looking new.' },
  shipping: { title: 'Shipping and Pickup | Heavenly GraphX', say: 'How orders ship from Heavenly GraphX, what shipping costs, and local pickup in Macclenny, Florida.' },
  returns: { title: 'Returns and Exchanges | Heavenly GraphX', say: 'What to do if something arrives damaged or isn’t right, and how returns work on personalized items.' },
  events: { title: 'Markets and Events | Heavenly GraphX', say: 'See where Heavenly GraphX will be next. Shop hair claw clips, earrings, wax melts and handmade gifts in person around Macclenny, Florida.' },
  contact: { title: 'Contact | Heavenly GraphX', say: 'Ask about a custom order, a hair claw clip, a sign or a gift. Send a message to Heavenly GraphX in Macclenny, Florida.' }
};
/* a description cut at the end of a word */
const seoTrim = t => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length <= 158 ? t : t.slice(0, 155).replace(/[\s,.]+\S*$/, '') + '…'; };
/* products and blog posts write their own from what she typed */
function seoFor(page, arg) {
  const p = page === 'product' && prod(arg); if (p) { const clip = p.cat === 'hair-clips'; return { title: `${p.name}${clip && !/hair/i.test(p.name) ? ', Hair Claw Clip' : ''} | Heavenly GraphX`, say: seoTrim(`${p.desc || p.alt || p.name}${clip && !/hair clip/i.test(p.desc || '') ? ' A handmade hair clip from Heavenly GraphX.' : ''}`) }; }
  const b = page === 'blog' && arg && S.posts.find(x => x.id === arg); if (b) return { title: `${b.title} | Heavenly GraphX`, say: seoTrim(b.blurb || b.text || b.title) };
  return SEO[arg ? `${page}/${arg}` : page] || {};
}
