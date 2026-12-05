import { els } from './state';

/**
 * Gets an element by its ID.
 * @param {string} id - The ID of the element.
 * @returns {Element} The element.
 */
export function el(id) {
    return document.getElementById(id);
}

/**
 * Caches the elements of the page.
 */
export function cacheElements() {
    els.adminNav = el('admin-nav');
    els.authGuest = el('auth-guest');
    els.authUser = el('auth-user');
    els.userMenuButton = el('user-menu-button');
    els.userMenu = el('user-menu');
    els.userName = el('user-name');
    els.userEmail = el('user-email');
    els.userRole = el('user-role');
    els.userAvatar = el('user-avatar');
    els.adminLink = el('admin-link');
    els.logoutButton = el('logout-button');
    els.navbar = el('navbar');
    els.cartLink = el('cart-link');
    els.cartBadge = el('cart-badge');
    els.cartBadgeMobile = el('cart-badge-mobile');
    els.cartPage = el('cart-page');
    els.cartList = el('cart-list');
    els.cartEmpty = el('cart-empty');
    els.cartSummary = el('cart-summary');
    els.cartTotal = el('cart-total');
    els.mobileMenuButton = el('mobile-menu-button');
    els.mobileMenu = el('mobile-menu');
    els.mobileMenuIconOpen = el('mobile-menu-icon-open');
    els.mobileMenuIconClose = el('mobile-menu-icon-close');
    els.adminNavMobile = el('admin-nav-mobile');
    els.mobileAuthGuest = el('mobile-auth-guest');

    els.authModal = el('auth-modal');
    els.authTitle = el('auth-title');
    els.authError = el('auth-error');
    els.loginForm = el('login-form');
    els.loginEmail = el('login-email');
    els.loginPassword = el('login-password');
    els.registerForm = el('register-form');
    els.registerName = el('register-name');
    els.registerEmail = el('register-email');
    els.registerPassword = el('register-password');
    els.registerPasswordConfirmation = el('register-password-confirmation');

    els.search = el('search');
    els.categorie = el('categorie');
    els.prixMin = el('prix-min');
    els.prixMax = el('prix-max');
    els.stockMin = el('stock-min');
    els.promo = el('promo');
    els.sort = el('sort');
    els.reset = el('reset');
    els.chips = el('category-chips');
    els.grid = el('product-grid');
    els.loading = el('loading');
    els.empty = el('empty');
    els.error = el('error');
    els.pagination = el('pagination');
    els.pageInfo = el('page-info');
    els.resultCount = el('result-count');
    els.statProduits = el('stat-produits');
    els.statCategories = el('stat-categories');
    els.statPrix = el('stat-prix');
    els.statPromo = el('stat-promo');

    els.admin = el('admin');
    els.adminClose = el('admin-close');
    els.productForm = el('product-form');
    els.productId = el('product-id');
    els.productDesignation = el('product-designation');
    els.productCategorie = el('product-categorie');
    els.productPrix = el('product-prix');
    els.productPromo = el('product-promo');
    els.productStock = el('product-stock');
    els.productImage = el('product-image');
    els.productSubmit = el('product-submit');
    els.productCancel = el('product-cancel');
    els.categoryForm = el('category-form');
    els.categoryId = el('category-id');
    els.categoryDesignation = el('category-designation');
    els.categorySubmit = el('category-submit');
    els.categoryCancel = el('category-cancel');
    els.userForm = el('user-form');
    els.userNameInput = el('user-name-input');
    els.userEmailInput = el('user-email-input');
    els.userPasswordInput = el('user-password-input');
    els.userRoleInput = el('user-role-input');
    els.userSubmit = el('user-submit');
    els.adminProductsBody = el('admin-products-body');
    els.adminCategoriesBody = el('admin-categories-body');
    els.adminUsersBody = el('admin-users-body');

    els.confirmModal = el('confirm-modal');
    els.confirmMessage = el('confirm-message');
    els.confirmCancel = el('confirm-cancel');
    els.confirmOk = el('confirm-ok');
    els.toasts = el('toasts');
}
