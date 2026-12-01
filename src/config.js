const isLocal =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.hostname === '0.0.0.0';

/**
 * Configuracion central de la aplicacion.
 * Ajustar estos valores antes de iniciar un proyecto nuevo.
 */
export const CONFIG = {
    APP_NAME: 'Flusso',
    API_BASE_URL: isLocal
        ? 'http://localhost:8080/api'
        : 'https://api.tudominio.com/api',
    STORAGE_PREFIX: 'flusso_',
    TOKEN_KEY: 'auth_token',
    DEFAULT_AUTH_ROUTE: '/dashboard',
    LOGIN_ROUTE: '/login',

    // Cambiar a true solo para pruebas locales sin backend
    MOCK_AUTH: false,

    // Sistema global de notificaciones Toast (desactivado por defecto).
    ENABLE_TOAST: false
};
