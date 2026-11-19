<div id="auth-modal" class="fixed inset-0 z-50 hidden">
    <div class="absolute inset-0 bg-black/70 backdrop-blur-md" data-close-auth></div>

    <div class="modal-panel glass-strong relative mx-auto mt-20 w-[92%] max-w-md rounded-3xl p-6 sm:mt-28">
        <div class="flex items-start justify-between">
            <div>
                <p class="text-[10px] font-semibold uppercase tracking-[0.22em] text-indigo-300">Accès membre</p>
                <h2 id="auth-title" class="mt-1 font-display text-2xl font-semibold text-white">Connexion</h2>
            </div>
            <button type="button" data-close-auth class="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white" aria-label="Fermer">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
                </svg>
            </button>
        </div>

        <div class="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-white/5 bg-white/5 p-1">
            <button type="button" data-auth-tab="login" class="auth-tab is-active">Connexion</button>
            <button type="button" data-auth-tab="register" class="auth-tab">Inscription</button>
        </div>

        <div id="auth-error" class="mt-4 hidden rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200"></div>

        <form id="login-form" class="mt-4 space-y-3">
            <div>
                <label for="login-email" class="mb-1 block text-xs text-slate-400">Email</label>
                <input id="login-email" type="email" autocomplete="email" required class="input-dark" placeholder="admin@filrouge.test">
            </div>
            <div>
                <label for="login-password" class="mb-1 block text-xs text-slate-400">Mot de passe</label>
                <input id="login-password" type="password" autocomplete="current-password" required class="input-dark" placeholder="••••••••">
            </div>
            <button type="submit" class="btn-primary w-full">Se connecter</button>
            <p class="text-center text-[11px] text-slate-500">Démo admin : admin@filrouge.test / password</p>
        </form>

        <form id="register-form" class="mt-4 hidden space-y-3">
            <div>
                <label for="register-name" class="mb-1 block text-xs text-slate-400">Nom</label>
                <input id="register-name" type="text" autocomplete="name" required class="input-dark" placeholder="Votre nom">
            </div>
            <div>
                <label for="register-email" class="mb-1 block text-xs text-slate-400">Email</label>
                <input id="register-email" type="email" autocomplete="email" required class="input-dark" placeholder="vous@exemple.com">
            </div>
            <div>
                <label for="register-password" class="mb-1 block text-xs text-slate-400">Mot de passe</label>
                <input id="register-password" type="password" autocomplete="new-password" required minlength="8" class="input-dark" placeholder="8 caractères minimum">
            </div>
            <div>
                <label for="register-password-confirmation" class="mb-1 block text-xs text-slate-400">Confirmation</label>
                <input id="register-password-confirmation" type="password" autocomplete="new-password" required minlength="8" class="input-dark" placeholder="Répétez le mot de passe">
            </div>
            <button type="submit" class="btn-primary w-full">Créer mon compte</button>
        </form>
    </div>
</div>
