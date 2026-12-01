/**
 * Emite un evento global desacoplado sobre document.
 */
export const emitEvent = (eventName, detail = {}) => {
    document.dispatchEvent(new CustomEvent(eventName, { detail }));
};

/**
 * Escucha un evento global. Soporta options (por ejemplo { signal })
 * para limpieza automatica al desmontar una vista.
 */
export const onEvent = (eventName, callback, options = {}) => {
    document.addEventListener(eventName, callback, options);
};

/**
 * Elimina manualmente un listener si no se uso AbortSignal.
 */
export const offEvent = (eventName, callback) => {
    document.removeEventListener(eventName, callback);
};
