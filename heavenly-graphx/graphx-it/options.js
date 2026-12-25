/* Choices shown in GraphX It. The owner dashboard can switch any of them off. */
const GX = {
  max: 10,
  fronts: {
    leopard: ['Leopard', '#EAD6BC'], cow: ['Cow print', '#FFFFFF'], eucalyptus: ['Eucalyptus', '#A9BFAE'], wildflower: ['Wildflowers', '#F2C3BB'],
    sunflower: ['Sunflowers', '#EDB52B'], camo: ['Wood camo', '#8C6433'], engraved: ['Engraved leopard', '#B98242'], gingham: ['Gingham', '#ACBEB2'],
    white: ['White', '#FBF8F4'], blush: ['Blush', '#F2C3BB'], sage: ['Sage', '#ACBEB2'], wood: ['Natural wood', '#D0A062']
  },
  fonts: { brush: 'Brush', retro: 'Retro', western: 'Western', block: 'Block', classic: 'Classic', playful: 'Playful' },
  colors: {
    pink: ['Pink', '#EE8FA0'], blush: ['Blush', '#F2C3BB'], red: ['Red', '#B5313A'], mustard: ['Mustard', '#DDA02B'], olive: ['Olive', '#7C8A3F'], sage: ['Sage', '#93AD97'],
    teal: ['Teal', '#2F8F8B'], blue: ['Dusty blue', '#7F9DB0'], lavender: ['Lavender', '#B49CCB'], white: ['White', '#FFFDF8'], black: ['Black', '#2B2826'], wood: ['Natural wood', '#D0A062']
  },
  backs: { none: ['None', 'transparent'], black: ['Black', '#2B2826'], white: ['White', '#FFFDF8'], wood: ['Natural wood', '#D0A062'], walnut: ['Walnut', '#5A3A24'] },
  claws: { clear: ['Clear', '#E9EEEE'], sage: ['Sage', '#94AD9C'], blush: ['Blush', '#E2ACA8'], lavender: ['Lavender', '#C3A9C4'], cream: ['Cream', '#F0E6CC'], tortoise: ['Tortoise', '#8A4B1C'], black: ['Black', '#201D1C'] },
  extras: { none: 'None', bow: 'Clay bow', flowers: 'Clay flowers', heart: 'Heart' },
  start: { name: 'Yaya', font: 'brush', front: 'leopard', color: 'pink', back: 'black', claw: 'clear', extra: 'none', size: 1, x: 0, y: 0 },
  ideas: [
    { id: 'mama', title: 'Leopard and pink', d: { name: 'Mama', font: 'brush', front: 'leopard', color: 'pink', back: 'black', claw: 'clear', extra: 'none' } },
    { id: 'nana', title: 'Eucalyptus', d: { name: 'Nana', font: 'retro', front: 'eucalyptus', color: 'wood', back: 'walnut', claw: 'sage', extra: 'none' } },
    { id: 'howdy', title: 'Ranch day', d: { name: 'HOWDY', font: 'western', front: 'cow', color: 'wood', back: 'black', claw: 'tortoise', extra: 'none' } },
    { id: 'teacher', title: 'Garden bow', d: { name: 'Ellie', font: 'brush', front: 'white', color: 'sage', back: 'none', claw: 'blush', extra: 'bow' } },
    { id: 'sunny', title: 'Sunflower field', d: { name: 'Sunny', font: 'playful', front: 'sunflower', color: 'white', back: 'walnut', claw: 'black', extra: 'none' } },
    { id: 'coach', title: 'Game day', d: { name: 'COACH', font: 'block', front: 'gingham', color: 'red', back: 'white', claw: 'cream', extra: 'heart' } }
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
/* what a design can be made into. mm: real width of the board, tbd prices until the owner sets them */
GX.blanks = {
  earrings: { n: 'Earrings', mm: 42, pair: 1, hang: 'hook', price: 14, base: 'heart' }, keychain: { n: 'Keychain', mm: 60, hang: 'ring', price: 12, base: 'round' }, ornament: { n: 'Ornament', mm: 85, hang: 'twine', price: 14, base: 'circle' },
  tag: { n: 'Basket or gift tag', mm: 90, hang: 'twine', price: 12, base: 'tag' }, magnet: { n: 'Magnet', mm: 70, price: 10, base: 'cloud' }, sign: { n: 'Door sign, 16 inch', mm: 406, price: 55, base: 'circle' }
};
