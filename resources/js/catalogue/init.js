import { openAdmin, setAdminTab } from './admin';
import { restoreAuth } from './auth';
import { renderCartPage, updateBasketBadge } from './basket';
import { cacheElements } from './dom';
import { bindEvents } from './events';
import { refreshCatalogue, setLoading, showError } from './products';
import { els } from './state';
import { errorMessage, isAdmin } from './utils';

export async function init() {
    cacheElements();
    bindEvents();
    updateBasketBadge();

    if (els.admin) {
        setAdminTab('produits');
    }

    try {
        await restoreAuth();
        updateBasketBadge();

        if (els.grid) {
            setLoading(true);
            await refreshCatalogue();

            if (isAdmin() && window.location.hash === '#admin') {
                await openAdmin();
            }
        }

        if (els.cartPage) {
            renderCartPage();
        }
    } catch (error) {
        if (els.grid) {
            showError(errorMessage(error));
            setLoading(false);
        }
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
