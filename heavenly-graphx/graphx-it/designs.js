/* Designs customers can start from. Most follow signs, tags and clips Heavenly GraphX has made; the names are made up.
   w(words, x, y, how wide, lettering, color, edge, turn) and p(shape, x, y, size, color, edge, turn). The board runs from -3.5 to 3.5. */
GX.designs = (() => {
  const w = (text, x, y, wide, font = 'brush', fill = 'white', edge = 'none', r = 0) => ({ type: 'text', text, x, y, wide, font, fill, edge, r }), p = (shape, x, y, s, fill = 'white', edge = 'none', r = 0, flip) => ({ type: 'shape', shape, x, y, s, fill, edge, r, ...(flip ? { flip: true } : {}) });
  const D = (name, blank, base, fill, ...pieces) => ({ name, blank, base, fill, pieces });
  return {
    /* signs */
    ranch: D('Highland cow sign', 'sign', 'scallop', 'p-gingham', p('cow', 0, .75, 1.45, 'walnut', 'wood'), p('flower', -.62, 1.95, .42, 'pink', 'white'), p('daisy', .05, 2.15, .48, 'white', 'mustard'), p('flower', .7, 1.92, .4, 'lavender', 'white'), w('Hey Yall', 0, -1.95, 4.6, 'retro', 'white', 'black')),
    laurel: D('Family name', 'sign', 'circle', 'wood', p('planks', 0, 0, 2.05, 'p-engraved'), p('laurel', 0, .1, 2.5, 'forest'), w('Harper', 0, -.1, 4.6, 'brush', 'white', 'black'), w('EST. 2019', 0, -1.75, 1.9, 'classic', 'cream')),
    field: D('Check the field', 'sign', 'plate', 'white', p('plate', 0, 0, 2.62, 'black'), w('If we are not', 0, 1.75, 3.6, 'brush', 'black'), w('HOME', 0, .72, 3.5, 'block', 'red', 'black'), w('check the', 0, -.35, 2.5, 'brush', 'black'), w('FIELD', 0, -1.2, 2.3, 'block', 'navy'), p('baseball', 0, -2.3, .42, 'white', 'red')),
    holy: D('Holy night', 'sign', 'circle', 'navy', p('manger', 0, .75, 1.55, 'cream', 'black'), p('bethstar', 0, 2.5, .7, 'gold'), p('snowflake', -2.25, 1.2, .3, 'white'), p('snowflake', 2.25, 1.25, .3, 'white'), p('snowflake', -1.55, 2.2, .2, 'gsilver'), p('snowflake', 1.55, 2.2, .2, 'gsilver'), w('Holy Night', 0, -1.95, 4.1, 'brush', 'ggold', 'white')),
    merry: D('Merry and bright', 'hanger', 'shoulder', 'forest', p('ball', -1.55, 1.35, .68, 'red', 'gold', .1), p('ball', 0, 1.65, .72, 'ggold', 'white'), p('ball', 1.55, 1.35, .68, 'gteal', 'gold', -.1), w('Merry', 0, -.3, 4, 'brush', 'white', 'red'), w('& BRIGHT', 0, -1.6, 3.8, 'classic', 'cream'), p('holly', 0, -2.55, .85, 'sage', 'white')),
    teacher: D('Notebook teacher sign', 'sign', 'circle', 'white', p('halfbar', 0, 1.5, 2.3, 'sky'), p('halfbar', 0, .75, 2.6, 'sky'), p('halfbar', 0, -.75, 2.6, 'sky'), p('halfbar', 0, -1.5, 2.3, 'sky'), p('halfbar', -2, 0, 2, 'pink', 'none', 1.5708), w('Mrs. Hall', .3, .05, 4.2, 'brush', 'black', 'white'), p('pencil', 1.6, -1.75, .85, 'yellow', 'black', -.7), p('apple', -.6, -1.85, .75, 'red', 'black'), p('bow', 0, 2.7, .8, 'red', 'white')),
    mom: D('Floral Mom sign', 'sign', 'round', 'wood', p('frame', 0, 0, 2.3, 'white'), w('MOM', 0, .75, 4.3, 'retro', 'hotpink', 'white'), p('sprig', 2, -1.45, .55, 'sage', 'none', -.6), p('sprig', -2, -1.45, .55, 'sage', 'none', .6), p('daisy', -1.5, -1.75, .62, 'white', 'mustard'), p('rose', -.75, -1.9, .6, 'pink', 'white'), p('sunflower', .05, -1.8, .7, 'mustard', 'walnut'), p('flower', .9, -1.85, .58, 'lavender', 'white'), p('daisy', 1.6, -1.8, .52, 'white', 'coral')),
    names: D('Family and kids', 'family', 'plank', 'white', p('halfbar', 0, -.42, 1.4, 'walnut'), w('The Harpers', 0, .35, 5.6, 'brush', 'walnut'), w('Jake Amy Eli & Rose', 0, -.78, 4.6, 'classic', 'black')),
    farmhouse: D('Bless our farmhouse', 'sign', 'barnsign', 'red', p('halfbar', 0, -2.95, 2.3, 'white'), w('Bless our', 0, 1.75, 2.7, 'brush', 'white'), w('FARMHOUSE', 0, .65, 4.9, 'western', 'cream', 'black'), p('hen', -1.35, -1.5, .95, 'white', 'black'), p('sunflower', .15, -1.7, .6, 'mustard', 'walnut'), p('milkcan', 1.55, -1.5, .9, 'silver', 'black')),
    milk: D('Farm fresh milk', 'sign', 'circle', 'cream', w('FARM FRESH', 0, 2.05, 3.9, 'western', 'black'), p('cowside', 0, -.05, 1.35, 'black', 'white'), w('Milk', 0, -2.15, 2.4, 'brush', 'red', 'white')),
    pumpkins: D('Pumpkin truck', 'sign', 'circle', 'cream', w('Farm Fresh', 0, 2.3, 3.2, 'brush', 'forest'), p('pumpkin', -1.4, .65, .42, 'orange', 'brown'), p('pumpkin', -.65, .75, .46, 'mustard', 'brown'), p('truck', 0, -.2, 1.5, 'teal', 'black'), w('PUMPKINS', 0, -2, 4.1, 'western', 'orange', 'white')),
    thankful: D('Thankful and blessed', 'sign', 'circle', 'walnut', p('hoop', 0, 0, 2.55, 'wood'), w('Thankful', 0, .75, 4.5, 'brush', 'cream'), p('branch', 0, -.35, 1.4, 'sage'), w('& BLESSED', 0, -1.35, 3.4, 'classic', 'mustard')),
    heifer: D('Hey heifer', 'hanger', 'cowhead', 'white', p('cowspots', -.35, .55, .85, 'black'), p('dots', 0, -2.4, .18, 'pink'), p('eartag', 2.15, .3, .95, 'yellow', 'black', .2), w('hey', 2.17, .12, 1.05, 'block', 'black', 'none', .2), w('heifer', 0, -.65, 2.3, 'brush', 'hotpink', 'white')),
    darlin: D('Hello darlin', 'sign', 'circle', 'p-cow', p('circle', 0, 0, 2.2, 'blush', 'walnut'), p('cow', 0, .5, 1.25, 'brown', 'wood'), p('bow', 0, 1.75, .6, 'hotpink', 'white'), w('hello darlin', 0, -1.5, 3.7, 'retro', 'walnut', 'white')),
    welcome: D('Welcome porch leaner', 'leaner', 'leaner', 'walnut', w('WELCOME', 0, .55, 4.4, 'classic', 'white', 'none', 1.5708), p('sunflower', 0, -2.35, .48, 'mustard', 'black'), p('sprig', 0, -3, .32, 'sage'), p('heart', 0, 3.05, .24, 'red')),
    porch: D('Merry porch leaner', 'leaner', 'leaner', 'red', w('Merry', 0, 1.05, 3.2, 'brush', 'white', 'none', 1.5708), p('pinetree', 0, -1.35, .48, 'forest', 'white'), p('pinetree', 0, -2.6, .42, 'sage', 'white'), p('bethstar', 0, 3, .38, 'gold')),
    baby: D('Hello world', 'birth', 'shoulder', 'cream', p('rainbow', 0, 1.75, .85, 'rose', 'white'), w('Hello World', 0, .6, 3.8, 'brush', 'walnut'), w('I AM NORA', 0, -.3, 3.3, 'classic', 'rose'), p('halfbar', 0, -.85, 1.2, 'wood'), w('June 14 2027', 0, -1.35, 3.8, 'classic', 'walnut'), w('7 lbs 4 oz & 20 in', 0, -2, 3.6, 'classic', 'walnut'), p('heart', 0, -2.6, .2, 'pink')),
    calf: D('Ear tag birth sign', 'birth', 'ear', 'yellow', w('Wyatt', 0, .35, 3.6, 'western', 'black'), w('No. 1', 0, 1.25, 1.2, 'block', 'black'), w('March 3', 0, -.75, 2.7, 'block', 'black'), w('8 lbs 2 oz', 0, -1.55, 3, 'block', 'black'), p('longhorn', 0, -2.6, .55, 'brown')),
    desk: D('Desk name plate', 'desk', 'bar', 'walnut', w('Mrs. Carter', .45, .25, 3.7, 'brush', 'ggold'), w('PRINCIPAL', .45, -.55, 2.6, 'block', 'white'), p('apple', -2.65, 0, .5, 'red', 'white')),
    show: D('Show barn stall sign', 'stall', 'wide', 'black', p('wideframe', 0, 0, 2.6, 'wood'), p('longhorn', -2.15, 0, .75, 'white', 'red'), w('Rowdy', .75, .4, 3.4, 'western', 'white', 'red'), w('SHOWN BY KATE', .75, -.7, 3.2, 'block', 'wood')),
    bride: D('Bride to be', 'sign', 'heart', 'white', w('Bride', 0, .75, 4, 'brush', 'gold', 'white'), w('TO BE', 0, -.65, 2, 'classic', 'rose'), p('bow', 0, 2.05, .75, 'gpink', 'white'), p('bouquet', 0, -1.6, .75, 'blush', 'sage')),

    /* kitchen and home */
    stove: D('Kitchen noodle board', 'noodle', 'noodle', 'wood', p('branch', 0, 1.6, 1.4, 'forest'), w('Harper', 0, .35, 3.9, 'brush', 'white', 'black'), w('FAMILY KITCHEN', 0, -1.25, 4.4, 'classic', 'walnut'), p('fork', -2.7, .2, 1.05, 'walnut'), p('whisk', 2.65, .2, 1.05, 'walnut')),
    nana: D('Nana’s cutting board', 'cutting', 'paddle', 'wood', w("Nana's", 0, -.15, 3.1, 'brush', 'walnut'), w('KITCHEN', 0, -1.15, 2.7, 'classic', 'walnut'), p('swirl', 0, .75, 1.1, 'walnut'), p('hearts', 0, -2.1, .75, 'walnut')),
    recipe: D('Family bread board', 'cutting', 'longpaddle', 'wood', w('The Harpers', -.75, .15, 4.1, 'brush', 'walnut'), w('EST. 2019', -.75, -.75, 1.6, 'classic', 'walnut')),
    pig: D('Barbecue board', 'cutting', 'pigboard', 'wood', w("Papa's", -.35, .5, 2.5, 'western', 'black'), w('BBQ', -.35, -.65, 2.2, 'western', 'red', 'black')),
    lemon: D('Bless this mess', 'cutting', 'roundpaddle', 'wood', w('bless', 0, -.1, 2.2, 'brush', 'walnut'), w('THIS', 0, -.95, 1.3, 'classic', 'walnut'), w('mess', 0, -1.85, 2.3, 'brush', 'walnut'), p('hearts', 0, .9, .3, 'walnut')),
    rainbow: D('Rainbow bow holder', 'bows', 'cloud', 'white', p('rainbow', 0, .75, 1.25, 'hotpink', 'white'), w('Emma', 0, -.75, 3, 'playful', 'lavender', 'white'), p('star', -2.3, .1, .3, 'yellow'), p('star', 2.35, .15, .3, 'mint')),
    rack: D('Home sweet home keys', 'keys', 'house', 'walnut', w('home', 0, .85, 2.7, 'brush', 'white'), w('SWEET HOME', 0, -.2, 4.1, 'classic', 'cream'), p('key', 0, -1.15, .75, 'gold')),

    /* tags */
    ball: D('Game day keychain', 'keychain', 'circle', 'white', p('baseball', 0, 0, 2.35, 'cream', 'red'), w('ELI', 0, .15, 2.3, 'block', 'navy', 'white'), w('12', 0, -1.45, .9, 'block', 'red', 'white')),
    bats: D('Baseball bag tag', 'bag', 'plate', 'white', p('bats', 0, .1, 1.95, 'wood', 'black'), w('MASON', 0, .5, 3.9, 'block', 'red', 'white'), w('7', 0, -1.05, .75, 'block', 'navy', 'white')),
    jersey: D('Jersey bag tag', 'bag', 'jersey', 'navy', w('LILY', 0, .85, 2.3, 'block', 'white'), w('22', 0, -1.05, 2.4, 'block', 'white', 'red')),
    dance: D('Overnight bag tag', 'bag', 'luggage', 'blush', p('bow', 0, 1.1, 1.1, 'hotpink', 'white'), w('Sadie', 0, -.55, 3, 'brush', 'white', 'rose'), p('hearts', 0, -1.9, .95, 'white')),
    bunny: D('Bunny basket tag', 'basket', 'bunny', 'white', p('bow', 0, -2.6, .7, 'pink', 'white'), w('Ruby', 0, -.55, 3.1, 'brush', 'hotpink', 'white')),
    carrot: D('Carrot basket tag', 'basket', 'carrot', 'orange', w('Owen', 0, .3, 2.2, 'playful', 'white', 'brown'), p('chick', 0, -1.15, .45, 'yellow', 'white')),
    egg: D('Easter egg tag', 'basket', 'egg', 'mint', p('dots', 0, 1.35, .95, 'white'), p('dots', 0, -1.75, 1.1, 'white'), w('Lucy', 0, -.25, 3.2, 'brush', 'lavender', 'white')),
    hop: D('Sitting bunny tag', 'basket', 'sitbunny', 'cream', w('Jack', -.35, -1.5, 3, 'brush', 'blue', 'white'), p('heart', 1.2, .8, .3, 'pink')),
    tree: D('Tree stocking tag', 'stocking', 'pine', 'forest', w('Ava', 0, -1.15, 2.7, 'brush', 'white', 'red'), p('bethstar', 0, 1.35, .45, 'gold'), p('circle', -.65, .3, .12, 'red'), p('circle', .5, .55, .12, 'yellow'), p('circle', .1, 0, .12, 'sky')),
    mitten: D('Mitten gift tag', 'stocking', 'mitten', 'red', w('Noah', -.05, -.7, 2.5, 'brush', 'white'), p('snowflake', .1, 1.3, .75, 'white')),
    steer: D('Cow ear tag', 'ear', 'ear', 'yellow', w('Bo', 0, .35, 2.8, 'western', 'black'), w('247', 0, -1.6, 3, 'block', 'black')),
    thanks: D('Thank you tag', 'tag', 'tag', 'wood', w('thank', 0, .95, 2.9, 'brush', 'white', 'walnut'), w('you', 0, -.4, 1.9, 'brush', 'white', 'walnut'), p('bouquet', 0, -2.1, 1.15, 'rose', 'sage')),

    /* hair and jewelry */
    garden: D('Garden earrings', 'earrings', 'arch', 'cream', p('sprig', -1.15, -1.2, 1.15, 'sage', 'none', .2), p('sprig', 1.2, -1.5, .95, 'olive', 'none', -.25), p('sunflower', 0, -.2, 1.25, 'mustard', 'walnut'), p('daisy', -1.25, .85, .72, 'white', 'wood'), p('butterfly', 1.15, 1.35, .62, 'coral', 'none', -.3)),
    bow: D('Coquette bows', 'earrings', 'heart', 'blush', p('bow', 0, .3, 1.75, 'gpink', 'white'), p('heart', 0, -1.75, .42, 'gold')),
    boots: D('Boots and pines', 'earrings', 'boot', 'walnut', p('pinetree', -.35, .75, .7, 'sage', 'white'), p('pinetree', -.55, -1.35, .42, 'forest', 'white')),
    ftbl: D('Football earrings', 'earrings', 'football', 'brown', p('football', 0, 0, 2.45, 'walnut', 'white')),
    state: D('Florida heart', 'earrings', 'fl', 'turquoise', p('heart', 1.5, .2, .45, 'coral', 'white')),
    flags: D('Fourth of July', 'earrings', 'round', 'white', p('flag', 0, .75, 1.6, 'red', 'navy'), p('firework', -1.3, -1.5, .7, 'gsilver', 'navy'), p('firework', 1.3, -1.5, .7, 'red', 'navy')),
    hens: D('Chicken wire clip', 'clip', 'cliptop', 'wood', p('chickenwire', -1.5, 0, 1.15, 'black'), p('chickenwire', 1.5, 0, 1.15, 'black'), p('hen', -1.9, -.05, .72, 'white', 'red'), p('hen', 0, -.05, .72, 'rose', 'walnut'), p('hen', 1.9, -.05, .72, 'black', 'white')),
    hunting: D('Hunting hair clip', 'clip', 'cliptop', 'p-camo', p('deer', -2.45, 0, .75, 'walnut', 'wood'), w('hunting hair', .75, .42, 4.1, 'brush', 'white', 'black'), w("DON'T CARE", .75, -.55, 3.4, 'block', 'orange', 'black')),
    lights: D('Christmas lights clip', 'clip', 'cliptop', 'forest', p('lights', -2.3, .35, .85, 'red', 'white'), p('lights', 0, .4, .85, 'ggold', 'white'), p('lights', 2.3, .35, .85, 'sky', 'white'), w('Merry', 0, -.5, 2.2, 'brush', 'white', 'red')),
    yall: D('Hey y’all clip', 'clip', 'cliptop', 'p-cow', p('cow', -2.35, 0, .72, 'brown', 'white'), w("hey y'all", .7, 0, 4.2, 'brush', 'hotpink', 'white')),
    bun: D('Mom hair clip', 'clip', 'cliptop', 'p-leopard', p('bun', -2.45, 0, .74, 'black', 'white'), w('mom hair', .7, .42, 3.7, 'brush', 'pink', 'black'), w("DON'T CARE", .7, -.55, 3, 'block', 'white', 'black')),
    ducks: D('Girl who loves ducks', 'clip', 'cliptop', 'sky', w('just a girl', -.75, .45, 3, 'brush', 'white', 'navy'), w('who loves ducks', -.75, -.45, 4.5, 'playful', 'navy', 'white'), p('duck', 2.35, .05, .74, 'yellow', 'white')),
    love: D('Do all things with love', 'clip', 'cliptop', 'blush', w('do all things', 0, .42, 3.8, 'brush', 'plum', 'white'), w('WITH LOVE', 0, -.55, 3.1, 'block', 'red', 'white'), p('heart', -2.75, 0, .45, 'red', 'white'), p('heart', 2.75, 0, .45, 'red', 'white')),
    jesus: D('Jesus has my heart', 'clip', 'cliptop', 'wood', p('heart', -2.55, 0, .7, 'red', 'white'), p('cross', -2.55, .1, .34, 'white'), w('Jesus', .75, .42, 2.4, 'brush', 'white', 'black'), w('has my heart', .75, -.6, 3.7, 'playful', 'black', 'white')),
    sunny: D('Sunflowers on cowhide', 'clip', 'cliptop', 'p-cow', p('sunflower', -2, 0, .78, 'mustard', 'walnut'), p('sunflower', 0, 0, .78, 'yellow', 'walnut'), p('sunflower', 2, 0, .78, 'mustard', 'walnut')),
    nurse: D('Nurse badge reel', 'badge', 'circle', 'blush', p('steth', 0, .75, 1.05, 'teal', 'white'), w('Amy RN', 0, -1.45, 4, 'brush', 'white', 'rose')),
    necklace: D('Tiny hearts necklace', 'necklace', 'circle', 'walnut', p('openheart', 0, 0, 1.6, 'gold'), w('K', 0, .1, 1, 'brush', 'gold')),

    /* small gifts */
    paw: D('Pet tag', 'pet', 'hug', 'walnut', p('bone', 0, 0, 2.2, 'sky', 'white'), w('Biscuit', 0, 0, 3.3, 'playful', 'white', 'navy'), p('paw', 1.9, 1.35, .55, 'coral', 'white', -.25)),
    xmas: D('First Christmas', 'ornament', 'circle', 'forest', p('snowflake', -2, .4, .55, 'white'), p('snowflake', 2.05, .9, .4, 'gsilver', 'none', .3), p('tree', 0, .6, 1.2, 'sage', 'gold'), w('Baby Rose', 0, -1.75, 4.3, 'brush', 'cream', 'red')),
    ginger: D('Baking crew ornament', 'ornament', 'ball', 'red', p('ginger', 0, .3, 1.35, 'wood', 'white'), w('Tyler', 0, -2.05, 2.9, 'brush', 'white', 'forest')),
    beloved: D('In loving memory', 'ornament', 'heart', 'white', p('dove', 0, 1.05, 1, 'silver', 'white'), w('Grandpa', 0, -.3, 3.6, 'brush', 'walnut'), w('always with us', 0, -1.2, 2.2, 'classic', 'walnut')),
    chapter: D('One more chapter', 'mark', 'mark', 'cream', p('book', 0, 1.75, .55, 'teal', 'white'), w('one more chapter', 0, -.95, 4, 'brush', 'plum', 'none', 1.5708)),
    jar: D('Sweet tea magnet', 'magnet', 'jar', 'mustard', w('Sweet', 0, -.05, 2.8, 'brush', 'white', 'brown'), w('TEA', 0, -1.4, 1.9, 'western', 'white', 'brown'), p('leaf', .95, 1.35, .45, 'sage', 'white', -.6)),
    camp: D('Happy camper magnet', 'magnet', 'round', 'mint', p('camper', 0, .75, 1.6, 'coral', 'white'), p('pinetree', -2.15, .75, .75, 'forest'), p('pinetree', 2.2, .75, .75, 'forest'), w('happy camper', 0, -1.65, 4.8, 'brush', 'forest', 'white')),

    /* something different */
    cake: D('Birthday cake topper', 'topper', 'topper', 'white', w('Happy Birthday', 0, 1.95, 5.6, 'brush', 'gpink', 'white'), w('ELLIE', 0, 1.05, 1.7, 'classic', 'gold'), p('balloon', -2.9, 2.6, .6, 'lavender', 'white', .2), p('balloon', 2.9, 2.6, .6, 'mint', 'white', -.2)),
    grad: D('Graduation topper', 'topper', 'topper', 'black', w('Class of 2027', 0, 1.35, 5, 'brush', 'ggold', 'black'), p('gradcap', 0, 2.75, 1, 'black', 'gold')),
    basil: D('Garden herb marker', 'plant', 'stake', 'wood', w('Basil', -.35, 1.9, 2.7, 'brush', 'forest', 'white'), p('sprig', 1.55, 1.95, .7, 'sage', 'none', -.35)),
    clock: D('Kitchen clock', 'clock', 'circle', 'cream', w('12', 0, 2.65, .95, 'retro', 'walnut'), w('3', 2.7, 0, .45, 'retro', 'walnut'), w('6', 0, -2.65, .5, 'retro', 'walnut'), w('9', -2.7, 0, .5, 'retro', 'walnut'), p('hen', -1.35, -1.35, .7, 'red', 'black'), p('hen', 1.35, -1.35, .7, 'mustard', 'black', 0, 1)),
    tall: D('Watch me grow', 'growth', 'leaner', 'wood', ...[-2.8, -2, -1.2, -.4, .4, 1.2, 2, 2.8].flatMap((y, i) => [p('halfbar', -.48, y, .16, 'black'), ...(i % 2 ? [w(String(2 + (i - 1) / 2), -.2, y + .02, i === 1 ? .14 : .16, 'block', 'black')] : [])]), w('Charlie', .28, .1, 3.4, 'brush', 'white', 'walnut', 1.5708), p('dino', .15, 3.02, .3, 'forest', 'white')),
    nap: D('Baby is sleeping', 'knob', 'knob', 'lavender', p('moon', .1, .5, .5, 'butter', 'white'), w('Shhh', 0, -.85, 2, 'brush', 'white', 'plum'), w('baby is', 0, -1.85, 2, 'classic', 'plum'), w('sleeping', 0, -2.5, 2.3, 'classic', 'plum'), p('star', -.75, .75, .16, 'white'), p('star', .95, -.05, .13, 'white')),
    coast: D('Honey bee coaster', 'coaster', 'hexagon', 'wood', p('honeycomb', 0, 0, 2.05, 'mustard'), p('bee', 0, 0, 1.15, 'black', 'yellow')),
    charm: D('Leopard mirror charm', 'car', 'circle', 'p-leopard', p('heart', 0, -.1, 1.75, 'hotpink', 'black'), w('Blessed', 0, .25, 3.3, 'brush', 'white', 'black')),
    door: D('Sweet home wreath sign', 'wreath', 'oval', 'white', w('SWEET', 0, 1.85, 2.2, 'classic', 'rose'), w('home', 0, .65, 3.8, 'brush', 'walnut'), p('bouquet', 0, -1.65, 1.25, 'rose', 'sage')),
    number: D('Wedding table number', 'table', 'arch', 'white', w('table', 0, 1.35, 2.2, 'brush', 'gold'), w('4', 0, -.35, 1.3, 'classic', 'walnut'), p('branch', 0, -2.35, 1.35, 'sage')),
    seat: D('Dinner place card', 'place', 'banner', 'wood', w('Aunt Jo', 0, .3, 3.8, 'brush', 'walnut'))
  };
})();
