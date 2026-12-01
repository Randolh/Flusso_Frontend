import { loadStyle } from '../../core/dom.js';
import { getCurrentUser } from '../../core/auth.js';
import { onEvent } from '../../core/events.js';
import { getTheme, toggleTheme } from '../../core/theme.js';
import Icon from '../ui/Icon.js';

loadStyle(new URL('./TopBar.css', import.meta.url).href);

let isListening = false;

export default function TopBar({
    title = 'Panel de control',
    userLabel,
    showToggleBtn = true,
    showThemeToggle = true
} = {}) {
    const user = getCurrentUser();
    const resolvedUser = userLabel ?? (user?.name || user?.email || 'Usuario');

    const header = document.createElement('header');
    header.className = 'topbar';

    const leftGroup = document.createElement('div');
    leftGroup.className = 'topbar-left';

    if (showToggleBtn) {
        const toggleBtn = document.createElement('label');
        toggleBtn.htmlFor = 'sidebar-toggle-checkbox';
        toggleBtn.className = 'sidebar-toggle-btn';
        toggleBtn.title = 'Mostrar menu';
        toggleBtn.appendChild(Icon({ name: 'fa-solid fa-chevron-right', size: 12 }));
        leftGroup.appendChild(toggleBtn);
    }

    const titleEl = document.createElement('span');
    titleEl.id = 'topbarTitle';
    titleEl.className = 'topbar-title';
    titleEl.textContent = title;
    leftGroup.appendChild(titleEl);

    const rightGroup = document.createElement('div');
    rightGroup.className = 'topbar-right';

    if (showThemeToggle) {
        const themeBtn = document.createElement('button');
        themeBtn.type = 'button';
        themeBtn.className = 'btn btn-secondary topbar-theme-btn';
        themeBtn.title = 'Cambiar tema';

        const renderThemeIcon = () => {
            const isDark = getTheme() === 'dark';
            themeBtn.replaceChildren(
                Icon({ name: isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon', size: 14 })
            );
        };

        renderThemeIcon();
        themeBtn.addEventListener('click', () => {
            toggleTheme();
            renderThemeIcon();
        });
        rightGroup.appendChild(themeBtn);
    }

    const userSpan = document.createElement('span');
    userSpan.className = 'topbar-user';
    userSpan.textContent = resolvedUser;
    rightGroup.appendChild(userSpan);

    header.appendChild(leftGroup);
    header.appendChild(rightGroup);

    if (!isListening) {
        onEvent('topbar:title', (e) => {
            const target = document.getElementById('topbarTitle');
            if (target && e.detail?.title) {
                target.textContent = e.detail.title;
            }
        });
        isListening = true;
    }

    return header;
}
