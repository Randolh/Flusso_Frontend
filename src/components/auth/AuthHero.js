import { CONFIG } from '../../config.js';
import Link from '../ui/Link.js';
import Icon from '../ui/Icon.js';

const FEATURES = [
    'Historial completo y claro de cada solicitud',
    'Seguimiento en tiempo real para usuarios, técnicos y administradores',
    'Acceso seguro para proteger tu cuenta en todo momento'
];

export default function AuthHero() {
    const aside = document.createElement('aside');
    aside.className = 'auth-hero';

    const brand = document.createElement('div');
    brand.className = 'auth-brand';

    const brandIcon = document.createElement('span');
    brandIcon.className = 'auth-brand-icon';
    brandIcon.setAttribute('aria-hidden', 'true');
    brandIcon.textContent = 'F';

    const brandName = document.createElement('span');
    brandName.textContent = CONFIG.APP_NAME;

    brand.appendChild(brandIcon);
    brand.appendChild(brandName);

    const copy = document.createElement('div');
    copy.className = 'auth-hero-copy';

    const title = document.createElement('h1');
    title.textContent = 'Gestión de Incidencias y Soporte';

    const desc = document.createElement('p');
    desc.textContent =
        'Reporta, da seguimiento y resuelve incidencias tecnológicas de TechNova Solutions de forma centralizada, trazable y segura.';

    copy.appendChild(title);
    copy.appendChild(desc);

    const list = document.createElement('ul');
    list.className = 'auth-hero-features';
    FEATURES.forEach((text) => {
        const li = document.createElement('li');
        li.appendChild(Icon({ name: 'fa-solid fa-check', size: 14 }));
        const span = document.createElement('span');
        span.textContent = text;
        li.appendChild(span);
        list.appendChild(li);
    });

    const backLink = Link({
        to: '/',
        text: 'Volver al inicio',
        icon: 'fa-solid fa-arrow-left',
        iconSize: 14,
        className: 'auth-back-link'
    });

    aside.appendChild(brand);
    aside.appendChild(copy);
    aside.appendChild(list);
    aside.appendChild(backLink);

    return aside;
}
