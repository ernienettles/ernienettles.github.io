/* Starting content for the preview. Everything here can also be changed on the owner dashboard.
   Prices marked priceTBD and products marked sample are placeholders, not real listings. */
const START = {
  categories: [
    { id: 'hair-clips', name: 'Hair Clips', blurb: 'Claw clips with layered wood names, clay flowers and patterned fronts.' },
    { id: 'earrings', name: 'Earrings', blurb: 'Lightweight painted wood, made to dangle.' },
    { id: 'candles', name: 'Candles', blurb: 'Hand-poured jars for the kitchen counter and the front porch.' },
    { id: 'wax-melts', name: 'Wax Melts', blurb: 'Clamshells of scented wax. Mix your own at the Wax Melt Bar.' },
    { id: 'soaps', name: 'Handmade Soaps', blurb: 'Small-batch bars for the sink and the shower.' },
    { id: 'laser-files', name: 'Digital Laser Files', blurb: 'Cut and engrave files to download and make yourself.' },
    { id: 'seasonal', name: 'Seasonal Collections', blurb: 'Tags, door signs and decor for the holidays.' },
    { id: 'other', name: 'Other Handmade Creations', blurb: 'Noodle boards, signs, keychains and custom pieces.' }
  ],
  products: [
    { id: 'bow-clip', name: 'Bow and blooms clay clip', cat: 'hair-clips', price: 15, priceTBD: true, stock: 4, img: 'img/clip-bow-large.jpg', alt: 'Clear claw clip with a white brick-textured clay front, a pink clay bow and tiny clay flowers', desc: 'A clear claw clip with a white clay front, a sculpted pink bow and a little bunch of clay flowers. Each one is shaped by hand, so no two bows sit quite the same.', featured: true },
    { id: 'wildflower-clip', name: 'Wildflower Mama clip', cat: 'hair-clips', price: 15, priceTBD: true, stock: 3, img: 'img/wildflower-large.jpg', alt: 'Lavender claw clip with the word Mama in white wood letters painted with flowers and butterflies', desc: 'White wood letters covered in painted flowers and butterflies, set on a floral front and a lavender claw.', personal: true, featured: true },
    { id: 'leopard-clip', name: 'Pink leopard Mama clip', cat: 'hair-clips', price: 15, priceTBD: true, stock: 5, img: 'img/clip-leopard.jpg', alt: 'Claw clip with leopard print and Mama in pink script letters', desc: 'Pink script letters layered over an engraved leopard print, on a clear claw.', personal: true, featured: true },
    { id: 'eucalyptus-clip', name: 'Eucalyptus Mama clip', cat: 'hair-clips', price: 15, priceTBD: true, stock: 2, img: 'img/clip-eucalyptus.jpg', alt: 'Sage claw clip with eucalyptus leaves and Mama in wood letters', desc: 'Wood script letters over trailing eucalyptus, on a frosted sage claw.', personal: true, featured: true },
    { id: 'sage-clip', name: 'Sage leopard Mama clip', cat: 'hair-clips', price: 15, priceTBD: true, stock: 3, img: 'img/clip-sage.jpg', alt: 'Sage green claw clip with an engraved wood leopard front and Mama in green script', desc: 'Engraved leopard wood with sage lettering and a matching sage claw.', personal: true },
    { id: 'sunflower-clip', name: 'Sunflower cowhide clip', cat: 'hair-clips', price: 15, priceTBD: true, stock: 6, img: 'img/clip-sunflower.jpg', alt: 'Black claw clip printed with sunflowers over a cowhide pattern', desc: 'Big sunflowers over a cowhide pattern, on a glossy black claw.' },
    { id: 'olive-clip', name: 'Olive leaf Mama clip', cat: 'hair-clips', price: 15, priceTBD: true, stock: 2, img: 'img/clip-olive.jpg', alt: 'Clear claw clip with olive green Mama letters and leaf line art', desc: 'Olive letters with leaf line art on a clean white front.', personal: true },
    { id: 'western-clip', name: 'Western Mama clip', cat: 'hair-clips', price: 15, priceTBD: true, stock: 4, img: 'img/clip-western.jpg', alt: 'Cream claw clip with a camo wood front and Mama in western block letters', desc: 'Western block letters on a camo wood front with a cream claw.', personal: true },
    { id: 'nanny-clip', name: 'Nanny clip', cat: 'hair-clips', price: 15, priceTBD: true, stock: 1, img: 'img/clip-nanny.jpg', alt: 'Black claw clip with Nanny in white patterned letters on a wood front', desc: 'Patterned white letters on engraved wood. A good one for grandmothers of any name.', personal: true },
    { id: 'spring-clay-clip', name: 'Spring clay clip', cat: 'hair-clips', price: 15, priceTBD: true, stock: 1, img: 'img/clip-clay.jpg', alt: 'Clear claw clip covered in colourful polymer clay flowers, bows, an egg and a cross', desc: 'Polymer clay flowers, bows, a carrot, an egg and a cross on a clear claw.' },
    { id: 'state-earrings', name: 'Heart and home state earrings', cat: 'earrings', price: 5, stock: 7, img: 'img/earrings-heart.jpg', alt: 'Dangle earrings with a bright pink wood heart above a black state shape', desc: 'A painted wood heart over your state. Tell us the state and colors you want.', personal: true, personalLabel: 'State and colors', featured: true },
    { id: 'leaf-earrings', name: 'Leaf drop earrings', cat: 'earrings', price: 5, priceTBD: true, sample: true, stock: 6, art: 'leaf' },
    { id: 'bloom-earrings', name: 'Daisy earrings', cat: 'earrings', price: 5, priceTBD: true, sample: true, stock: 6, art: 'daisy' },
    { id: 'porch-candle', name: 'Porch swing candle', cat: 'candles', price: 16, priceTBD: true, sample: true, stock: 8, art: 'candle' },
    { id: 'melt-clamshell', name: 'Wax melt clamshell', cat: 'wax-melts', price: 6, priceTBD: true, sample: true, stock: 20, art: 'melt' },
    { id: 'garden-soap', name: 'Garden soap bar', cat: 'soaps', price: 7, priceTBD: true, sample: true, stock: 12, art: 'soap' },
    { id: 'file-stand', name: 'Hair clip stand file', cat: 'laser-files', price: 4, priceTBD: true, sample: true, digital: true, art: 'stand' },
    { id: 'file-monogram', name: 'Laurel monogram file', cat: 'laser-files', price: 4, priceTBD: true, sample: true, digital: true, art: 'laurel' },
    { id: 'file-tags', name: 'Bunny tag file', cat: 'laser-files', price: 4, priceTBD: true, sample: true, digital: true, art: 'bunny' },
    { id: 'easter-tags', name: 'Personalized Easter basket tag', cat: 'seasonal', price: 8, stock: 30, img: 'img/easter-tags.jpg', alt: 'Wood Easter basket tags shaped like carrots, bunnies and eggs with names on them', desc: 'A layered wood carrot, bunny or egg with a name on it, strung with beads and ready to tie on a basket.', personal: true, featured: true },
    { id: 'holy-night', name: 'Holy Night door sign', cat: 'seasonal', price: 35, stock: 2, img: 'img/sign-holynight.jpg', alt: 'Round painted nativity door sign that reads Holy Night', desc: 'A round, hand-painted nativity with layered wood figures.' },
    { id: 'reindeer', name: 'Wooden reindeer', cat: 'seasonal', price: 45, priceTBD: true, stock: 1, img: 'img/reindeer.jpg', alt: 'Stained wooden reindeer standing in front of a Christmas tree', desc: 'A freestanding stained wood reindeer with pale antlers.' },
    { id: 'highland-sign', name: 'Highland cow door sign', cat: 'other', price: 35, stock: 3, img: 'img/sign-highland.jpg', alt: 'Round wood sign with a highland cow wearing a flower crown and the word hi', desc: 'A layered highland cow in a flower crown. Colors can be changed.', featured: true },
    { id: 'home-sign', name: 'Home plate sign', cat: 'other', price: 35, stock: 3, img: 'img/sign-home.jpg', alt: 'Home plate shaped sign that reads If we are not home check the field', desc: 'For ball families. Add a name and number if you like.', personal: true, personalLabel: 'Name and number' },
    { id: 'noodle-board', name: 'Noodle board', cat: 'other', price: 65, stock: 2, img: 'img/noodle-board.jpg', alt: 'Stained wood stove cover with a white letter C, a blue laurel and black handles', desc: 'A stained wood stove cover with handles and your initial. Measure your stove before you order.', personal: true, personalLabel: 'Initial' },
    { id: 'sunflower-sign', name: 'Sunflower welcome sign', cat: 'other', price: 45, priceTBD: true, stock: 1, img: 'img/sign-sunflower.jpg', alt: 'Tall porch sign with a raised, painted sunflower', desc: 'A framed porch sign with a raised sunflower in the middle.' },
    { id: 'dad-keychain', name: 'Engraved keychain', cat: 'other', price: 8, priceTBD: true, stock: 12, img: 'img/keychains.jpg', alt: 'Engraved wood keychains on Happy Father\'s Day cards', desc: 'Engraved wood on a ring, packed on a card ready to give.' },
    { id: 'gift-card', name: 'Gift card', cat: 'other', price: 10, digital: true, gift: true, art: 'gift', desc: 'Sent by email with a code to use at checkout.' }
  ],
  scents: [
    { name: 'Magnolia', color: '#F2C3BB' }, { name: 'Sweet tea', color: '#C9A27E' }, { name: 'Lavender', color: '#B8A9C9' },
    { name: 'Clean linen', color: '#D9E1E2' }, { name: 'Eucalyptus', color: '#ACBEB2' }, { name: 'Vanilla', color: '#EFE0C2' },
    { name: 'Berry patch', color: '#C7A2A0' }, { name: 'Sea salt', color: '#99A8AD' }
  ],
  codes: [
    { code: 'WELCOME10', type: 'percent', value: 10 },
    { code: 'GIFT25', type: 'gift', value: 25 }
  ],
  settings: {
    headline: 'Hair clips and earrings, made by hand in Macclenny',
    intro: 'Claw clips with names, flowers and a little leopard print. Pick one that is ready to ship, or have one made with the name you love.',
    about: 'Heavenly GraphX is a small handmade shop in Macclenny, Florida. Made by Yaya is the line of hair clips and earrings at the heart of it. Alongside them you will find door signs, noodle boards, holiday tags and files for people with a laser of their own.',
    shipping: 5, freeOver: 50, customClip: 18, waxBar: 7
  },
  reels: [
    { title: 'Heart and state earrings from the game day table', img: 'img/earrings-heart.jpg', url: 'https://www.facebook.com/reel/1030544994652112/' },
    { title: 'Personalized Easter basket tags', img: 'img/easter-tags.jpg', url: 'https://www.facebook.com/reel/943237954470211/' },
    { title: 'A look at the noodle boards', img: 'img/noodle-board.jpg', url: 'https://www.facebook.com/reel/1253746509247623/' },
    { title: 'Name clips on the stand', img: 'img/clip-nanny.jpg', url: 'https://www.facebook.com/reel/1168560131681642/' },
    { title: 'Getting ready for the summer market', img: 'img/keychains.jpg', url: 'https://www.facebook.com/reel/645715541829671/' },
    { title: 'Polymer clay hair claws', img: 'img/clip-clay.jpg', url: 'https://www.facebook.com/heavenlygraphx/reels/' }
  ]
};
