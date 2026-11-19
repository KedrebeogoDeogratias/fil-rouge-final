import { state } from './state';

/**
 * Escapes a string to prevent XSS attacks.
 * @param {string} value - The string to escape.
 * @returns {string} The escaped string.
 */
export function esc(value) {
    return String(value == null ? '' : value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/**
 * Gets the ID of a category from its IRI.
 * IRI refers to Internationalized Resource Identifier.
 * @param {string} iri - The IRI of the category.
 * @returns {number|null} The ID of the category.
 */
export function categoryId(iri) {
    if (!iri) return null;
    const parts = String(iri).split('/');
    const id = Number(parts[parts.length - 1]);
    return Number.isFinite(id) ? id : null;
}

/**
 * Gets the name of a category from its IRI.
 * IRI refers to Internationalized Resource Identifier.
 * @param {string} iri - The IRI of the category.
 * @returns {string} The name of the category.
 */
export function categoryName(iri) {
    const id = categoryId(iri);
    const found = state.categories.find((categorie) => Number(categorie.id) === id);
    return found ? found.designationC : 'Non classé';
}

export function isAdmin() {
    return Boolean(state.auth.user && state.auth.user.role === 'admin');
}

/**
 * Gets the error message from an error object.
 * @param {Error} error - The error object.
 * @returns {string} The error message.
 */
export function errorMessage(error) {
    const data = error && error.data;

    if (data && Array.isArray(data.violations) && data.violations.length) {
        return data.violations.map((violation) => violation.message).join(' ');
    }

    if (data && (data.detail || data.description || data.message)) {
        return data.detail || data.description || data.message;
    }

    return (error && error.message) || 'Une erreur est survenue.';
}

/**
 * Debounces a function.
 * @param {Function} fn - The function to debounce.
 * @param {number} delay - The delay in milliseconds.
 * @returns {Function} The debounced function.
 */
export function debounce(fn, delay) {
    let timer = null;
    return function (...args) {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => fn.apply(null, args), delay);
    };
}
