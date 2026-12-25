/* Holiday, school, baby and sports designs. All original, drawn from the shop's shapes, the extra art below and free fonts. */
import { BASIC } from '../draw.js';

/* art made for these designs, each in a 100 by 100 box */
export const HOLIDAY_ART = {
  hmaple: ['Maple leaf', 'M50 0L58 17L69 11L66 33L82 20L85 30L100 28L92 42L98 49L72 66L75 74L54 71L53 100H47L46 71L25 74L28 66L2 49L8 42L0 28L15 30L18 20L34 33L31 11L42 17Z'],
  hacorn: ['Acorn', 'M46 0H55L54 12C78 13 92 25 93 40H7C8 25 22 13 45 12ZM12 45H88C87 70 70 86 50 100C30 86 13 70 12 45Z'],
  hwitch: ['Witch hat', 'M62 0C58 10 60 16 66 22L60 24L78 72C92 74 100 80 100 85C100 94 78 100 50 100C22 100 0 94 0 85C0 80 8 74 22 72L44 18C47 9 54 3 62 0Z'],
  hbat: ['Bat', 'M50 32L56 18L62 30C76 24 88 14 100 0C99 20 98 42 94 66C86 56 78 56 72 70C66 62 58 66 50 100C42 66 34 62 28 70C22 56 14 56 6 66C2 42 1 20 0 0C12 14 24 24 38 30L44 18Z'],
  hegg: ['Plain egg', 'M50 0C78 0 100 40 100 64C100 86 78 100 50 100C22 100 0 86 0 64C0 40 22 0 50 0Z'],
  hstock: ['Plain stocking', 'M4 0H70V46C70 58 76 60 86 64C100 70 104 84 97 92C91 99 78 100 62 100H40C18 100 4 88 4 68Z'],
  hcandy: ['Candy corn', 'M50 0C60 0 68 8 74 24L98 86C102 95 96 100 88 100H12C4 100 -2 95 2 86L26 24C32 8 40 0 50 0Z'],
  hcandytop: ['Candy corn top', 'M50 0C60 0 68 8 74 24L76.3 30H23.700L26 24C32 8 40 0 50 0Z'],
  hcandymid: ['Candy corn middle', 'M23.700 30H76.300L89.500 64H10.500Z'],
  hcandylow: ['Candy corn bottom', 'M10.500 64H89.500L98 86C102 95 96 100 88 100H12C4 100 -2 95 2 86Z'],
  hcrayon: ['Crayon', 'M42 0H58L70 20H30ZM24 23H76V32H24ZM24 36H76V84H24ZM24 88H76V100H24Z'],
  hrocket: ['Rocket', 'M50 0C66 14 72 34 70 56L88 74V92L68 80H32L12 92V74L30 56C28 34 34 14 50 0ZM50 26A9 9 0 0 0 50 44A9 9 0 0 0 50 26ZM40 84H60L50 100Z'],
  hcross: ['Rounded cross', 'M42 0H58Q62 0 62 5V28H88Q93 28 93 33V46Q93 51 88 51H62V95Q62 100 58 100H42Q38 100 38 95V51H12Q7 51 7 46V33Q7 28 12 28H38V5Q38 0 42 0Z'],
  hpie: ['Pie', 'M50 6C76 6 92 22 96 44H4C8 22 24 6 50 6ZM50 16L44 30H56ZM30 22L28 36L38 32ZM70 22L62 32L72 36ZM0 49H100L96 60H4ZM10 65H90L80 94H20Z'],
  hskate: ['Ice skate', 'M22 0H56V34C62 44 84 44 92 54C96 60 96 68 94 72H14C18 48 22 30 22 0ZM60 12H40V16H60ZM60 24H40V28H60ZM24 76H30V86H70V76H76V86H88C94 86 96 82 96 78H100C100 90 94 94 88 94H8V86H24Z'],
  htool: ['Wrench', 'M26 0V22L50 34L74 22V0C96 8 104 30 88 42C76 49 68 51 66 57V88C66 96 60 100 50 100C40 100 34 96 34 88V57C32 51 24 49 12 42C-4 30 4 8 26 0Z'],
  hhammer: ['Hammer', 'M14 4H62C80 4 92 12 100 30C88 24 78 24 66 30V34H60L62 100H40L42 34H14Z'],
  hbunnyback: ['Bunny from behind', 'M38 34C26 20 20 4 28 1C36 -2 46 14 48 32H52C54 14 64 -2 72 1C80 4 74 20 62 34C70 38 74 45 73 52C86 58 94 70 94 82C94 94 84 100 74 100H26C16 100 6 94 6 82C6 70 14 58 27 52C26 45 30 38 38 34Z'],
  hhelmet: ['Football helmet', 'M42 0C70 0 90 18 90 44L88 52H62C58 52 56 56 58 60L62 80C50 88 26 88 12 78C2 66 0 52 0 42C0 18 18 0 42 0ZM40 50A7 7 0 0 0 40 64A7 7 0 0 0 40 50ZM66 58H100L96 90H72L70 82H88L90 74H70L68 66H92V64H66Z'],
  hpom: ['Pom pom', 'M50 0L56 20L68 4L68 26L86 14L78 34L98 32L82 46L100 56L80 58L92 74L72 68L74 90L60 74L52 96L46 74L30 92L32 70L12 78L24 60L2 60L20 48L2 34L22 36L14 16L32 28L32 6L44 22Z']
};
Object.assign(BASIC, HOLIDAY_ART);

/* ---- small building blocks ---- */
const w1 = '#FFFDF8', cream = '#F8EEDC', ink = '#2F2A26', red = '#B5313A', deep = '#7E1F2B', pine = '#2F4A3A', green = '#4F7350', sage = '#9DB39A', gold = '#D9B25C', wood = '#C99B62', brown = '#5A3A24', navy = '#24395A', pink = '#EE8FA0', blush = '#F6D5CF', rose = '#C9707F', orange = '#DF7A35', mustard = '#E0A834', sky = '#A6CDE0', teal = '#2F8F8B', plum = '#5B3A63', lav = '#B9A3D0', mint = '#BFDCCB', butter = '#F6DD8D';
const T = 'alfa-slab-one', rad = d => d * Math.PI / 180;
/* a layered board: rim, then the face */
const board = (m, sh, rim, face, w = 91, y = 50, h, gap = 5) => { m.s(sh, 50, y, w, rim, h ? { h } : {}); m.s(sh, 50, y, w - gap, face, h ? { h: h - gap } : {}); };
const petals = (m, x, y, w, a, b, c, sh = 'flower') => { m.s(sh, x, y, w, a, { h: w }); m.s(sh, x, y, w * .64, b, { h: w * .64, r: 36 }); m.s('circle', x, y, w * .26, c); };
/* flowers with leaves tucked behind. dir flips it for the other side. */
const posy = (m, x, y, s, [a, b, c, l, l2 = l], r = 0, d = 1) => { const p = (u, v) => { const q = rad(r); u *= d; return [x + (u * Math.cos(q) - v * Math.sin(q)) * s, y + (u * Math.sin(q) + v * Math.cos(q)) * s]; }; for (const [u, v, q, w, col] of [[-.95, .1, -82, .3, l], [.95, .1, 82, .3, l], [-.62, -.52, -42, .28, l2], [.62, -.52, 42, .28, l2], [-.6, .52, -130, .26, l2], [.6, .52, 130, .26, l2]]) { const [X, Y] = p(u, v); m.s('leaf', X, Y, w * s, col, { r: q * d + r }); } const f = (u, v, w, ...k) => { const [X, Y] = p(u, v); petals(m, X, Y, w * s, ...k); }; f(-.56, .1, .66, b, a, c, 'daisy'); f(.58, .06, .62, b, a, c); f(0, 0, .95, a, b, c, 'scallop'); };
/* leaves all the way round a circle, or part of one */
const wreath = (m, cx, cy, R, n, w, cols, { sh = 'leaf', from = 0, to = 360, tilt = 32 } = {}) => { const full = to - from >= 360; for (let i = 0; i < n; i++) { const t = from + (to - from) * (full ? i / n : i / (n - 1)), s = i % 2 ? 1 : -1, r = R + s * w * .55; m.s(sh, cx + Math.cos(rad(t)) * r, cy + Math.sin(rad(t)) * r, w, cols[i % cols.length], { r: t + 180 - s * tilt }); } };
const dots = (m, l, w, c, sh = 'circle') => l.forEach(([x, y, k = 1], i) => m.s(sh, x, y, w * k, Array.isArray(c) ? c[i % c.length] : c));
const around = (m, cx, cy, R, n, w, c, sh = 'circle', o = {}) => { for (let i = 0; i < n; i++) { const t = rad(i * 360 / n + (o.from || 0)); m.s(sh, cx + Math.cos(t) * R, cy + Math.sin(t) * R, w, Array.isArray(c) ? c[i % c.length] : c, { r: o.turn ? i * 360 / n + 90 : 0 }); } };
/* a string of bulbs along a dip */
const bulbs = (m, x0, x1, y, dip, n, w, cols, wire) => { for (let i = 0; i < n; i++) { const u = i / (n - 1), x = x0 + (x1 - x0) * u, v = 1 - (2 * u - 1) ** 2; if (i < n - 1) { const u2 = (i + 1) / (n - 1), a = y + dip * v, b = y + dip * (1 - (2 * u2 - 1) ** 2), X = x0 + (x1 - x0) * u2; m.s('rect', (x + X) / 2, (a + b) / 2, Math.hypot(X - x, b - a) + .3, wire, { h: .7, r: Math.atan2(b - a, X - x) * 180 / Math.PI }); } m.s('rect', x, y + dip * v + w * .2, w * .42, wire, { h: w * .5 }); m.s('hegg', x, y + dip * v + w * .95, w * .72, cols[i % cols.length], { h: w * 1.15, r: 180 }); } };
const bunting = (m, x0, x1, y, dip, n, cols) => { const w = (x1 - x0) / n; for (let i = 0; i < n; i++) { const u = (i + .5) / n; m.s('tri', x0 + w * (i + .5), y + dip * (1 - (2 * u - 1) ** 2) + w * .42, w * .9, cols[i % cols.length], { h: w * .85, r: 180 + (1 - 2 * u) * -14 }); } };
const bear = (m, x, y, w, a, b, d) => { m.s('circle', x, y + w * .06, w * .8, d); m.s('circle', x - w * .335, y - w * .32, w * .2, b); m.s('circle', x + w * .335, y - w * .32, w * .2, b); m.s('bear', x, y, w, a); m.s('circle', x, y + w * .2, w * .4, b); m.s('muzzle', x, y + w * .2, w * .36, b); m.s('hegg', x, y + w * .14, w * .13, d, { h: w * .09 }); m.s('circle', x, y + w * .265, w * .02, d); };
const D = [], add = (id, n, g, f, k, fonts, make) => D.push({ id: 'ho-' + id, n, g, k, f, art: 1, bg: 'none', fonts, make }), H = m => 100 * m.H / m.W;

/* ================= Christmas ================= */
add('merry', 'Merry and bright wreath', 'Christmas', 'round', 'christmas wreath holly door sign', ['great-vibes', 'cinzel'], m => {
  board(m, 'circle', pine, cream); m.s('circle', 50, 50, 74, 'none', { line: { c: '#8AA07F', w: 1.6 } }); wreath(m, 50, 50, 36.5, 44, 5.6, [green, pine, sage]); around(m, 50, 50, 37.5, 11, 3, red, 'circle', { from: 14 });
  m.t('Merry', 50, 40, 46, 'great-vibes', red); m.t('AND BRIGHT', 50, 57, 41, 'cinzel', pine, { ls: .06 }); m.s('bow', 50, 84, 24, deep); m.s('bow', 50, 83.500, 20, red);
});
add('ornname', 'Name ornament with holly', 'Christmas', 'orn', 'christmas ornament name personalized tree', ['dancing-script', 'josefin-sans'], m => {
  m.s('round', 50, 9.500, 12, gold, { h: 10 }); m.s('circle', 50, 9, 5, cream); m.s('circle', 50, 54, 82, red); m.s('circle', 50, 54, 76, w1); m.s('circle', 50, 54, 73, deep); dots(m, [[27, 36], [38, 27, .7], [74, 34, .8], [64, 26, .6], [22, 60, .7], [79, 60, .9], [32, 76, .7], [68, 77, .8]], 3, '#C9707F'); 
  m.s('holly', 50, 34, 30, '#7FA37B'); dots(m, [[47, 37], [53, 37], [50, 33.500]], 4, '#E8505A'); m.t('Amelia', 50, 56, 54, 'dancing-script', w1); m.t('2025', 50, 73, 17, 'josefin-sans', gold, { ls: .12 });
});
add('snowman', 'Let it snow snowman', 'Christmas', 'hang', 'winter snowman hat scarf door hanger', ['mountains-of-christmas'], m => {
  m.s('circle', 50, 94, 74, '#7F9DB0'); m.s('circle', 50, 46, 54, '#7F9DB0'); m.s('circle', 50, 94, 69, w1); m.s('circle', 50, 46, 49, w1);
  m.s('round', 50, 17, 40, ink, { h: 24, round: 16 }); m.s('round', 50, 24, 40, red, { h: 6, round: 0 }); m.s('round', 50, 30, 60, ink, { h: 6, round: 100 }); m.s('holly', 61, 23, 17, green); dots(m, [[60, 24.500], [63, 24]], 2.600, red);
  dots(m, [[40, 44], [60, 44]], 5, ink); m.s('tri', 54, 52, 5.500, orange, { h: 16, r: 100 }); dots(m, [[38, 58.500], [43, 61.500], [49.500, 63], [56, 62], [61, 59]], 2.200, ink); dots(m, [[33, 52], [67, 52]], 6, '#F7C9C4');
  m.s('round', 50, 71, 52, red, { h: 9, round: 100 }); m.s('round', 65, 82, 9, red, { h: 22, round: 20, r: -10 }); for (const x of [32, 42, 52, 62]) m.s('rect', x, 71, 2.400, w1, { h: 9 }); m.s('rect', 66.300, 88, 9, w1, { h: 2, r: -10 });
  m.t('let it', 44, 88, 25, 'mountains-of-christmas', navy); m.t('SNOW', 50, 105, 48, 'mountains-of-christmas', red);
});
add('truck', 'Farm fresh trees truck', 'Christmas', 'sign', 'christmas tree farm red truck vintage', ['rye', 'lobster'], m => {
  board(m, 'round', brown, cream, 92, 36.400, 64); m.t('FARM FRESH', 50, 16, 62, 'rye', pine); m.s('pinetree', 27, 31.500, 15, green, { r: -72 }); m.s('pinetree', 33, 30.500, 15, pine, { r: -66 }); m.s('circle', 32.500, 49.900, 9, cream); m.s('circle', 61.500, 49.900, 9, cream); m.s('truck', 47, 40, 50, red); for (const x of [32.500, 61.500]) { m.s('circle', x, 50, 6.500, ink); m.s('circle', x, 50, 3, '#C3CBD0'); }
  m.t('Trees', 82, 32, 17, 'lobster', red); m.s('snowflake', 82, 45, 7, sky); m.s('snowflake', 14.500, 24, 5, sky); m.s('rect', 50, 54.300, 78, brown, { h: 1 }); m.t('CUT YOUR OWN', 50, 60.500, 36, 'rye', brown);
});
add('joy', 'Joy with a nativity', 'Christmas', 'sign', 'christmas nativity manger faith religious joy', ['cinzel-decorative', 'great-vibes'], m => {
  board(m, 'round', gold, navy, 92, 36.400, 64, 3); dots(m, [[12, 14], [22, 9, .6], [35, 12, .7], [66, 11, .6], [78, 14], [89, 11, .7], [10, 34, .7], [90, 36, .8]], 1.500, butter); 
  m.t('J', 23, 32, 16, 'cinzel-decorative', w1, { tall: 42 }); m.s('circle', 50, 34.500, 38, butter); m.s('circle', 50, 34.500, 35, '#3C5680'); m.s('manger', 50, 33, 28, butter); m.t('Y', 79, 32, 23, 'cinzel-decorative', w1, { tall: 42 }); m.t('unto us a child is born', 53, 60.5, 46, 'great-vibes', gold);
});
add('cocoa', 'Hot cocoa bar', 'Christmas', 'round', 'hot chocolate cocoa winter kitchen', ['chewy', 'grand-hotel'], m => {
  board(m, 'scallop', brown, blush); m.t('hot cocoa', 50, 25, 48, 'grand-hotel', brown); m.s('coffee', 52, 55, 40, red); m.s('heart', 48, 60, 11, w1); dots(m, [[41, 43], [48, 41.500, 1.200], [55, 43]], 7, w1); m.s('candycane', 65, 42, 8, w1, { r: 18 }); m.s('candycane', 65, 42, 6.600, red, { r: 18 }); m.t('BAR', 49, 82, 24, 'chewy', brown, { ls: .1 }); m.s('star', 29, 81, 6, gold); m.s('star', 69, 81, 6, gold);
});
add('gingerfam', 'Gingerbread family', 'Christmas', 'sign', 'gingerbread cookies family name personalized', ['mountains-of-christmas', 'cherry-cream-soda'], m => {
  board(m, 'round', red, cream, 92, 36.400, 64); const g = (x, y, w, c) => { m.s('ginger', x, y, w, '#A9682F'); m.s('circle', x, y - w * .42, w * .36, '#A9682F'); dots(m, [[x - w * .07, y - w * .46], [x + w * .07, y - w * .46]], w * .06, w1); dots(m, [[x, y - w * .05], [x, y + w * .1]], w * .07, c); m.s('bowtie', x, y - w * .2, w * .3, c); };
  g(24, 38.5, 20, green); g(43, 37, 21, red); g(61, 41.5, 14, gold); g(76, 42, 13, teal); m.t('The Bakers', 50, 16.5, 46, 'mountains-of-christmas', red); m.t('BAKING UP MEMORIES', 50, 59.5, 52, 'cherry-cream-soda', pine);
});
add('stocking', 'Stocking tag', 'Christmas', 'orn', 'stocking tag name christmas gift', ['pacifico'], m => {
  m.s('hstock', 50, 55, 66, pine, { h: 78 }); m.s('hstock', 50, 54.700, 61, red, { h: 73 }); m.s('round', 44, 15, 60, pine, { h: 20, round: 45 }); m.s('round', 44, 15, 56, w1, { h: 16, round: 45 }); for (const [x, y, w] of [[36, 36, 12], [51, 45, 8], [35, 56, 9], [47, 70, 12], [66, 80, 9], [33, 76, 6], [55, 57, 5]]) m.s('snowflake', x, y, w, w1); m.t('Noah', 44, 14.500, 30, 'pacifico', red, { tall: 13 });
});
add('peace', 'Peace on earth dove', 'Christmas', 'orn', 'peace dove christmas faith ornament', ['cormorant-sc', 'pinyon-script'], m => {
  m.s('hoop', 50, 50, 90, gold); m.s('circle', 50, 50, 81, '#39546B'); wreath(m, 50, 50, 33.5, 17, 4.6, ['#9DB39A', '#C8D6BF'], { from: 25, to: 155 }); m.s('dove', 50, 35, 40, w1); m.t('Peace', 50, 58.5, 32, 'pinyon-script', w1); m.t('ON EARTH', 50, 68.5, 27, 'cormorant-sc', gold, { ls: .12 }); m.s('bethstar', 32, 23, 6, gold);
});
add('naughty', 'Dear Santa funny sign', 'Christmas', 'sign', 'funny santa naughty nice kids', ['fredoka', 'cookie'], m => {
  board(m, 'round', pine, w1, 92, 36.400, 64); m.t('Dear Santa,', 36, 16, 46, 'cookie', red); m.t('I CAN', 25, 32, 26, 'fredoka', pine); m.t('EXPLAIN', 31.500, 46, 39, 'fredoka', red); m.t('love, all of us', 30, 59.500, 32, 'cookie', pine); m.s('circle', 74, 36.4, 38, red); m.s('circle', 74, 36.4, 33.5, cream); m.s('ginger', 74, 36.4, 21, '#A9682F'); m.s('circle', 74, 27.2, 7.6, '#A9682F'); dots(m, [[72, 26.5], [76, 26.5]], 1.4, w1); m.s('half', 74, 29.6, 3.2, w1, { h: 1.4, r: 180 }); m.s('bowtie', 74, 32.4, 7, green); dots(m, [[74, 37], [74, 40]], 1.6, red);
});
add('skate', 'Skate with me', 'Christmas', 'round', 'ice skate winter vintage pine', ['sacramento', 'josefin-slab'], m => {
  board(m, 'circle', '#6F8FA3', '#EAF2F5'); dots(m, [[24, 34], [78, 32, .8], [20, 58, .7], [80, 62]], 6, sky, 'snowflake'); m.s('hskate', 42, 53, 33, '#7D5A3E', { h: 35, r: -8 }); m.s('hskate', 57, 55, 35, w1, { h: 37, r: 6, line: { c: '#6F8FA3', w: 3 } }); m.s('spray', 40, 36, 24, green, { r: -160 }); m.s('spray', 62, 35, 24, pine, { r: -18 }); m.s('holly', 52, 36, 16, green); dots(m, [[50, 37], [54, 37]], 2.600, red); m.t('skate with me', 50, 21.500, 48, 'sacramento', navy); m.t('WINTER 2025', 50, 81, 34, 'josefin-slab', navy, { ls: .1 });
});
add('camptree', 'Merry little cabin', 'Christmas', 'round', 'cabin camper woods lodge plaid christmas', ['lobster', 'special-elite'], m => {
  board(m, 'circle', brown, '#F4E6CC'); m.s('mountains', 50, 49.5, 54, '#A9BFC2'); m.s('pinetree', 23, 52, 14, pine); m.s('pinetree', 78, 50, 16, pine); m.s('pinetree', 31, 55, 11, green); m.s('camper', 53, 58, 38, red); m.s('round', 51, 71, 60, brown, { h: 1.2, round: 100 }); bulbs(m, 36, 68, 47.500, 2, 7, 2.300, [gold, w1, green], brown); m.t('Merry Camp-mas', 50, 24, 56, 'lobster', red, { curve: 18 }); m.t('EST. 2025', 50, 80, 26, 'special-elite', brown);
});
add('clipxmas', 'Christmas leopard clip', 'Christmas', 'clipf', 'hair clip front christmas leopard', ['brush'], m => {
  m.s('round', 50, 18.750, 93, red, { h: 31, round: 45 }); m.s('round', 50, 18.750, 89, 'p-leopard', { h: 27, round: 40 }); m.t('merry', 50, 16, 42, 'brush', w1, { line: { c: red, w: 9 }, line2: { c: w1, w: 3 } }); for (const [x, d] of [[15, 1], [85, 1]]) { m.s('tree', x, 18.500, 13, pine); m.s('star', x, 9.800, 4, gold); }
});
/* ================= Fall ================= */
add('hellofall', 'Hello fall pumpkin', 'Fall', 'hang', 'fall autumn pumpkin welcome door hanger', ['pacifico', 'yeseva-one'], m => {
  m.s('round', 52, 26, 11, '#6B4A2C', { h: 24, r: 12, round: 30 }); m.s('hegg', 27, 78, 45, '#B95A20', { h: 78 }); m.s('hegg', 73, 78, 45, '#B95A20', { h: 78 }); m.s('hegg', 37, 78, 46, orange, { h: 86 }); m.s('hegg', 63, 78, 46, orange, { h: 86 }); m.s('hegg', 50, 78, 42, '#EE9350', { h: 90 });
  m.s('leaf', 32, 33, 12, green, { r: -62 }); m.s('leaf', 70, 33, 11, '#6F8B4F', { r: 64 }); m.t('hello', 50, 66, 62, 'pacifico', w1); m.t('FALL', 50, 88, 50, 'yeseva-one', brown, { ls: .08 }); posy(m, 50, 39, 20, [cream, mustard, brown, green, '#8AA05F']);
});
add('spice', 'Pumpkin spice season', 'Fall', 'round', 'coffee pumpkin spice fall kitchen', ['oleo-script', 'bebas-neue'], m => {
  board(m, 'circle', '#8C4A22', '#FBEBD3'); wreath(m, 50, 50, 36, 11, 8, [orange, '#B5442D', mustard], { sh: 'hmaple', from: 200, to: 340, tilt: 20 }); m.s('coffee', 51.5, 46, 32, orange); m.s('round', 47, 53, 13, orange, { h: 11 }); m.s('pumpkin', 47.2, 52.5, 13, '#8C4A22'); m.t('Spice', 50, 72, 34, 'oleo-script', '#8C4A22'); m.t('SEASON', 50, 85, 22, 'bebas-neue', orange, { ls: .16 });
});
add('grateful', 'Grateful, thankful, blessed', 'Fall', 'hang', 'thanksgiving grateful thankful blessed', ['great-vibes', 'playfair-display'], m => {
  board(m, 'round', brown, cream, 90, 68.750, 128); m.s('hmaple', 28, 27, 22, '#B5442D', { h: 22, r: -18 }); m.s('hmaple', 71, 26, 22, orange, { h: 22, r: 20 }); m.s('hacorn', 40, 19, 9, '#7A5230', { h: 11, r: -12 }); m.s('hacorn', 60, 18, 9, '#7A5230', { h: 11, r: 14 }); petals(m, 50, 30, 23, mustard, cream, brown, 'sunflower'); 
  m.t('grateful', 50, 51, 52, 'great-vibes', brown); m.t('THANKFUL', 50, 72, 64, 'playfair-display', '#B5442D', { ls: .04 }); m.t('blessed', 50, 87, 46, 'great-vibes', brown); m.s('swirl', 50, 104, 46, sage); m.t('THE HARPERS', 50, 117, 50, 'playfair-display', green, { ls: .08 });
});
add('gobble', 'Gobble turkey', 'Fall', 'round', 'thanksgiving turkey funny kids', ['chewy'], m => {
  m.s('scallop', 50, 50, 91, brown); m.s('scallop', 50, 50, 86, '#FBEBD3'); const c = ['#B5442D', orange, mustard, teal, mustard, orange, '#B5442D']; c.forEach((q, i) => { const t = -150 + i * 20; m.s('hegg', 50 + Math.cos(rad(t)) * 21, 48 + Math.sin(rad(t)) * 21, 13, q, { h: 30, r: t + 90 }); }); m.s('hegg', 50, 50, 25, '#8C5A34', { h: 31 }); m.s('circle', 50, 41, 17, '#A56C40'); dots(m, [[46.500, 39], [53.500, 39]], 4, w1); dots(m, [[46.800, 39.300], [53.200, 39.300]], 2, ink); m.s('dia', 50, 43.500, 5, mustard, { h: 5 }); m.s('heart', 52, 48, 4, red); m.t('gobble', 50, 71, 44, 'chewy', '#B5442D', { line: { c: '#FBEBD3', w: 5 } }); m.t('till you wobble', 50, 83, 27, 'chewy', brown);
});
add('boo', 'Boo ghosts', 'Fall', 'sign', 'halloween ghost boo spooky cute', ['titan-one', 'chewy'], m => {
  board(m, 'round', orange, plum, 92, 36.400, 64); m.s('circle', 77, 21, 20, butter); m.s('hbat', 63, 14, 8, '#2B1A33', { h: 5 }); m.s('hbat', 24, 14, 11, '#2B1A33', { h: 6, r: -8 }); m.s('hbat', 40, 11, 7, '#2B1A33', { h: 4, r: 10 }); m.t('B', 23, 34, 20, 'titan-one', orange, { line: { c: w1, w: 4 } }); for (const [x, w, y] of [[49, 23, 34.5], [76, 23, 34.5]]) { m.s('circle', x, y - 5, w * .7, ink); m.s('ghost', x, y, w, w1); dots(m, [[x - 5.6, y - 3], [x + 5.6, y - 3]], 3.2, '#F7B7BE'); } m.t('happy halloween', 50, 60, 44, 'chewy', butter);
});
add('witch', 'The witch is in', 'Fall', 'round', 'halloween witch hat broom', ['griffy', 'lobster'], m => {
  board(m, 'circle', ink, '#EBDDF0'); m.s('circle', 50, 44, 48, butter); m.s('hbat', 24, 30, 14, plum, { h: 8, r: -10 }); m.s('hbat', 77, 36, 11, plum, { h: 6, r: 12 }); m.s('hwitch', 50, 42, 46, ink, { h: 42 }); m.s('rect', 50.500, 51.500, 24, orange, { h: 5 }); m.s('square', 50.500, 51.500, 6.500, butter); m.s('square', 50.500, 51.500, 3.800, orange); m.t('the witch', 50, 71, 48, 'lobster', plum); m.t('IS IN', 50, 82, 24, 'griffy', orange, { ls: .1 });
});
add('candycorn', 'Sweeter than candy corn', 'Fall', 'orn', 'halloween candy corn kids', ['chewy', 'fredoka'], m => {
  m.s('hcandy', 50, 50, 84, brown, { h: 91 }); m.s('hcandytop', 50, 50.500, 78, w1, { h: 84 });  m.s('hcandymid', 50, 50.500, 78, orange, { h: 84 }); m.s('hcandylow', 50, 50.500, 78, mustard, { h: 84 }); dots(m, [[45.500, 22], [54.500, 22]], 3.400, ink); m.s('half', 50, 26.500, 5.500, ink, { h: 2.800, r: 180 }); dots(m, [[41, 26.500], [59, 26.500]], 3.400, pink); m.t('sweeter', 50, 41.500, 34, 'fredoka', w1); m.t('THAN CANDY', 50, 53, 44, 'chewy', w1); m.t('LUCY', 50, 76, 40, 'fredoka', brown, { ls: .1 });
});
add('pie', 'Pie fixes everything', 'Fall', 'sign', 'thanksgiving pie kitchen baking', ['yellowtail', 'alfa-slab-one'], m => {
  board(m, 'round', '#7A3E1D', '#FBEBD3', 92, 36.400, 64); m.s('hpie', 26, 38, 32, '#B9743A', { h: 27 }); dots(m, [[17, 19], [26, 16, 1.300], [35, 19]], 4, mustard, 'heart'); m.t('pie fixes', 66, 23, 44, 'yellowtail', '#B5442D'); m.t('EVERY', 66, 39.5, 42, T, '#7A3E1D'); m.t('THING', 66, 53, 42, T, '#7A3E1D');
});
/* ================= Easter and spring ================= */
add('bunnytail', 'Hoppy Easter bunny', 'Easter and spring', 'hang', 'easter bunny tail door hanger spring', ['leckerli-one', 'quicksand'], m => {
  m.s('hbunnyback', 50, 68, 86, '#8C7A6B', { h: 122 }); m.s('hbunnyback', 50, 68, 81, '#F3E3D3', { h: 116 }); m.s('circle', 50, 111, 23, '#8C7A6B'); m.s('scallop', 50, 111, 20, w1); m.t('hoppy', 50, 76, 45, 'leckerli-one', rose); m.t('EASTER', 50, 90, 43, 'quicksand', '#6F8B6F', { ls: .1 }); posy(m, 50, 56, 15, [pink, blush, mustard, green, sage]); m.s('hegg', 38.500, 22, 5, pink, { h: 24, r: -14 }); m.s('hegg', 61.500, 22, 5, pink, { h: 24, r: 14 });
});
add('egg', 'Easter egg with a name', 'Easter and spring', 'orn', 'easter egg name basket tag', ['baloo-2'], m => {
  m.s('hegg', 50, 50, 74, '#6F93A8', { h: 91 }); m.s('hegg', 50, 50, 68.500, mint, { h: 85.500 }); dots(m, [[50, 15], [41, 21], [59, 21]], 4, w1); for (const x of [34, 50, 66]) petals(m, x, 33 - (x === 50 ? 2 : 0), 12, x === 50 ? pink : w1, x === 50 ? blush : butter, mustard); m.s('ribbon', 50, 52, 88, '#4F7A8F', { h: 20 }); m.t('Sadie', 50, 51.500, 44, 'baloo-2', w1, { tall: 17 }); for (const x of [26, 38, 50, 62, 74]) m.s('heart', x, 70 + Math.abs(x - 50) * -.06, 7, x % 24 === 2 ? rose : pink); dots(m, [[32, 80], [44, 82], [56, 82], [68, 80]], 4, w1);
});
add('risen', 'He is risen', 'Easter and spring', 'round', 'easter cross faith risen', ['great-vibes', 'cinzel'], m => {
  board(m, 'circle', gold, '#F7F1E6', 91, 50, 0, 3); m.s('sun', 50, 41, 60, '#F6E3B0'); m.s('hcross', 50, 41, 28, '#7A5638', { h: 42 }); m.s('hcross', 50, 41, 24, wood, { h: 38 }); m.t('He is risen', 50, 70, 58, 'great-vibes', pine); m.t('MATTHEW 28:6', 50, 82, 30, 'cinzel', '#A07C34', { ls: .08 }); posy(m, 50, 57, 17, [w1, blush, gold, green, sage]);
});
add('spring', 'Hello spring tulips', 'Easter and spring', 'sign', 'spring tulips flowers garden welcome', ['kaushan-script', 'josefin-sans'], m => {
  board(m, 'round', sage, '#FFF9F0', 92, 36.400, 64);
  const tu = (x, y, s, c) => { m.s('rect', x, y + s * .75, s * .09, '#5E8052', { h: s * 1.1 }); m.s('leaf', x - s * .24, y + s * .85, s * .26, '#7FA06B', { r: -28 }); m.s('leaf', x + s * .24, y + s * .85, s * .26, '#5E8052', { r: 28 }); m.s('hegg', x, y, s * .62, c, { h: s * .85 }); m.s('tri', x - s * .2, y - s * .3, s * .3, c, { h: s * .4 }); m.s('tri', x + s * .2, y - s * .3, s * .3, c, { h: s * .4 }); m.s('hegg', x, y + s * .04, s * .3, w1, { h: s * .66, o: 32 }); };
  tu(13, 46, 11, pink); tu(24, 41, 14, '#E2574C'); tu(35.500, 47, 11, mustard); tu(64.500, 47, 11, lav); tu(76, 41, 14, pink); tu(87, 46, 11, '#E2574C'); m.t('hello', 50, 17.5, 28, 'kaushan-script', green); m.t('SPRING', 50, 32, 41, 'josefin-sans', rose, { ls: .14 }); m.s('butterfly', 50, 50, 14, sky); m.s('bee', 27, 19, 6, mustard); m.s('bird', 73, 19, 9, '#7F9DB0', { fx: 1 });
});
add('chicks', 'My little chicks', 'Easter and spring', 'sign', 'easter chicks siblings kids names', ['chewy', 'patrick-hand'], m => {
  board(m, 'round', mustard, '#FFFBEF', 92, 36.400, 64); m.t('my little chicks', 50, 16, 56, 'chewy', '#C8702A'); [[24, butter, 'Ella'], [50, '#F2B84B', 'Jack'], [76, butter, 'Rose']].forEach(([x, c, n], i) => { m.s('chick', x, 36, 21, '#C98C22'); m.s('chick', x, 35.600, 19.500, c); m.s(i === 1 ? 'bowtie' : 'bow', x + 3, i === 1 ? 35.500 : 28, i === 1 ? 6 : 7, i === 1 ? teal : rose); m.t(n, x, 58, 16, 'patrick-hand', brown, { tall: 9 }); }); m.s('round', 50, 48.500, 80, '#8AA05F', { h: 2.600, round: 100 }); for (let i = 0; i < 9; i++) m.s('flower', 13 + i * 9.250, 47, 3.600, [pink, w1, sky][i % 3], { line: { c: '#C7A2A0', w: 5 } });
});
add('carrot', 'Carrot patch', 'Easter and spring', 'round', 'easter carrots farm fresh bunny', ['rye', 'pacifico'], m => {
  board(m, 'circle', green, '#FFF6E6'); m.s('carrot', 37.5, 43, 11, '#C9621F', { r: 28 }); m.s('carrot', 62.5, 43, 11, '#C9621F', { r: -28 }); m.s('carrot', 50, 45, 13, orange); for (const [x, y, r] of [[41, 25, -24], [50, 22, 0], [59, 25, 24]]) m.s('sprig', x, y, 8, green, { r }); m.s('bow', 50, 35.5, 19, rose); m.t('CARROT PATCH', 50, 69, 62, 'rye', green); m.t('hop on in', 50, 81, 32, 'pacifico', orange);
});
add('garden', 'Mama’s garden', 'Easter and spring', 'sign', 'garden mama nana flowers spring name', ['brush', 'josefin-slab'], m => {
  board(m, 'round', brown, '#EEF3E8', 92, 36.400, 64); posy(m, 18, 36.4, 17, [rose, blush, mustard, green, sage], -90); posy(m, 82, 36.4, 17, [rose, blush, mustard, green, sage], 90); m.t('Mama’s'.replace('’', "'"), 50, 27, 37, 'brush', rose); m.t('GARDEN', 50, 45, 40, 'josefin-slab', pine, { ls: .1 }); m.s('butterfly', 41, 57, 7, lav, { r: -14 }); m.s('bee', 59, 57, 6, mustard);
});
/* ================= Other holidays ================= */
add('love', 'Hugs and kisses hearts', 'Other holidays', 'round', 'valentine love heart xoxo', ['shrikhand', 'yesteryear'], m => {
  m.s('heart', 50, 50, 90, deep, { h: 86 }); m.s('heart', 50, 49.500, 84, '#F7C9C4', { h: 80 }); m.s('heart', 50, 48.500, 75, red, { h: 71 }); m.t('hugs', 50, 33, 46, 'shrikhand', w1); m.t('and', 50, 45, 14, 'yesteryear', '#F7C9C4'); m.t('kisses', 50, 57, 45, 'shrikhand', w1); dots(m, [[50, 71, 1.200]], 7, '#F7C9C4', 'heart');
});
add('mailval', 'Love truck delivery', 'Other holidays', 'sign', 'valentine truck hearts delivery', ['lobster', 'bebas-neue'], m => {
  board(m, 'round', rose, '#FFF5F2', 92, 36.400, 64); [[20, 33, 9, red, -14], [28, 27, 11, pink, 6], [37, 31, 10, red, 12], [24, 22, 6, rose, 0], [33, 20, 6, red, -10], [41, 22, 5, pink, 10]].forEach(([x, y, w, c, r]) => m.s('heart', x, y, w, c, { r })); for (const x of [26.9, 53.1]) m.s('circle', x, 49, 8, '#FFF5F2'); m.s('truck', 40, 40, 45, '#5FA3A6'); for (const x of [26.9, 53.1]) { m.s('circle', x, 49, 5.8, ink); m.s('circle', x, 49, 2.6, '#C3CBD0'); }; m.t('loads', 78.5, 20, 23, 'lobster', red); m.t('OF', 78.5, 30.5, 7, 'bebas-neue', rose); m.t('love', 78.5, 41, 23, 'lobster', red); m.s('rect', 50, 53, 82, rose, { h: 1 }); m.t('SPECIAL DELIVERY FOR YOU', 50, 60, 50, 'bebas-neue', rose, { ls: .1 });
});
add('usa', 'Home of the free star', 'Other holidays', 'hang', 'fourth of july patriotic flag usa summer', ['alfa-slab-one', 'yellowtail'], m => {
  m.s('round', 50, 68.750, 90, navy, { h: 126, round: 20 }); m.s('round', 50, 68.750, 85, cream, { h: 121, round: 17 }); for (let i = 0; i < 4; i++) m.s('rect', 50, 76 + i * 13.600, 85, red, { h: 6.800 }); m.s('round', 50, 41, 85, navy, { h: 66, round: 24 }); m.s('rect', 50, 66, 85, navy, { h: 16 }); dots(m, [[17, 20], [28, 28, .8], [83, 20], [72, 28, .8], [50, 17, 1.300], [38, 20, .7], [62, 20, .7]], 6, w1, 'star'); m.t('home of the', 50, 40, 62, 'yellowtail', w1); m.t('FREE', 50, 60, 66, T, w1); m.t('because of the', 50, 86, 62, 'yellowtail', navy, { line: { c: cream, w: 14 } }); m.t('BRAVE', 50, 106, 70, T, navy, { line: { c: cream, w: 8 } }); 
});
add('sparkle', 'Red, white and cute', 'Other holidays', 'round', 'july 4th patriotic kids summer popsicle', ['chewy', 'grand-hotel'], m => {
  board(m, 'scallop', navy, w1); m.s('firework', 28, 31, 16, red); m.s('firework', 74, 29, 19, '#3F6FA8'); m.s('firework', 50, 23, 14, mustard); m.t('red, white', 50, 46, 60, 'chewy', red); m.t('and', 50, 56.5, 11, 'grand-hotel', navy); m.t('CUTE', 50, 69.5, 38, 'chewy', '#3F6FA8'); bunting(m, 32, 68, 80, 2, 6, [red, sky, navy]);
});
add('mom', 'Best mom ever', 'Other holidays', 'round', 'mothers day mom floral gift', ['great-vibes', 'yeseva-one'], m => {
  board(m, 'circle', rose, '#FFF6F2'); wreath(m, 50, 50, 35, 17, 5.4, [green, sage], { from: 118, to: 254 }); wreath(m, 50, 50, 35, 17, 5.4, [green, sage], { from: 62, to: -74 }); m.t('BEST', 50, 33, 22, 'yeseva-one', rose, { ls: .16 }); m.t('Mom', 50, 48.5, 40, 'great-vibes', '#7B3B47'); m.t('EVER', 50, 64, 22, 'yeseva-one', rose, { ls: .16 }); posy(m, 50, 81, 17, [pink, blush, gold, green, sage]); m.s('openheart', 50, 18, 9, rose);
});
add('dad', 'Dad’s workshop', 'Other holidays', 'sign', 'fathers day dad garage tools workshop', ['alfa-slab-one', 'special-elite'], m => {
  board(m, 'round', '#2F3B44', '#D8A45F', 92, 36.400, 64); m.s('round', 50, 36.400, 82, '#2F3B44', { h: 54, round: 14 }); m.s('round', 50, 36.400, 80, '#F1E2C6', { h: 52, round: 13 }); m.s('hhammer', 20, 36.4, 13, '#5B6B75', { h: 26, r: -14 }); m.s('htool', 80, 36.4, 11, '#5B6B75', { h: 26, r: 14 }); m.t("DAD'S", 50, 25, 36, T, red); m.t('WORKSHOP', 50, 40, 40, T, '#2F3B44'); m.t('he can fix it', 50, 54, 38, 'special-elite', brown);
});
add('grill', 'King of the grill', 'Other holidays', 'round', 'fathers day grill bbq dad cookout', ['holtwood-one-sc', 'yellowtail'], m => {
  board(m, 'circle', '#1F2529', '#F4E3C7'); m.s('circle', 50, 50, 78, '#2F3B44'); m.s('spatula', 28, 42, 13, '#C9D2D6', { r: -34 }); m.s('spatula', 72, 42, 13, '#C9D2D6', { r: 34 }); m.s('circle', 50, 41, 27, '#2F3B44'); m.s('campfire', 50, 38, 20, orange); m.s('crown', 50, 20.500, 19, gold); m.t('king of the', 50, 64, 42, 'yellowtail', '#F4E3C7'); m.t('GRILL', 50, 76, 38, 'holtwood-one-sc', orange);
});
add('lucky', 'One lucky mama clip', 'Other holidays', 'clipf', 'st patricks clover lucky hair clip', ['pacifico'], m => {
  m.s('round', 50, 18.750, 93, '#2E5E3E', { h: 31, round: 60 }); m.s('round', 50, 18.750, 89.500, '#DCEBD5', { h: 27.500, round: 55 }); m.t('lucky mama', 50, 17.5, 50, 'pacifico', '#2E5E3E'); m.s('clover', 14, 18.500, 15, '#5E9A5B'); m.s('clover', 86, 18.5, 15, '#5E9A5B'); 
});
add('newyear', 'Cheers to the new year', 'Other holidays', 'round', 'new year cheers party 2026', ['limelight', 'allura'], m => {
  board(m, 'circle', gold, '#1F2430', 91, 50, 0, 3); m.s('firework', 27, 31, 15, gold); m.s('firework', 73, 30, 18, '#EDC4B3'); m.s('firework', 50, 20, 12, w1); m.t('Cheers', 50, 43, 48, 'allura', w1); m.t('2026', 50, 63, 54, 'limelight', gold); m.t('to a brand new year', 50, 79, 44, 'allura', '#EDC4B3'); dots(m, [[16, 46], [84, 47], [20, 62, .7], [81, 64, .8], [42, 88.5, .8], [58, 88.5, .7]], 3, [gold, w1], 'star');
});
/* ================= Teacher ================= */
add('teacherapple', 'Teacher name apple', 'Teacher', 'hang', 'teacher classroom apple name door hanger', ['schoolbell', 'dancing-script'], m => {
  m.s('leaf', 65, 20, 17, green, { r: 58 }); m.s('round', 51, 22, 6, brown, { h: 24, r: 10, round: 40 }); m.s('hegg', 34, 74, 58, deep, { h: 88, r: 6 }); m.s('hegg', 66, 74, 58, deep, { h: 88, r: -6 }); m.s('hegg', 34.500, 74, 53, red, { h: 83, r: 6 }); m.s('hegg', 65.500, 74, 53, red, { h: 83, r: -6 }); m.s('circle', 50, 82, 60, red); m.s('ribbon', 50, 76, 92, '#F6DD8D', { h: 25 }); m.t('Mrs. Collins', 50, 75.500, 66, 'dancing-script', brown); m.t('welcome to our class', 50, 97, 56, 'schoolbell', w1); m.t('ROOM 12', 50, 54, 34, 'schoolbell', w1); m.s('hegg', 21, 52, 5, '#E58A8F', { h: 15, r: 24 }); m.items.forEach(i => i.y += 4.5 * m.W / 100);
});
add('pencils', 'Teach, love, inspire pencil', 'Teacher', 'sign', 'teacher pencil teach love inspire', ['fredoka', 'cookie'], m => {
  const b = 36.400; m.s('round', 11.500, b, 15, rose, { h: 43, round: 30 }); m.s('rect', 20.500, b, 7, '#C3CBD0', { h: 43 }); for (const x of [18.500, 22.500]) m.s('rect', x, b, 1.100, '#8E9AA1', { h: 43 }); m.s('rect', 50, b, 52, mustard, { h: 43 }); m.s('rect', 50, b - 18.750, 52, '#F2C858', { h: 5.500 }); m.s('rect', 50, b + 18.750, 52, '#C98C22', { h: 5.500 }); m.s('tri', 86, b, 43, '#EFD3A7', { h: 20, r: 90 }); m.s('tri', 92.200, b, 16.400, ink, { h: 7.600, r: 90 }); m.t('teach', 50, 29, 42, 'fredoka', w1, { tall: 19 }); m.t('love, laugh, learn', 50, 44.500, 44, 'cookie', brown);
});
add('school100', 'So long, first grade', 'Teacher', 'round', 'last day of school grade summer kids', ['chango', 'patrick-hand'], m => {
  board(m, 'circle', wood, '#33473F'); m.t('so long', 50, 27, 34, 'patrick-hand', w1); m.t('FIRST', 50, 41, 52, 'chango', butter); m.t('GRADE', 50, 56, 56, 'chango', '#F2A6A0'); m.t('hello summer', 50, 70, 46, 'patrick-hand', w1); m.s('sun', 50, 82, 11, butter); m.s('hcrayon', 18, 50, 7, pink, { h: 19, r: -10 }); m.s('hcrayon', 82.500, 50, 7, sky, { h: 19, r: 10 });
});
add('alphabet', 'ABC school bus welcome', 'Teacher', 'sign', 'back to school bus kids welcome', ['carter-one', 'schoolbell'], m => {
  board(m, 'round', navy, '#EAF4F8', 92, 36.400, 64); m.t('Welcome, friends!', 50, 13.500, 62, 'carter-one', navy); m.s('round', 45, 37, 60, '#F2B81F', { h: 24, round: 22 }); m.s('round', 78, 42, 14, '#F2B81F', { h: 14, round: 30 }); m.s('rect', 50, 44, 66, ink, { h: 1.200 }); [24, 36, 48, 60].forEach((x, i) => { m.s('round', x, 34.500, 10, w1, { h: 10, round: 22 }); m.t('ABCD'[i], x, 34.500, 7, 'carter-one', [red, teal, orange, plum][i], { tall: 9 }); }); m.s('round', 71, 36, 7, '#BFE0EC', { h: 11, round: 20 }); m.s('circle', 83.500, 42, 3, w1); for (const x of [29, 68]) { m.s('circle', x, 49.500, 11, ink); m.s('circle', x, 49.500, 5, '#C3CBD0'); } m.s('rect', 50, 55.600, 80, '#7D8A90', { h: 1.200 }); m.t("so glad you're here", 50, 61.500, 40, 'schoolbell', navy);
});
add('teacherorn', 'Best teacher ornament', 'Teacher', 'orn', 'teacher gift ornament christmas thank you', ['yeseva-one', 'satisfy'], m => {
  board(m, 'scallop', pine, cream, 91); m.t('it takes a big heart', 50, 23, 40, 'satisfy', pine); m.s('apple', 50, 46, 25, red); m.s('heart', 50.5, 49.5, 10, cream); m.t('TO TEACH LITTLE MINDS', 50, 68, 56, 'yeseva-one', red); m.t('Miss Allen, 2025', 50, 80, 27, 'satisfy', pine);
});
add('library', 'Reading corner', 'Teacher', 'round', 'library books reading corner classroom', ['cabin-sketch', 'kalam'], m => {
  board(m, 'circle', teal, '#FFF8E8'); m.t('our cozy', 50, 23, 32, 'kalam', teal); m.t('READING', 50, 37, 60, 'cabin-sketch', brown); m.t('CORNER', 50, 51, 54, 'cabin-sketch', '#B5442D'); m.s('book', 50, 71, 36, teal); m.s('starlets', 24, 68, 11, mustard); m.s('starlets', 76, 68, 11, mustard, { fx: 1 });
});
/* ================= Nursery ================= */
add('bearname', 'Sleepy bear name', 'Nursery', 'round', 'nursery baby bear woodland name sign', ['dancing-script', 'josefin-sans'], m => {
  board(m, 'circle', '#8C6A4B', '#F5EADC'); wreath(m, 50, 50, 36, 15, 5.4, [green, sage], { from: 135, to: 252 }); wreath(m, 50, 50, 36, 15, 5.4, [green, sage], { from: 45, to: -72 }); bear(m, 50, 37, 34, '#A67C54', '#E9D3B7', '#4A3325'); m.t('Oliver', 50, 65, 40, 'dancing-script', '#5A3A24'); m.t('JAMES', 50, 78, 20, 'josefin-sans', '#8C6A4B', { ls: .22 });
});
add('moon', 'Love you to the moon', 'Nursery', 'round', 'nursery moon stars baby night', ['sacramento', 'quicksand'], m => {
  board(m, 'circle', gold, '#2E3E5C', 91, 50, 0, 3); m.s('sleepmoon', 35, 43, 38, butter); m.s('starlets', 71, 27, 17, w1); m.s('star', 77, 44, 5, gold); dots(m, [[20, 72], [26, 24, .7], [86, 66, .8], [50, 16, .7]], 1.800, w1); m.t('love you', 68, 52, 30, 'sacramento', w1); m.t('TO THE MOON', 54, 70, 50, 'quicksand', butter, { ls: .08 }); m.t('and back', 52, 80, 26, 'sacramento', w1);
});
add('elephant', 'Elephant with a balloon', 'Nursery', 'round', 'nursery elephant balloon baby shower', ['sofia', 'quicksand'], m => {
  board(m, 'scallop', '#8FA3B0', '#FFF7F3'); m.s('rect', 69, 41, .7, '#8FA3B0', { h: 18, r: 14 }); m.s('hegg', 72, 25, 14, pink, { h: 18 }); m.s('heart', 72, 24, 6, w1); m.s('circle', 32, 38, 13, blush); m.s('circle', 58.500, 38, 13, blush); m.s('elephant', 45, 43, 40, '#9FB1BD'); m.t('Lily Rose', 50, 71, 50, 'sofia', rose); m.t('BORN 6.14.2025', 50, 82, 32, 'quicksand', '#6F8593', { ls: .08 });
});
add('safari', 'Little explorer safari', 'Nursery', 'sign', 'nursery safari lion giraffe jungle baby', ['chewy', 'patrick-hand'], m => {
  board(m, 'round', '#6E8B57', '#FBF3E1', 92, 36.400, 64); for (const [x, y, r, f] of [[10, 18, -40], [90, 18, 40]]) { m.s('monstera', x + (x < 50 ? 3 : -3), y - 1, 14, '#7FA06B', { r }); } for (const [x, r] of [[13, -35], [87, 35]]) m.s('palmleaf', x, 48, 13, '#4F7350', { r }); m.s('mane', 29, 44, 24, '#B5662D'); m.s('circle', 29, 45, 14, brown); m.s('lion', 29, 44, 19, mustard); m.s('rect', 71, 48, 9.500, '#7A4E2B', { h: 14 }); m.s('circle', 71, 39, 8, '#7A4E2B'); m.s('giraffe', 71, 42, 20, '#EDC06A'); m.s('circle', 45.6, 46.6, 6, '#E3B8AE'); m.s('circle', 54.4, 46.6, 6, '#E3B8AE'); m.s('elephant', 50, 48, 16, '#9AA9B2'); m.t('Wyatt', 50, 21, 42, 'chewy', '#7A3E1D'); m.t('our wild little explorer', 50, 62, 44, 'patrick-hand', pine, { tall: 6.500 });
});
add('rainbow', 'Boho rainbow name', 'Nursery', 'round', 'nursery rainbow boho girl name', ['comfortaa', 'sacramento'], m => {
  board(m, 'circle', '#C98F6B', '#FFF8F0'); [['#B5664A', 62], ['#DDA02B', 51], ['#E9B7A2', 40], ['#9DB39A', 29], ['#FFF8F0', 18]].forEach(([c, w]) => { m.s('half', 50, 50 - w / 4, w, c, { h: w / 2 }); }); dots(m, [[21, 49], [27, 52, 1.200], [33, 49], [67, 49], [73, 52, 1.200], [79, 49]], 9, '#EDE1D3'); m.t('ivy', 50, 64, 30, 'comfortaa', '#8A4F37', { tall: 27 }); m.t('sweet little dreamer', 50, 80, 46, 'sacramento', '#B5664A');
});
add('whale', 'Under the sea whale', 'Nursery', 'sign', 'nursery ocean whale boy name', ['pacifico', 'quicksand'], m => {
  board(m, 'round', navy, '#E4F1F5', 92, 36.400, 64); m.s('whale', 28, 36, 32, '#4F7F9B'); dots(m, [[52, 14], [57, 10, .6], [89, 16, .8], [92, 21, .5]], 3, sky); m.t('Henry', 67, 30, 42, 'pacifico', navy); m.t('MAKE WAVES, LITTLE ONE', 67, 46, 40, 'quicksand', '#4F7F9B', { ls: .05 }); m.s('waves', 50, 58.5, 83, '#4F7F9B', { h: 7.5 });
});
add('announce', 'Little peanut hello world', 'Nursery', 'orn', 'birth announcement baby feet newborn', ['allura', 'cormorant-sc'], m => {
  board(m, 'circle', '#C7A2A0', w1, 91, 50, 0, 3); m.t('HELLO WORLD', 50, 22, 40, 'cormorant-sc', '#8A5F5E', { ls: .12 }); m.s('babyfeet', 50, 38, 23, '#D9A6A0'); m.t('Clara Jane', 50, 58, 60, 'allura', '#7B4B4A'); m.t('7 LB 4 OZ', 50, 71, 24, 'cormorant-sc', '#8A5F5E', { ls: .08 }); m.t('MAY 3, 2025', 50, 79, 30, 'cormorant-sc', '#8A5F5E', { ls: .08 }); 
});
add('rocket', 'Blast off rocket', 'Nursery', 'hang', 'space rocket boy room kids name', ['bungee', 'fredoka'], m => {
  m.s('round', 50, 68.750, 90, '#F2B84B', { h: 126, round: 50 }); m.s('round', 50, 68.750, 84.500, '#27375A', { h: 120.500, round: 46 }); dots(m, [[20, 34], [79, 30], [84, 62, .7], [17, 68, .7], [75, 84, .8], [26, 90, .6], [30, 21, .6]], 5, butter, 'star'); m.s('circle', 24, 51, 13, '#E58A6B'); m.s('ring', 24, 51, 20, '#F6DD8D', { h: 6, r: -18 }); m.s('hegg', 50, 84, 15, orange, { h: 24, r: 180 }); m.s('hegg', 50, 81, 8, butter, { h: 15, r: 180 }); m.s('circle', 50, 45, 14, sky); m.s('hrocket', 50, 49, 42, w1, { h: 58 }); m.s('ring', 50, 40.500, 13, red); m.t('MASON', 50, 105, 58, 'bungee', w1); m.t('future astronaut', 50, 118, 46, 'fredoka', butter);
});
/* ================= Sports ================= */
add('baseballmom', 'Baseball mom', 'Sports', 'round', 'baseball mom season player number', ['lobster', 'graduate'], m => {
  m.s('circle', 50, 50, 91, red); m.s('circle', 50, 50, 86, w1); for (const s of [-1, 1]) for (let i = -3; i <= 3; i++) { const a = i * 9, x = 50 + s * (74 - 46 * Math.cos(rad(a))), y = 50 + 46 * Math.sin(rad(a)); m.s('rect', x, y, 7, red, { h: 1.200, r: s * a + 24 * s }); m.s('rect', x, y, 1.200, red, { h: 7.6, r: -s * a }); } m.t('Baseball', 50, 42, 40, 'lobster', navy); m.t('MOM', 50, 58, 34, 'graduate', red); m.t('NO. 12', 50, 71, 20, 'graduate', navy);
});
add('team', 'Football name helmet', 'Sports', 'sign', 'football team name number fall friday', ['graduate', 'yellowtail'], m => {
  board(m, 'round', ink, w1, 92, 36.400, 64); m.s('round', 50, 36.400, 82, deep, { h: 54, round: 12 }); m.s('hhelmet', 22, 36, 24, w1, { h: 25 }); m.t('Friday nights', 63, 19, 46, 'yellowtail', gold); m.t('CARTER', 63, 35, 48, 'graduate', w1); m.t('NO. 24', 63, 51, 26, 'graduate', gold); m.s('star', 44, 51, 5, gold); m.s('star', 82, 51, 5, gold);
});
add('cheer', 'Cheer name megaphone', 'Sports', 'round', 'cheer cheerleader pom megaphone name', ['yellowtail', 'graduate'], m => {
  board(m, 'circle', plum, '#FBF3FF'); for (const x of [24, 76]) { m.s('hpom', x, 38, 20, gold, { h: 20 }); m.s('hpom', x, 38, 12, plum, { h: 13, r: 20 }); } m.s('megaphone', 50, 32, 28, plum); m.t('Kaylee', 50, 60, 54, 'yellowtail', plum); m.t('CHEER 2025', 50, 81, 38, 'graduate', '#A07C34');
});
add('softball', 'Softball heart', 'Sports', 'orn', 'softball girl heart name keychain', ['chewy', 'graduate'], m => {
  m.s('heart', 50, 50, 89, ink, { h: 85 }); m.s('heart', 50, 49.500, 84, '#F2D43C', { h: 80 }); for (const s of [-1, 1]) for (let i = -3; i <= 3; i++) { const a = i * 11, x = 50 + s * (62 - 34 * Math.cos(rad(a))), y = 43 + 40 * Math.sin(rad(a)); if (Math.abs(x - 50) > (76 - y) * 1.050) continue; m.s('rect', x, y, 1.200, red, { h: 8.500, r: -s * a }); m.s('rect', x, y, 6, red, { h: 1.200, r: 24 * s }); } m.t('Riley', 50, 43, 36, 'chewy', ink, { tall: 22 }); m.t('07', 50, 62, 16, 'graduate', red);
});
add('soccer', 'Soccer keychain', 'Sports', 'orn', 'soccer keychain name player bag tag', ['russo-one'], m => {
  m.s('circle', 50, 12, 16, navy); m.s('circle', 50, 11.500, 7, '#EFE9E1'); m.s('circle', 50, 54, 82, navy); m.s('circle', 50, 54, 76, w1); m.s('circle', 50, 54, 73, navy); m.s('soccer', 50, 54, 71, w1); m.s('ribbon', 50, 56, 90, teal, { h: 23 }); m.t('LEO', 50, 56, 36, 'russo-one', w1, { tall: 18 });
});
add('gameday', 'Game day vibes', 'Sports', 'round', 'game day retro football basketball sports', ['shrikhand', 'bebas-neue'], m => {
  board(m, 'circle', '#7A3E1D', '#FFF3DD'); for (const [c, h] of [['#C8502E', 0], [orange, 7], [mustard, 14]]) m.s('rect', 50, 66 + h, 72 - h * 1.200, c, { h: 7 }); m.t('GAME', 50, 23.5, 40, 'bebas-neue', '#7A3E1D', { ls: .12 }); m.t('day', 50, 46, 50, 'shrikhand', '#C8502E', { line: { c: '#FFF3DD', w: 6 }, line2: { c: '#7A3E1D', w: 3 } }); m.s('football', 50, 73, 38, '#FFF3DD'); m.s('circle', 50, 73, 30, '#FFF3DD', { h: 15.5 }); m.s('football', 50, 73, 32, '#7A3E1D');
});
export const HOLIDAY = D;
