import { loadStyle } from '../../core/dom.js';
import { CONFIG } from '../../config.js';
import Link from '../ui/Link.js';
import Icon from '../ui/Icon.js';

loadStyle(new URL('./Navbar.css', import.meta.url).href);

export default function Navbar({
    brand = CONFIG.APP_NAME,
    items = [],
    action
} = {}) {
    const nav = document.createElement('nav');
    nav.className = 'navbar';
    nav.setAttribute('aria-label', 'Navegacion principal');

    const brandLink = Link({
        to: '/',
        text: brand,
        className: 'navbar-brand'
    });

    const brandLogo = document.createElement('img');
    brandLogo.src = new URL('../../../favicon.svg', import.meta.url).href;
    brandLogo.alt = '';
    brandLogo.className = 'navbar-brand-logo';
    brandLogo.width = 24;
    brandLogo.height = 24;
    brandLink.prepend(brandLogo);

    nav.appendChild(brandLink);

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'btn btn-secondary navbar-toggle';
    toggleBtn.setAttribute('aria-label', 'Abrir menu');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.appendChild(Icon({ name: 'fa-solid fa-bars', size: 16 }));
    nav.appendChild(toggleBtn);

    const menu = document.createElement('div');
    menu.className = 'navbar-menu';

    const linksBox = document.createElement('div');
    linksBox.className = 'navbar-links';

    items.forEach((item) => {
        linksBox.appendChild(
            Link({
                to: item.path,
                text: item.label,
                icon: item.icon,
                className: 'navbar-link',
                isNavLink: true
            })
        );
    });

    menu.appendChild(linksBox);

    if (action) {
        const actionBox = document.createElement('div');
        actionBox.className = 'navbar-action';
        actionBox.appendChild(action);
        menu.appendChild(actionBox);
    }

    const setMenuOpen = (open) => {
        menu.classList.toggle('open', open);
        toggleBtn.setAttribute('aria-expanded', String(open));
    };

    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenuOpen(!menu.classList.contains('open'));
    });

    menu.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) {
            setMenuOpen(false);
        }
    });

    const handleOutsideClick = (e) => {
        if (!nav.isConnected) {
            document.removeEventListener('click', handleOutsideClick);
            return;
        }
        if (menu.classList.contains('open') && !nav.contains(e.target)) {
            setMenuOpen(false);
        }
    };

    document.addEventListener('click', handleOutsideClick);

    nav.appendChild(menu);
    return nav;
}
