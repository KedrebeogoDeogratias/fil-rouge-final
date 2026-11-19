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
import { PER_PAGE } from './constants';
import { closeMobileMenu, setNavbarScrolled, toggleMobileMenu } from './nav';
import { applyFilters, render } from './products';
import { els, state } from './state';
import { closeConfirm } from './ui';
import { debounce } from './utils';

export function bindEvents() {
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

    els.adminNav.addEventListener('click', openAdmin);
    els.adminLink.addEventListener('click', openAdmin);
    els.adminClose.addEventListener('click', closeAdmin);
    els.adminNavMobile.addEventListener('click', () => {
        closeMobileMenu();
        openAdmin();
    });

    window.addEventListener('scroll', setNavbarScrolled, { passive: true });
    setNavbarScrolled();

    els.mobileMenuButton.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleMobileMenu();
    });

    window.matchMedia('(min-width: 1024px)').addEventListener('change', (event) => {
        if (event.matches) closeMobileMenu();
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
    document.addEventListener('click', () => {
        els.userMenu.classList.add('hidden');
        closeMobileMenu();
    });

    els.confirmOk.addEventListener('click', () => closeConfirm(true));
    els.confirmCancel.addEventListener('click', () => closeConfirm(false));

    document.querySelectorAll('[data-close-confirm]').forEach((element) => {
        element.addEventListener('click', () => closeConfirm(false));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;

        if (!els.authModal.classList.contains('hidden')) closeAuth();
        if (!els.confirmModal.classList.contains('hidden')) closeConfirm(false);
        els.userMenu.classList.add('hidden');
        closeMobileMenu();
    });
}
