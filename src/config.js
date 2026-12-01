const hostname = window.location.hostname;

const isPrivateIp =
    /^192\.168\.\d{1,3}\.\d{1,3}$/.test(hostname) ||
    /^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname) ||
    /^172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}$/.test(hostname);

const isLocal =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '0.0.0.0' ||
    hostname.endsWith('.local') ||
    isPrivateIp;

/**
 * Configuracion central de la aplicacion.
 * Ajustar estos valores antes de iniciar un proyecto nuevo.
 */
export const CONFIG = {
    APP_NAME: 'Flusso',
    API_BASE_URL: isLocal
        ? `http://${hostname}:8080/api`
        : 'https://api.tudominio.com/api',
    STORAGE_PREFIX: 'flusso_',
    TOKEN_KEY: 'auth_token',
    DEFAULT_AUTH_ROUTE: '/dashboard',
    LOGIN_ROUTE: '/login',

    // Cambiar a true solo para pruebas locales sin backend
    MOCK_AUTH: false,

    // Sistema global de notificaciones Toast
    ENABLE_TOAST: true
};
