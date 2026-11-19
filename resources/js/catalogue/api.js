import { API, MAX_PAGES, PER_PAGE } from './constants';
import { els, state } from './state';

/**
 * Makes an API request.
 * @param {string} path - The path of the API request.
 * @param {object} options - The options of the API request.
 * @returns {Promise<any>} The data of the API request.
 */
export async function api(path, options = {}) {
    const { method = 'GET', body, skipAuth = false } = options;
    const headers = { Accept: 'application/json' };

    if (body !== undefined) {
        headers['Content-Type'] = 'application/json';
    }

    if (!skipAuth && state.auth.token) {
        headers.Authorization = `Bearer ${state.auth.token}`;
    }

    const response = await fetch(API + path, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
    });

    const text = await response.text();
    let data = null;

    if (text) {
        try {
            data = JSON.parse(text);
        } catch {
            data = text;
        }
    }

    if (!response.ok) {
        const error = new Error(`Erreur HTTP ${response.status}`);
        error.status = response.status;
        error.data = data;
        throw error;
    }

    return data;
}

/**
 * Builds the parameters for the API request.
 * @returns {URLSearchParams} The parameters for the API request.
 */
export function buildParams() {
    const params = new URLSearchParams();
    const search = els.search.value.trim();

    if (search) params.set('designationP', search);
    if (els.categorie.value) params.set('categorieId', els.categorie.value);

    const min = els.prixMin.value.trim();
    if (min !== '') params.set('prixHt[gte]', min);

    const max = els.prixMax.value.trim();
    if (max !== '') params.set('prixHt[lte]', max);

    const stock = els.stockMin.value.trim();
    if (stock !== '') params.set('stockP[gte]', stock);

    if (els.promo.checked) params.set('promotionP[gt]', '0');

    if (els.sort.value) {
        const [property, direction] = els.sort.value.split(':');
        params.set(`sort[${property}]`, direction);
    }

    return params;
}

/**
 * Fetches all products from the API.
 * @param {URLSearchParams} params - The parameters for the API request.
 * @returns {Promise<any[]>} The products.
 */
export async function fetchAllProducts(params = new URLSearchParams()) {
    const results = [];

    for (let page = 1; page <= MAX_PAGES; page++) {
        const query = new URLSearchParams(params);
        query.set('page', page);
        const data = await api(`/produits?${query.toString()}`);

        if (!Array.isArray(data) || data.length === 0) break;

        results.push(...data);

        if (data.length < PER_PAGE) break;
    }

    return results;
}

/**
 * Fetches all users from the API.
 * @returns {Promise<any[]>} The users.
 */
export async function fetchUsers() {
    const results = [];

    for (let page = 1; page <= MAX_PAGES; page++) {
        const data = await api(`/users?page=${page}`);

        if (!Array.isArray(data) || data.length === 0) break;

        results.push(...data);

        if (data.length < PER_PAGE) break;
    }

    return results;
}
