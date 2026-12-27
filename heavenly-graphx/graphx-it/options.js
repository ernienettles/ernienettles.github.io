/* Choices shown in GraphX It. The owner dashboard can switch any of them off. */
const GX = {
  max: 10, line: 14, rows: 6, /* letters in a name, letters in a stacked line, and how many lines */
  ways: { stack: 'Stacked words', burn: 'Engraved words' },
  fronts: {
    leopard: ['Leopard', '#EAD6BC'], cow: ['Cow print', '#FFFFFF'], eucalyptus: ['Eucalyptus', '#A9BFAE'], wildflower: ['Wildflowers', '#F2C3BB'],
    sunflower: ['Sunflowers', '#EDB52B'], camo: ['Wood camo', '#8C6433'], engraved: ['Engraved leopard', '#B98242'], gingham: ['Gingham', '#ACBEB2'],
    buffalo: ['Buffalo check', '#A62B2F'], plaid: ['Christmas plaid', '#8A2F2E'], checker: ['Checkerboard', '#FBF7F0'], stripes: ['Stripes', '#FBF7F0'], polka: ['Polka dots', '#FFFFFF'], daisies: ['Daisies', '#F2C9C0'], roses: ['Roses', '#FAF1EA'], ditsy: ['Little flowers', '#2E4464'], cheetah: ['Cheetah', '#E9BC78'], zebra: ['Zebra', '#FFFFFF'], pinkcamo: ['Pink camo', '#E79AAE'], bandana: ['Bandana', '#A32A2F'], serape: ['Southwest stripe', '#B5313A'], westar: ['Western stars', '#2E4464'], love: ['Hearts', '#FBE3E6'], bows: ['Bows', '#FDF0F0'], snow: ['Snowflakes', '#3F5F7F'], barnwood: ['Barnwood', '#B9B2A6'],
    white: ['White', '#FBF8F4'], blush: ['Blush', '#F2C3BB'], sage: ['Sage', '#ACBEB2'], wood: ['Natural wood', '#D0A062']
  },
  fonts: { brush: 'Brush', retro: 'Retro', western: 'Western', block: 'Block', classic: 'Classic', playful: 'Playful' },
  colors: {
    pink: ['Pink', '#EE8FA0'], blush: ['Blush', '#F2C3BB'], red: ['Red', '#B5313A'], mustard: ['Mustard', '#DDA02B'], olive: ['Olive', '#7C8A3F'], sage: ['Sage', '#93AD97'],
    teal: ['Teal', '#2F8F8B'], blue: ['Dusty blue', '#7F9DB0'], lavender: ['Lavender', '#B49CCB'], white: ['White', '#FFFDF8'], black: ['Black', '#2B2826'], wood: ['Natural wood', '#D0A062']
  },
  backs: { none: ['None', 'transparent'], black: ['Black', '#2B2826'], white: ['White', '#FFFDF8'], wood: ['Natural wood', '#D0A062'], walnut: ['Walnut', '#5A3A24'] },
  claws: {
    white: ['White', '#ECEEF1'], cream: ['Cream', '#E6D3C4'], tan: ['Tan', '#DDC39A'], taupe: ['Taupe', '#A98A81'], rose: ['Dusty rose', '#E0A3B2'], hotpink: ['Hot pink', '#F0809E'], coral: ['Coral', '#EC8A70'],
    lavender: ['Lavender', '#C0BCEF'], blue: ['Dusty blue', '#8CB1BF'], slate: ['Slate blue', '#727F96'], sage: ['Sage', '#A6BDAE'], black: ['Black', '#201F23'],
    ivory: ['Cream', '#EEDDCC'], nude: ['Tan', '#CFA28A'], terracotta: ['Terracotta', '#BC7162'], petal: ['Pale blush', '#EBD8D5'], pink: ['Pink', '#EFA9C2'], orchid: ['Pink', '#DFA5C2'], clear: ['Clear', '#E9EEEE', 1], blush: ['Blush', '#E2ACA8'], tortoise: ['Tortoise', '#8A4B1C']
  },
  /* the claws she buys come in different colors for each size, matched to the packs she orders */
  clawsFor: {
    in5: ['clear', 'ivory', 'nude', 'orchid', 'terracotta', 'black'],
    in4: ['clear', 'white', 'cream', 'tan', 'taupe', 'rose', 'hotpink', 'coral', 'lavender', 'blue', 'slate', 'sage', 'black'],
    in2: ['clear', 'white', 'petal', 'tan', 'taupe', 'pink', 'hotpink', 'coral', 'lavender', 'blue', 'slate', 'sage', 'black']
  },
  /* The wood on each side of a claw, traced from photos of her own clips with a tape measure on them. Drawn 9.7 wide. h is how tall it is at the ends.
     dip is how far the teeth side curves in, rise is how far the tab side curves out, and out is how much the ends bulge. mm is how long the real piece is. */
  plates: { in5: { w: 9.7, h: 2.97, dip: .49, rise: .12, out: .02, mm: 127 }, in4: { w: 9.7, h: 3.19, dip: .52, rise: .17, out: .02, mm: 98.4 }, in2: { w: 9.7, h: 5.82, corner: .2, mm: 47.6 } },
  lens: { in5: ['5 inch', 1.25], in4: ['4 inch', 1], in2: ['2 inch', .5] },
  extras: { none: 'None', bow: 'Clay bow', flowers: 'Clay flowers', heart: 'Heart' },
  start: { name: 'Yaya', font: 'brush', front: 'leopard', color: 'pink', back: 'black', claw: 'clear', extra: 'none', len: 'in4', size: 1, x: 0, y: 0 },
  ideas: [
    { id: 'mama', title: 'Leopard and pink', d: { name: 'Mama', font: 'brush', front: 'leopard', color: 'pink', back: 'black', claw: 'clear', extra: 'none' } },
    { id: 'nana', title: 'Eucalyptus', d: { name: 'Nana', font: 'retro', front: 'eucalyptus', color: 'wood', back: 'walnut', claw: 'sage', extra: 'none' } },
    { id: 'howdy', title: 'Ranch day', d: { name: 'HOWDY', font: 'western', front: 'cow', color: 'wood', back: 'black', claw: 'taupe', extra: 'none' } },
    { id: 'teacher', title: 'Garden bow', d: { name: 'Ellie', font: 'brush', front: 'white', color: 'sage', back: 'none', claw: 'rose', extra: 'bow' } },
    { id: 'sunny', title: 'Sunflower field', d: { name: 'Sunny', font: 'playful', front: 'sunflower', color: 'white', back: 'walnut', claw: 'black', extra: 'none' } },
    { id: 'coach', title: 'Game day', d: { name: 'COACH', font: 'block', front: 'gingham', color: 'red', back: 'white', claw: 'cream', extra: 'heart' } },
    { id: 'blessed', title: 'Stacked words', d: { name: 'Blessed to be Yaya', lines: [{ t: 'Blessed', burn: 0 }, { t: 'to be', font: 'classic', burn: 1 }, { t: 'Yaya', burn: 0 }], font: 'brush', front: 'wood', color: 'white', back: 'black', claw: 'black', extra: 'none' } },
    { id: 'engraved', title: 'Engraved', d: { name: 'Gigi', burn: 1, font: 'retro', front: 'wood', color: 'white', back: 'none', claw: 'sage', extra: 'none' } }
  ]
};

/* ---- GraphX It from scratch ---- */
/* Every finish a piece can have. k: paint, wood, pattern, metal, glitter or acrylic. */
const FIN = (() => {
  const o = {}, paint = { white: '#FFFDF8', cream: '#F3E6CF', butter: '#F6DD8D', yellow: '#F2C230', mustard: '#DDA02B', orange: '#E37B34', coral: '#EE7B6A', red: '#B5313A', hotpink: '#DF4D84', pink: '#EE8FA0', blush: '#F2C3BB', rose: '#C7A2A0', plum: '#7B4468', lavender: '#B49CCB', navy: '#2E4464', blue: '#7F9DB0', sky: '#A6CDE0', turquoise: '#3FB1B0', teal: '#2F8F8B', mint: '#B5DBC8', sage: '#93AD97', olive: '#7C8A3F', forest: '#3E5B3F', brown: '#7A4E32', grey: '#9A9A98', black: '#2B2826' };
  const nice = { hotpink: 'Hot pink', blue: 'Dusty blue' }, cap = s => s[0].toUpperCase() + s.slice(1);
  for (const k in paint) o[k] = { n: nice[k] || cap(k), k: 'paint', c: paint[k] };
  Object.assign(o, { wood: { n: 'Natural wood', k: 'wood', c: '#D0A062' }, walnut: { n: 'Walnut', k: 'wood', c: '#5A3A24' }, gold: { n: 'Gold mirror', k: 'metal', c: '#D9B25C' }, rosegold: { n: 'Rose gold mirror', k: 'metal', c: '#D79A86' }, silver: { n: 'Silver mirror', k: 'metal', c: '#CDD1D4' }, gpink: { n: 'Pink glitter', k: 'glitter', c: '#E58AA6' }, ggold: { n: 'Gold glitter', k: 'glitter', c: '#D5A84A' }, gsilver: { n: 'Silver glitter', k: 'glitter', c: '#BFC5CB' }, gteal: { n: 'Teal glitter', k: 'glitter', c: '#3F9C9A' }, clear: { n: 'Clear acrylic', k: 'acrylic', c: '#EAF3F4' }, jelly: { n: 'Pink acrylic', k: 'acrylic', c: '#F08CA4' }, ice: { n: 'Blue acrylic', k: 'acrylic', c: '#79B7D6' } });
  for (const k in GX.fronts) if (!['white', 'blush', 'sage', 'wood'].includes(k)) o['p-' + k] = { n: GX.fronts[k][0], k: 'pattern', c: GX.fronts[k][1], p: k };
  return o;
})();
/* What a design can be made into. mm: how big 100 units of the board come out in real life. bases: the shapes that suit it best.
   The owner can rename, reprice, pause or hide any of these, and add more. Signs, boards and basket tags use her posted prices. */
GX.groups = { sign: 'Signs', home: 'Kitchen and home', tag: 'Tags', wear: 'Hair and jewelry', gift: 'Small gifts', new: 'Something different' };
GX.blanks = {
  sign: { n: 'Door sign', g: 'sign', mm: 406, price: 35, base: 'circle', fill: 'cream', bases: ['circle', 'scallop', 'shoulder', 'round', 'cowhead', 'plate', 'pumpkin', 'house', 'barnsign', 'heart'] },
  hanger: { n: 'Door hanger', g: 'sign', mm: 508, hang: 'twine', price: 40, base: 'scallop', fill: 'blush', bases: ['scallop', 'circle', 'ear', 'pumpkin', 'apple', 'tag', 'egg', 'ball', 'mitten', 'flower'] },
  leaner: { n: 'Porch leaner', g: 'sign', mm: 1220, price: 55, base: 'leaner', fill: 'walnut', bases: ['leaner', 'tall'] },
  family: { n: 'Family name sign', g: 'sign', mm: 610, price: 50, base: 'plank', fill: 'wood', bases: ['plank', 'wide', 'circle', 'fancy', 'slab', 'hexagon', 'shoulder'] },
  birth: { n: 'Birth sign', g: 'sign', mm: 254, price: 30, base: 'shoulder', fill: 'cream', bases: ['shoulder', 'arch', 'circle', 'ear', 'cloud', 'heart', 'oval'] },
  desk: { n: 'Desk name plate', g: 'sign', mm: 254, price: 25, base: 'bar', fill: 'walnut', bases: ['bar', 'plank', 'fancy', 'banner'] },
  stall: { n: 'Stall or business sign', g: 'sign', mm: 610, price: 60, base: 'wide', fill: 'walnut', bases: ['wide', 'plank', 'slab', 'fancy', 'barnsign', 'oval'] },
  noodle: { n: 'Noodle board', g: 'home', mm: 762, price: 65, base: 'noodle', fill: 'wood', bases: ['noodle', 'slab', 'wide'] },
  cutting: { n: 'Cutting board', g: 'home', mm: 406, price: 45, base: 'paddle', fill: 'wood', bases: ['paddle', 'roundpaddle', 'slab', 'longpaddle', 'pigboard', 'round', 'fl', 'ga'] },
  bows: { n: 'Hair bow holder', g: 'home', mm: 305, hang: 'twine', pegs: 5, price: 30, base: 'cloud', fill: 'white', bases: ['cloud', 'wide', 'banner', 'house', 'shoulder', 'slab'] },
  keys: { n: 'Key rack', g: 'home', mm: 305, pegs: 4, price: 28, base: 'wide', fill: 'walnut', bases: ['wide', 'plank', 'house', 'fancy', 'fl', 'ga', 'slab'] },
  tag: { n: 'Gift tag', g: 'tag', mm: 90, hang: 'twine', price: 8, base: 'tag', fill: 'sage', bases: ['tag', 'luggage', 'scallop', 'heart', 'star', 'dogtag', 'round', 'ticket'] },
  basket: { n: 'Easter basket tag', g: 'tag', mm: 100, hang: 'twine', price: 8, base: 'egg', fill: 'blush', bases: ['egg', 'carrot', 'bunny', 'sitbunny', 'tag', 'cross', 'flower'] },
  stocking: { n: 'Stocking tag', g: 'tag', mm: 100, hang: 'twine', price: 8, base: 'pine', fill: 'forest', bases: ['pine', 'stocking', 'ball', 'mitten', 'star', 'tag', 'circle'] },
  bag: { n: 'Bag tag', g: 'tag', mm: 90, hang: 'ring', price: 12, base: 'plate', fill: 'white', bases: ['plate', 'circle', 'luggage', 'jersey', 'football', 'ballcap', 'dogtag', 'ear'] },
  ear: { n: 'Cow ear tag', g: 'tag', mm: 110, hang: 'ring', price: 12, base: 'ear', fill: 'yellow', bases: ['ear', 'cowhead', 'luggage', 'dogtag'] },
  clip: { n: 'Hair clip front', g: 'wear', mm: 100, price: 10, base: 'cliptop', fill: 'p-cow', bases: ['cliptop', 'plank', 'wide', 'fancy', 'banner'] },
  earrings: { n: 'Earrings', g: 'wear', mm: 42, pair: 1, hang: 'hook', price: 8, base: 'heart', fill: 'wood', bases: ['heart', 'arch', 'drop', 'circle', 'boot', 'football', 'fl', 'ga', 'pine', 'pumpkin', 'cross', 'scallop'] },
  necklace: { n: 'Necklace', g: 'wear', mm: 48, hang: 'chain', price: 12, base: 'circle', fill: 'wood', bases: ['circle', 'heart', 'drop', 'cross', 'oval', 'fl', 'ga', 'star'] },
  badge: { n: 'Badge reel', g: 'wear', mm: 45, hang: 'reel', price: 10, base: 'circle', fill: 'blush', bases: ['circle', 'scallop', 'heart', 'flower', 'apple', 'cloud', 'hexagon'] },
  keychain: { n: 'Keychain', g: 'gift', mm: 60, hang: 'ring', price: 8, base: 'round', fill: 'mustard', bases: ['circle', 'round', 'heart', 'dogtag', 'luggage', 'fl', 'ga', 'boot', 'jersey', 'ear'] },
  magnet: { n: 'Magnet', g: 'gift', mm: 70, price: 6, base: 'round', fill: 'blush', bases: ['round', 'circle', 'cloud', 'heart', 'jar', 'mug', 'cupcake', 'fl', 'ga', 'ticket'] },
  ornament: { n: 'Ornament', g: 'gift', mm: 85, hang: 'twine', price: 10, base: 'circle', fill: 'sky', bases: ['circle', 'ball', 'star', 'pine', 'mitten', 'stocking', 'heart', 'scallop', 'house'] },
  pet: { n: 'Pet tag', g: 'gift', mm: 38, hang: 'ring', price: 8, base: 'circle', fill: 'walnut', bases: ['circle', 'heart', 'dogtag', 'flower', 'star', 'hexagon'] },
  mark: { n: 'Bookmark', g: 'gift', mm: 150, hang: 'twine', price: 9, base: 'mark', fill: 'cream', bases: ['mark', 'tall', 'dogtag'] },
  topper: { n: 'Cake topper', g: 'new', mm: 165, price: 15, base: 'topper', fill: 'white', bases: ['topper', 'stake'] },
  coaster: { n: 'Coaster', g: 'new', mm: 100, price: 8, base: 'circle', fill: 'wood', bases: ['circle', 'round', 'hexagon', 'flower', 'scallop', 'apple', 'fl', 'ga'] },
  clock: { n: 'Wall clock', g: 'new', mm: 305, hang: 'clock', price: 48, base: 'circle', fill: 'cream', bases: ['circle', 'scallop', 'round', 'hexagon', 'house', 'flower', 'apple'] },
  plant: { n: 'Garden marker', g: 'new', mm: 190, price: 8, base: 'stake', fill: 'wood', bases: ['stake'] },
  growth: { n: 'Growth chart', g: 'new', mm: 1520, price: 75, base: 'leaner', fill: 'wood', bases: ['leaner'] },
  knob: { n: 'Doorknob sign', g: 'new', mm: 240, price: 16, base: 'knob', fill: 'lavender', bases: ['knob'] },
  car: { n: 'Mirror charm', g: 'new', mm: 70, hang: 'twine', price: 8, base: 'circle', fill: 'p-leopard', bases: ['circle', 'heart', 'boot', 'cowhead', 'drop', 'sitbunny', 'fl', 'ga'] },
  wreath: { n: 'Wreath sign', g: 'new', mm: 250, price: 22, base: 'oval', fill: 'white', bases: ['oval', 'circle', 'scallop', 'banner', 'wreath', 'fancy', 'pumpkin', 'heart'] },
  table: { n: 'Table number', g: 'new', mm: 130, price: 10, base: 'arch', fill: 'white', bases: ['arch', 'round', 'circle', 'house', 'hexagon', 'shoulder', 'jar'] },
  place: { n: 'Place card', g: 'new', mm: 100, price: 5, base: 'banner', fill: 'wood', bases: ['banner', 'cliptop', 'fancy', 'ticket', 'heart', 'pumpkin'] }
};
