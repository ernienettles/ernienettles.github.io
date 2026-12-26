/* Sizes, ready-made lettering, and the small helpers every ready-made design is built with. */
import { fitText, shapeOf } from './draw.js';
import { SIZEMORE } from './extra.js';
export const newId = () => 'i' + Math.random().toString(36).slice(2, 9);
const px = (g, n, w, h) => ({ g, n, w, h, dpi: 96 }), inch = (g, n, w, h, dpi = 300) => ({ g, n, w: Math.round(w * dpi), h: Math.round(h * dpi), dpi });
export const FORMATS = {
  square: px('Online', 'Square post', 1080, 1080), post: px('Online', 'Tall post', 1080, 1350), story: px('Online', 'Story', 1080, 1920), wide: px('Online', 'Wide post', 1200, 630), cover: px('Online', 'Facebook cover', 1640, 624), shop: px('My shop', 'Product photo', 1200, 1200), front: px('My shop', 'Front page or blog picture', 1600, 1000),
  flyer: inch('Print', 'Flyer', 8.5, 11, 200), card: inch('Print', 'Card, 4 × 6', 4, 6), wcard: inch('Print', 'Card, 6 × 4', 6, 4), biz: inch('Print', 'Business card', 3.5, 2), tag: inch('Print', 'Hang tag', 2, 3.5), label: inch('Print', 'Candle label', 3, 2), sticker: inch('Print', 'Sticker', 3, 3),
  round: inch('For the laser', 'Round sign or 10 inch square', 10, 10, 200), sign: inch('For the laser', 'Wide sign', 11, 8, 200), hang: inch('For the laser', 'Door hanger', 8, 11, 200), clipf: inch('For the laser', 'Hair claw clip front', 4, 1.5), orn: inch('For the laser', 'Ornament or keychain', 3.5, 3.5)
};
for (const k in SIZEMORE) FORMATS[k] ||= SIZEMORE[k];
/* move a design to a new size. Things that cover the whole page still do; everything else keeps its shape and its place. */
export function resized(d, w, h, dpi = d.dpi) {
  const k = Math.min(w / d.w, h / d.h), items = d.items.map(i => { const o = JSON.parse(JSON.stringify(i)), full = !(i.r % 90) && i.t !== 'text' && i.w >= d.w * .97 && i.x - i.w / 2 <= d.w * .02, tall = !(i.r % 90) && i.t !== 'text' && i.h >= d.h * .97 && i.y - i.h / 2 <= d.h * .02; o.w = full ? i.w * w / d.w : i.w * k; o.h = tall ? i.h * h / d.h : i.h * k; o.x = full ? i.x * w / d.w : w / 2 + (i.x - d.w / 2) * k; o.y = tall ? i.y * h / d.h : h / 2 + (i.y - d.h / 2) * k;
    /* things along an edge stay along it */
    if (!full && !tall) { const edge = (p, s, S, N) => { const a = (p - s / 2) / S, b = (p + s / 2) / S; return a < .14 && b < .5 ? N === w ? (p * k) : p * k : b > .86 && a > .5 ? N - (S - p) * k : null; }, a = edge(i.x, i.w, d.w, w), b = edge(i.y, i.h, d.h, h); if (a != null && b != null) { o.x = a; o.y = b; } } if (i.size) o.size = i.size * k; return o; }); return { w, h, dpi, items };
}
/* the page a customer's picture starts on: 6 inches on its longest side, with a little room around it */
export const jobPage = (w, h) => { const k = 1800 / Math.max(w, h), m = 200; return { w: w * k + m, h: h * k + m, dpi: 300, bg: 'none', at: { x: (w * k + m) / 2, y: (h * k + m) / 2, w: w * k, h: h * k } }; };
export const frameFor = (w, h) => ({ t: 'pic', src: '', w, h, r: 0, frame: 1 });

/* ---- helpers for writing a design by hand. Places and sizes are parts of a 100-wide page, measured from the top left. ---- */
export function maker(W = 1000, H = W) {
  const k = W / 100, l = []; const add = o => { l.push({ id: newId(), r: 0, ...o }); return l.at(-1); };
  return {
    items: l, W, H,
    /* s('bow', x, y, wide, color, {h, r, fx, line, o…}). Its height follows from its real shape unless h is given. */
    s: (sh, x, y, w, fill, o = {}) => { const q = shapeOf(sh); const { h, ...r } = o; return add({ t: 'shape', sh, x: x * k, y: y * k, w: w * k, h: (h ?? w * q.h / q.w) * k, fill, ...r }); },
    /* t('words', x, y, wide, font, color, {tall…}). The letters are sized so the line comes out `wide`. `tall` keeps short words from getting huge. */
    t: (text, x, y, w, font, fill, o = {}) => { const { tall, ...r } = o; const i = add({ t: 'text', text, font, fill, size: 100, x: x * k, y: y * k, w: 10, h: 10, align: 'center', ls: 0, lh: 1.15, auto: 1, ...r }); fitText(i); i.size *= w * k / i.w; if (tall && i.size > tall * k) i.size = tall * k; return fitText(i); },
    /* an empty spot for a picture */
    p: (x, y, w, h, o = {}) => add({ ...frameFor(w * k, h * k), x: x * k, y: y * k, ...o })
  };
}
const group = f => size => { const m = maker(size); f(m); return m.items; }, C = '#46502D', W = '#8A4F4C', B = '#F2C3BB', G = '#ACBEB2';
/* lettering she can drop in with one tap */
export const WORDS = [
  { n: 'Script over block', make: group(m => { m.t('HANDMADE', 50, 40, 90, 'alfa-slab-one', C); m.t('with love', 50, 53, 62, 'brush', W, { line: { c: '#FFFFFF', w: 7 } }); }) },
  { n: 'Banner', make: group(m => { m.s('ribbon', 50, 50, 96, W, { h: 24 }); m.t('NEW TODAY', 50, 50.5, 62, 'yeseva-one', '#FFFFFF', { ls: .06 }); }) },
  { n: 'Curved name', make: group(m => { m.t('Sweet Home', 50, 40, 80, 'lobster', C, { curve: 34 }); m.s('heart', 50, 53, 9, W); m.t('EST. 2025', 50, 64, 34, 'yeseva-one', C, { ls: .14 }); }) },
  { n: 'Retro shadow', make: group(m => { m.t('howdy', 50, 50, 88, 'lobster', '#E37B34', { line: { c: '#FFF7EC', w: 7 }, shade: { k: 'block', c: '#7A3E1D', d: 16, a: 45, b: 0, o: 100 } }); }) },
  { n: 'Price', make: group(m => { m.s('scallop', 50, 50, 70, B); m.t('only', 50, 34, 22, 'brush', W); m.t('$25', 50, 53, 46, 'alfa-slab-one', C); }) },
  { n: 'Leopard name', make: group(m => { m.t('mama', 50, 50, 88, 'brush', 'p-leopard', { line: { c: '#FFFFFF', w: 7 }, line2: { c: '#3A2A20', w: 3 } }); }) },
  { n: 'Between two lines', make: group(m => { m.s('line', 50, 34, 74, C, { h: .8 }); m.t('THE HARPERS', 50, 45, 74, 'yeseva-one', C, { ls: .08 }); m.t('est. 2012', 50, 57, 30, 'brush', W); m.s('line', 50, 66, 74, C, { h: .8 }); }) },
  { n: 'Sale', make: group(m => { m.s('burst', 50, 50, 82, W); m.t('BIG', 50, 38, 26, 'alfa-slab-one', '#FFFFFF'); m.t('SALE', 50, 56, 46, 'alfa-slab-one', '#FFFFFF'); }) },
  { n: 'Blessed', make: group(m => { m.s('laurel', 50, 50, 84, G); m.t('blessed', 50, 48, 48, 'brush', C); }) },
  { n: 'Western', make: group(m => { m.t('SADDLE UP', 50, 42, 88, 'rye', '#7A3E1D'); m.s('horseshoe', 50, 60, 16, '#B97A63'); m.s('star', 34, 60, 8, '#D9B25C'); m.s('star', 66, 60, 8, '#D9B25C'); }) },
  { n: 'Baby', make: group(m => { m.s('cloud', 50, 46, 86, '#DDEBF2'); m.t('sleep tight', 50, 50, 56, 'chewy', '#7F9DB0'); m.s('starlets', 76, 30, 14, '#F2C230'); }) },
  { n: 'Label', make: group(m => { m.s('round', 50, 50, 80, G, { h: 26, round: 100 }); m.t('order yours', 50, 50, 56, 'brush', C); }) }
];
