'use strict';
/* GraphX It (design a name clip) and the Wax Melt Bar, plus the sounds they make. */

/* ---------- loading the 3D engine, once, when a tool needs it ---------- */
let engine;
const load3d = () => engine ||= Promise.all([import('./graphx-it/graphx-it.js?v=635971'), glyphs(), picsReady()]).then(([m, fonts]) => { giveFronts(m); return { ...m, fonts }; }).catch(e => { engine = null; throw e; });
let GL; const glyphs = () => GL ||= fetch('graphx-it/glyphs.json').then(r => { if (!r.ok) throw Error('glyphs'); return r.json(); }).then(shopFonts).catch(e => { GL = null; throw e; });
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- sounds, made in the browser ---------- */
let ac;
function sound(kind, len = .9) {
  if (!S.sound) return;
  try { ac ||= new AudioContext(); if (ac.state === 'suspended') ac.resume(); } catch { return; }
  const t = ac.currentTime, out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination);
  const tone = (f, to, at, d, v, type = 'sine') => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t + at); o.frequency.exponentialRampToValueAtTime(to, t + at + d); g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(v, t + at + .008); g.gain.exponentialRampToValueAtTime(.0001, t + at + d); o.connect(g).connect(out); o.start(t + at); o.stop(t + at + d + .02); };
  const hiss = (at, d, f, q, v, type = 'bandpass') => { const n = Math.ceil(ac.sampleRate * d), b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), w = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; w.type = type; w.frequency.value = f; w.Q.value = q; g.gain.setValueAtTime(.0001, t + at); g.gain.linearRampToValueAtTime(v, t + at + Math.min(.06, d / 3)); g.gain.linearRampToValueAtTime(.0001, t + at + d); s.connect(w).connect(g).connect(out); s.start(t + at); };
  if (kind === 'pour') { hiss(0, len, 620, 1.2, .1); for (let i = 0; i < len * 9; i++) tone(260 + Math.random() * 240 + i * 16, 420 + Math.random() * 260 + i * 16, .05 + i / 9 + Math.random() * .05, .07, .045); }
  else if (kind === 'plop') tone(420, 170, 0, .16, .16);
  else if (kind === 'pop') { tone(190, 620, 0, .09, .22); hiss(0, .04, 1800, .7, .1); }
  else if (kind === 'sprinkle') for (let i = 0; i < 8; i++) tone(1900 + Math.random() * 1500, 1500, i * .035 + Math.random() * .02, .05, .022, 'triangle');
  else if (kind === 'snap') { hiss(0, .03, 2600, .8, .35); tone(170, 90, .005, .09, .25); }
  else if (kind === 'click') { hiss(0, .018, 3200, .9, .16); tone(240, 160, 0, .03, .07); }
  else if (kind === 'tick') tone(720, 560, 0, .035, .05, 'triangle');
  else if (kind === 'carol') { /* We Wish You a Merry Christmas, on a music box */
    const N = { G: 784, A: 880, B: 987.8, C: 1046.5, D: 1174.7, E: 1318.5, F: 1396.9 }; let at = .5;
    for (const [n, d] of 'G2 C2 C1 D1 C1 B1 A2 A2 A2 D2 D1 E1 D1 C1 B2 G2 G2 E2 E1 F1 E1 D1 C2 A2 G1 G1 A2 D2 B2 C4'.split(' ').map(q => [q[0], +q[1]])) { tone(N[n], N[n] * .999, at, 1.3, .1); tone(N[n] * 3, N[n] * 3, at, .35, .014); if (d > 1) tone(N[n] / 2, N[n] / 2, at, 1, .03); at += d * .2; }
  }
}
const soundButton = () => `<button class="tool-btn" data-act="sound" aria-pressed="${S.sound}" aria-label="Sound">${icon(S.sound ? 'sound' : 'mute')}<span>Sound</span></button>`;
ACT.sound = el => { S.sound = !S.sound; save(); el.outerHTML = soundButton(); sound('tick'); };
/* the maker's mark under each tool */
const mark = `<p class="mark"><img src="img/logo.png" alt="" width="54" height="36"><span><b>A Heavenly GraphX original.</b> Made just for this shop.</span></p>`;

/* ---------- the current design ---------- */
const PARTS = { front: 'fronts', font: 'fonts', color: 'colors', back: 'backs', claw: 'claws', extra: 'extras', len: 'lens' };
/* clips come in three sizes. The other two cost the same as the 4 inch one until she sets a price. */
const lenOf = d => GX.lens[d?.len] ? d.len : 'in4', lenSay = d => GX.lens[lenOf(d)][0], clipPrice = d => num((S.settings.clipPrices || {})[lenOf(d)], num(S.settings.customClip, 10)), clipWide = d => { const k = lenOf(d); return num((S.settings.clipWidths || {})[k], GX.plates[k]?.mm || Math.round(100 * GX.lens[k][1])); };
const lenPicks = (act, now, say = clipPrice) => { const l = lensOn(), apart = new Set(l.map(k => say({ len: k }))).size > 1; return `<div class="opts lens" role="group" aria-label="Clip size">${l.map(k => `<button ${act} data-v="${k}" aria-pressed="${now === k}"><i style="width:${GX.lens[k][1] * 44}px"></i><span>${GX.lens[k][0]}${apart ? `, ${money(say({ len: k }))}` : ''}</span></button>`).join('')}</div>`; };
const on = (set, k) => !S.settings.off.includes(set + ':' + k);
/* claw colors depend on the size of the clip */
const clawOn = (len, k) => on('claws', k) && on('claws.' + len, k), clawLeft = (len, k) => S.clawStock?.[`${len}.${k}`] ?? Infinity, clawsOf = len => { const l = GX.clawsFor[len].filter(k => clawOn(len, k)), have = l.filter(k => clawLeft(len, k) > 0); return have.length ? have : l.length ? l : GX.clawsFor[len]; };
/* a size with no claws left at all isn't offered */
const lensOn = () => { const l = Object.keys(GX.lens).filter(k => on('lens', k)), have = l.filter(k => clawsOf(k).some(c => clawLeft(k, c) > 0)); return have.length ? have : l; };
/* closest by hue first, then by how light it is */
const rgb = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return [r - g, g - b, (r + g + b) * .15]; }, clawFit = (len, k) => { const l = clawsOf(len); if (l.includes(k)) return k; if (!GX.claws[k]) return l[0]; const a = rgb(GX.claws[k][1]), far = x => rgb(GX.claws[x][1]).reduce((s, v, i) => s + (v - a[i]) ** 2, 0); return l.filter(x => !GX.claws[x][2]).sort((x, y) => far(x) - far(y))[0] || l[0]; };
const clawPicks = (act, len, now) => `<div class="opts" role="group" aria-label="Claw color">${clawsOf(len).map(k => `<button ${act} data-v="${k}" aria-pressed="${now === k}"><i class="dot ${k}" style="--c:${GX.claws[k][1]}"></i><span>${GX.claws[k][0]}</span></button>`).join('')}</div>`;
/* said only when a new size doesn't come in the color they had */
const clawSwap = (was, d) => clawLeft(d.len, was) < 1 ? `We’re out of ${GX.claws[was][0].toLowerCase()} in the ${GX.lens[d.len][0]} clip right now, so yours is ${GX.claws[d.claw][0].toLowerCase()}.` : `The ${GX.lens[d.len][0]} clip doesn’t come in ${GX.claws[was][0].toLowerCase()}, so yours is ${GX.claws[d.claw][0].toLowerCase()} now.`;
const tidy = (n, max = GX.max) => [...String(n || '')].filter(c => /[A-Za-z0-9 &'\-.!#]/.test(c === '’' ? "'" : c)).map(c => c === '’' ? "'" : c).join('').slice(0, max);
/* the wood on each side of a clip. Long ones are cut on a gentle arch: w and h are the finished size, and lift says how far the middle has moved up or down at x. */
const plateOf = len => { const q = GX.plates[len] || GX.plates.in4, { dip = 0, rise = 0, out = 0 } = q; return { ...q, W: q.w * (1 + out), H: q.h + rise, mid: q.h - dip + rise, lift: x => (dip + rise) / 2 * (1 - (x / q.w * 2) ** 2) - rise / 2 }; };
/* pictures used as patterns and labels, opened once and kept handy */
const PICS = new Map(), picLoad = async src => { if (!PICS.has(src)) { const im = new Image(); im.src = src; await im.decode(); PICS.set(src, im); } return PICS.get(src); };
const picsReady = () => Promise.all([...Object.values(GX.fronts).map(f => f[2]), ...(S.lists?.labels || []).map(l => l.src)].filter(Boolean).map(s => picLoad(s).catch(() => { /* picture is gone */ })));
/* extras that cost more: gift wrap and so on. She adds them on her dashboard. */
const ADDS = {}, addsOn = k => (S.lists?.adds || []).filter(a => a.for.includes(k) && on('adds', a.id)), addsPicked = k => addsOn(k).filter(a => ADDS[k]?.includes(a.id)), addsSum = k => addsPicked(k).reduce((n, a) => n + num(a.price), 0);
const priceSpot = (k, base, n = 1) => `<b id="${k}-price" data-base="${base}" data-n="${n}">${money(base + addsSum(k) * n)}</b>`;
const priceShow = (k, base, n = 1) => { const b = $(`#${k}-price`); if (b) { Object.assign(b.dataset, { base, n }); b.textContent = money(base + addsSum(k) * n); } };
const addRows = k => { const l = addsOn(k); return l.length ? `<div class="add-ons">${l.map(a => `<label class="add-on"><input type="checkbox" data-in="add-on" data-k="${k}" value="${a.id}" ${ADDS[k]?.includes(a.id) ? 'checked' : ''}> ${esc(a.name)}, ${money(a.price)} more</label>`).join('')}</div>` : ''; };
const withAdds = (k, l, n = 1) => { const a = addsPicked(k); if (!a.length) return { ...l, adds: null }; return { ...l, adds: a.map(x => x.id), price: Math.round((l.price + addsSum(k) * n) * 100) / 100, note: `${l.note.replace(/\.$/, '')}. With ${a.map(x => x.name).join(', ')}.` }; };
/* a customer's own picture as the pattern, kept in this browser */
let OWN = null;
const ownReady = (async () => { const src = localStorage.getItem(KEY + '-own'); if (src) try { await useOwn(src); } catch { /* picture is gone */ } })();
async function useOwn(src) {
  await picLoad(src); OWN = { id: src.length + '-' + src.slice(-12), src };
}
/* the design's own picture, stretched to cover the wood. Nothing for the patterns that come with the site. */
GX.pic = (d, len) => { const im = PICS.get(d.front === 'own' ? d.pic || OWN?.src : GX.fronts[d.front]?.[2]); if (!im) return null; const c = document.createElement('canvas'), q = plateOf(len); c.width = 2048; c.height = Math.round(2048 * q.H / q.W); const x = c.getContext('2d'), k = Math.max(c.width / im.width, c.height / im.height); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, (c.width - im.width * k) / 2, (c.height - im.height * k) / 2, im.width * k, im.height * k); return c; };
/* hand the engine the pictures behind her own patterns, so signs, logos and files can use them like any other */
let ENGINE = null; const giveFronts = (m = ENGINE) => { ENGINE = m; if (m) for (const [k, f] of Object.entries(GX.fronts)) if (f[2] && PICS.get(f[2])) m.addFront(k, PICS.get(f[2])); };
const frontName = k => k === 'own' ? 'Own picture' : GX.fronts[k][0], frontPic = k => GX.fronts[k]?.[2] || `img/fronts/${k}.webp`, frontTile = k => GX.fronts[k]?.[2] || `img/fronts/tile-${k}.webp`;
/* A clip has one name, or words stacked in lines: d.lines = [{ t: words, font: only if it's different, burn: 1 for engraved }]. For one name, d.burn says it's engraved. */
const linesOf = d => (d.lines ? d.lines : [{ t: d.name, burn: d.burn }]).filter(l => l.t.trim()), burns = d => linesOf(d).some(l => l.burn), raised = d => !linesOf(d).length || linesOf(d).some(l => !l.burn);
function saneLines(l) { return l.slice(0, GX.rows).map(q => ({ t: tidy(q.t, GX.line), ...(canFont(q.font) ? { font: q.font } : {}), burn: q.burn && on('ways', 'burn') ? 1 : 0 })); }
function sane(d) { const lines = Array.isArray(d.lines) && d.lines.length && on('ways', 'stack') ? saneLines(d.lines) : null, o = { name: lines ? lines.map(l => l.t.trim()).filter(Boolean).join(' ') : tidy(d.name), ...(lines ? { lines } : d.burn && on('ways', 'burn') ? { burn: 1 } : {}) }; for (const k in PARTS) { const set = PARTS[k]; o[k] = (k === 'font' ? canFont(d[k]) : GX[set][d[k]] && on(set, d[k])) ? d[k] : on(set, GX.start[k]) ? GX.start[k] : Object.keys(GX[set]).find(x => on(set, x)) || GX.start[k]; }
  o.claw = clawFit(o.len, GX.claws[d.claw] ? d.claw : GX.start.claw);
  const near = (v, lo, hi, z) => { v = parseFloat(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.round(v * 100) / 100)) : z; };
  o.size = near(d.size, .5, 1.2, 1); o.x = near(d.x, -3, 3, 0); o.y = near(d.y, -.9, .9, 0);
  if (d.front === 'own' && OWN) { o.front = 'own'; o.own = OWN.id; }
  return o; }
const DESIGN = () => sane(S.design || GX.start);
const setDesign = d => { S.design = sane(d); save(); return S.design; };
const gxLink = d => '#/graphx-it/' + [d.name || '', d.font, d.front === 'own' ? 'white' : d.front, d.color, d.back, d.claw, d.extra, ...((d.size ?? 1) !== 1 || d.x || d.y || lenOf(d) !== 'in4' || d.burn || d.lines ? [d.size ?? 1, d.x || 0, d.y || 0] : []), ...(lenOf(d) !== 'in4' || d.burn || d.lines ? [d.len] : []), ...(d.burn || d.lines ? [d.burn ? 1 : 0, (d.lines || []).map(l => [l.t, l.font || '', l.burn].join('|')).join('/')] : [])].map(encodeURIComponent).join('~');
const readLink = a => { const v = a.split('~').map(x => { try { return decodeURIComponent(x); } catch { return ''; } }); return [7, 10, 11, 13].includes(v.length) ? sane({ burn: +v[11] || 0, lines: v[12] ? v[12].split('/').map(q => { const [t, font, burn] = q.split('|'); return { t, font, burn: +burn || 0 }; }) : null, len: v[10], name: v[0], font: v[1], front: v[2], color: v[3], back: v[4], claw: v[5], extra: v[6], size: v[7], x: v[8], y: v[9] }) : null; };
const inkSay = d => `${GX.colors[d.color][0].toLowerCase()} letters${d.back === 'none' ? '' : ` with ${GX.backs[d.back][0].toLowerCase()} edge`}`;
/* how the words are made. Stacked ones are written out line by line, because that's what she puts together */
const wordSay = (d, brief) => { const l = linesOf(d); if (brief && d.lines) return 'stacked words'; if (!d.lines) return d.burn ? 'engraved' : inkSay(d); const up = l.filter(q => !q.burn).map(q => `“${q.t.trim()}”`), one = up.length === l.length; return `stacked ${l.map(q => q.t.trim()).join(' / ')}, ${!up.length ? 'all engraved' : `${one ? 'raised' : `${up.join(' and ')} raised`} in ${inkSay(d)}${one ? '' : ', the rest engraved'}`}`; };
const spell = (d, brief) => `${lenSay(d)}, ${frontName(d.front).toLowerCase()} front, ${wordSay(d, brief)}, ${GX.claws[d.claw][0].toLowerCase()} claw${d.extra === 'none' ? '' : `, ${GX.extras[d.extra].toLowerCase()}`}`;

/* lettering as a flat drawing, for the font buttons and for browsers without 3D */
function letters(font, text, fill = 'currentColor') {
  let x = 0, out = '', last = ''; for (const c of text || 'Abc') { const g = font[c]; if (!g) continue; if (last && font.kern) x += font.kern(last, c); last = c; if (g.p) out += `<path d="${g.p}" transform="translate(${x} 0)"/>`; x += g.a; }
  return { w: x, g: `<g fill="${fill}">${out}</g>` };
}
const wordSvg = (font, text) => { if (!font) return ''; const l = letters(font, text); return `<svg viewBox="-40 -900 ${l.w + 80} 1250" aria-hidden="true"><g transform="scale(1 -1)">${l.g}</g></svg>`; };
let flatN = 0;
const FLAT_EXTRA = { bow: '<g fill="#E09A93" stroke="#C77F78" stroke-width="3"><path d="M0 0C-20-46-86-66-96-34c-6 22-6 46 0 68C-86 66-20 46 0 0ZM0 0C20-46 86-66 96-34c6 22 6 46 0 68C86 66 20 46 0 0Z"/><path d="M-6 10-52 92l22-6 14 18L4 18ZM6 10l46 82-22-6-14 18L-4 18Z"/><circle r="19"/></g>', heart: '<path d="M0 78C-120-10-62-86 0-34 62-86 120-10 0 78Z" fill="#B5313A" stroke="#4A2C18" stroke-width="5"/>', flowers: [[-32, -26, 46, '#D9707F', '#F0C04E'], [42, -14, 38, '#FFF9F0', '#E9B23C'], [2, 50, 40, '#B49CCB', '#F6E3A6']].map(([x, y, r, c, m]) => `<g transform="translate(${x} ${y})" fill="${c}" stroke="rgba(90,50,40,.25)" stroke-width="2">${[0, 1, 2, 3, 4, 5, 6].map(i => `<ellipse cx="${r * .6}" rx="${r * .46}" ry="${r * .3}" transform="rotate(${i * 51.4})"/>`).join('')}<circle r="${r * .27}" fill="${m}"/></g>`).join('') };
function flatClip(d, fonts) {
  const id = 'fp' + ++flatN, add = FLAT_EXTRA[d.extra] || '', room = add ? 590 : 760, mid = add ? 585 : 500, burnt = '#4B2A16';
  const l = letters(fonts[d.font], d.name || ' ', GX.colors[d.color][1]), k = Math.min(add ? .22 : .245, room / (l.w || 1)) * (d.size || 1), back = GX.backs[d.back][1], edge = back === 'transparent' ? '' : `stroke="${back}" stroke-width="90" stroke-linejoin="round" paint-order="stroke"`;
  /* stacked lines, turned the way they sit on the clip */
  let words = `<g transform="translate(${mid - l.w * k / 2} 366) scale(${k} ${-k})" ${d.burn ? '' : edge}>${d.burn ? letters(fonts[d.font], d.name, burnt).g : l.g}</g>`;
  if (d.lines) { const L = linesOf(d).map(q => ({ ...letters(fonts[q.font || d.font] || fonts.brush, q.t.trim(), q.burn ? burnt : GX.colors[d.color][1]), burn: q.burn })), at = Math.min(.2, (room + 40) / Math.max(1, L.length) / 1000), ks = L.map(q => Math.min(at, 225 / (q.w || 1))), all = ks.reduce((a, b) => a + b * 1000, 0); let y = -all / 2; words = `<g transform="translate(${mid} 296) rotate(-90)">${L.map((q, i) => { y += ks[i] * 1000; return `<g transform="translate(${-q.w * ks[i] / 2} ${y - ks[i] * 260}) scale(${ks[i]} ${-ks[i]})" ${q.burn ? '' : edge}>${q.g}</g>`; }).join('')}</g>`; }
  return `<svg ${d.lines ? 'viewBox="0 0 560 1000" class="tall"' : 'viewBox="0 0 1000 560"'} role="img" aria-label="${esc(d.name)} clip"><defs>${d.front === 'own' || GX.fronts[d.front]?.[2] ? `<pattern id="${id}" width="320" height="320" patternUnits="userSpaceOnUse"><image href="${d.front === 'own' ? OWN.src : GX.fronts[d.front][2]}" width="320" height="320"/></pattern>` : `<pattern id="${id}" x="78" y="166" width="866" height="554" patternUnits="userSpaceOnUse"><image href="img/fronts/tile-${d.front}.webp" width="866" height="554" preserveAspectRatio="none"/></pattern>`}</defs>${d.lines ? '<g transform="translate(560 0) rotate(90)">' : ''}<g fill="${GX.claws[d.claw][1]}" stroke="rgba(60,50,40,.3)" stroke-width="4" stroke-linejoin="round"><path d="M352 74Q354 56 374 56H626Q646 56 648 74L622 190H378Z"/><path d="M92 176Q500 116 908 176Q940 182 938 214L926 452Q922 484 890 478Q500 420 110 478Q78 484 74 452L62 214Q60 182 92 176Z"/></g><path d="M112 192Q500 136 888 192Q918 197 917 222L907 436Q904 460 880 456Q500 402 120 456Q96 460 93 436L83 222Q82 197 112 192Z" fill="url(#${id})" stroke="#5b3a24" stroke-width="4" stroke-linejoin="round"/>${words}${add ? `<g transform="translate(172 304)">${add}</g>` : ''}${d.lines ? '</g>' : ''}</svg>`;
}
const noGl = el => { el.closest('.stage-wrap,.hero-stage')?.classList.add('flat'); };

/* ---------- home page clip ---------- */
let heroApi = null;
MOUNT[''] = el => {
  let dead = false, asked = false; const box = $('#hero-stage'), wrap = box.closest('.hero-stage'), changed = JSON.stringify(DESIGN()) !== JSON.stringify(sane(GX.start));
  const start = () => { if (asked || dead) return; asked = true; Promise.all([load3d(), ownReady, needFonts(DESIGN())]).then(([m]) => {
    if (dead) return; heroApi = m.createStudio(box, { fonts: m.fonts, options: { ...GX, stage: '#F6DDD7' }, design: DESIGN() });
    heroApi.ready.then(() => { if (!dead) { heroApi.set(DESIGN()); wrap.classList.add('ready'); } });
  }).catch(() => { asked = false; }); };
  /* the picture and the live clip look the same, so the 3D waits until somebody reaches for it */
  heroStart = start; const form = $('.hero-form'), begin = () => start(); for (const [x, ev] of [[wrap, 'pointerenter'], [wrap, 'pointerdown'], [form, 'focusin'], [form, 'pointerenter']]) x.addEventListener(ev, begin, { once: true });
  const idle = window.requestIdleCallback || (f => setTimeout(f, 1500)), t = setTimeout(() => { if (changed) start(); else if (!navigator.connection?.saveData) idle(() => { if (!dead) load3d().catch(() => {}); }); }, changed ? 300 : 2500);
  return () => { dead = true; clearTimeout(t); heroApi?.dispose(); heroApi = null; heroStart = null; };
};
let heroStart = null, heroQ = 0; const heroSet = d => { cancelAnimationFrame(heroQ); heroQ = requestAnimationFrame(() => heroApi?.set(d)); }; /* fast typing redraws once per frame */
INPUT.hero = el => { const v = tidy(el.value); if (v !== el.value) el.value = v; const d = setDesign({ ...DESIGN(), name: v, lines: null }); heroStart?.(); heroSet(d); };
ACT['hero-front'] = el => { const d = setDesign({ ...DESIGN(), front: el.dataset.v }); $$('[data-act="hero-front"]').forEach(b => b.setAttribute('aria-pressed', b === el)); sound('tick'); heroStart?.(); heroSet(d); };
FORM.hero = () => { location.hash = gxLink(DESIGN()); };

/* ---------- GraphX It ---------- */
let gx = null; /* {api, past, next, tab, line} while the page is open */
const TABS = { name: 'Name', front: 'Pattern', letters: 'Letters', claw: 'Claw', extra: 'Extras' };
const dots = (part, cls = '') => { const set = PARTS[part], d = DESIGN(); return `<div class="opts ${cls}" role="group" aria-label="${{ front: 'Pattern', color: 'Letter color', back: 'Edge color', claw: 'Claw color', extra: 'Extras' }[part]}">${Object.entries(GX[set]).filter(([k]) => on(set, k)).map(([k, v]) => { const n = Array.isArray(v) ? v[0] : v; return `<button data-act="gx" data-part="${part}" data-v="${k}" aria-pressed="${d[part] === k}">${part === 'front' ? `<img src="${esc(frontPic(k))}" alt="" width="160" height="160" loading="lazy">` : part === 'extra' ? '' : `<i class="dot ${k}" style="--c:${v[1]}"></i>`}<span>${n}</span></button>`; }).join('')}</div>`; };
function panel(tab) {
  const d = DESIGN();
  if (tab === 'name') return `${wordFields(d)}<h3>Clip size</h3>${lenPicks('data-act="gx" data-part="len"', d.len)}<p class="claw-note" id="gx-swap" role="status" hidden></p><button class="tot-go" data-act="tot-start"><span class="tot-pics"><img src="img/fronts/wildflower.webp" alt="" width="52" height="52"><img src="img/fronts/leopard.webp" alt="" width="52" height="52"></span><span><b>Not sure? Play This or That</b>Pick your favorite five times and get a finished clip.</span></button><h3>Start from an idea</h3><ul class="ideas">${GX.ideas.filter(x => on('looks', x.id) && (!x.d.lines || on('ways', 'stack')) && (!x.d.burn || on('ways', 'burn'))).map(x => `<li><button data-act="gx-idea" data-v="${x.id}"><img src="${esc(ideaImg(x))}" alt="" width="280" height="210"><span>${esc(x.title)}</span></button></li>`).join('')}</ul>`;
  if (tab === 'front') return `<h3>Pattern</h3>${dots('front', 'pics')}<h3>Or use your own</h3><p class="small">A drawing, fabric you love, a photo of handwriting. Wide pictures fit best.</p><div class="own">${OWN ? `<button class="own-now" data-act="gx" data-part="front" data-v="own" aria-pressed="${d.front === 'own'}"><img src="${OWN.src}" alt=""><span>Your picture</span></button>` : ''}<label class="btn btn-line btn-small">${OWN ? 'Choose a different picture' : 'Choose a picture'}<input class="sr" type="file" accept="image/*" data-in="gx-own"></label></div>`;
  if (tab === 'letters') return `${rowPicks(d)}<h3>Lettering</h3><div class="fonts" role="group" aria-label="Lettering" id="gx-fonts">${fontButtons()}</div>${raised(d) ? `<h3>Letter color</h3>${dots('color')}<h3>Edge behind the letters</h3>${dots('back')}` : ''}<h3>Size and place</h3><div class="slides">${[['size', 'Size', .5, 1.2, .05], ...(d.lines ? [['y', 'Left and right', -.9, .9, .05], ['x', 'Up and down', -3, 3, .1]] : [['x', 'Left and right', -3, 3, .1], ['y', 'Up and down', -.9, .9, .05]])].map(([k, n, a, b, s]) => `<label>${n}<input type="range" data-in="gx-move" data-v="${k}" min="${a}" max="${b}" step="${s}" value="${d[k]}"></label>`).join('')}</div><button class="link" data-act="gx-center">Put it back in the middle</button>`;
  if (tab === 'claw') return `<h3>Claw color</h3>${clawPicks('data-act="gx" data-part="claw"', d.len, d.claw)}<p class="small">These are the colors the ${GX.lens[d.len][0]} claw comes in. Dark claws blend into dark hair, and light ones stand out.</p>`;
  return `<h3>Something extra</h3>${dots('extra', 'text')}<p class="small">Bows and flowers are shaped from clay, so each one comes out a little different. Extras take up room, so short names look best with them.</p>`;
}
/* one name or stacked words, and whether each is raised or engraved */
const seg = (act, now, l, label) => `<div class="seg" role="group" aria-label="${label}">${l.map(([v, t]) => `<button data-act="${act}" data-v="${v}" aria-pressed="${now === v}">${t}</button>`).join('')}</div>`;
const wayHelp = '<p class="small">Raised letters are cut out of wood and glued on. Engraved ones are burned into the wood.</p>';
function wordFields(d) {
  const can = on('ways', 'burn'), pick = on('ways', 'stack') ? seg('gx-stack', d.lines ? 'stack' : 'one', [['one', 'One name'], ['stack', 'Stacked words']], 'What goes on it') : '';
  if (!d.lines) return `${pick}<label class="field big">Name or word<input id="gx-name" data-in="gx-name" maxlength="${GX.max}" value="${esc(d.name)}" autocomplete="off" spellcheck="false" aria-describedby="gx-left"></label><p class="small" id="gx-left">Up to ${GX.max} letters. Capitals and lowercase both work.</p>${can ? `${seg('gx-burn', d.burn ? 'burn' : 'up', [['up', 'Raised'], ['burn', 'Engraved']], 'How the letters are made')}${wayHelp}` : ''}<p class="claw-note" id="gx-plain" role="status" hidden></p>`;
  return `${pick}<ol class="say-lines">${d.lines.map((l, i) => `<li><input ${i ? '' : 'id="gx-name"'} data-in="gx-line" data-i="${i}" maxlength="${GX.line}" value="${esc(l.t)}" autocomplete="off" spellcheck="false" enterkeyhint="${i < GX.rows - 1 ? 'next' : 'done'}" aria-label="Line ${i + 1}" placeholder="Line ${i + 1}">${can ? `<button class="way ${l.burn ? 'burnt' : ''}" data-act="gx-line-way" data-i="${i}" aria-label="Line ${i + 1} is ${l.burn ? 'engraved. Make it raised' : 'raised. Make it engraved'}">${l.burn ? 'Engraved' : 'Raised'}</button>` : ''}${d.lines.length > 1 ? `<button class="tool-btn" data-act="gx-line-drop" data-i="${i}" aria-label="Take off line ${i + 1}">${icon('close')}</button>` : ''}</li>`).join('')}</ol>${d.lines.length < GX.rows ? `<button class="btn btn-line btn-small" data-act="gx-line-add">${icon('plus')} Add a line</button>` : ''}${can ? '<p class="small">Raised letters are cut out of wood and glued on. Engraved ones are burned into the wood. Press the button beside a line to switch it.</p>' : ''}<p class="claw-note" id="gx-plain" role="status" hidden></p>`;
}
/* which stacked line the lettering is for. -1 is all of them */
const rowNow = d => d.lines?.[gx?.row]?.t.trim() ? gx.row : -1;
const rowPicks = d => d.lines && linesOf(d).length > 1 ? `<h3>Which line?</h3><div class="chips tight" role="group" aria-label="Which line">${[[-1, 'All of them'], ...d.lines.map((l, i) => [i, l.t.trim()]).filter(q => q[1])].map(([i, t]) => `<button class="chip" data-act="gx-row" data-v="${i}" aria-pressed="${rowNow(d) === i}">${esc(t)}</button>`).join('')}</div>` : '';
const fontNow = d => { const l = d.lines || [], i = rowNow(d); if (i >= 0) return l[i].font || d.font; const all = new Set(linesOf(d).map(q => q.font || d.font)); return !d.lines || all.size < 2 ? [...all][0] || d.font : ''; };
const fontButtons = () => { const d = DESIGN(); return fontRow('gx', fontNow(d), d.lines ? (d.lines[rowNow(d)] || linesOf(d)[0] || { t: '' }).t.trim() : d.name, 'data-part="font"'); };
const setFont = (d, v) => { const i = rowNow(d); return !d.lines ? { ...d, font: v } : i < 0 ? { ...d, font: v, lines: d.lines.map(({ t, burn }) => ({ t, burn })) } : { ...d, lines: d.lines.map((l, k) => k === i ? { ...l, font: v } : l) }; };
let GLYPHS = null;
PAGES['graphx-it'] = arg => {
  const d = arg && readLink(arg); if (d) S.design = d; const D = DESIGN();
  return `<div class="tool-page gx-page"><header class="wrap tool-head"><div>${toolSay('gx')}</div></header>
  <div class="wrap tool"><section class="tool-stage" aria-label="Your clip"><div class="stage-wrap gx-stage"><img class="poster" src="img/hero-clip.webp?v=635971" alt="" width="1200" height="1000"><div id="gx-stage" class="stage" role="img" aria-label="3D view of your clip. Drag to turn it."></div><p class="stage-load" role="status">Loading…</p>
      <div class="stage-top"><button class="tool-btn" data-act="gx-undo" disabled aria-label="Undo">${icon('undo')}</button><button class="tool-btn" data-act="gx-redo" disabled aria-label="Redo">${icon('redo')}</button></div><div class="stage-play"><button class="tool-btn" data-act="gx-any">${icon('dice')}<span>Surprise me</span></button><button class="tool-btn" data-act="tot-start">${icon('two')}<span>This or That</span></button></div>
      <div class="stage-zoom"><button class="tool-btn" data-act="gx-zoom" data-v="1.2" aria-label="Zoom in">${icon('plus')}</button><button class="tool-btn" data-act="gx-zoom" data-v=".83" aria-label="Zoom out">${icon('minus')}</button></div><p class="stage-hint">Drag to turn it</p></div>
    <div class="stage-bar"><div class="seg" role="group" aria-label="View">${[['angle', 'Angle'], ['front', 'Front'], ['side', 'Side'], ['back', 'Back']].map(([v, t]) => `<button data-act="gx-view" data-v="${v}" aria-pressed="${v === 'angle'}">${t}</button>`).join('')}</div><button class="tool-btn" data-act="gx-squeeze">${icon('pinch')}<span>Squeeze</span></button><button class="tool-btn" data-act="gx-spin" aria-pressed="false">${icon('spin')}<span>Spin</span></button><button class="tool-btn" data-act="gx-ruler" aria-pressed="false">${icon('ruler')}<span>Ruler</span></button>${soundButton()}</div></section>
  <section class="tool-side" aria-label="Choices"><div class="tabs" role="tablist">${Object.entries(TABS).map(([k, t], i) => `<button role="tab" id="tab-${k}" data-act="gx-tab" data-v="${k}" aria-selected="${!i}" aria-controls="gx-panel" ${i ? 'tabindex="-1"' : ''}>${t}</button>`).join('')}</div>
    <div class="tab-panel" id="gx-panel" role="tabpanel" aria-labelledby="tab-name">${panel('name')}</div>
    <div class="tool-links"><button class="link" data-act="gx-save">${icon('heart')} Save design</button><button class="link" data-act="gx-show">${icon('share')} Show somebody</button></div>${S.maker ? `<div class="maker"><b>Only you see this</b><p>${FILE_HELP}</p><p id="gx-burn-help" ${burns(D) ? '' : 'hidden'}>The black parts of the cut file are the engraving. Set black to engrave and red to cut.</p><div class="row">${fileButtons('data-act="gx-print"', 'data-act="gx-cut"')}</div><button class="btn btn-line btn-small" data-act="gx-look">${icon('plus')} Let customers start from this one</button></div>` : ''}
    ${orderNote('name-clip')}${addRows('gx')}<div class="tool-buy"><div>${priceSpot('gx', clipPrice(D))}<span id="gx-spell">${esc(spell(D, 1))}</span></div><button class="btn" data-act="gx-add">${orderWords('name-clip')}</button></div>${mark}</section></div>
  <section class="wrap sec made"><div class="made-pic">${img('img/market.webp', 'A pegboard full of finished wood name clips')}</div><div><h2>What happens after you order</h2><ol class="steps3 tall"><li><b>Print and cut</b>Your design is printed on real wood, then cut with a laser.</li><li><b>Put together</b>The letters are layered and glued on by hand, with a matching piece for each side.</li><li><b>Finish and ship</b>Both pieces go on the claw you chose, and we check it before it ships.</li></ol><p class="small">Each clip is handmade from real wood, so expect small differences from the picture.</p></div></section></div>`;
};
MOUNT['graphx-it'] = (el, arg) => {
  let dead = false; const box = $('#gx-stage'), wrap = box.closest('.stage-wrap'); gx = { past: [], next: [], tab: 'name', line: gxLine, api: null }; gxLine = null;
  if (arg) { history.replaceState(null, '', '#/graphx-it/clip'); save(); }
  needFonts(DESIGN()).then(() => { if (!dead && gx.tab === 'letters') $('#gx-fonts').innerHTML = fontButtons(); }).catch(() => {});
  Promise.all([load3d(), ownReady, needFonts(DESIGN())]).then(([m]) => { if (dead) return; GLYPHS = m.fonts; gx.api = m.createStudio(box, { fonts: m.fonts, options: { ...GX, ruler: 1, idle: 1, stage: '#F3EDE6' }, design: DESIGN() }); box.addEventListener('gx-drag', () => { wrap.classList.add('touched'); $$('[data-act="gx-view"]').forEach(b => b.setAttribute('aria-pressed', false)); $('[data-act="gx-spin"]').setAttribute('aria-pressed', false); }); const spinOn = () => $('[data-act="gx-spin"]')?.setAttribute('aria-pressed', !!gx?.api.idle); spinOn(); box.addEventListener('gx-idle', spinOn); box.addEventListener('gx-tap', () => ACT['gx-squeeze']()); gx.api.ready.then(() => dead || wrap.classList.add('ready')); })
    .catch(() => { if (dead) return; noGl(box); const draw = () => glyphs().then(f => { GLYPHS = f; box.innerHTML = flatClip(DESIGN(), f); wrap.classList.add('ready'); }).catch(() => { $('.stage-load').textContent = 'The preview couldn’t load. Check your connection and refresh the page.'; }); draw(); gx.api = { set: draw, view() {}, zoom() {}, spin() {}, squeeze() {}, dispose() {}, flat: true }; });
  return () => { dead = true; gx.api?.dispose(); gx = null; };
};
let gxLine = null; /* cart line being edited */
ACT['edit-line'] = (el) => { const l = S.cart.find(x => x.key === el.dataset.k); ADDS.gx = l?.adds || []; gxLine = l?.key; $('#cart').open && $('#cart').close(); };
function gxSet(d, quiet) {
  const old = DESIGN(), now = setDesign(d); if (JSON.stringify(old) === JSON.stringify(now)) return;
  if (gx) { const last = gx.typing && quiet; if (!last) { gx.past.push(old); gx.past.length > 60 && gx.past.shift(); } gx.typing = quiet; gx.next = []; } gxShow(now);
}
let gxQ = 0;
function gxShow(d, redraw) {
  cancelAnimationFrame(gxQ); const turn = gx.twirl; gx.twirl = false; if (turn && gx.api?.twirl) gx.api.twirl(d); else gxQ = requestAnimationFrame(() => gx?.api?.set(d)); $('#gx-spell').textContent = spell(d, 1); priceShow('gx', clipPrice(d));
  $('[data-act="gx-undo"]').disabled = !gx.past.length; $('[data-act="gx-redo"]').disabled = !gx.next.length;
  if (redraw && !gx.play) $('#gx-panel').innerHTML = panel(gx.tab); else $$('#gx-panel [data-act="gx"]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.part === 'font' ? fontNow(d) : d[b.dataset.part]) === b.dataset.v)); const h = $('#gx-burn-help'); if (h) h.hidden = !burns(d);
}
INPUT['gx-name'] = el => { const v = tidy(el.value); if (v !== el.value) { el.value = v; } $('#gx-left').textContent = v.length >= GX.max ? 'That is as long as a clip can go.' : `${plural(GX.max - v.length, 'letter')} left.`; gxSet({ ...DESIGN(), name: v }, true); };
INPUT['gx-move'] = el => gxSet({ ...DESIGN(), [el.dataset.v]: +el.value }, true);
INPUT['gx-own'] = async el => { const f = el.files[0]; if (!f) return; try { const src = await shrink(f, 1400); await useOwn(src); try { localStorage.setItem(KEY + '-own', src); } catch { /* fine, it lasts until the page closes */ } gxSet({ ...DESIGN(), front: 'own' }); gxShow(DESIGN(), true); sound('sprinkle'); } catch { toast('That picture wouldn’t open. Try a JPG or PNG.'); } };
/* make an uploaded picture small enough to keep */
async function shrink(file, max = 1000) {
  const url = URL.createObjectURL(file), im = new Image(); im.src = url; try { await im.decode(); } finally { URL.revokeObjectURL(url); }
  const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  const u = c.toDataURL('image/webp', .85); return u.startsWith('data:image/webp') ? u : c.toDataURL('image/jpeg', .85);
}
/* Every design saves as two files that match: a picture to print, and the lines to cut after. */
/* the finished size, for file names and for checking against her laser program */
const inchOf = mm => +(mm / 25.4).toFixed(2), sizeTag = (w, h) => `${inchOf(w)}x${inchOf(h)}in`, sizeWords = (w, h) => `${inchOf(w)} × ${inchOf(h)} inches (${+w.toFixed(1)} × ${+h.toFixed(1)} mm)`;
const saveFile = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
const fileName = d => `heavenly-graphx-${(d.name || 'clip').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
/* note the real size inside a picture, so it opens as big as it should be */
async function sizedPng(canvas, dpi) {
  const b = new Uint8Array(await (await new Promise(r => canvas.toBlob(r, 'image/png'))).arrayBuffer()), t = new Uint8Array(21), v = new DataView(t.buffer), per = Math.round(dpi / .0254); v.setUint32(0, 9); t.set([112, 72, 89, 115], 4); v.setUint32(8, per); v.setUint32(12, per); t[16] = 1;
  let c = -1; for (let i = 4; i < 17; i++) { c ^= t[i]; for (let j = 0; j < 8; j++) c = c >>> 1 ^ (c & 1 ? 0xEDB88320 : 0); } v.setUint32(17, ~c >>> 0); return new Blob([b.subarray(0, 33), t, b.subarray(33)], { type: 'image/png' });
}
async function saveSheets(list, kind, name, kit) {
  let n = 0; for (const [i, s] of list.entries()) { const pic = kind === 'print' ? s.print() : null; if (kind === 'print' && !pic) continue; if (n++) await new Promise(r => setTimeout(r, 400));
    const file = `${name}${list.length > 1 ? `-sheet-${i + 1}` : ''}${s.mat ? '-' + s.mat.toLowerCase().replace(/[^a-z0-9]+/g, '-') : ''}-${sizeTag(s.w, s.h)}`; saveFile(kind === 'print' ? await sizedPng(pic.canvas, pic.dpi) : new Blob([s.svg], { type: 'image/svg+xml' }), `${file}-${kind === 'print' ? '1-print.png' : kit ? 'cut.svg' : '2-cut.svg'}`); }
  toast(!n ? kit ? 'Kits don’t get printed. Just cut this one.' : 'This one is all plain wood, so there’s nothing to print.' : list.some(s => s.puzzle) ? `Saved ${plural(n, 'file')}. This one is bigger than your M2, so the big parts are cut like puzzle pieces.` : n > 1 ? `Saved ${n} files to your downloads. Each name has its finished size.` : `Saved. In xTool it should measure ${sizeWords(list[0].w, list[0].h)}.${kind === 'cut' && list[0].burn ? ' Black is engraved, red is cut.' : ''}`);
}
const FILE_HELP = 'Print the picture, let it dry, then cut. The two files are the same size, so put them on the same spot, right on top of each other. Your printer doesn’t print white, so paint the wood white first if anything on it is white or pale.';
const fileButtons = (print, cut, more = '') => `<button class="btn btn-line btn-small" ${print} ${more}>${icon('down')} 1. Get the picture to print</button><button class="btn btn-line btn-small" ${cut} ${more}>${icon('down')} 2. Get the cut lines</button>`;
async function cutFor(d, kind = 'cut') { try { if (d.pic) await picLoad(d.pic); const m = await load3d(); await needFonts(d); await saveSheets(m.clipSheets(d, m.fonts, clipWide(d), GX), kind, fileName(d)); } catch (e) { console.error(e); toast('The file couldn’t be made. Refresh the page and try again.'); } }
const typedOwn = d => d.name && d.name !== GX.start.name && !GX.ideas.some(x => x.d.name === d.name);
/* Engraving gets lost on a busy pattern, so the first time it's picked the clip goes to plain wood. One press puts the pattern back. */
const PLAIN = ['wood', 'white', 'blush', 'sage'], plainOn = () => PLAIN.filter(k => GX.fronts[k] && on('fronts', k));
function wayTo(d) { const to = plainOn()[0], was = DESIGN(); if (to && burns(d) && !burns(was) && !PLAIN.includes(d.front)) { gx.was = d.front; d = { ...d, front: to }; } else if (!burns(d)) gx.was = null; gxSet(d); sound('tick'); gxShow(DESIGN(), true); const p = $('#gx-plain'); if (p && gx.was && DESIGN().front === to) { p.innerHTML = 'Engraving is easiest to read on plain wood, so we took the pattern off. <button class="link" data-act="gx-unplain">Put my pattern back</button>'; p.hidden = false; } }
const rowAt = i => $(`[data-in="gx-line"][data-i="${i}"]`);
function rowAdd(at) { const d = DESIGN(); if (d.lines.length >= GX.rows) return; const l = [...d.lines]; l.splice(at, 0, { ...l[at - 1], t: '' }); gx.row = -1; gxSet({ ...d, lines: l }); gxShow(DESIGN(), true); rowAt(at)?.focus(); }
INPUT['gx-line'] = el => { const v = tidy(el.value, GX.line), i = +el.dataset.i; if (v !== el.value) el.value = v; const d = DESIGN(); gxSet({ ...d, lines: d.lines.map((l, k) => k === i ? { ...l, t: v } : l) }, true); };
/* Enter goes to the next line, the way it does in a letter */
addEventListener('keydown', e => { const el = e.target; if (e.key !== 'Enter' || e.isComposing || el.dataset?.in !== 'gx-line') return; e.preventDefault(); const i = +el.dataset.i + 1, next = rowAt(i); next ? next.select() : el.value.trim() && i < GX.rows ? rowAdd(i) : el.blur(); });
Object.assign(ACT, {
  'gx-stack'(el) {
    const d = DESIGN(), to = el.dataset.v === 'stack'; if (to === !!d.lines) return; gx.row = -1; const kept = gx.kept || {}; gx.kept = { lines: d.lines || kept.lines, name: d.lines ? kept.name : d.name };
    if (!to) return wayTo({ ...d, lines: null, burn: d.lines.every(l => l.burn) ? 1 : 0, name: kept.name || (typedOwn(d) ? tidy(linesOf(d)[0]?.t || '') : GX.start.name), x: 0, y: 0 });
    const plain = PLAIN.includes(d.front), idea = GX.ideas.find(x => x.d.lines); wayTo({ ...d, lines: kept.lines || (typedOwn(d) || !idea ? [{ t: d.name, burn: d.burn || 0 }, { t: '', burn: d.burn || 0 }] : idea.d.lines.map(l => ({ ...l, burn: d.burn || (plain ? l.burn : 0) }))), x: 0, y: 0 });
  },
  'gx-burn'(el) { const burn = el.dataset.v === 'burn' ? 1 : 0; if (burn !== (DESIGN().burn || 0)) wayTo({ ...DESIGN(), burn }); },
  'gx-line-way'(el) { const d = DESIGN(), i = +el.dataset.i; wayTo({ ...d, lines: d.lines.map((l, k) => k === i ? { ...l, burn: l.burn ? 0 : 1 } : l) }); $(`[data-act="gx-line-way"][data-i="${i}"]`)?.focus({ preventScroll: true }); },
  'gx-line-add'() { rowAdd(DESIGN().lines.length); },
  'gx-line-drop'(el) { const d = DESIGN(), i = +el.dataset.i; gx.row = -1; gxSet({ ...d, lines: d.lines.filter((l, k) => k !== i) }); sound('tick'); gxShow(DESIGN(), true); rowAt(Math.max(0, i - 1))?.focus(); },
  'gx-unplain'() { const front = gx.was; gx.was = null; gxSet({ ...DESIGN(), front }); sound('tick'); gxShow(DESIGN(), true); },
  'gx-row'(el) { gx.row = +el.dataset.v; const v = el.dataset.v, y = $('#gx-panel').scrollTop; $('#gx-panel').innerHTML = panel('letters'); $('#gx-panel').scrollTop = y; $(`[data-act="gx-row"][data-v="${v}"]`)?.focus({ preventScroll: true }); }
});
const setView = v => $$('[data-act="gx-view"]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
Object.assign(ACT, {
  gx(el) { const k = el.dataset.part, was = DESIGN()[k], claw = DESIGN().claw; gxSet(k === 'font' ? setFont(DESIGN(), el.dataset.v) : { ...DESIGN(), [k]: el.dataset.v }); if (k === 'len') { const p = $('#gx-swap'), d = DESIGN(); if (d.claw !== claw) { p.innerHTML = `${clawSwap(claw, d)} <button class="link" data-act="gx-claws">Pick a claw color</button>`; p.hidden = false; } else p.hidden = true; } if (k === 'claw' && was !== el.dataset.v) { sound('click'); gx.api?.squeeze(); setTimeout(() => sound('snap'), 420); } else sound(k === 'extra' && el.dataset.v !== 'none' ? 'snap' : 'tick'); },
  'gx-claws'() { $('#tab-claw').click(); },
  'gx-tab'(el) { gx.tab = el.dataset.v; $$('[role="tab"]').forEach(b => { const me = b === el; b.setAttribute('aria-selected', me); b.tabIndex = me ? 0 : -1; }); const p = $('#gx-panel'); p.setAttribute('aria-labelledby', el.id); p.innerHTML = panel(gx.tab); el.scrollIntoView({ block: 'nearest', inline: 'center' }); },
  'gx-idea'(el) { sound('sprinkle'); const mine = DESIGN(), idea = GX.ideas.find(x => x.id === el.dataset.v).d, typed = typedOwn(mine); gxSet({ ...idea, len: mine.len, ...(typed ? { name: mine.name, lines: mine.lines?.map(({ t }, i) => ({ t, font: idea.lines?.[i % 3].font, burn: idea.lines ? idea.lines[i % 3].burn : idea.burn })) } : {}) }); gxShow(DESIGN(), true); },
  'gx-center'() { gxSet({ ...DESIGN(), size: 1, x: 0, y: 0 }); gxShow(DESIGN(), true); },
  'gx-cut'() { if (!DESIGN().name.trim()) return toast('Type a name first.'); cutFor(DESIGN()); },
  'gx-print'() { if (!DESIGN().name.trim()) return toast('Type a name first.'); cutFor(DESIGN(), 'print'); },
  'gx-undo'() { if (!gx.past.length) return; gx.next.push(DESIGN()); const d = setDesign(gx.past.pop()); gx.typing = false; sound('tick'); gxShow(d, true); },
  'gx-redo'() { if (!gx.next.length) return; gx.past.push(DESIGN()); const d = setDesign(gx.next.pop()); gx.typing = false; sound('tick'); gxShow(d, true); },
  'gx-view'(el) { gx.api?.view(el.dataset.v); setView(el.dataset.v); $('[data-act="gx-spin"]').setAttribute('aria-pressed', false); },
  'gx-zoom'(el) { gx.api?.zoom(+el.dataset.v); },
  'gx-ruler'(el) { const v = el.getAttribute('aria-pressed') !== 'true'; el.setAttribute('aria-pressed', v); (el.closest('.gx-page') ? gx : lg)?.api?.ruler?.(v); },
  'gx-spin'(el) { const v = el.getAttribute('aria-pressed') !== 'true'; el.setAttribute('aria-pressed', v); gx.api?.spin(v); if (v) setView(''); },
  'gx-squeeze'() { sound('click'); gx.api?.squeeze(); setTimeout(() => sound('snap'), 420); },
  async 'gx-share'() { const url = location.href.split('#')[0] + gxLink(DESIGN()); try { await navigator.clipboard.writeText(url); toast('Link copied. Send it to anybody and they will see this clip.'); } catch { const p = $('#gx-panel'); p.insertAdjacentHTML('afterbegin', `<label class="field">Copy this link<input readonly value="${esc(url)}"></label>`); $('input', p).select(); } },
  'gx-save'() { const d = DESIGN(); S.designs.unshift({ id: uid('d'), d, img: gxThumb(280, 210) }); S.designs.length = Math.min(12, S.designs.length); if (save()) toast('Saved. Find it under Your account.'); },
  'gx-forget'(el) { S.designs = S.designs.filter(x => x.id !== el.dataset.id); save(); render(true); },
  'gx-add'(el) {
    const d = DESIGN(); if (!d.name.trim()) { toast('Type a name first.'); ACT['gx-tab']($('#tab-name')); return $('#gx-name').focus(); }
    const no = lineTaking({ custom: { clip: d } }); if (no) return closedNote(...no, 'gx-keep');
    busyBtn(el, () => {
      const l = withAdds('gx', { custom: { clip: d.front === 'own' ? { ...d, pic: OWN.src } : d }, title: `“${d.name.trim()}” ${d.lines ? 'hair claw clip' : 'name clip'}`, note: spell(d), img: gxThumb(360, 270), price: clipPrice(d), edit: gxLink(d) }), was = gx.line && S.cart.find(x => x.key === gx.line);
      if (was) { const no = clawShort([...S.cart.filter(x => x !== was), { ...l, qty: was.qty }]); if (no) return toast(no); Object.assign(was, l); gx.line = null; save(); header(); toast('Your clip is updated.'); } else if (addLine({ id: 'custom-clip', ...l }) === false) return;
      sound('snap'); if (calm()) { playPanel(cartedView(), false); return openCart(); }
      gx.api?.squeeze(); cheer($('.gx-stage')); playPanel(cartedView(), false); setTimeout(() => gx && openCart(), 1100);
    });
  }
});
ACT['gx-keep'] = () => { $('#ask').close(); ACT['gx-save'](); };
/* let the button show its pressed state before the picture is taken */
const busyBtn = (el, f) => { const t = el.innerHTML; el.disabled = true; el.setAttribute('aria-busy', true); setTimeout(() => { try { f(); } finally { if (el.isConnected) { el.disabled = false; el.removeAttribute('aria-busy'); } } }, 40); return t; };
const gxThumb = (w, h) => { try { cancelAnimationFrame(gxQ); gx.api.set(DESIGN()); return gx.api.snapshot(w * 1.5, h * 1.5, 'angle', 10).toDataURL('image/webp', .8); } catch { return DESIGN().front === 'own' ? 'img/hero-clip.webp' : `img/fronts/${DESIGN().front}.webp`; } };
document.addEventListener('keydown', e => {
  const t = e.target.closest?.('[role="tab"]');
  if (t && /^Arrow(Left|Right)$/.test(e.key)) { const all = $$('[role="tab"]', t.parentElement), n = all[(all.indexOf(t) + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length]; n.focus(); n.click(); }
  if (e.target.closest?.('input,textarea')) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { const k = gx ? (e.shiftKey ? 'gx-redo' : 'gx-undo') : wx ? 'wx-undo' : ''; if (k && !bd) { e.preventDefault(); ACT[k](); } }
});

/* ---------- Wax Melt Bar ---------- */
/* box labels. Each one draws its own background and hands back the colors for the words. */
const LABELS = {
  classic: ['Simple', (x, w, h) => { x.fillStyle = '#FFFDFB'; x.fillRect(0, 0, w, h); x.strokeStyle = '#C7A2A0'; x.lineWidth = 6; x.strokeRect(34, 34, w - 68, h - 68); return ['#46502D', '#46502D', '#8A5F5C']; }],
  gingham: ['Gingham', (x, w, h) => { x.fillStyle = '#FFFDFB'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(147,173,151,.45)'; for (let i = 0; i < w; i += 104) x.fillRect(i, 0, 52, h); for (let i = 0; i < h; i += 104) x.fillRect(0, i, w, 52); x.fillStyle = '#FFFDFB'; x.beginPath(); x.roundRect(96, 84, w - 192, h - 168, 60); x.fill(); return ['#3F4A2A', '#3F4A2A', '#5F7A63']; }],
  daisies: ['Daisies', (x, w, h) => { x.fillStyle = '#F6DCD5'; x.fillRect(0, 0, w, h); const d = (a, b, r) => { x.fillStyle = '#FFFDF8'; for (let i = 0; i < 9; i++) { const t = i / 9 * 6.283; x.beginPath(); x.ellipse(a + Math.cos(t) * r * .62, b + Math.sin(t) * r * .62, r * .42, r * .2, t, 0, 7); x.fill(); } x.fillStyle = '#DDA02B'; x.beginPath(); x.arc(a, b, r * .26, 0, 7); x.fill(); }; [[90, 92, 96], [250, 66, 60], [66, 262, 58], [w - 90, h - 92, 96], [w - 252, h - 62, 60], [w - 64, h - 262, 58], [w - 92, 84, 56], [94, h - 84, 56]].forEach(q => d(...q)); return ['#7A3E44', '#7A3E44', '#A4575E']; }],
  kraft: ['Brown paper', (x, w, h) => { x.fillStyle = '#CDA77C'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(90,58,36,.13)'; for (let i = 0; i < 1500; i++) x.fillRect(i * 7919 % w, i * 6101 % h, 2 + i % 9, 2); x.strokeStyle = '#5A3A24'; x.lineWidth = 5; x.setLineDash([22, 16]); x.strokeRect(40, 40, w - 80, h - 80); x.setLineDash([]); return ['#3B2617', '#3B2617', '#5A3A24']; }],
  leopard: ['Leopard', (x, w, h) => { x.fillStyle = '#E9CFA9'; x.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { const a = (i % 13) * 100 + (i * 37 % 44), b = Math.floor(i / 13) * 118 + (i * 53 % 50), r = 23 + i % 4 * 4; x.fillStyle = '#B9824B'; x.beginPath(); x.ellipse(a, b, r, r * .72, i, 0, 7); x.fill(); x.strokeStyle = '#2B211C'; x.lineWidth = 13; x.beginPath(); x.ellipse(a, b, r + 5, r * .8 + 4, i, .3, 2.5); x.stroke(); x.beginPath(); x.ellipse(a, b, r + 5, r * .8 + 4, i, 3.3, 5.5); x.stroke(); } x.fillStyle = '#FFFDFB'; x.beginPath(); x.roundRect(110, 92, w - 220, h - 184, 70); x.fill(); return ['#B4436C', '#3B2617', '#B4436C']; }],
  stripes: ['Candy stripes', (x, w, h) => { x.fillStyle = '#FFFDFB'; x.fillRect(0, 0, w, h); x.strokeStyle = '#C4454E'; x.lineWidth = 40; for (let i = -h; i < w + h; i += 110) { x.beginPath(); x.moveTo(i, h + 30); x.lineTo(i + h, -30); x.stroke(); } x.fillStyle = '#FFFDFB'; x.beginPath(); x.roundRect(100, 88, w - 200, h - 176, 40); x.fill(); return ['#A5323B', '#3E5B3F', '#A5323B']; }],
  chalk: ['Chalkboard', (x, w, h) => { x.fillStyle = '#2E3230'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 4; x.strokeRect(36, 36, w - 72, h - 72); x.strokeRect(50, 50, w - 100, h - 100); return ['#FFFFFF', '#E4E8DF', '#F2C3BB']; }]
};
const LABEL_TYPE = { yeseva: ['Classic', 'Yeseva, serif'], script: ['Script', 'Pacifico, cursive'], plain: ['Plain', 'Mulish, sans-serif'] };
const TOPPINGS = { petals: ['Rose petals', '#D98C93'], lavender: ['Lavender buds', '#7C68A6'], shimmer: ['Gold shimmer', '#D9B25C'] };
/* scents for sale right now. Seasonal ones need the switch on, and their months if she picked some. */
const inSeason = s => !s.when || Math.floor((new Date().getMonth() + 1) % 12 / 3) === ['winter', 'spring', 'summer', 'fall'].indexOf(s.when), scentsOn = () => { const l = S.scents.filter(s => s.on !== 0 && (!s.season || S.settings.seasonal && inSeason(s))); return l.length ? l : S.scents.slice(0, 1); }, scentNote = s => s.season ? 'Seasonal' : s.note || '';
let wx = null, wxLast = null; /* cubes: [{s:[scent names], top}] */
const scent = n => S.scents.find(s => s.name === n) || { name: n, color: '#EFE0C2' };
const full = () => wx.cubes.filter(c => c.s.length).length;
/* the color of each pour: one the customer picked, or the one that goes with the scent */
const pourColor = (c, j) => c.c?.[j] || scent(c.s[j]).color, colorName = v => S.waxColors.find(x => x.color === v)?.name.toLowerCase();
const pourSay = c => c.s.map((n, j) => n + (c.c?.[j] && colorName(c.c[j]) ? ` (${colorName(c.c[j])})` : ''));
const cubeSay = (c, i) => `Cube ${i + 1}: ${c.s.length ? pourSay(c).join(' and ') + (c.top ? ` with ${TOPPINGS[c.top][0].toLowerCase()}` : '') : 'empty'}`;
const blend = () => { const n = {}; wx.cubes.forEach(c => c.s.forEach(s => n[s] = (n[s] || 0) + 1 / c.s.length)); return Object.entries(n).sort((a, b) => b[1] - a[1]).map(x => x[0]); };
PAGES['wax-melt-bar'] = () => `<div class="tool-page wax-page"><header class="wrap tool-head"><div>${toolSay('wx')}</div></header>
  <div class="wrap tool"><section class="tool-stage" aria-label="Your box of wax melts"><div class="stage-wrap wx-stage"><img class="poster dim" src="img/wax-band.webp" alt="" width="1200" height="900"><div id="wx-stage" class="stage"></div><p class="stage-load" role="status">Loading…</p><div id="wx-spots" class="spots" role="group" aria-label="Cubes">${[...Array(6)].map((_, i) => `<button data-act="wx-cube" data-i="${i}" aria-label="Cube ${i + 1}: empty"></button>`).join('')}</div>
      <div class="stage-top"><button class="tool-btn" data-act="wx-undo" disabled aria-label="Undo">${icon('undo')}</button></div></div>
    <div class="stage-bar"><button class="tool-btn" data-act="wx-tool" data-kind="pop" data-v="pop" aria-pressed="false">${icon('close')}<span>Pop one out</span></button><button class="tool-btn" data-act="wx-any">${icon('dice')}<span>Surprise me</span></button><button class="tool-btn" data-act="wx-clear">${icon('spin')}<span>Start over</span></button>${soundButton()}</div></section>
  <section class="tool-side" aria-label="Scents and toppings"><h2 class="side-h">Scents</h2><div class="scents" role="group" aria-label="Scents">${scentsOn().map((s, i) => `<button data-act="wx-tool" data-kind="scent" data-v="${esc(s.name)}" aria-pressed="${!i}"><i style="--c:${esc(s.color)}"></i><span><b>${esc(s.name)}</b>${esc(scentNote(s))}</span></button>`).join('')}</div>
    <button class="btn btn-line btn-small" data-act="wx-fill">Fill the empty cubes with <span id="wx-with">${esc(scentsOn()[0]?.name || '')}</span></button>
    <h2 class="side-h">Wax color</h2><div class="pours" role="group" aria-label="Wax color"><button data-act="wx-color" data-v="" aria-pressed="true"><i class="match"></i><span>Match the scent</span></button>${S.waxColors.filter(c => c.on !== 0 && on('wax', c.name)).map(c => `<button data-act="wx-color" data-v="${esc(c.color)}" aria-pressed="false" title="${esc(c.name)}"><i style="--c:${esc(c.color)}"></i><span>${esc(c.name)}</span></button>`).join('')}</div>
    <h2 class="side-h">Toppings</h2><div class="opts" role="group" aria-label="Toppings">${Object.entries(TOPPINGS).filter(([k]) => on('tops', k)).map(([k, [n, c]]) => `<button data-act="wx-tool" data-kind="top" data-v="${k}" aria-pressed="false"><i class="dot" style="--c:${c}"></i><span>${n}</span></button>`).join('')}</div>
    <h2 class="side-h">Label</h2><div class="label-make"><canvas id="wx-label" width="1240" height="760" role="img" aria-label="Your box label"></canvas><div class="opts labels" role="group" aria-label="Label design">${labelsOn().map((k, i) => `<button data-act="wx-label" data-v="${k}" aria-pressed="${!i}"><span>${LABELS[k][0]}</span></button>`).join('')}</div></div>
    <label class="field">Name your blend<input id="wx-name" data-in="wx-name" maxlength="22" placeholder="Sunday porch" autocomplete="off"></label><label class="field">Add a line under it (optional)<input id="wx-line" data-in="wx-line" maxlength="34" placeholder="Made for Aunt Jo" autocomplete="off"></label>
    <div class="seg wide" role="group" aria-label="Lettering">${Object.entries(LABEL_TYPE).map(([k, [n]], i) => `<button data-act="wx-type" data-v="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
    <h2 class="side-h">How many boxes like this?</h2><div class="seg wide wx-trays" role="group" aria-label="How many boxes">${[1, 2, 4].map(n => `<button data-act="wx-trays" data-v="${n}" aria-pressed="${n === 1}">${n === 1 ? '1 box' : `${n} boxes`}, ${money(trayPrice(n))}</button>`).join('')}</div>
    ${orderNote('wax-bar').replace('design one', 'mix one').replace(' and save it', '')}${addRows('wx')}<div class="tool-buy"><div>${priceSpot('wx', trayPrice(1))}<span id="wx-say" role="status">Six cubes to fill</span></div><button class="btn" data-act="wx-add">${orderWords('wax-bar')}</button></div>${mark}</section></div>
  <section class="wrap sec made"><div class="made-pic">${img('img/melt.webp', 'Six finished wax melts in a clear box', 1000)}</div><div><h2>${esc(wordsFor('tools', 'use').t)}</h2><ol class="steps3 tall">${stepsSay(wordsFor('tools', 'use').p)}</ol><p class="small">Use a warmer made for wax melts, and keep hot wax away from kids and pets.</p></div></section></div>`;
const labelsOn = () => { const l = Object.keys(LABELS).filter(k => on('labels', k)); return l.length ? l : ['classic']; };
function wxLabel(x, w, h, name, scents) {
  const L = wx?.label || { k: 'classic', type: 'yeseva', line: '' }, [ink, small, sign] = LABELS[L.k][1](x, w, h), face = LABEL_TYPE[L.type][1], fit = (t, size, f, y, max, bold = '') => { let s = size; do { x.font = `${bold} ${s}px ${f}`; s -= 4; } while (x.measureText(t).width > max && s > 34); x.fillText(t, w / 2, y); };
  x.textAlign = 'center'; x.fillStyle = ink; fit(name, L.type === 'plain' ? 140 : 160, face, h * (L.line ? .43 : .5), w - 340, L.type === 'plain' ? '800' : ''); x.fillStyle = small; if (L.line) fit(L.line, 62, 'Pacifico, cursive', h * .57, w - 360); fit(scents.slice(0, 3).join(', '), 48, 'Mulish, sans-serif', h * .69, w - 340, '600'); x.fillStyle = sign; fit(S.settings.labelLine || 'Heavenly GraphX', 42, 'Pacifico, cursive', h * .82, w - 360);
}
/* the label in the side panel shows what will go on the box */
function labelPeek() { const c = $('#wx-label'); if (!c || !wx) return; const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); wxLabel(x, c.width, c.height, $('#wx-name').value.trim() || 'My blend', full() ? blend() : scentsOn().slice(0, 2).map(s => s.name)); }
MOUNT['wax-melt-bar'] = () => {
  let dead = false; const box = $('#wx-stage'), wrap = box.closest('.stage-wrap'), spots = $('#wx-spots');
  wx = { cubes: [...Array(6)].map(() => ({ s: [], top: '' })), past: [], tool: { kind: 'scent', v: scentsOn()[0]?.name }, trays: 1, api: null, wait: {}, closed: false, color: '', label: { k: labelsOn()[0], type: 'yeseva', line: '' } }; document.fonts.ready.then(labelPeek);
  const lay = () => { const r = wx?.api?.spots?.(); if (r) $$('button', spots).forEach((b, i) => { const q = r[i]; Object.assign(b.style, { left: q.x * 100 + '%', top: q.y * 100 + '%', width: q.w * 100 + '%', height: q.h * 100 + '%' }); }); };
  const ro = new ResizeObserver(() => requestAnimationFrame(lay)); ro.observe(box);
  const over = e => wx?.api?.hover(e.type === 'pointerover' && e.target.dataset.i ? +e.target.dataset.i : -1); spots.addEventListener('pointerover', over); spots.addEventListener('pointerout', over);
  Promise.all([load3d(), document.fonts.load('40px Yeseva'), document.fonts.load('40px Pacifico')]).then(([m]) => {
    if (dead) return; wx.api = m.createWaxBar(box, { stage: '#DFE8E1', label: wxLabel, sound, tops: TOPPINGS }); box.addEventListener('wax-poured', e => { const i = e.detail, c = wx.cubes[i], w = wx.wait[i]; c.pours = Math.max(0, (c.pours || 1) - 1); if (w && !c.pours) { delete wx.wait[i]; if (c.top === w) wx.api.top(i, w); } });
    wxLoad(); lay(); labelPeek(); wx.api.ready.then(() => { if (!dead) { lay(); wrap.classList.add('ready'); } });
  }).catch(() => { if (dead) return; noGl(box); wrap.classList.add('ready'); wx.api = { flat: true, pour(i) { wx.cubes[i].pours = 0; }, top() {}, pop() {}, hover() {}, lid() {}, load() {}, write() {}, busy: () => false, dispose() {} }; wxSay(); });
  return () => { dead = true; ro.disconnect(); wx.api?.dispose(); wx = null; };
};
/* put the whole box on the stage at once, finished */
const wxLoad = () => { wx.cubes.forEach(c => c.pours = 0); wx.wait = {}; wx.api?.load(wxJobs()); };
const wxJobs = () => wx.cubes.map(c => c.s.length ? { colors: c.s.map((_, j) => pourColor(c, j)), top: c.top } : null);
function wxSay() {
  const n = full(); $('#wx-say').textContent = n === 6 ? blend().slice(0, 3).join(', ') : `${plural(6 - n, 'cube')} to fill`; $('[data-act="wx-undo"]').disabled = !wx.past.length;
  $$('#wx-spots button').forEach((b, i) => { const c = wx.cubes[i]; b.setAttribute('aria-label', cubeSay(c, i)); if (wx.api?.flat) b.style.background = c.s.length ? (c.s[1] ? `linear-gradient(135deg,${pourColor(c, 0)} 50%,${pourColor(c, 1)} 50%)` : pourColor(c, 0)) : ''; }); labelPeek();
}
const wxKeep = () => { wx.past.push(copy(wx.cubes.map(c => ({ s: c.s, c: c.c, top: c.top })))); if (wx.past.length > 40) wx.past.shift(); };
const wxOpen = () => { if (wx.closed) { wx.closed = false; wx.api.lid(false); } };
function pourOne(i, name) { const c = wx.cubes[i]; c.s.push(name); (c.c ||= []).push(wx.color); c.pours = (c.pours || 0) + 1; wx.api?.pour(i, pourColor(c, c.s.length - 1)); }
/* a topping asked for while wax is still pouring waits for that cube to finish */
function topOne(i, k) { const c = wx.cubes[i]; c.top = k; if (c.pours) wx.wait[i] = k; else wx.api?.top(i, k); }
Object.assign(ACT, {
  'wx-tool'(el) { const off = el.dataset.kind === 'pop' && wx.tool.kind === 'pop'; wx.tool = off ? { kind: 'scent', v: scentsOn()[0].name } : { kind: el.dataset.kind, v: el.dataset.v }; sound('tick'); $$('[data-act="wx-tool"]').forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === wx.tool.kind && b.dataset.v === wx.tool.v)); if (wx.tool.kind === 'scent') $('#wx-with').textContent = wx.tool.v; $('#wx-spots').dataset.tool = wx.tool.kind; },
  'wx-cube'(el) {
    const i = +el.dataset.i, c = wx.cubes[i], { kind, v } = wx.tool; if (!wx.api) return; wxOpen();
    if (kind === 'pop') { if (!c.s.length) return toast('That one is already empty.'); wxKeep(); wx.cubes[i] = { s: [], top: '' }; delete wx.wait[i]; if (wx.api.busy()) wxLoad(); else wx.api.pop(i); }
    else if (kind === 'top') { if (!c.s.length) return toast('Pour a scent there first, then add the topping.'); if (c.top === v) return toast('That one already has it.'); wxKeep(); topOne(i, v); }
    else { if (c.s.length === 2) return toast('Two scents is the most a cube can hold. Pop it out to start it over.'); if (c.s[0] === v && pourColor(c, 0) === (wx.color || scent(v).color)) return toast(`That one is ${v} already. Pick a second scent or color to swirl in.`); wxKeep(); if (c.top) { const { s, c: cc } = c; wx.cubes[i] = { s, c: cc, top: '' }; wx.api.busy() || wxLoad(); } pourOne(i, v); }
    wxSay();
  },
  'wx-color'(el) { wx.color = el.dataset.v; sound('tick'); $$('[data-act="wx-color"]').forEach(b => b.setAttribute('aria-pressed', b === el)); if (wx.tool.kind !== 'scent') { const s = $('[data-act="wx-tool"][data-kind="scent"]'); if (s) ACT['wx-tool'](s); } },
  'wx-trays'(el) { wx.trays = +el.dataset.v; sound('tick'); $$('[data-act="wx-trays"]').forEach(b => b.setAttribute('aria-pressed', b === el)); priceShow('wx', trayPrice(wx.trays), wx.trays); },
  'wx-label'(el) { wx.label.k = el.dataset.v; sound('click'); $$('[data-act="wx-label"]').forEach(b => b.setAttribute('aria-pressed', b === el)); wxOpen(); labelPeek(); }, 'wx-type'(el) { wx.label.type = el.dataset.v; sound('tick'); $$('[data-act="wx-type"]').forEach(b => b.setAttribute('aria-pressed', b === el)); wxOpen(); labelPeek(); },
  'wx-undo'() { if (!wx?.past.length) return; wx.cubes = wx.past.pop(); wxOpen(); wxLoad(); sound('tick'); wxSay(); },
  'wx-fill'() { const name = $('#wx-with').textContent; if (full() === 6) return toast('Every cube is full.'); wxKeep(); wxOpen(); wx.cubes.forEach((c, i) => c.s.length || pourOne(i, name)); wxSay(); },
  'wx-clear'() { if (!full()) return; wxKeep(); wx.cubes.forEach((c, i) => c.s.length && wx.api?.pop(i)); wx.cubes = wx.cubes.map(() => ({ s: [], top: '' })); wx.wait = {}; wxOpen(); wxSay(); },
  'wx-any'() {
    const color = wx.color; wx.color = ''; wxKeep(); wxOpen(); wx.cubes = wx.cubes.map(() => ({ s: [], top: '' })); wx.wait = {}; wxLoad(); const a = [...scentsOn()].sort(() => Math.random() - .5).slice(0, 3).map(s => s.name), tops = Object.keys(TOPPINGS).filter(k => on('tops', k));
    for (let i = 0; i < 6; i++) pourOne(i, a[i % a.length]); if (a.length > 1) for (const i of [1, 3]) pourOne(i, a[(i + 1) % a.length]);
    [0, 4, 5].forEach((i, k) => { wx.cubes[i].top = tops[k]; wx.wait[i] = tops[k]; }); if (wx.api?.flat) wx.wait = {}; wx.color = color; wxSay();
  },
  'wx-add'(el) {
    const no = lineTaking({ custom: { wax: 1 } }); if (no) return closedNote(...no); const n = full(); if (n < 6) return toast(`Fill ${n ? `the last ${6 - n === 1 ? 'cube' : `${6 - n} cubes`}` : 'all six cubes'} first.`); if (wx.api.busy() || Object.keys(wx.wait).length) return toast('Almost there. Let the last one finish pouring.');
    const name = $('#wx-name').value.trim() || 'My blend', b = blend(); el.disabled = true; let shot = 'img/melt.webp'; try { if (!wx.api.flat) shot = wx.api.snapshot(540, 540, 10, 1).toDataURL('image/webp', .82); } catch { /* keep the stand-in photo */ }
    wx.api.write(name, b); wx.api.lid(true); wx.closed = true;
    const line = withAdds('wx', { id: 'wax-bar', custom: { wax: { trays: wx.trays } }, title: `“${name}” wax melts${wx.trays > 1 ? `, ${wx.trays} boxes of six` : ''}`, note: `${wx.trays > 1 ? `${wx.trays} boxes just alike, ${wx.trays * 6} melts. ` : ''}${wx.cubes.map(c => pourSay(c).join(' + ') + (c.top ? `, ${TOPPINGS[c.top][0].toLowerCase()}` : '')).join('; ')}. ${LABELS[wx.label.k][0]} label${wx.label.line ? ` that also says “${wx.label.line}”` : ''}.`, img: shot, price: trayPrice(wx.trays) }, wx.trays);
    setTimeout(() => { addLine(line); if (el.isConnected) { el.disabled = false; openCart(); } }, calm() ? 300 : 1500);
  }
});
INPUT['add-on'] = el => { const k = el.dataset.k; ADDS[k] = $$('[data-in="add-on"]:checked').map(b => b.value); const b = $(`#${k}-price`); priceShow(k, +b.dataset.base, +b.dataset.n); sound('tick'); };
INPUT['wx-name'] = () => { if (wx.closed) wxOpen(); labelPeek(); }; INPUT['wx-line'] = el => { wx.label.line = el.value.trim(); if (wx.closed) wxOpen(); labelPeek(); };
