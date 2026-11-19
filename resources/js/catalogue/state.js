import { TOKEN_KEY } from './constants';

export const state = {
    categories: [],
    allProducts: [],
    products: [],
    users: [],
    page: 1,
    loading: false,
    auth: {
        token: window.localStorage.getItem(TOKEN_KEY),
        user: null,
    },
    admin: {
        tab: 'produits',
        productId: null,
        categoryId: null,
    },
};

export const els = {};

export let requestId = 0;

export function nextRequestId() {
    requestId += 1;
    return requestId;
}

export function currentRequestId() {
    return requestId;
}

export let confirmResolver = null;

export function setConfirmResolver(resolver) {
    confirmResolver = resolver;
}
