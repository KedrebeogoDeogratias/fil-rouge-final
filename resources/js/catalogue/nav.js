import { els } from './state';

export function setNavbarScrolled() {
    if (!els.navbar) return;
    els.navbar.classList.toggle('is-scrolled', window.scrollY > 6);
}

export function setMobileMenu(open) {
    els.mobileMenu.classList.toggle('hidden', !open);
    els.mobileMenuIconOpen.classList.toggle('hidden', open);
    els.mobileMenuIconClose.classList.toggle('hidden', !open);
    els.mobileMenuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
    els.mobileMenuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
}

export function closeMobileMenu() {
    if (!els.mobileMenu) return;
    setMobileMenu(false);
}

export function toggleMobileMenu() {
    setMobileMenu(els.mobileMenu.classList.contains('hidden'));
}
