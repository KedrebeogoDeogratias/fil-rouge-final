<header class="sticky top-0 z-40 px-3 pt-3 sm:px-4 sm:pt-4">
    <div class="relative mx-auto max-w-7xl">
        <div id="navbar" class="navbar-glass flex items-center justify-between gap-2 rounded-2xl px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5">
            <a href="#top" class="flex min-w-0 items-center gap-2.5">
                <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 text-xs font-bold text-white shadow-lg shadow-indigo-500/30">FR</span>
                <span class="min-w-0">
                    <span class="block truncate font-display text-sm font-semibold text-white">Fil Rouge</span>
                    <span class="hidden text-[10px] uppercase tracking-[0.22em] text-slate-500 sm:block">Premium API</span>
                </span>
            </a>

            <nav class="hidden items-center gap-1 text-sm lg:flex" aria-label="Navigation principale">
                <a href="{{ url('/') }}#catalogue" class="rounded-lg px-3 py-2 text-slate-300 transition hover:bg-white/5 hover:text-white">Catalogue</a>
                <button id="admin-nav" type="button" class="hidden items-center gap-2 rounded-lg px-3 py-2 text-indigo-200 transition hover:bg-white/5 hover:text-white">
                    <span class="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_10px_2px_rgba(129,140,248,0.8)]"></span>
                    Administration
                </button>
            </nav>

            <div class="flex shrink-0 items-center gap-2">
                <a href="{{ route('cart') }}" id="cart-link"
                    class="relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-indigo-400/40 hover:bg-white/10 hover:text-white"
                    aria-label="Panier">
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <path d="M6 6h15l-1.5 9h-12z" stroke-linejoin="round" />
                        <path d="M6 6L5 3H2" stroke-linecap="round" stroke-linejoin="round" />
                        <circle cx="9" cy="20" r="1" fill="currentColor" stroke="none" />
                        <circle cx="18" cy="20" r="1" fill="currentColor" stroke="none" />
                    </svg>
                    <span id="cart-badge" class="absolute -right-1 -top-1 hidden min-w-5 rounded-full bg-indigo-500 px-1.5 py-0.5 text-center text-[10px] font-bold leading-none text-white">0</span>
                </a>

                <div class="hidden items-center gap-2 lg:flex">
                    <div id="auth-guest" class="flex items-center gap-2">
                        <button type="button" data-open-auth="login" class="btn-ghost">Connexion</button>
                        <button type="button" data-open-auth="register" class="btn-primary whitespace-nowrap">Créer un compte</button>
                    </div>
                </div>

                <div id="auth-user" class="relative hidden">
                    <button id="user-menu-button" type="button" class="glass flex items-center gap-2 rounded-xl px-2.5 py-2 text-left">
                        <span id="user-avatar" class="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-xs font-bold text-white">A</span>
                        <span class="hidden sm:block">
                            <span id="user-name" class="block max-w-[9rem] truncate text-xs font-semibold text-white"></span>
                            <span id="user-role" class="block text-[10px] font-medium uppercase tracking-[0.16em] text-indigo-300"></span>
                        </span>
                        <svg class="hidden h-3.5 w-3.5 text-slate-500 sm:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>

                    <div id="user-menu" class="glass-strong absolute right-0 mt-2 hidden w-60 overflow-hidden rounded-2xl p-1.5">
                        <p id="user-email" class="truncate px-3 py-2 text-[11px] text-slate-400"></p>
                        <button id="admin-link" type="button" class="hidden w-full rounded-lg px-3 py-2 text-left text-sm text-indigo-200 transition hover:bg-white/5">
                            Espace administrateur
                        </button>
                        <button id="logout-button" type="button" class="w-full rounded-lg px-3 py-2 text-left text-sm text-rose-300 transition hover:bg-rose-500/10">
                            Se déconnecter
                        </button>
                    </div>
                </div>

                <button id="mobile-menu-button" type="button" class="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-white/20 hover:bg-white/10 hover:text-white lg:hidden" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mobile-menu">
                    <svg id="mobile-menu-icon-open" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                        <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
                    </svg>
                    <svg id="mobile-menu-icon-close" class="hidden h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                        <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
                    </svg>
                </button>
            </div>
        </div>

        <div id="mobile-menu" class="glass-strong absolute left-0 right-0 top-full z-50 mt-2 hidden rounded-2xl p-2 lg:hidden">
            <nav class="flex flex-col gap-0.5" aria-label="Navigation mobile">
                <a href="{{ url('/') }}#catalogue" data-close-mobile class="mobile-link">
                    <span>Catalogue</span>
                    <svg class="h-4 w-4 shrink-0 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </a>
                <a href="{{ route('cart') }}" data-close-mobile class="mobile-link">
                    <span class="flex items-center gap-2">
                        Panier
                        <span id="cart-badge-mobile" class="hidden min-w-5 rounded-full bg-indigo-500 px-1.5 py-0.5 text-center text-[10px] font-bold leading-none text-white">0</span>
                    </span>
                    <svg class="h-4 w-4 shrink-0 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </a>
                <button id="admin-nav-mobile" type="button" data-close-mobile class="mobile-link hidden">
                    <span class="flex items-center gap-2">
                        <span class="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_10px_2px_rgba(129,140,248,0.8)]"></span>
                        Administration
                    </span>
                    <svg class="h-4 w-4 shrink-0 text-indigo-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </button>
                <a href="/api/docs" target="_blank" rel="noopener" class="mobile-link">
                    <span>Documentation API</span>
                    <svg class="h-4 w-4 shrink-0 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <path d="M14 5h5v5M19 5l-8 8M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </a>
                <div id="mobile-auth-guest" class="mt-1 flex flex-col gap-0.5 border-t border-white/10 pt-1">
                    <button type="button" data-open-auth="login" data-close-mobile class="mobile-link">
                        <span>Connexion</span>
                        <svg class="h-4 w-4 shrink-0 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                            <path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                    <button type="button" data-open-auth="register" data-close-mobile class="mobile-link font-semibold text-indigo-200">
                        <span>Créer un compte</span>
                        <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                            <path d="M12 5v14M5 12h14" stroke-linecap="round" />
                        </svg>
                    </button>
                </div>
            </nav>
        </div>
    </div>
</header>
