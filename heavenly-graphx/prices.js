'use strict';
/* One page with every price on it. The ones that are only a guess say Estimate until she changes them or says they're right. */

/* prices that came from her own Facebook page */
const PRICE_FROM = (() => {
  const o = {}, put = (say, ...ks) => ks.forEach(k => o[k] = say);
  put('$5 on your market sign, May 2025', ...['wildflower', 'leopard', 'eucalyptus', 'cowhide', 'sage', 'sunflower', 'twins', 'praying', 'camo', 'nanny', 'floral', 'cow', 'olive'].map(k => `p:${k}-clip`), ...['state', 'bow', 'cross', 'ribbon', 'stars'].map(k => `p:${k}-earrings`));
  put('$7 a set in your posts, January 2024', 'p:sunflower-pair', 'p:rose-pair'); put('$5 in your post, July 2025', 'p:strawberry-clip'); put('$8 in one post, $10 in others', 'p:easter-tags', 'basket');
  put('$35 in your posts', 'p:holy-night', 'p:highland-sign', 'p:home-sign', 'sign'); put('$20 in your post, or $25 painted', 'p:wildflower-kit'); put('$40 in your post', 'hanger'); put('$55 in your post', 'leaner'); put('$10 in your post', 'ornament'); put('$12 in your post', 'bag'); return o;
})();
const clipLen = k => k.startsWith('clip-') && GX.lens[k.slice(5)] ? k.slice(5) : '';
const meltKey = k => k.startsWith('melt:') ? k.slice(5) : '';
const priceName = k => meltKey(k) ? MELT_PRICES[meltKey(k)][0] : clipLen(k) ? `${GX.lens[clipLen(k)][0]} GraphX It name clip` : k === 'name-clip' ? `${GX.lens.in4[0]} GraphX It name clip` : itemName(k), priceNow = k => meltKey(k) ? meltCost(meltKey(k)) : clipLen(k) ? clipPrice({ len: clipLen(k) }) : priceOf(k);
const isGuess = k => k.startsWith('p:') ? !!prod(k.slice(2))?.tbd : !PRICE_FROM[k] && !/^melt:(one|six|twelve|two4|melter)$/.test(k) && !(S.settings.sure || []).includes(k) && !(k in (S.settings.blanks || {})) && !(k in (S.settings.toolPrices || {})) && !GX.blanks[k]?.mine;
const sureOf = k => { if (k.startsWith('p:')) prod(k.slice(2)).tbd = 0; else if (!(S.settings.sure ||= []).includes(k)) S.settings.sure.push(k); };
const PRICE_GROUPS = () => [
  ['Custom clips and tools', [...LIST.sizes().map(z => z.id === 'in4' ? 'name-clip' : 'clip-' + z.id), ...Object.keys(TOOLS_FOR_SALE).filter(k => k !== 'name-clip' && k !== 'drawing' && k !== 'melt-box' && k !== 'wax-bar')]],
  ['Wax melts', Object.keys(MELT_PRICES).map(k => 'melt:' + k)],
  ['Ready-made things in my shop', S.products.filter(p => !p.gift && !p.hidden).map(p => 'p:' + p.id)],
  ['Things people design from scratch', blanksShown().filter(k => k !== 'clip' && k !== 'nursery')]
];
const guesses = () => PRICE_GROUPS().flatMap(g => g[1]).filter(isGuess).length;
const priceNudge = () => { const n = guesses(); return n ? `<a class="own-tip price-go" href="#/owner/prices"><b>${plural(n, 'price')} ${n === 1 ? 'is' : 'are'} only an estimate.</b> Look them over whenever you have time.</a>` : ''; };
function priceRow(k) {
  const guess = isGuess(k), from = PRICE_FROM[k], now = priceNow(k), src = meltKey(k) ? meltKey(k) === 'melter' ? 'img/melter.webp' : 'img/box-thanks.webp' : clipLen(k) ? picOf('name-clip') : picOf(k), kept = from && +(from.match(/\$(\d+)/) || [])[1] === now;
  return `<li class="price-row${guess ? ' guess' : ''}" data-k="${k}">${src ? `<img src="${esc(src)}" alt="" width="96" height="80" loading="lazy">` : itemPic(k)}<label><b>${esc(priceName(k))}</b><small>${guess ? 'Estimate' : kept ? `From Facebook: ${from}` : 'You set this'}</small><span class="cash"><i>$</i><input name="${k}" data-in="price-type" inputmode="decimal" pattern="[0-9]+([.][0-9]{1,2})?" title="A number, like 15 or 7.50" value="${now}" required></span></label>${guess ? `<button type="button" class="btn btn-line btn-small" data-act="price-ok" aria-label="${esc(priceName(k))} is the right price">That’s right</button>` : ''}</li>`;
}
OWN_VIEWS.prices = () => shell('Look over my prices', `<form data-form="own-prices" novalidate>${PRICE_GROUPS().map(([t, ks], i) => { const n = ks.filter(isGuess).length, l = [...ks.filter(isGuess), ...ks.filter(k => !isGuess(k))]; return `<details class="own-group" ${i ? '' : 'open'}><summary><b>${t}</b><span data-left>${n ? plural(n, 'estimate') : 'All set'}</span></summary><ul>${l.map(priceRow).join('')}</ul></details>`; }).join('')}<div class="own-savebar"><button class="btn">Save my prices</button></div></form>`, 'Type a new price, or press “That’s right” to keep an estimate. Then save. You don’t have to do them all today.');
const priceTold = li => { li.classList.remove('guess'); li.dataset.sure = 1; $('small', li).textContent = 'You set this'; $('button', li)?.remove(); const g = li.closest('details'), n = $$('.guess', g).length; $('[data-left]', g).textContent = n ? plural(n, 'estimate') : 'All set'; dirty = true; };
ACT['price-ok'] = el => { const li = el.closest('li'); priceTold(li); $('input', li).focus({ preventScroll: true }); };
INPUT['price-type'] = el => { const li = el.closest('li'); if (!li.dataset.sure) priceTold(li); };
FORM['own-prices'] = f => {
  const before = copy(S), T = S.settings; T.blanks ||= {};
  for (const li of $$('.price-row[data-sure]', f)) {
    const k = li.dataset.k, el = $('input', li); if (!/^\d+(\.\d{1,2})?$/.test(el.value.trim())) { li.closest('details').open = true; el.focus(); return toast('That price needs to be a number, like 15 or 7.50.'); }
    li.p = num(el.value);
  }
  for (const li of $$('.price-row[data-sure]', f)) { const k = li.dataset.k, p = li.p; if (meltKey(k)) T.meltPrices = { ...T.meltPrices, [meltKey(k)]: p }; else if (clipLen(k)) (T.clipPrices ||= {})[clipLen(k)] = p; else if (k === 'name-clip') T.customClip = p; else if (TOOL_PRICE[k]) (T.toolPrices ||= {})[k] = p; else if (k.startsWith('p:')) prod(k.slice(2)).price = p; else T.blanks[k] = p; sureOf(k); }
  keep(before, 'Your prices are saved', 'shop');
};
