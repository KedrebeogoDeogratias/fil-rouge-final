import { api, buildParams, fetchAllProducts } from './api';
import { money, PER_PAGE } from './constants';
import { currentRequestId, els, nextRequestId, state } from './state';
import { categoryId, categoryName, errorMessage, esc, isAdmin } from './utils';

export function populateCategoryOptions() {
    const filterValue = els.categorie.value;
    const adminValue = els.productCategorie.value;

    const filterOptions = state.categories
        .map((categorie) => `<option value="${categorie.id}">${esc(categorie.designationC)}</option>`)
        .join('');

    els.categorie.innerHTML = `<option value="">Toutes les catégories</option>${filterOptions}`;
    els.categorie.value = filterValue;

    els.productCategorie.innerHTML = `<option value="">Choisir une catégorie</option>${filterOptions}`;
    els.productCategorie.value = adminValue;
}

export function setLoading(loading) {
    state.loading = loading;
    els.loading.classList.toggle('hidden', !loading);

    if (loading) {
        els.grid.classList.add('hidden');
        els.empty.classList.add('hidden');
        els.error.classList.add('hidden');
    }
}

export function showError(message) {
    els.error.textContent = message;
    els.error.classList.remove('hidden');
}

export async function applyFilters(resetPage = true) {
    const current = nextRequestId();

    if (resetPage) state.page = 1;

    setLoading(true);

    try {
        const products = await fetchAllProducts(buildParams());

        if (current !== currentRequestId()) return;

        state.products = products;
        render();
    } catch (error) {
        if (current === currentRequestId()) {
            showError(errorMessage(error));
        }
    } finally {
        if (current === currentRequestId()) setLoading(false);
    }
}

function animateValue(element, target, formatter) {
    const from = Number(element.dataset.value || 0);
    const to = Number(target) || 0;

    element.dataset.value = String(to);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        element.textContent = formatter(to);
        return;
    }

    const duration = 550;
    const start = performance.now();

    function frame(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);

        element.textContent = formatter(from + (to - from) * eased);

        if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
}

function renderStats() {
    const products = state.products;
    const average = products.length
        ? products.reduce((sum, product) => sum + Number(product.prixHt || 0), 0) / products.length
        : 0;

    animateValue(els.statProduits, products.length, (value) => String(Math.round(value)));
    animateValue(els.statCategories, state.categories.length, (value) => String(Math.round(value)));
    animateValue(els.statPrix, average, (value) => money.format(value));
    animateValue(
        els.statPromo,
        products.filter((product) => Number(product.promotionP) > 0).length,
        (value) => String(Math.round(value))
    );
}

function chipHtml(id, label, count) {
    const active = String(els.categorie.value) === String(id === null ? '' : id);
    const classes = active
        ? 'border-indigo-400/60 bg-gradient-to-r from-indigo-500/30 to-fuchsia-500/25 text-white shadow-lg shadow-indigo-500/20'
        : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-indigo-400/40 hover:text-white';

    return `
        <button type="button" data-category="${id === null ? '' : id}"
            class="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur transition ${classes}">
            <span>${esc(label)}</span>
            <span class="rounded-full bg-black/20 px-1.5 py-0.5 text-[10px] font-semibold">${count}</span>
        </button>`;
}

export function renderChips() {
    if (!els.chips) return;

    const counts = new Map();

    state.allProducts.forEach((product) => {
        const id = categoryId(product.categorie);
        counts.set(id, (counts.get(id) || 0) + 1);
    });

    const chips = [chipHtml(null, 'Toutes', state.allProducts.length)];

    state.categories.forEach((categorie) => {
        chips.push(chipHtml(categorie.id, categorie.designationC, counts.get(categorie.id) || 0));
    });

    els.chips.innerHTML = chips.join('');
}

function productCard(product, index) {
    const promo = Number(product.promotionP) || 0;
    const stock = Number(product.stockP) || 0;
    const initial = String(product.designationP || '?').trim().charAt(0).toUpperCase();
    const showCart = !isAdmin();

    const image = product.imageP
        ? `<img src="${esc(product.imageP)}" alt="" loading="lazy" referrerpolicy="no-referrer"
                class="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-110 group-hover:opacity-100"
                onerror="this.style.opacity='0'">`
        : '';

    const promoBadge = promo > 0
        ? `<span class="rounded-full border border-rose-400/30 bg-rose-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-rose-300 backdrop-blur-md">-${promo}%</span>`
        : '';

    const stockClass = stock <= 0
        ? 'text-rose-300'
        : stock < 10
            ? 'text-amber-300'
            : 'text-emerald-300';

    const cartButton = showCart
        ? stock > 0
            ? `<button type="button" data-add-to-cart="${esc(product.id)}"
                    class="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-400/40 bg-gradient-to-r from-indigo-500/30 to-fuchsia-500/25 px-3 py-2.5 text-xs font-semibold text-white transition hover:border-indigo-300/60 hover:from-indigo-500/45 hover:to-fuchsia-500/35">
                    Ajouter au panier
                </button>`
            : `<button type="button" disabled
                    class="mt-4 inline-flex w-full cursor-not-allowed items-center justify-center rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5 text-xs font-semibold text-slate-600">
                    Rupture de stock
                </button>`
        : '';

    return `
        <article class="group glass card-hover reveal overflow-hidden rounded-3xl" style="animation-delay:${Math.min(index * 45, 400)}ms">
            <div class="relative aspect-[4/3] overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-br from-indigo-500/25 via-violet-500/15 to-cyan-400/20"></div>
                <span class="absolute inset-0 grid place-items-center font-display text-5xl font-semibold text-white/15">${esc(initial)}</span>
                ${image}
                <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                <div class="absolute left-4 right-4 top-4 flex items-start justify-between gap-2">
                    <span class="rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-[10px] font-medium text-slate-200 backdrop-blur-md">${esc(categoryName(product.categorie))}</span>
                    ${promoBadge}
                </div>
                <div class="absolute inset-x-4 bottom-4">
                    <h3 class="font-display text-base font-semibold leading-snug text-white">${esc(product.designationP)}</h3>
                    <p class="mt-0.5 text-[11px] text-slate-400">Réf. #${esc(product.id)}</p>
                </div>
            </div>
            <div class="p-4">
                <div class="flex items-end justify-between gap-3">
                    <div>
                        <p class="text-[10px] uppercase tracking-[0.18em] text-slate-500">Prix HT</p>
                        <p class="mt-0.5 font-display text-xl font-semibold text-white">${money.format(Number(product.prixHt) || 0)}</p>
                    </div>
                    <div class="text-right">
                        <p class="text-[10px] uppercase tracking-[0.18em] text-slate-500">Stock</p>
                        <p class="mt-0.5 text-sm font-semibold ${stockClass}">${stock <= 0 ? 'Rupture' : `${stock} unités`}</p>
                    </div>
                </div>
                ${cartButton}
            </div>
        </article>`;
}

function renderProducts() {
    const start = (state.page - 1) * PER_PAGE;
    const items = state.products.slice(start, start + PER_PAGE);

    els.resultCount.textContent = `${state.products.length} produit${state.products.length > 1 ? 's' : ''}`;

    if (items.length === 0) {
        els.grid.innerHTML = '';
        els.grid.classList.add('hidden');
        els.empty.classList.remove('hidden');
        return;
    }

    els.empty.classList.add('hidden');
    els.grid.classList.remove('hidden');
    els.grid.classList.add('grid');
    els.grid.innerHTML = items.map((product, index) => productCard(product, index)).join('');
}

function renderPagination() {
    const totalPages = Math.max(1, Math.ceil(state.products.length / PER_PAGE));

    els.pageInfo.textContent = state.products.length
        ? `Page ${state.page} sur ${totalPages} · ${PER_PAGE} par page`
        : '';

    if (state.products.length === 0) {
        els.pagination.innerHTML = '';
        return;
    }

    const base = 'inline-flex h-9 min-w-9 items-center justify-center rounded-xl border px-3 text-xs font-semibold transition';
    const enabled = 'border-white/10 bg-white/5 text-slate-300 hover:border-indigo-400/40 hover:text-white';
    const disabled = 'cursor-not-allowed border-white/5 bg-white/[0.02] text-slate-600';
    const current = 'border-indigo-400/50 bg-gradient-to-br from-indigo-500/40 to-fuchsia-500/30 text-white shadow-lg shadow-indigo-500/20';

    const buttons = [];
    const windowStart = Math.max(1, state.page - 2);
    const windowEnd = Math.min(totalPages, windowStart + 4);

    buttons.push(`
        <button type="button" data-page="${state.page - 1}" class="${base} ${state.page <= 1 ? disabled : enabled}"
            ${state.page <= 1 ? 'disabled' : ''}>Précédent</button>`);

    if (windowStart > 1) {
        buttons.push(`<button type="button" data-page="1" class="${base} ${enabled}">1</button>`);
        if (windowStart > 2) buttons.push('<span class="px-1 text-slate-500">…</span>');
    }

    for (let page = windowStart; page <= windowEnd; page++) {
        buttons.push(`
            <button type="button" data-page="${page}" class="${base} ${page === state.page ? current : enabled}">${page}</button>`);
    }

    if (windowEnd < totalPages) {
        if (windowEnd < totalPages - 1) buttons.push('<span class="px-1 text-slate-500">…</span>');
        buttons.push(`<button type="button" data-page="${totalPages}" class="${base} ${enabled}">${totalPages}</button>`);
    }

    buttons.push(`
        <button type="button" data-page="${state.page + 1}" class="${base} ${state.page >= totalPages ? disabled : enabled}"
            ${state.page >= totalPages ? 'disabled' : ''}>Suivant</button>`);

    els.pagination.innerHTML = buttons.join('');
}

export function render() {
    renderStats();
    renderProducts();
    renderPagination();
    renderChips();
}

export async function refreshCatalogue() {
    state.categories = await api('/categories');
    populateCategoryOptions();
    state.allProducts = await fetchAllProducts(new URLSearchParams());
    await applyFilters();
    renderChips();
}

export async function refreshAll() {
    await refreshCatalogue();

    if (isAdmin()) {
        const { loadAdmin } = await import('./admin');
        await loadAdmin();
    }
}
