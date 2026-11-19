import { confirmResolver, els, setConfirmResolver } from './state';
import { esc } from './utils';

export function toast(message, type = 'success') {
    if (!els.toasts) return;

    const node = document.createElement('div');
    const tone = type === 'error'
        ? 'border-rose-400/30 bg-rose-500/10 text-rose-200'
        : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200';
    const dot = type === 'error' ? 'bg-rose-400' : 'bg-emerald-400';

    node.className = `toast glass-strong flex items-start gap-2 rounded-2xl border px-4 py-3 text-sm ${tone}`;
    node.innerHTML = `<span class="mt-1.5 h-2 w-2 shrink-0 rounded-full ${dot}"></span><span class="flex-1">${esc(message)}</span>`;

    els.toasts.appendChild(node);

    window.setTimeout(() => {
        node.style.opacity = '0';
        node.style.transform = 'translateX(16px)';
        node.style.transition = 'all .3s ease';
        window.setTimeout(() => node.remove(), 320);
    }, 3600);
}

export function confirmAction(message) {
    els.confirmMessage.textContent = message;
    els.confirmModal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');

    return new Promise((resolve) => {
        setConfirmResolver(resolve);
    });
}

export function closeConfirm(result) {
    els.confirmModal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');

    if (confirmResolver) {
        confirmResolver(result);
        setConfirmResolver(null);
    }
}
