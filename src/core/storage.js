import { CONFIG } from '../config.js';

const prefixKey = (key) => `${CONFIG.STORAGE_PREFIX}${key}`;

export const setLocal = (key, value) => {
    try {
        const serialized = typeof value === 'string' ? value : JSON.stringify(value);
        localStorage.setItem(prefixKey(key), serialized);
    } catch (error) {
        console.error(`Error guardando ${key} en localStorage:`, error);
    }
};

export const getLocal = (key, parse = false) => {
    try {
        const value = localStorage.getItem(prefixKey(key));
        if (value === null) return null;
        return parse ? JSON.parse(value) : value;
    } catch (error) {
        console.error(`Error leyendo ${key} de localStorage:`, error);
        return null;
    }
};

export const removeLocal = (key) => {
    localStorage.removeItem(prefixKey(key));
};

export const setSession = (key, value) => {
    try {
        const serialized = typeof value === 'string' ? value : JSON.stringify(value);
        sessionStorage.setItem(prefixKey(key), serialized);
    } catch (error) {
        console.error(`Error guardando ${key} en sessionStorage:`, error);
    }
};

export const getSession = (key, parse = false) => {
    try {
        const value = sessionStorage.getItem(prefixKey(key));
        if (value === null) return null;
        return parse ? JSON.parse(value) : value;
    } catch (error) {
        console.error(`Error leyendo ${key} de sessionStorage:`, error);
        return null;
    }
};

export const removeSession = (key) => {
    sessionStorage.removeItem(prefixKey(key));
};
