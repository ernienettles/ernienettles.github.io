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
