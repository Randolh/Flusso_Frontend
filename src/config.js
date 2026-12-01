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

    // Solo funciona en entorno local (localhost / 127.0.0.1); en produccion siempre es false.
    // Cambiar a false cuando conectes tu API real (y eliminar createMockJwt de authService.js antes de desplegar).
    MOCK_AUTH: isLocal && true,

    // Sistema global de notificaciones Toast (desactivado por defecto).
    ENABLE_TOAST: false
};
