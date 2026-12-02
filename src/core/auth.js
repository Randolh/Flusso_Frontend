import { CONFIG } from '../config.js';
import {
    getLocal,
    setLocal,
    removeLocal,
    getSession,
    setSession,
    removeSession
} from './storage.js';
import { emitEvent, onEvent } from './events.js';

const EXPIRED_KEY = 'session_expired';
let sessionUser = null;

export const getToken = () => getLocal(CONFIG.TOKEN_KEY);

export const setToken = (token) => {
    removeSession(EXPIRED_KEY);
    setLocal(CONFIG.TOKEN_KEY, token);
};

export const markSessionExpired = () => {
    setSession(EXPIRED_KEY, '1');
};

export const consumeSessionExpired = () => {
    const expired = getSession(EXPIRED_KEY) === '1';
    if (expired) {
        removeSession(EXPIRED_KEY);
    }
    return expired;
};

export const removeToken = () => {
    sessionUser = null;
    removeLocal(CONFIG.TOKEN_KEY);
};

export const setSessionUser = (user) => {
    if (!user) {
        const hadUser = Boolean(sessionUser);
        sessionUser = null;
        return hadUser;
    }

    const prev = sessionUser;
    const next = {
        ...user,
        role: (user.role || user.rol || '').toUpperCase()
    };
    sessionUser = next;

    const changed =
        !prev ||
        prev.role !== next.role ||
        (prev.nombre || prev.name || '') !== (next.nombre || next.name || '') ||
        (prev.email || '') !== (next.email || '');

    if (changed) {
        emitEvent('auth:user-updated', next);
    }

    return changed;
};

/**
 * Decodifica el payload de un JWT (Base64URL -> JSON) solo para lectura en UI
 * (exp, role, name). La validacion criptografica siempre la hace el backend.
 */
export const parseJwt = (token) => {
    try {
        if (!token || typeof token !== 'string') return null;
        const parts = token.split('.');
        if (parts.length !== 3) return null;

        const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
        const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
        const binary = atob(padded);
        const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
        const json = new TextDecoder().decode(bytes);
        return JSON.parse(json);
    } catch {
        return null;
    }
};

export const getCurrentUser = () => {
    const token = getToken();
    if (!token) return null;
    if (sessionUser) return sessionUser;
    return parseJwt(token);
};

export const isAuthenticated = () => {
    const token = getToken();
    const payload = parseJwt(token);
    if (!payload) {
        if (token) removeToken();
        return false;
    }

    if (typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now()) {
        markSessionExpired();
        removeToken();
        return false;
    }

    return true;
};

export const hasRole = (allowedRoles = []) => {
    if (!allowedRoles || allowedRoles.length === 0) return true;
    const user = getCurrentUser();
    if (!user) return false;

    const normalizedAllowed = allowedRoles.map((r) => String(r).toUpperCase());

    if (Array.isArray(user.roles)) {
        return user.roles.some((role) => normalizedAllowed.includes(String(role).toUpperCase()));
    }
    const userRole = String(user.role || user.rol || '').toUpperCase();
    return normalizedAllowed.includes(userRole);
};

export const logout = (redirectPath = '/', { expired = false } = {}) => {
    if (expired) {
        markSessionExpired();
    }
    removeToken();
    emitEvent('auth:logged-out');
    if (redirectPath) {
        window.location.hash = `#${redirectPath}`;
    }
};

/**
 * Sincroniza cierre/inicio de sesion entre pestanas usando localStorage
 * y conecta eventos globales de autenticacion.
 */
export const initAuth = ({ onSessionChange } = {}) => {
    onEvent('auth:logout', () => logout());

    window.addEventListener('storage', (e) => {
        if (e.key === `${CONFIG.STORAGE_PREFIX}${CONFIG.TOKEN_KEY}`) {
            if (typeof onSessionChange === 'function') {
                onSessionChange(Boolean(e.newValue));
            }
        }
    });
};
