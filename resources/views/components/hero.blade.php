<section class="relative mb-10">
    <div class="max-w-3xl">
        <span class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-indigo-200/80 backdrop-blur">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_2px_rgba(52,211,153,0.8)]"></span>
            API en ligne · édition premium
        </span>

        <h1 class="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            <span class="text-gradient">Catalogue</span>
            <span class="text-slate-100">d'exception</span>
        </h1>

        <p class="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Une expérience de consultation pensée comme un showroom :
            filtres instantanés, tri élégant, pagination fluide et un espace
            d'administration réservé aux membres autorisés.
        </p>
    </div>

    <div class="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div class="glass reveal rounded-2xl p-4" style="animation-delay: 40ms">
            <p class="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Produits</p>
            <p id="stat-produits" data-value="0" class="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">—</p>
        </div>
        <div class="glass reveal rounded-2xl p-4" style="animation-delay: 90ms">
            <p class="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Catégories</p>
            <p id="stat-categories" data-value="0" class="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">—</p>
        </div>
        <div class="glass reveal rounded-2xl p-4" style="animation-delay: 140ms">
            <p class="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Prix HT moyen</p>
            <p id="stat-prix" data-value="0" class="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">—</p>
        </div>
        <div class="glass reveal rounded-2xl p-4" style="animation-delay: 190ms">
            <p class="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">En promotion</p>
            <p id="stat-promo" data-value="0" class="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">—</p>
        </div>
    </div>
</section>
