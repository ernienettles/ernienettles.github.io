/* Ready-made word designs, by style. All drawn here, with open license fonts, and every piece can be changed.
   Places and sizes are parts of a 100-wide page, like the rest of the ready-made designs. */
import { maker, newId } from './layouts.js';
const group = f => size => { const m = maker(size), k = size / 100;
  /* a drawn piece that isn't one of the shapes: its own path in a w0 by h0 box */
  m.o = (d, w0, h0, x, y, w, fill, o = {}) => { const { h, ...r } = o; m.items.push({ id: newId(), t: 'shape', sh: 'own', d, w0, h0, r: 0, x: x * k, y: y * k, w: w * k, h: (h ?? w * h0 / w0) * k, fill, ...r }); return m.items.at(-1); };
  /* weld pieces so they cut as one, while each can still be changed */
  m.weld = (...l) => { const id = newId(); l.forEach(i => { i.wid = id; i.wop = 'unite'; }); return l; }; f(m); return m.items; };
const OLIVE = '#46502D', ROSE = '#8A4F4C', INK = '#33302B', NAVY = '#1F2F4D', RED = '#A8322D', GOLD = '#D9A441', RUST = '#A4532B', BROWN = '#5E3A22', TEAL = '#2F6F73', CREAM = '#FFF7EC', MAROON = '#6E1F2B', GREEN = '#24543C';
/* a baseball script tail, a pen flourish, a rope loop, a bat, laces, a plate */
const TAIL = 'M200 2C190 17 152 27 106 28C66 29 30 25 3 14L15 27L2 39C44 49 92 50 130 43C170 35 194 20 200 2Z', FLOUR = 'M0 21C18 6 42 4 58 14C68 20 78 20 86 13C93 7 92 0 85 1C78 2 78 13 90 16C97 18 103 18 110 16C122 13 122 2 115 1C108 0 107 7 114 13C122 20 132 20 142 14C158 4 182 6 200 21C180 11 158 11 144 18C132 25 118 25 109 18.500C103 20.500 97 20.500 91 18.500C82 25 68 25 56 18C42 11 20 11 0 21Z';
const SWASH = 'M0 24C40 6 78 4 112 13C142 21 170 20 200 4C176 26 142 30 110 21C76 12 42 14 0 24Z', BAT = 'M0 9C0 6 2 5 5 5.500L10 7C40 7 70 5 110 2C140 0 170 0 190 2C197 3 200 6 200 10C200 14 197 17 190 18C170 20 140 20 110 18C70 15 40 13 10 13L5 14.500C2 15 0 14 0 9Z';
/* the rope is a ring of twisted strands with a hair of space between them */
const strand = a => { const P = (r, t) => [50 + r * Math.cos(a + t), 50 + r * Math.sin(a + t)].map(v => v.toFixed(2)).join(' '); return `M${P(49.5, 0)}C${P(50.5, .07)} ${P(49, .13)} ${P(47, .16)}C${P(45.5, .19)} ${P(44.5, .22)} ${P(43.5, .24)}C${P(42, .22)} ${P(42.5, .12)} ${P(44.5, .08)}C${P(46.5, .05)} ${P(48, .03)} ${P(49.5, 0)}Z`; };
const ROPE = Array.from({ length: 44 }, (_, i) => strand(i / 44 * Math.PI * 2)).join(''), PENNANT = 'M0 0L200 50L0 100Z', PLATE = 'M0 0H100V55L50 100L0 55Z';
const two = (c, w = 8, c2, w2 = 5) => ({ line: { c, w }, line2: { c: c2, w: w2 } }), thick = c => ({ line: { c, w: 4 } }), block = (c, d = 14, a = 45) => ({ shade: { k: 'block', c, d, a, b: 0, o: 100 } });
const EACH = {
  Calligraphy: [
    ['Name with a flourish', m => { m.t('Eleanor', 50, 42, 82, 'great-vibes', OLIVE); m.o(FLOUR, 200, 25, 50, 66, 62, ROSE); }],
    ['The family name', m => { m.t('The', 50, 24, 20, 'alex-brush', ROSE); m.t('Hendersons', 50, 45, 90, 'alex-brush', INK); m.t('EST. 2014', 50, 67, 30, 'cinzel', ROSE, { ls: .2 }); }],
    ['Big letter and a name', m => { m.t('H', 50, 46, 58, 'pinyon-script', '#C9D3C4', { tall: 78 }); m.t('HARRISON', 50, 50, 70, 'cinzel', OLIVE, { ls: .16 }); }],
    ['Bride to be', m => { m.t('Bride', 50, 40, 70, 'monsieur-la-doulaise', ROSE); m.t('TO BE', 50, 66, 26, 'cormorant-sc', INK, { ls: .34 }); }],
    ['Two names', m => { m.t('Olivia', 40, 26, 58, 'parisienne', INK); m.t('&', 50, 48, 13, 'great-vibes', ROSE, { tall: 18 }); m.t('James', 60, 68, 56, 'parisienne', INK); }],
    ['It is well', m => { m.t('it is', 34, 28, 30, 'allura', ROSE); m.t('well', 52, 47, 60, 'allura', OLIVE); m.t('WITH MY SOUL', 50, 71, 60, 'cormorant-sc', INK, { ls: .18 }); }],
    ['Joined with a line', m => { m.weld(m.t('Charlotte', 50, 44, 86, 'sacramento', OLIVE), m.o(SWASH, 200, 28, 50, 53.5, 88, OLIVE, { h: 7 })); }],
    ['Name in a wreath', m => { m.s('laurel', 50, 50, 92, '#ACBEB2'); m.t('Amelia', 50, 48, 56, 'great-vibes', OLIVE); }],
    ['Home sweet home', m => { m.t('home', 50, 26, 46, 'italianno', INK); m.t('SWEET', 50, 47, 46, 'cinzel', ROSE, { ls: .24 }); m.t('home', 50, 68, 46, 'italianno', INK); }],
    ['Blessed beyond measure', m => { m.t('Blessed', 50, 36, 80, 'corinthia', OLIVE); m.s('line', 50, 57, 50, ROSE, { h: .6 }); m.t('BEYOND MEASURE', 50, 65, 62, 'cormorant-sc', INK, { ls: .14 }); }],
    ['Mrs.', m => { m.t('Mrs.', 50, 38, 48, 'imperial-script', ROSE); m.t('Whitaker', 50, 64, 74, 'imperial-script', INK); }],
    ['Grace upon grace', m => { m.t('grace', 34, 27, 48, 'petit-formal-script', OLIVE); m.t('upon', 50, 47, 20, 'alex-brush', ROSE); m.t('grace', 66, 67, 48, 'petit-formal-script', OLIVE); }],
    ['Name on a banner', m => { m.o('M0 6H18V0H182V6H200L190 21L200 36H176V30H24V36H0L10 21Z', 200, 36, 50, 50, 98, '#E8D3CB'); m.t('Josephine', 50, 48, 62, 'alex-brush', ROSE); }],
    ['Love you more', m => { m.t('love you', 50, 36, 66, 'tangerine', INK); m.weld(m.t('more', 50, 60, 50, 'great-vibes', ROSE), m.s('heart', 82, 62, 9, ROSE)); }]
  ],
  Western: [
    ['Wanted poster', m => { m.s('line', 50, 24, 84, BROWN, { h: 1.2 }); m.t('HOWDY', 50, 42, 84, 'ewert', BROWN); m.t('Y’ALL', 50, 63, 40, 'rye', RUST, { ls: .1 }); m.s('line', 50, 76, 84, BROWN, { h: 1.2 }); }],
    ['Rope circle', m => { m.o(ROPE, 100, 100, 50, 50, 90, '#B98A56'); m.t('Country', 50, 40, 62, 'yellowtail', BROWN); m.t('ROADS', 50, 59, 50, 'sancreek', RUST); m.s('star', 50, 76, 8, GOLD); }],
    ['Arched ranch name', m => { m.t('CIRCLE H RANCH', 50, 32, 90, 'smokum', BROWN, { curve: 34 }); m.s('horseshoe', 50, 57, 22, RUST); m.t('EST. 1998', 50, 78, 36, 'rye', BROWN); }],
    ['Stacked with stars', m => { m.t('LONG LIVE', 50, 28, 60, 'sancreek', TEAL); m.t('Cowgirls', 50, 50, 92, 'lobster', RUST, two(CREAM, 7, BROWN, 4)); for (const [x, w] of [[36, 5], [50, 8], [64, 5]]) m.s('star', x, 73, w, GOLD); }],
    ['Leopard and leather', m => { m.t('wild', 50, 34, 64, 'yellowtail', 'p-leopard', { line: { c: BROWN, w: 4 } }); m.t('WEST', 50, 63, 70, 'holtwood-one-sc', BROWN); }],
    ['Boots and a name', m => { m.t('Rodeo', 50, 34, 72, 'kaushan-script', RUST); m.t('QUEEN', 50, 58, 72, 'rye', TEAL); m.s('boot', 14, 74, 12, BROWN); m.s('boot', 86, 74, 12, BROWN, { fx: 1 }); m.t('since 2016', 50, 76, 36, 'special-elite', BROWN); }],
    ['Saloon sign', m => { m.o('M8 0H192L200 10V50L192 60H8L0 50V10ZM11 5L5 12V48L11 55H189L195 48V12L189 5Z', 200, 60, 50, 50, 98, BROWN); m.t('SALOON', 50, 50, 78, 'ewert', RUST, { tall: 24 }); }],
    ['Hat on top', m => { m.s('hat', 50, 25, 32, BROWN); m.t('Mama’s', 50, 46, 60, 'yellowtail', RUST); m.t('LITTLE COWBOY', 50, 66, 86, 'sancreek', BROWN); }],
    ['Brand on the ranch', m => { m.o('M50 0L100 50L50 100L0 50ZM50 8L8 50L50 92L92 50Z', 100, 100, 50, 44, 58, BROWN); m.t('JB', 50, 44, 24, 'rye', RUST, { tall: 24 }); m.t('CATTLE CO.', 50, 86, 70, 'smokum', BROWN, { ls: .06 }); }],
    ['Desert sunset', m => { m.s('half', 50, 34, 54, 'g:#F0B45A,#D9643A,180', { h: 27 }); m.s('cactus', 30, 36, 13, GREEN); m.s('cactus', 72, 39, 9, GREEN); m.t('Desert', 50, 58, 68, 'lobster', RUST); m.t('SOUL', 50, 77, 34, 'rye', BROWN, { ls: .2 }); }],
    ['Bold with a shadow', m => { m.t('GIDDY UP', 50, 50, 90, 'bevan', '#E9C27B', { line: { c: BROWN, w: 5 }, ...block(BROWN, 18) }); }],
    ['Joined to cut', m => { m.weld(m.t('Cowboy', 50, 44, 84, 'lobster', BROWN), m.o(SWASH, 200, 28, 50, 60, 80, BROWN, { h: 8 }), m.s('star', 92, 58, 10, BROWN)); }],
    ['Turquoise and star', m => { m.t('SOUTHERN', 50, 36, 60, 'arbutus', TEAL); m.s('star', 50, 55, 12, GOLD); m.s('line', 27, 55, 26, BROWN, { h: .9 }); m.s('line', 73, 55, 26, BROWN, { h: .9 }); m.t('made', 50, 74, 38, 'yellowtail', BROWN); }],
    ['Cow print', m => { m.t('MOO', 50, 36, 66, 'chango', 'p-cow', { line: { c: INK, w: 5 } }); m.t('RANCH LIFE', 50, 68, 72, 'rye', BROWN); }]
  ],
  Sports: [
    ['Script with a tail', m => { m.weld(m.t('Allstars', 50, 42, 78, 'lobster', RED), m.o(TAIL, 200, 50, 52, 58.5, 82, RED)); m.t('BASEBALL', 50, 63.4, 34, 'graduate', '#FFFFFF', { ls: .12, r: -2 }); }],
    ['Varsity letters', m => { m.t('VARSITY', 50, 50, 90, 'graduate', NAVY, two('#FFFFFF', 8, RED, 5)); }],
    ['Arched team name', m => { m.t('HOME TEAM', 50, 36, 88, 'graduate', MAROON, { curve: 30, ...two('#FFFFFF', 7, GOLD, 4) }); m.t('24', 50, 66, 32, 'graduate', GOLD, { line: { c: MAROON, w: 7 }, tall: 34 }); }],
    ['Name and number', m => { m.t('12', 50, 58, 54, 'alfa-slab-one', '#D5DCE6', { tall: 60 }); m.t('Harrison', 50, 52, 88, 'mr-dafoe', NAVY, { line: { c: '#FFFFFF', w: 10 } }); }],
    ['Baseball mom', m => { m.t('Baseball', 50, 32, 82, 'lobster', RED); m.t('M', 23, 63, 26, 'graduate', NAVY, { tall: 28, ...thick(NAVY) }); m.s('baseball', 50, 63, 23, NAVY); m.t('M', 77, 63, 26, 'graduate', NAVY, { tall: 28, ...thick(NAVY) }); }],
    ['Game day', m => { m.t('GAME', 50, 36, 80, 'holtwood-one-sc', GREEN); m.t('day', 50, 60, 48, 'mr-dafoe', GOLD, { line: { c: GREEN, w: 8 } }); m.s('football', 12, 62, 17, BROWN, { r: -18 }); m.s('football', 88, 62, 17, BROWN, { r: 18 }); }],
    ['Pennant', m => { m.o(PENNANT, 200, 100, 51, 50, 96, NAVY); m.s('line', 4, 50, 2.4, GOLD, { h: 50 }); m.t('TEAM', 28, 50, 38, 'graduate', CREAM); m.t('24', 61, 50, 12, 'graduate', GOLD, { tall: 12 }); }],
    ['Crossed bats', m => { m.o(BAT, 200, 20, 50, 50, 92, '#B98A56', { r: -35 }); m.o(BAT, 200, 20, 50, 50, 92, '#B98A56', { r: 215 }); m.s('circle', 50, 50, 42, '#FFFFFF', { line: { c: NAVY, w: 5 } }); m.t('07', 50, 50, 26, 'graduate', RED, { tall: 24 }); }],
    ['Home plate', m => { m.o(PLATE, 100, 100, 50, 50, 78, '#FFFFFF', { line: { c: NAVY, w: 5 } }); m.t('SLUGGER', 50, 33, 62, 'graduate', NAVY, thick(NAVY)); m.t('8', 50, 60, 20, 'alfa-slab-one', RED, { tall: 32 }); }],
    ['Friday night lights', m => { m.t('FRIDAY NIGHT', 50, 34, 74, 'bebas-neue', INK, { ls: .1 }); m.t('LIGHTS', 50, 56, 86, 'alfa-slab-one', GOLD, { line: { c: INK, w: 5 }, ...block(INK, 16) }); for (const x of [32, 50, 68]) m.s('star', x, 78, 7, INK); }],
    ['Tall split name', m => { m.t('YOUR TEAM', 50, 36, 88, 'graduate', INK, thick(INK)); m.s('line', 50, 50, 90, '#8C6BB1', { h: 5 }); m.t('CHEER SQUAD', 50, 63, 76, 'graduate', '#5B3E86', thick('#5B3E86')); }],
    ['Number with a name', m => { m.t('MASON', 50, 26, 58, 'graduate', NAVY, { ls: .08, ...thick(NAVY) }); m.t('10', 50, 60, 56, 'graduate', RED, { ...two('#FFFFFF', 6, NAVY, 5), tall: 52 }); }],
    ['Coach', m => { m.weld(m.t('Coach', 50, 40, 78, 'yellowtail', GREEN), m.o(TAIL, 200, 50, 52, 56.6, 84, GREEN)); m.t('MILLER', 50, 61.3, 30, 'graduate', '#FFFFFF', { ls: .14, r: -2 }); }],
    ['Dance team', m => { m.t('dance', 50, 36, 72, 'kaushan-script', '#C2447A', two('#FFFFFF', 7, INK, 4)); m.t('MAMA', 50, 64, 74, 'graduate', INK, { ls: .1, ...thick(INK) }); m.s('star', 13, 40, 7, GOLD); m.s('star', 88, 30, 9, GOLD); }]
  ]
};
export const MORE_WORDS = Object.entries(EACH).flatMap(([g, l]) => l.map(([n, f]) => ({ g, n, make: group(f) })));
