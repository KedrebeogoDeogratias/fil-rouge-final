export const API = '/api';
export const PER_PAGE = 30;
export const MAX_PAGES = 60;
export const TOKEN_KEY = 'fr_api_token';

export const money = new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
});
