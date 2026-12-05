import {
    closeAuth,
    handleLogin,
    handleLogout,
    handleRegister,
    openAuth,
    switchAuthTab,
} from './auth';
import {
    closeAdmin,
    deleteCategory,
    deleteProduct,
    deleteUser,
    editCategory,
    editProduct,
    handleCategorySubmit,
    handleProductSubmit,
    handleUserRoleChange,
    handleUserSubmit,
    openAdmin,
    resetCategoryForm,
    resetProductForm,
    setAdminTab,
} from './admin';
import {
    addToBasket,
    renderCartPage,
    removeFromBasket,
    setBasketQty,
    findBasketItem,
} from './basket';
import { PER_PAGE } from './constants';
import { closeMobileMenu, setNavbarScrolled, toggleMobileMenu } from './nav';
import { applyFilters, render } from './products';
import { els, state } from './state';
import { closeConfirm } from './ui';
import { debounce } from './utils';

/**
 * Binds catalogue search, filters, chips, pagination, and add-to-cart.
 * Returns immediately when `#grid` is missing, so the cart page can share this module.
 */
function bindCatalogueEvents() {
    if (!els.grid) return;

    els.search.addEventListener('input', debounce(() => applyFilters(), 350));
    els.prixMin.addEventListener('input', debounce(() => applyFilters(), 400));
    els.prixMax.addEventListener('input', debounce(() => applyFilters(), 400));
    els.stockMin.addEventListener('input', debounce(() => applyFilters(), 400));
    els.categorie.addEventListener('change', () => applyFilters());
    els.promo.addEventListener('change', () => applyFilters());
    els.sort.addEventListener('change', () => applyFilters());

    els.reset.addEventListener('click', () => {
        els.search.value = '';
        els.categorie.value = '';
        els.prixMin.value = '';
        els.prixMax.value = '';
        els.stockMin.value = '';
        els.promo.checked = false;
        els.sort.value = '';
        applyFilters();
    });

    if (els.chips) {
        els.chips.addEventListener('click', (event) => {
            const button = event.target.closest('[data-category]');
            if (!button) return;

            els.categorie.value = button.dataset.category;
            applyFilters();
        });
    }

    els.pagination.addEventListener('click', (event) => {
        const button = event.target.closest('[data-page]');
        if (!button || button.disabled) return;

        const totalPages = Math.max(1, Math.ceil(state.products.length / PER_PAGE));
        const page = Number(button.dataset.page);

        if (!Number.isFinite(page) || page < 1 || page > totalPages || page === state.page) return;

        state.page = page;
        render();
        els.grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    els.grid.addEventListener('click', (event) => {
        const button = event.target.closest('[data-add-to-cart]');
        if (!button) return;

        const id = Number(button.dataset.addToCart);
        const product = state.allProducts.find((item) => Number(item.id) === id)
            || state.products.find((item) => Number(item.id) === id);

        addToBasket(product);
    });
}

/**
 * Binds the admin panel: open and close, tabs, and product, category, and user actions.
 * Returns immediately when `#admin` is missing.
 */
function bindAdminEvents() {
    if (!els.admin) return;

    els.adminNav.addEventListener('click', openAdmin);
    els.adminLink.addEventListener('click', openAdmin);
    els.adminClose.addEventListener('click', closeAdmin);
    els.adminNavMobile.addEventListener('click', () => {
        closeMobileMenu();
        openAdmin();
    });

    document.querySelectorAll('[data-admin-tab]').forEach((button) => {
        button.addEventListener('click', () => setAdminTab(button.dataset.adminTab));
    });

    els.productForm.addEventListener('submit', handleProductSubmit);
    els.productCancel.addEventListener('click', resetProductForm);
    els.categoryForm.addEventListener('submit', handleCategorySubmit);
    els.categoryCancel.addEventListener('click', resetCategoryForm);
    els.userForm.addEventListener('submit', handleUserSubmit);

    els.adminProductsBody.addEventListener('click', (event) => {
        const edit = event.target.closest('[data-edit-product]');
        if (edit) return editProduct(edit.dataset.editProduct);

        const remove = event.target.closest('[data-delete-product]');
        if (remove) return deleteProduct(remove.dataset.deleteProduct);
    });

    els.adminCategoriesBody.addEventListener('click', (event) => {
        const edit = event.target.closest('[data-edit-category]');
        if (edit) return editCategory(edit.dataset.editCategory);

        const remove = event.target.closest('[data-delete-category]');
        if (remove) return deleteCategory(remove.dataset.deleteCategory);
    });

    els.adminUsersBody.addEventListener('change', (event) => {
        const select = event.target.closest('[data-user-role]');
        if (select) handleUserRoleChange(select);
    });

    els.adminUsersBody.addEventListener('click', (event) => {
        const remove = event.target.closest('[data-delete-user]');
        if (remove) deleteUser(remove.dataset.deleteUser);
    });
}

/**
 * Binds remove, increase, and decrease on the cart list, then redraws the page.
 * Returns immediately when `#cart-list` is missing.
 */
function bindCartEvents() {
    if (!els.cartList) return;

    els.cartList.addEventListener('click', (event) => {
        const remove = event.target.closest('[data-cart-remove]');
        if (remove) {
            removeFromBasket(remove.dataset.cartRemove);
            renderCartPage();
            return;
        }

        const inc = event.target.closest('[data-cart-inc]');
        if (inc) {
            const item = findBasketItem(inc.dataset.cartInc);
            if (item) setBasketQty(item.id, item.qty + 1);
            renderCartPage();
            return;
        }

        const dec = event.target.closest('[data-cart-dec]');
        if (dec) {
            const item = findBasketItem(dec.dataset.cartDec);
            if (item) setBasketQty(item.id, item.qty - 1);
            renderCartPage();
        }
    });
}

/**
 * Binds login, register, logout, and the user menu.
 * Returns immediately when `#auth-modal` is missing.
 */
function bindAuthEvents() {
    if (!els.authModal) return;

    document.querySelectorAll('[data-open-auth]').forEach((button) => {
        button.addEventListener('click', () => openAuth(button.dataset.openAuth));
    });

    document.querySelectorAll('[data-close-auth]').forEach((button) => {
        button.addEventListener('click', closeAuth);
    });

    document.querySelectorAll('[data-auth-tab]').forEach((button) => {
        button.addEventListener('click', () => switchAuthTab(button.dataset.authTab));
    });

    els.loginForm.addEventListener('submit', handleLogin);
    els.registerForm.addEventListener('submit', handleRegister);
    els.logoutButton.addEventListener('click', handleLogout);

    els.userMenuButton.addEventListener('click', (event) => {
        event.stopPropagation();
        els.userMenu.classList.toggle('hidden');
    });

    els.userMenu.addEventListener('click', (event) => event.stopPropagation());
}

export function bindEvents() {
    bindCatalogueEvents();
    bindAdminEvents();
    bindCartEvents();
    bindAuthEvents();

    window.addEventListener('scroll', setNavbarScrolled, { passive: true });
    setNavbarScrolled();

    if (els.mobileMenuButton) {
        els.mobileMenuButton.addEventListener('click', (event) => {
            event.stopPropagation();
            toggleMobileMenu();
        });
    }

    window.matchMedia('(min-width: 1024px)').addEventListener('change', (event) => {
        if (event.matches) closeMobileMenu();
    });

    document.addEventListener('click', () => {
        if (els.userMenu) els.userMenu.classList.add('hidden');
        closeMobileMenu();
    });

    if (els.confirmOk) {
        els.confirmOk.addEventListener('click', () => closeConfirm(true));
        els.confirmCancel.addEventListener('click', () => closeConfirm(false));
    }

    document.querySelectorAll('[data-close-confirm]').forEach((element) => {
        element.addEventListener('click', () => closeConfirm(false));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;

        if (els.authModal && !els.authModal.classList.contains('hidden')) closeAuth();
        if (els.confirmModal && !els.confirmModal.classList.contains('hidden')) closeConfirm(false);
        if (els.userMenu) els.userMenu.classList.add('hidden');
        closeMobileMenu();
    });
}
