import { openAdmin, setAdminTab } from './admin';
import { restoreAuth } from './auth';
import { cacheElements } from './dom';
import { bindEvents } from './events';
import { refreshCatalogue, setLoading, showError } from './products';
import { errorMessage, isAdmin } from './utils';

export async function init() {
    cacheElements();
    bindEvents();
    setAdminTab('produits');
    setLoading(true);

    try {
        await restoreAuth();
        await refreshCatalogue();

        if (isAdmin() && window.location.hash === '#admin') {
            await openAdmin();
        }
    } catch (error) {
        showError(errorMessage(error));
        setLoading(false);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
