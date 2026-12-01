/**
 * Crea un store reactivo ligero en memoria (contexto global o por seccion).
 * @param {object} initialState Estado inicial
 */
export function createStore(initialState = {}) {
    let state = { ...initialState };
    const listeners = new Set();

    return {
        get: () => state,
        set(patch) {
            const nextPatch = typeof patch === 'function' ? patch(state) : patch;
            state = { ...state, ...nextPatch };
            listeners.forEach((fn) => fn(state));
        },
        subscribe(fn, { signal } = {}) {
            listeners.add(fn);
            if (signal) {
                signal.addEventListener('abort', () => listeners.delete(fn), { once: true });
            }
            return () => listeners.delete(fn);
        }
    };
}
