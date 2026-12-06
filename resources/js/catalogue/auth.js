import { persistBasket, renderCartPage, updateBasketBadge } from './basket';
import { closeAdmin, openAdmin } from './admin';
import { api } from './api';
import { TOKEN_KEY } from './constants';
import { closeMobileMenu } from './nav';
import { els, state } from './state';
import { toast } from './ui';
import { errorMessage } from './utils';

export function renderAuth() {
    const user = state.auth.user;
    const logged = Boolean(user);
    const admin = logged && user.role === 'admin';

    els.authGuest?.classList.toggle('hidden', logged);
    els.authUser?.classList.toggle('hidden', !logged);
    els.adminNav?.classList.toggle('hidden', !admin);
    els.adminNav?.classList.toggle('inline-flex', admin);
    els.adminNavMobile?.classList.toggle('hidden', !admin);
    els.adminLink?.classList.toggle('hidden', !admin);
    els.mobileAuthGuest?.classList.toggle('hidden', logged);

    if (logged) {
        if (els.userName) els.userName.textContent = user.name || 'Utilisateur';
        if (els.userEmail) els.userEmail.textContent = user.email || '';
        if (els.userRole) els.userRole.textContent = user.role === 'admin' ? 'Administrateur' : 'Membre';
        if (els.userAvatar) {
            els.userAvatar.textContent = String(user.name || '?').trim().charAt(0).toUpperCase();
        }
    } else {
        els.userMenu?.classList.add('hidden');
        els.admin?.classList.add('hidden');
        closeMobileMenu();
    }
}

export function setAuth(token, user) {
    state.auth.token = token || null;
    state.auth.user = user || null;

    if (token) {
        window.localStorage.setItem(TOKEN_KEY, token);
    } else {
        window.localStorage.removeItem(TOKEN_KEY);
    }

    renderAuth();

    if (els.grid) {
        import('./products').then(({ render }) => render());
    }
}

export async function restoreAuth() {
    if (!state.auth.token) {
        renderAuth();
        return;
    }

    try {
        state.auth.user = await api('/me');
        renderAuth();
    } catch (error) {
        if (error.status === 401 || error.status === 403) {
            setAuth(null, null);
            return;
        }

        throw error;
    }
}

export function switchAuthTab(mode) {
    els.loginForm.classList.toggle('hidden', mode !== 'login');
    els.registerForm.classList.toggle('hidden', mode !== 'register');
    els.authTitle.textContent = mode === 'login' ? 'Connexion' : 'Créer un compte';

    document.querySelectorAll('[data-auth-tab]').forEach((button) => {
        button.classList.toggle('is-active', button.dataset.authTab === mode);
    });
}

export function openAuth(mode = 'login') {
    els.authModal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    els.authError.classList.add('hidden');
    switchAuthTab(mode);

    window.setTimeout(() => {
        (mode === 'register' ? els.registerName : els.loginEmail).focus();
    }, 60);
}

export function closeAuth() {
    els.authModal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    els.authError.classList.add('hidden');
}

export async function handleLogin(event) {
    event.preventDefault();

    els.authError.classList.add('hidden');
    const submit = els.loginForm.querySelector('button[type="submit"]');
    submit.disabled = true;

    try {
        const data = await api('/login', {
            method: 'POST',
            skipAuth: true,
            body: {
                email: els.loginEmail.value.trim(),
                password: els.loginPassword.value,
            },
        });

        setAuth(data.token, data.user);
        
        state.basket = data.basket;
        persistBasket();
        updateBasketBadge();
        renderCartPage();

        els.loginForm.reset();
        closeAuth();
        toast(`Bienvenue, ${data.user.name || ''}`.trim());

        if (data.user.role === 'admin') {
            await openAdmin();
        }
    } catch (error) {
        els.authError.textContent = errorMessage(error);
        els.authError.classList.remove('hidden');
    } finally {
        submit.disabled = false;
    }
}

export async function handleRegister(event) {
    event.preventDefault();

    els.authError.classList.add('hidden');
    const submit = els.registerForm.querySelector('button[type="submit"]');
    submit.disabled = true;

    try {
        const data = await api('/register', {
            method: 'POST',
            skipAuth: true,
            body: {
                name: els.registerName.value.trim(),
                email: els.registerEmail.value.trim(),
                password: els.registerPassword.value,
                password_confirmation: els.registerPasswordConfirmation.value,
            },
        });

        setAuth(data.token, data.user);
        els.registerForm.reset();
        closeAuth();
        toast(`Compte créé, bienvenue ${data.user.name || ''}`.trim());
    } catch (error) {
        els.authError.textContent = errorMessage(error);
        els.authError.classList.remove('hidden');
    } finally {
        submit.disabled = false;
    }
}

export async function handleLogout() {
    const basket = state.basket.map((item) => ({
        id: item.id,
        qty: item.qty,
    }));

    try {
        await api('/logout', {
            method: 'POST',
            body: { basket },
        });
    } catch (error) {
        if (error.status !== 401) {
            toast('Déconnexion non confirmée. Réessaie dans un instant.', 'error');
            return;
        }

        setAuth(null, null);
        closeAdmin();
        toast('Session expirée. La sauvegarde du panier n’a pas pu être confirmée.', 'error');
        return;
    }

    state.basket = [];
    persistBasket();
    updateBasketBadge();
    renderCartPage();
    setAuth(null, null);
    closeAdmin();
    toast('Vous êtes déconnecté.');
}