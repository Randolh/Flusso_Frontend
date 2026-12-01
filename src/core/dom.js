const loadedStyles = new Set();

/**
 * Carga una hoja de estilos CSS una sola vez en <head>.
 * Uso recomendado en componentes:
 *   loadStyle(new URL('./MiComponente.css', import.meta.url).href);
 */
export function loadStyle(href) {
    if (!href || loadedStyles.has(href)) return;

    const existing = document.querySelector(`link[rel="stylesheet"][href="${href}"]`);
    if (existing) {
        loadedStyles.add(href);
        return;
    }

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
    loadedStyles.add(href);
}

export const qs = (selector, scope = document) => scope.querySelector(selector);
export const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];

/**
 * Inserta uno o varios nodos (o texto) dentro de un contenedor padre.
 */
export function appendSlot(parent, slot) {
    if (slot === null || slot === undefined || slot === false) return;
    const items = Array.isArray(slot) ? slot : [slot];
    items.forEach((item) => {
        if (item === null || item === undefined || item === false) return;
        parent.appendChild(
            item instanceof Node ? item : document.createTextNode(String(item))
        );
    });
}
