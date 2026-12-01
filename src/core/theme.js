import { getLocal, setLocal } from './storage.js';
import { emitEvent } from './events.js';

const THEME_KEY = 'theme';

export const getTheme = () =>
    document.documentElement.getAttribute('data-theme') || getLocal(THEME_KEY) || 'light';

export const setTheme = (theme) => {
    const valid = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', valid);
    setLocal(THEME_KEY, valid);
    emitEvent('theme:changed', { theme: valid });
    return valid;
};

export const toggleTheme = () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    return setTheme(next);
};

export const initTheme = () => {
    const saved = getLocal(THEME_KEY) || 'light';
    setTheme(saved);
};
