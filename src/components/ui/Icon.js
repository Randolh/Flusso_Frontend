import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./Icon.css', import.meta.url).href);

/**
 * Componente para renderizar iconos de Font Awesome de forma sencilla.
 * @param {object} props
 * @param {string} props.name Clases del icono (ej. 'fa-solid fa-house')
 * @param {number|string} [props.size] Tamano en px (numero) o unidad CSS (ej. '1.25rem')
 * @param {string} [props.color] Color CSS (ej. '#2563eb' o 'var(--color-primary)')
 * @param {number|string} [props.rotate] Rotacion en grados (ej. 90 o '90deg')
 * @param {boolean} [props.spin=false] Gira continuamente si es true
 * @param {string} [props.className] Clases CSS adicionales
 * @param {string} [props.label] Texto accesible (aria-label). Si se omite, se oculta a lectores de pantalla.
 * @returns {HTMLElement}
 */
export default function Icon({
    name,
    size,
    color,
    rotate,
    spin = false,
    className = '',
    label
} = {}) {
    const icon = document.createElement('i');

    const classes = ['ui-icon'];
    if (name) classes.push(name);
    if (spin) classes.push('fa-spin');
    if (className) classes.push(className);
    icon.className = classes.join(' ');

    if (size !== undefined && size !== null) {
        icon.style.fontSize = typeof size === 'number' ? `${size}px` : size;
    }

    if (color) {
        icon.style.color = color;
    }

    if (rotate !== undefined && rotate !== null) {
        const angle = typeof rotate === 'number' ? `${rotate}deg` : rotate;
        icon.style.transform = `rotate(${angle})`;
    }

    if (label) {
        icon.setAttribute('aria-label', label);
        icon.setAttribute('role', 'img');
    } else {
        icon.setAttribute('aria-hidden', 'true');
    }

    return icon;
}
