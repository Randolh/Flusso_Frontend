import Icon from './Icon.js';

/**
 * Componente de enlace interno para navegar en la SPA sin recargar la pagina.
 * @param {object} props
 * @param {string} props.to Ruta destino (ej. '/dashboard' o '#/dashboard')
 * @param {string} [props.text] Texto visible del enlace
 * @param {string} [props.icon] Clase de Font Awesome opcional (ej. 'fa-solid fa-house')
 * @param {number} [props.iconSize=15] Tamano del icono en px
 * @param {string} [props.className] Clases CSS del enlace
 * @param {boolean} [props.isNavLink=false] Si es true, agrega data-nav-link para marcarlo activo en Sidebar
 * @returns {HTMLAnchorElement}
 */
export default function Link({
    to = '/',
    text = '',
    icon,
    iconSize = 15,
    className = '',
    isNavLink = false
} = {}) {
    const link = document.createElement('a');
    link.href = to.startsWith('#') ? to : `#${to}`;

    if (className) {
        link.className = className;
    }

    link.setAttribute('data-link', '');
    if (isNavLink) {
        link.setAttribute('data-nav-link', '');
    }

    if (icon) {
        link.appendChild(Icon({ name: icon, size: iconSize }));
        const label = document.createElement('span');
        label.textContent = text;
        link.appendChild(label);
    } else {
        link.textContent = text;
    }

    return link;
}
