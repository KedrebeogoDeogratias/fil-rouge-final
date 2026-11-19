<section class="glass mb-8 rounded-3xl p-4 sm:p-5">
    <div class="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div class="md:col-span-4">
            <label for="search" class="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">Recherche</label>
            <input id="search" type="search" placeholder="Désignation du produit…" class="input-dark">
        </div>
        <div class="md:col-span-3">
            <label for="categorie" class="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">Catégorie</label>
            <select id="categorie" class="input-dark">
                <option value="">Toutes les catégories</option>
            </select>
        </div>
        <div class="md:col-span-2">
            <label for="prix-min" class="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">Prix min (€)</label>
            <input id="prix-min" type="number" min="0" step="0.01" placeholder="0" class="input-dark">
        </div>
        <div class="md:col-span-2">
            <label for="prix-max" class="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">Prix max (€)</label>
            <input id="prix-max" type="number" min="0" step="0.01" placeholder="∞" class="input-dark">
        </div>
        <div class="md:col-span-1">
            <label for="stock-min" class="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">Stock min</label>
            <input id="stock-min" type="number" min="0" step="1" placeholder="0" class="input-dark">
        </div>
    </div>

    <div class="mt-4 flex flex-wrap items-center gap-4">
        <label class="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-300">
            <input id="promo" type="checkbox" class="h-4 w-4 rounded border-white/20 bg-white/5 text-indigo-500 focus:ring-indigo-500/40">
            En promotion uniquement
        </label>

        <div class="flex items-center gap-2 text-sm">
            <label for="sort" class="text-slate-500">Trier par</label>
            <select id="sort" class="input-dark input-compact w-auto">
                <option value="">Pertinence</option>
                <option value="designationP:asc">Désignation (A → Z)</option>
                <option value="designationP:desc">Désignation (Z → A)</option>
                <option value="prixHt:asc">Prix croissant</option>
                <option value="prixHt:desc">Prix décroissant</option>
                <option value="stockP:desc">Stock décroissant</option>
                <option value="promotionP:desc">Promotion décroissante</option>
            </select>
        </div>

        <button id="reset" type="button" class="btn-ghost">Réinitialiser</button>
        <span id="result-count" class="ml-auto text-sm text-slate-500"></span>
    </div>
</section>
