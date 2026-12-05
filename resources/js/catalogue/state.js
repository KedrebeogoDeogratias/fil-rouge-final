import { BASKET_KEY, TOKEN_KEY } from './constants';

/**
 * Loads the basket saved in localStorage.
 * A missing key, invalid JSON, or a value that is not an array all yield an empty list.
 * @returns {object[]} Basket lines previously written by `persistBasket`.
 */
function readBasket() {
    try {
        const raw = window.localStorage.getItem(BASKET_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

/**
 * Shared client state for the catalogue, cart, auth, and admin panel.
 * Modules mutate these fields in place.
 */
export const state = {
    /** Categories from `GET /categories`. Each item has `id` and `designationC`. */
    categories: [],

    /** Every product loaded for the session. Used by stats, chips, and the admin table. */
    allProducts: [],

    /** Products that match the current filters. The grid pages through this list. */
    products: [],

    /** Users for the admin panel. Stays empty until an admin loads that tab. */
    users: [],

    /** Catalogue page currently shown. 1-based, and reset to 1 when filters change. */
    page: 1,

    /** True while a catalogue request is in flight. */
    loading: false,

    /**
     * Cart lines restored from localStorage.
     * Each line is `{ id, designationP, prixHt, imageP, stockP, qty }`.
     */
    basket: readBasket(),

    /**
     * Signed-in session.
     * `token` is the bearer token kept in localStorage.
     * `user` is `{ id, name, email, role }` once `GET /me` succeeds, otherwise null.
     */
    auth: {
        /** @type {string|null} Bearer token, or null when signed out. */
        token: window.localStorage.getItem(TOKEN_KEY),
        /** @type {{id: number, name: string, email: string, role: string}|null} */
        user: null,
    },

    /**
     * Admin form being edited.
     * `tab` is `produits`, `categories`, or `users`.
     * `productId` and `categoryId` are set while a row is open for edit, then cleared on reset.
     */
    admin: {
        /** @type {'produits'|'categories'|'users'} */
        tab: 'produits',
        /** @type {number|null} Product being edited, or null for a new product. */
        productId: null,
        /** @type {number|null} Category being edited, or null for a new category. */
        categoryId: null,
    },
};

/**
 * DOM nodes looked up once by `cacheElements`.
 * Keys match element ids in camelCase, for example `cartBadge` for `#cart-badge`.
 * A key is null when that element is not on the current page.
 * @type {Record<string, HTMLElement|null>}
 */
export const els = {};

/**
 * Id of the latest catalogue request.
 * Older responses compare against this and ignore themselves when a newer request has started.
 * @type {number}
 */
export let requestId = 0;

export function nextRequestId() {
    requestId += 1;
    return requestId;
}

export function currentRequestId() {
    return requestId;
}

/**
 * Resolves the open confirmation dialog.
 * `confirmAction` stores a function here; `closeConfirm` calls it with true or false, then clears it.
 * @type {((result: boolean) => void)|null}
 */
export let confirmResolver = null;

export function setConfirmResolver(resolver) {
    confirmResolver = resolver;
}
