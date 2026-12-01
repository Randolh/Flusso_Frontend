import { loadStyle } from '../../core/dom.js';
import { CONFIG } from '../../config.js';
import { emitEvent } from '../../core/events.js';
import { hasRole } from '../../core/auth.js';
import { getSession, setSession } from '../../core/storage.js';
import Icon from '../ui/Icon.js';
import Link from '../ui/Link.js';

loadStyle(new URL('./Sidebar.css', import.meta.url).href);

export default function Sidebar({
    brand = CONFIG.APP_NAME,
    items = [],
    onLogout,
    showCloseBtn = true
} = {}) {
    const fragment = document.createDocumentFragment();

    const toggleCheckbox = document.createElement('input');
    toggleCheckbox.type = 'checkbox';
    toggleCheckbox.id = 'sidebar-toggle-checkbox';
    toggleCheckbox.className = 'sidebar-toggle-checkbox';
    toggleCheckbox.checked = getSession('sidebar_collapsed') === 'true';
    toggleCheckbox.addEventListener('change', () => {
        setSession('sidebar_collapsed', String(toggleCheckbox.checked));
    });
    fragment.appendChild(toggleCheckbox);

    const sidebar = document.createElement('aside');
    sidebar.id = 'sidebar';
    sidebar.className = 'sidebar';

    const header = document.createElement('div');
    header.className = 'sidebar-header';

    const brandEl = document.createElement('div');
    brandEl.className = 'nav-brand';
    brandEl.textContent = brand;
    header.appendChild(brandEl);

    if (showCloseBtn) {
        const closeBtn = document.createElement('label');
        closeBtn.htmlFor = 'sidebar-toggle-checkbox';
        closeBtn.className = 'sidebar-close-btn';
        closeBtn.title = 'Ocultar menu';
        closeBtn.appendChild(Icon({ name: 'fa-solid fa-chevron-left', size: 12 }));
        header.appendChild(closeBtn);
    }

    sidebar.appendChild(header);

    const nav = document.createElement('nav');
    nav.className = 'nav-list';
    nav.setAttribute('aria-label', 'Navegacion lateral');

    const currentBasePath = (window.location.hash.slice(1) || '/').split('?')[0];

    items
        .filter((item) => !item.roles || hasRole(item.roles))
        .forEach((item) => {
            const link = Link({
                to: item.path,
                text: item.label,
                icon: item.icon,
                className: item.path === currentBasePath ? 'nav-link active' : 'nav-link',
                isNavLink: true
            });
            nav.appendChild(link);
        });

    sidebar.appendChild(nav);

    const logoutBtn = document.createElement('button');
    logoutBtn.type = 'button';
    logoutBtn.className = 'btn btn-secondary nav-logout';
    logoutBtn.appendChild(Icon({ name: 'fa-solid fa-right-from-bracket', size: 15 }));

    const logoutText = document.createElement('span');
    logoutText.textContent = 'Cerrar sesion';
    logoutBtn.appendChild(logoutText);

    logoutBtn.addEventListener('click', () => {
        if (typeof onLogout === 'function') {
            onLogout();
        } else {
            emitEvent('auth:logout');
        }
    });

    sidebar.appendChild(logoutBtn);
    fragment.appendChild(sidebar);

    return fragment;
}
