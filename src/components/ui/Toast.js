import { loadStyle } from '../../core/dom.js';
import { onEvent } from '../../core/events.js';
import { CONFIG } from '../../config.js';
import Icon from './Icon.js';

const MAX_TOASTS = 5;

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

        while (container.children.length >= MAX_TOASTS) {
            container.firstElementChild.remove();
        }

        const toast = document.createElement('div');
        toast.className = `ui-toast ui-toast-${type}`;
        toast.setAttribute('role', 'status');

        const textSpan = document.createElement('span');
        textSpan.className = 'ui-toast-message';
        textSpan.textContent = message;

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'ui-toast-close';
        closeBtn.setAttribute('aria-label', 'Cerrar notificación');
        closeBtn.appendChild(Icon({ name: 'fa-solid fa-xmark', size: 13 }));

        let timerId = null;
        const closeToast = () => {
            if (timerId !== null) {
                clearTimeout(timerId);
                timerId = null;
            }
            toast.remove();
        };

        closeBtn.addEventListener('click', closeToast);

        toast.appendChild(textSpan);
        toast.appendChild(closeBtn);
        container.appendChild(toast);

        if (duration > 0) {
            timerId = setTimeout(closeToast, duration);
        }
    });
}
