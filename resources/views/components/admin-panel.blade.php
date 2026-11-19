<section id="admin" class="mx-auto hidden max-w-7xl scroll-mt-28 px-4 pb-24">
    <div class="glass rounded-3xl p-5 sm:p-7">
        <div class="flex flex-wrap items-start justify-between gap-4">
            <div>
                <p class="text-[10px] font-semibold uppercase tracking-[0.22em] text-indigo-300">Espace administrateur</p>
                <h2 class="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">Gestion du catalogue</h2>
                <p class="mt-1 text-sm text-slate-500">Produits, catégories et utilisateurs — accès strictement réservé aux admins.</p>
            </div>
            <button id="admin-close" type="button" class="btn-ghost">Retour au catalogue</button>
        </div>

        <div class="mt-6 flex flex-wrap gap-2">
            <button type="button" data-admin-tab="produits" class="admin-tab is-active">Produits</button>
            <button type="button" data-admin-tab="categories" class="admin-tab">Catégories</button>
            <button type="button" data-admin-tab="utilisateurs" class="admin-tab">Utilisateurs</button>
        </div>

        <div data-admin-panel="produits" class="admin-panel mt-5">
            <form id="product-form" class="grid grid-cols-1 gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:grid-cols-12">
                <input type="hidden" id="product-id">

                <div class="md:col-span-4">
                    <label for="product-designation" class="mb-1 block text-[11px] uppercase tracking-[0.14em] text-slate-500">Désignation</label>
                    <input id="product-designation" type="text" required class="input-dark" placeholder="Nom du produit">
                </div>
                <div class="md:col-span-3">
                    <label for="product-categorie" class="mb-1 block text-[11px] uppercase tracking-[0.14em] text-slate-500">Catégorie</label>
                    <select id="product-categorie" required class="input-dark">
                        <option value="">Choisir une catégorie</option>
                    </select>
                </div>
                <div class="md:col-span-2">
                    <label for="product-prix" class="mb-1 block text-[11px] uppercase tracking-[0.14em] text-slate-500">Prix HT</label>
                    <input id="product-prix" type="number" min="0" step="0.01" required class="input-dark" placeholder="0.00">
                </div>
                <div class="md:col-span-1">
                    <label for="product-promo" class="mb-1 block text-[11px] uppercase tracking-[0.14em] text-slate-500">Promo %</label>
                    <input id="product-promo" type="number" min="0" max="100" class="input-dark" placeholder="0">
                </div>
                <div class="md:col-span-2">
                    <label for="product-stock" class="mb-1 block text-[11px] uppercase tracking-[0.14em] text-slate-500">Stock</label>
                    <input id="product-stock" type="number" min="0" required class="input-dark" placeholder="0">
                </div>
                <div class="md:col-span-12">
                    <label for="product-image" class="mb-1 block text-[11px] uppercase tracking-[0.14em] text-slate-500">Image (URL)</label>
                    <input id="product-image" type="url" class="input-dark" placeholder="https://images.unsplash.com/...">
                </div>
                <div class="flex flex-wrap items-center gap-2 md:col-span-12">
                    <button id="product-submit" type="submit" class="btn-primary">Ajouter le produit</button>
                    <button id="product-cancel" type="button" class="btn-ghost hidden">Annuler</button>
                </div>
            </form>

            <div class="mt-4 overflow-x-auto rounded-2xl border border-white/5">
                <table class="min-w-full text-sm">
                    <thead class="bg-white/[0.03] text-left text-[10px] uppercase tracking-[0.18em] text-slate-500">
                        <tr>
                            <th class="px-4 py-3 font-semibold">Produit</th>
                            <th class="px-4 py-3 font-semibold">Catégorie</th>
                            <th class="px-4 py-3 font-semibold">Prix</th>
                            <th class="px-4 py-3 font-semibold">Stock</th>
                            <th class="px-4 py-3 text-right font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody id="admin-products-body" class="divide-y divide-white/5"></tbody>
                </table>
            </div>
        </div>

        <div data-admin-panel="categories" class="admin-panel mt-5 hidden">
            <form id="category-form" class="flex flex-col gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4 sm:flex-row sm:items-end">
                <input type="hidden" id="category-id">
                <div class="flex-1">
                    <label for="category-designation" class="mb-1 block text-[11px] uppercase tracking-[0.14em] text-slate-500">Désignation</label>
                    <input id="category-designation" type="text" required class="input-dark" placeholder="Nom de la catégorie">
                </div>
                <div class="flex flex-wrap gap-2">
                    <button id="category-submit" type="submit" class="btn-primary">Ajouter la catégorie</button>
                    <button id="category-cancel" type="button" class="btn-ghost hidden">Annuler</button>
                </div>
            </form>

            <div class="mt-4 overflow-x-auto rounded-2xl border border-white/5">
                <table class="min-w-full text-sm">
                    <thead class="bg-white/[0.03] text-left text-[10px] uppercase tracking-[0.18em] text-slate-500">
                        <tr>
                            <th class="px-4 py-3 font-semibold">Catégorie</th>
                            <th class="px-4 py-3 font-semibold">Produits</th>
                            <th class="px-4 py-3 text-right font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody id="admin-categories-body" class="divide-y divide-white/5"></tbody>
                </table>
            </div>
        </div>

        <div data-admin-panel="utilisateurs" class="admin-panel mt-5 hidden">
            <form id="user-form" class="grid grid-cols-1 gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:grid-cols-12">
                <div class="md:col-span-3">
                    <label for="user-name-input" class="mb-1 block text-[11px] uppercase tracking-[0.14em] text-slate-500">Nom</label>
                    <input id="user-name-input" type="text" required class="input-dark" placeholder="Nom complet">
                </div>
                <div class="md:col-span-4">
                    <label for="user-email-input" class="mb-1 block text-[11px] uppercase tracking-[0.14em] text-slate-500">Email</label>
                    <input id="user-email-input" type="email" required class="input-dark" placeholder="membre@exemple.com">
                </div>
                <div class="md:col-span-3">
                    <label for="user-password-input" class="mb-1 block text-[11px] uppercase tracking-[0.14em] text-slate-500">Mot de passe</label>
                    <input id="user-password-input" type="password" required minlength="8" class="input-dark" placeholder="8 caractères minimum">
                </div>
                <div class="md:col-span-2">
                    <label for="user-role-input" class="mb-1 block text-[11px] uppercase tracking-[0.14em] text-slate-500">Rôle</label>
                    <select id="user-role-input" class="input-dark">
                        <option value="user">Utilisateur</option>
                        <option value="admin">Administrateur</option>
                    </select>
                </div>
                <div class="md:col-span-12">
                    <button id="user-submit" type="submit" class="btn-primary">Créer l'utilisateur</button>
                </div>
            </form>

            <div class="mt-4 overflow-x-auto rounded-2xl border border-white/5">
                <table class="min-w-full text-sm">
                    <thead class="bg-white/[0.03] text-left text-[10px] uppercase tracking-[0.18em] text-slate-500">
                        <tr>
                            <th class="px-4 py-3 font-semibold">Utilisateur</th>
                            <th class="px-4 py-3 font-semibold">Rôle</th>
                            <th class="px-4 py-3 font-semibold">Changer le rôle</th>
                            <th class="px-4 py-3 text-right font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody id="admin-users-body" class="divide-y divide-white/5"></tbody>
                </table>
            </div>
        </div>
    </div>
</section>
