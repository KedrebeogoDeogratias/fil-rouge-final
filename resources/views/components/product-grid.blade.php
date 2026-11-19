<section id="catalogue" class="scroll-mt-28">
    <div class="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
            <p class="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">Collection</p>
            <h2 class="mt-1 font-display text-2xl font-semibold text-white">Produits</h2>
        </div>
        <p class="text-xs text-slate-500">Cliquez sur une carte pour l'ambiance, filtrez pour le reste.</p>
    </div>

    <div id="loading" class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        @for ($i = 0; $i < 6; $i++)
            <div class="glass rounded-3xl p-3">
                <div class="skeleton h-48 rounded-2xl"></div>
                <div class="skeleton mt-4 h-4 w-2/3 rounded-full"></div>
                <div class="skeleton mt-2 h-3 w-1/3 rounded-full"></div>
                <div class="mt-4 flex items-center justify-between">
                    <div class="skeleton h-5 w-20 rounded-full"></div>
                    <div class="skeleton h-5 w-14 rounded-full"></div>
                </div>
            </div>
        @endfor
    </div>

    <div id="product-grid" class="hidden grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"></div>

    <div id="empty" class="glass hidden rounded-3xl p-12 text-center">
        <p class="font-display text-lg font-semibold text-white">Aucun produit trouvé</p>
        <p class="mt-1 text-sm text-slate-500">Essayez d'élargir vos critères de recherche.</p>
    </div>

    <div id="error" class="hidden rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"></div>

    <div class="mt-8 flex flex-col items-center gap-3">
        <div id="pagination" class="flex flex-wrap items-center justify-center gap-2"></div>
        <p id="page-info" class="text-xs text-slate-500"></p>
    </div>
</section>
