import { api, fetchAllProducts, fetchUsers } from './api';
import { money } from './constants';
import { populateCategoryOptions, refreshAll, renderChips } from './products';
import { els, state } from './state';
import { confirmAction, toast } from './ui';
import { categoryId, categoryName, errorMessage, esc, isAdmin } from './utils';

export async function openAdmin() {
    if (!isAdmin()) {
        toast('Accès réservé aux administrateurs.', 'error');
        return;
    }

    els.admin.classList.remove('hidden');
    setAdminTab(state.admin.tab);
    await loadAdmin();
    els.admin.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function closeAdmin() {
    els.admin.classList.add('hidden');
    document.getElementById('catalogue').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function setAdminTab(tab) {
    state.admin.tab = tab;

    document.querySelectorAll('[data-admin-tab]').forEach((button) => {
        button.classList.toggle('is-active', button.dataset.adminTab === tab);
    });

    document.querySelectorAll('[data-admin-panel]').forEach((panel) => {
        panel.classList.toggle('hidden', panel.dataset.adminPanel !== tab);
    });
}

export async function loadAdmin() {
    if (!isAdmin()) return;

    const [categories, products, users] = await Promise.all([
        api('/categories'),
        fetchAllProducts(new URLSearchParams()),
        fetchUsers(),
    ]);

    state.categories = categories;
    state.allProducts = products;
    state.users = users;

    populateCategoryOptions();
    renderAdminProducts();
    renderAdminCategories();
    renderAdminUsers();
    renderChips();
}

export function renderAdminProducts() {
    els.adminProductsBody.innerHTML = state.allProducts.map((product) => {
        const stock = Number(product.stockP) || 0;

        return `
            <tr class="transition hover:bg-white/[0.03]">
                <td class="px-4 py-3">
                    <div class="flex items-center gap-3">
                        <span class="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/20 text-xs font-bold text-indigo-200">
                            ${esc(String(product.designationP || '?').charAt(0).toUpperCase())}
                        </span>
                        <div>
                            <p class="font-medium text-slate-100">${esc(product.designationP)}</p>
                            <p class="text-[11px] text-slate-500">#${esc(product.id)}</p>
                        </div>
                    </div>
                </td>
                <td class="px-4 py-3 text-slate-400">${esc(categoryName(product.categorie))}</td>
                <td class="px-4 py-3 text-slate-200">${money.format(Number(product.prixHt) || 0)}</td>
                <td class="px-4 py-3 text-slate-300">${stock}</td>
                <td class="px-4 py-3">
                    <div class="flex justify-end gap-2">
                        <button type="button" data-edit-product="${product.id}"
                            class="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-indigo-400/40 hover:text-white">
                            Modifier
                        </button>
                        <button type="button" data-delete-product="${product.id}"
                            class="rounded-lg border border-rose-400/20 bg-rose-500/10 px-2.5 py-1 text-[11px] font-medium text-rose-300 transition hover:bg-rose-500/20">
                            Supprimer
                        </button>
                    </div>
                </td>
            </tr>`;
    }).join('') || '<tr><td colspan="5" class="px-4 py-8 text-center text-sm text-slate-500">Aucun produit.</td></tr>';
}

export function renderAdminCategories() {
    els.adminCategoriesBody.innerHTML = state.categories.map((categorie) => {
        const count = state.allProducts.filter(
            (product) => categoryId(product.categorie) === Number(categorie.id)
        ).length;

        return `
            <tr class="transition hover:bg-white/[0.03]">
                <td class="px-4 py-3">
                    <p class="font-medium text-slate-100">${esc(categorie.designationC)}</p>
                    <p class="text-[11px] text-slate-500">#${esc(categorie.id)}</p>
                </td>
                <td class="px-4 py-3 text-slate-300">${count}</td>
                <td class="px-4 py-3">
                    <div class="flex justify-end gap-2">
                        <button type="button" data-edit-category="${categorie.id}"
                            class="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-indigo-400/40 hover:text-white">
                            Modifier
                        </button>
                        <button type="button" data-delete-category="${categorie.id}"
                            class="rounded-lg border border-rose-400/20 bg-rose-500/10 px-2.5 py-1 text-[11px] font-medium text-rose-300 transition hover:bg-rose-500/20">
                            Supprimer
                        </button>
                    </div>
                </td>
            </tr>`;
    }).join('') || '<tr><td colspan="3" class="px-4 py-8 text-center text-sm text-slate-500">Aucune catégorie.</td></tr>';
}

export function renderAdminUsers() {
    els.adminUsersBody.innerHTML = state.users.map((user) => {
        const isSelf = state.auth.user && Number(user.id) === Number(state.auth.user.id);
        const roleBadge = user.role === 'admin'
            ? 'border-indigo-400/30 bg-indigo-500/15 text-indigo-200'
            : 'border-white/10 bg-white/5 text-slate-300';

        return `
            <tr class="transition hover:bg-white/[0.03]">
                <td class="px-4 py-3">
                    <div class="flex items-center gap-3">
                        <span class="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/20 text-xs font-bold text-indigo-200">
                            ${esc(String(user.name || '?').charAt(0).toUpperCase())}
                        </span>
                        <div>
                            <p class="font-medium text-slate-100">${esc(user.name)} ${isSelf ? '<span class="text-[10px] text-slate-500">(vous)</span>' : ''}</p>
                            <p class="text-[11px] text-slate-500">${esc(user.email)}</p>
                        </div>
                    </div>
                </td>
                <td class="px-4 py-3">
                    <span class="rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${roleBadge}">${user.role === 'admin' ? 'Admin' : 'Utilisateur'}</span>
                </td>
                <td class="px-4 py-3">
                    <select data-user-role="${user.id}" ${isSelf ? 'disabled' : ''} class="input-dark input-compact">
                        <option value="user" ${user.role === 'user' ? 'selected' : ''}>Utilisateur</option>
                        <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Administrateur</option>
                    </select>
                </td>
                <td class="px-4 py-3">
                    <div class="flex justify-end">
                        <button type="button" data-delete-user="${user.id}" ${isSelf ? 'disabled' : ''}
                            class="rounded-lg border border-rose-400/20 bg-rose-500/10 px-2.5 py-1 text-[11px] font-medium text-rose-300 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-40">
                            Supprimer
                        </button>
                    </div>
                </td>
            </tr>`;
    }).join('') || '<tr><td colspan="4" class="px-4 py-8 text-center text-sm text-slate-500">Aucun utilisateur.</td></tr>';
}

export function editProduct(id) {
    const product = state.allProducts.find((item) => Number(item.id) === Number(id));
    if (!product) return;

    state.admin.productId = product.id;
    els.productId.value = product.id;
    els.productDesignation.value = product.designationP || '';
    els.productCategorie.value = categoryId(product.categorie) || '';
    els.productPrix.value = product.prixHt ?? '';
    els.productPromo.value = product.promotionP ?? 0;
    els.productStock.value = product.stockP ?? 0;
    els.productImage.value = product.imageP || '';
    els.productSubmit.textContent = 'Enregistrer les modifications';
    els.productCancel.classList.remove('hidden');
    els.productForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

export function resetProductForm() {
    els.productForm.reset();
    els.productId.value = '';
    els.productSubmit.textContent = 'Ajouter le produit';
    els.productCancel.classList.add('hidden');
    state.admin.productId = null;
}

export function editCategory(id) {
    const categorie = state.categories.find((item) => Number(item.id) === Number(id));
    if (!categorie) return;

    state.admin.categoryId = categorie.id;
    els.categoryId.value = categorie.id;
    els.categoryDesignation.value = categorie.designationC || '';
    els.categorySubmit.textContent = 'Enregistrer les modifications';
    els.categoryCancel.classList.remove('hidden');
    els.categoryForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

export function resetCategoryForm() {
    els.categoryForm.reset();
    els.categoryId.value = '';
    els.categorySubmit.textContent = 'Ajouter la catégorie';
    els.categoryCancel.classList.add('hidden');
    state.admin.categoryId = null;
}

export async function handleProductSubmit(event) {
    event.preventDefault();

    const id = els.productId.value;
    const categorieId = els.productCategorie.value;

    if (!categorieId) {
        toast('Choisissez une catégorie.', 'error');
        return;
    }

    const body = {
        designationP: els.productDesignation.value.trim(),
        categorie: `/api/categories/${categorieId}`,
        prixHt: Number(els.productPrix.value),
        promotionP: els.productPromo.value === '' ? 0 : Number(els.productPromo.value),
        stockP: Number(els.productStock.value),
        imageP: els.productImage.value.trim() || null,
    };

    try {
        if (id) {
            await api(`/produits/${id}`, { method: 'PATCH', body });
            toast('Produit mis à jour.');
        } else {
            await api('/produits', { method: 'POST', body });
            toast('Produit ajouté.');
        }

        resetProductForm();
        await refreshAll();
    } catch (error) {
        toast(errorMessage(error), 'error');
    }
}

export async function handleCategorySubmit(event) {
    event.preventDefault();

    const id = els.categoryId.value;
    const designationC = els.categoryDesignation.value.trim();

    if (!designationC) {
        toast('La désignation est obligatoire.', 'error');
        return;
    }

    try {
        if (id) {
            await api(`/categories/${id}`, { method: 'PATCH', body: { designationC } });
            toast('Catégorie mise à jour.');
        } else {
            await api('/categories', { method: 'POST', body: { designationC } });
            toast('Catégorie ajoutée.');
        }

        resetCategoryForm();
        await refreshAll();
    } catch (error) {
        toast(errorMessage(error), 'error');
    }
}

export async function handleUserSubmit(event) {
    event.preventDefault();

    const body = {
        name: els.userNameInput.value.trim(),
        email: els.userEmailInput.value.trim(),
        password: els.userPasswordInput.value,
        role: els.userRoleInput.value,
    };

    try {
        await api('/admin/users', { method: 'POST', body });
        els.userForm.reset();
        toast('Utilisateur créé.');
        await loadAdmin();
    } catch (error) {
        toast(errorMessage(error), 'error');
    }
}

export async function handleUserRoleChange(select) {
    try {
        await api(`/admin/users/${select.dataset.userRole}`, {
            method: 'PATCH',
            body: { role: select.value },
        });
        toast('Rôle mis à jour.');
        await loadAdmin();
    } catch (error) {
        toast(errorMessage(error), 'error');
        await loadAdmin();
    }
}

export async function deleteProduct(id) {
    const product = state.allProducts.find((item) => Number(item.id) === Number(id));
    const label = product ? product.designationP : `#${id}`;

    if (!(await confirmAction(`Supprimer le produit « ${label} » ?`))) return;

    try {
        await api(`/produits/${id}`, { method: 'DELETE' });
        toast('Produit supprimé.');
        await refreshAll();
    } catch (error) {
        toast(errorMessage(error), 'error');
    }
}

export async function deleteCategory(id) {
    const categorie = state.categories.find((item) => Number(item.id) === Number(id));
    const label = categorie ? categorie.designationC : `#${id}`;

    if (!(await confirmAction(`Supprimer la catégorie « ${label} » ? Les produits associés seront détachés.`))) return;

    try {
        await api(`/categories/${id}`, { method: 'DELETE' });
        toast('Catégorie supprimée.');

        if (String(els.categorie.value) === String(id)) {
            els.categorie.value = '';
        }

        await refreshAll();
    } catch (error) {
        toast(errorMessage(error), 'error');
    }
}

export async function deleteUser(id) {
    const user = state.users.find((item) => Number(item.id) === Number(id));
    const label = user ? `${user.name} (${user.email})` : `#${id}`;

    if (!(await confirmAction(`Supprimer l'utilisateur « ${label} » ?`))) return;

    try {
        await api(`/admin/users/${id}`, { method: 'DELETE' });
        toast('Utilisateur supprimé.');
        await loadAdmin();
    } catch (error) {
        toast(errorMessage(error), 'error');
    }
}
