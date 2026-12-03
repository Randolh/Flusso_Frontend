import { CONFIG } from '../config.js';
import { getToken, logout } from './auth.js';

/**
 * Construye la URL final uniendo API_BASE_URL + endpoint + query params.
 */
function buildUrl(endpoint, params) {
    const base = CONFIG.API_BASE_URL.replace(/\/+$/, '');
    const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    let url = `${base}${path}`;

    if (params && typeof params === 'object') {
        const cleanParams = Object.fromEntries(
            Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '')
        );
        const query = new URLSearchParams(cleanParams).toString();
        if (query) {
            url += (url.includes('?') ? '&' : '?') + query;
        }
    }

    return url;
}

/**
 * Cliente HTTP centralizado sobre fetch().
 * - Adjunta Bearer token automaticamente.
 * - Soporta JSON, FormData y respuestas vacias (204).
 * - Normaliza errores de red y HTTP en Error({ status, message, data }).
 * - Ante 401 cierra sesion y redirige al login (salvo skipAuthRedirect: true).
 */
export async function apiRequest(
    endpoint,
    { params, skipAuthRedirect = false, ...options } = {}
) {
    const url = buildUrl(endpoint, params);
    const token = getToken();
    const isFormData = options.body instanceof FormData;

    const headers = {
        ...(!isFormData ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers
    };

    let response;
    try {
        response = await fetch(url, { ...options, headers });
    } catch (err) {
        if (err.name === 'AbortError') throw err;
        const networkError = new Error('No se pudo conectar con el servidor');
        networkError.status = 0;
        networkError.data = null;
        throw networkError;
    }

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        if (response.status === 401 && !skipAuthRedirect) {
            const currentPath = window.location.hash.slice(1) || '/';
            const nextQuery = currentPath !== CONFIG.LOGIN_ROUTE
                ? `?next=${encodeURIComponent(currentPath)}`
                : '';
            logout(`${CONFIG.LOGIN_ROUTE}${nextQuery}`, { expired: Boolean(token) });
        }

        const detailMsg = Array.isArray(data?.details) && data.details.length > 0
            ? data.details.join(' | ')
            : null;
        const message = detailMsg || data?.message || data?.error || `Error ${response.status}`;
        const httpError = new Error(message);
        httpError.status = response.status;
        httpError.data = data;
        throw httpError;
    }

    return data;
}
