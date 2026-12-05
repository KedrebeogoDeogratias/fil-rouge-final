/**
 * Client basket kept in localStorage under `BASKET_KEY`.
 * A line is `{ id, designationP, prixHt, imageP, stockP, qty }`.
 */
import { BASKET_KEY, money } from './constants';
import { els, state } from './state';
import { toast } from './ui';
import { esc, isAdmin } from './utils';

/**
 * Writes `state.basket` to localStorage so the cart survives a reload.
 */
export function persistBasket() {
    window.localStorage.setItem(BASKET_KEY, JSON.stringify(state.basket));
}

/**
 * Sums the quantity of every line.
 * @returns {number} Total number of units in the basket.
 */
export function basketCount() {
    return state.basket.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
}

/**
 * Sums each line as prix HT × quantity.
 * @returns {number} Basket total before tax, in euros.
 */
export function basketTotal() {
    return state.basket.reduce(
        (sum, item) => sum + (Number(item.prixHt) || 0) * (Number(item.qty) || 0),
        0
    );
}

/**
 * Shows the unit count on the desktop and mobile navbar badges.
 * Hides both badges when the basket is empty. Missing badges are skipped
 * so this is safe on any page that shares the navbar.
 */
export function updateBasketBadge() {
    const count = basketCount();

    [els.cartBadge, els.cartBadgeMobile].forEach((badge) => {
        if (!badge) return;
        badge.textContent = String(count);
        badge.classList.toggle('hidden', count === 0);
    });
}

/**
 * Looks up a basket line by product id.
 * @param {number|string} id - Product id.
 * @returns {object|undefined} The matching line, if the product is already in the basket.
 */
export function findBasketItem(id) {
    return state.basket.find((item) => Number(item.id) === Number(id));
}

/**
 * Adds one unit of a catalogue product, or increments the existing line.
 * Admins cannot use the basket. A missing product, a product with no stock,
 * or a line already at stock all fail with a toast and leave the basket unchanged.
 * @param {object|undefined} product - Catalogue product (`id`, `designationP`, `prixHt`, `imageP`, `stockP`).
 * @returns {boolean} True when a line was added or its quantity increased.
 */
export function addToBasket(product) {
    if (isAdmin()) {
        toast('Le panier est réservé aux clients.', 'error');
        return false;
    }

    if (!product) return false;

    const stock = Number(product.stockP) || 0;

    if (stock <= 0) {
        toast('Produit en rupture de stock.', 'error');
        return false;
    }

    const existing = findBasketItem(product.id);

    if (existing) {
        if (existing.qty >= stock) {
            toast('Stock insuffisant.', 'error');
            return false;
        }

        existing.qty += 1;
    } else {
        state.basket.push({
            id: Number(product.id),
            designationP: product.designationP,
            prixHt: Number(product.prixHt) || 0,
            imageP: product.imageP || null,
            stockP: stock,
            qty: 1,
        });
    }

    persistBasket();
    updateBasketBadge();
    toast('Ajouté au panier.');
    return true;
}

/**
 * Removes a line and refreshes the navbar badge.
 * @param {number|string} id - Product id of the line to drop.
 */
export function removeFromBasket(id) {
    state.basket = state.basket.filter((item) => Number(item.id) !== Number(id));
    persistBasket();
    updateBasketBadge();
}

/**
 * Sets a line quantity, never above the stock saved on that line.
 * A quantity of zero or less removes the line. Stock above the saved
 * `stockP` is refused and the current quantity is left as-is.
 * @param {number|string} id - Product id.
 * @param {number} qty - Requested quantity.
 * @returns {boolean} False when the line is missing or stock is insufficient.
 */
export function setBasketQty(id, qty) {
    const item = findBasketItem(id);
    if (!item) return false;

    const stock = Number(item.stockP) || 0;
    const requested = Number(qty) || 0;

    if (requested > stock) {
        toast('Stock insuffisant.', 'error');
        return false;
    }

    const next = Math.max(0, Math.min(requested, stock));

    if (next <= 0) {
        removeFromBasket(id);
        return true;
    }

    item.qty = next;
    persistBasket();
    updateBasketBadge();
    return true;
}

/**
 * Paints the cart page from `state.basket`: the line list, the empty state,
 * and the HT total. Does nothing when this page has no `#cart-page` element.
 */
export function renderCartPage() {
    if (!els.cartPage) return;

    const empty = state.basket.length === 0;

    if (els.cartEmpty) els.cartEmpty.classList.toggle('hidden', !empty);
    if (els.cartSummary) els.cartSummary.classList.toggle('hidden', empty);
    if (els.cartList) els.cartList.classList.toggle('hidden', empty);

    if (els.cartTotal) {
        els.cartTotal.textContent = money.format(basketTotal());
    }

    if (!els.cartList || empty) {
        if (els.cartList) els.cartList.innerHTML = '';
        return;
    }

    els.cartList.innerHTML = state.basket.map((item) => {
        const line = (Number(item.prixHt) || 0) * (Number(item.qty) || 0);
        const initial = String(item.designationP || '?').trim().charAt(0).toUpperCase();
        const image = item.imageP
            ? `<img src="${esc(item.imageP)}" alt="" class="h-full w-full object-cover" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`
            : '';

        return `
            <article class="glass flex flex-col gap-4 rounded-3xl p-4 sm:flex-row sm:items-center" data-cart-item="${esc(item.id)}">
                <div class="relative h-24 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500/25 to-fuchsia-500/20 sm:h-20 sm:w-20">
                    <span class="absolute inset-0 grid place-items-center font-display text-2xl font-semibold text-white/20">${esc(initial)}</span>
                    ${image}
                </div>
                <div class="min-w-0 flex-1">
                    <h2 class="truncate font-display text-base font-semibold text-white">${esc(item.designationP)}</h2>
                    <p class="mt-0.5 text-xs text-slate-500">Réf. #${esc(item.id)} · ${money.format(Number(item.prixHt) || 0)} HT</p>
                    <p class="mt-2 font-display text-lg font-semibold text-white sm:hidden">${money.format(line)}</p>
                </div>
                <div class="flex items-center justify-between gap-3 sm:justify-end">
                    <div class="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
                        <button type="button" data-cart-dec="${esc(item.id)}" class="grid h-8 w-8 place-items-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="Diminuer">−</button>
                        <span class="min-w-8 text-center text-sm font-semibold text-white">${esc(item.qty)}</span>
                        <button type="button" data-cart-inc="${esc(item.id)}" class="grid h-8 w-8 place-items-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="Augmenter">+</button>
                    </div>
                    <p class="hidden min-w-24 text-right font-display text-lg font-semibold text-white sm:block">${money.format(line)}</p>
                    <button type="button" data-cart-remove="${esc(item.id)}"
                        class="rounded-lg border border-rose-400/20 bg-rose-500/10 px-2.5 py-1.5 text-[11px] font-medium text-rose-300 transition hover:bg-rose-500/20">
                        Retirer
                    </button>
                </div>
            </article>`;
    }).join('');
}
