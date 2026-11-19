<div id="confirm-modal" class="fixed inset-0 z-[60] hidden">
    <div class="absolute inset-0 bg-black/75 backdrop-blur-sm" data-close-confirm></div>

    <div class="modal-panel glass-strong relative mx-auto mt-32 w-[92%] max-w-sm rounded-3xl p-6">
        <h3 class="font-display text-lg font-semibold text-white">Confirmer l'action</h3>
        <p id="confirm-message" class="mt-2 text-sm leading-relaxed text-slate-400"></p>
        <div class="mt-5 flex justify-end gap-2">
            <button id="confirm-cancel" type="button" class="btn-ghost">Annuler</button>
            <button id="confirm-ok" type="button" class="btn-primary">Confirmer</button>
        </div>
    </div>
</div>
