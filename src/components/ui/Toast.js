import { loadStyle } from '../../core/dom.js';
import { onEvent } from '../../core/events.js';
import { CONFIG } from '../../config.js';

export function initToast() {
    if (!CONFIG.ENABLE_TOAST) return;

    loadStyle(new URL('./Toast.css', import.meta.url).href);

    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'ui-toast-container';
        document.body.appendChild(container);
    }

    onEvent('toast:show', (e) => {
        const { message = '', type = 'info', duration = 3500 } = e.detail || {};
        if (!message) return;

        const toast = document.createElement('div');
        toast.className = `ui-toast ui-toast-${type}`;
        toast.textContent = message;

        container.appendChild(toast);
        setTimeout(() => toast.remove(), duration);
    });
}
