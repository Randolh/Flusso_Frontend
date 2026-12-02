import { loadStyle } from '../../core/dom.js';
import { getCurrentUser } from '../../core/auth.js';
import { onEvent } from '../../core/events.js';
import { getTheme, toggleTheme } from '../../core/theme.js';
import Icon from '../ui/Icon.js';

loadStyle(new URL('./TopBar.css', import.meta.url).href);

let isListening = false;

const ROLE_BADGE_MAP = {
    ADMIN: 'badge-admin',
    TECHNICIAN: 'badge-technician',
    USER: 'badge-user'
};

function getInitials(name) {
    const clean = String(name || '').trim();
    if (!clean) return 'US';

    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
        return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
}

function resolveUserInfo(user, userLabel, roleLabel) {
    const name =
        userLabel ?? (user?.name || user?.nombre || user?.email || user?.sub || 'Usuario');

    const rawRole =
        roleLabel ?? (Array.isArray(user?.roles) ? user.roles[0] : (user?.role || user?.rol || 'USER'));

    const role = String(rawRole || 'USER').toUpperCase();
    const badgeClass = ROLE_BADGE_MAP[role] || 'badge-user';

    return {
        name,
        initials: getInitials(name),
        role,
        badgeClass
    };
}

/**
 * TopBar de la aplicacion con titulo, subtitulo, selector de tema, rol y usuario.
 *
 * Para actualizar titulo y subtitulo desde cualquier vista al montarse:
 * emitEvent('topbar:title', {
 *     title: 'Administración',
 *     subtitle: 'Gestión de usuarios, técnicos disponibles y asignación de tickets.'
 * });
 */
export default function TopBar({
    title = 'Panel de control',
    subtitle = '',
    userLabel,
    roleLabel,
    showToggleBtn = true,
    showThemeToggle = true
} = {}) {
    const user = getCurrentUser();
    const { name: resolvedUser, initials, role, badgeClass } = resolveUserInfo(
        user,
        userLabel,
        roleLabel
    );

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

    const titleGroup = document.createElement('div');
    titleGroup.className = 'topbar-title-group';

    const titleEl = document.createElement('h1');
    titleEl.id = 'topbarTitle';
    titleEl.textContent = title;
    titleGroup.appendChild(titleEl);

    const subtitleEl = document.createElement('p');
    subtitleEl.id = 'topbarSubtitle';
    subtitleEl.className = 'topbar-subtitle';
    subtitleEl.textContent = subtitle;
    subtitleEl.hidden = !subtitle;
    titleGroup.appendChild(subtitleEl);

    leftGroup.appendChild(titleGroup);

    const actionsGroup = document.createElement('div');
    actionsGroup.className = 'topbar-actions';

    if (showThemeToggle) {
        const themeBtn = document.createElement('button');
        themeBtn.type = 'button';
        themeBtn.className = 'btn btn-secondary topbar-theme-btn';
        themeBtn.title = 'Cambiar tema';
        themeBtn.setAttribute('aria-label', 'Cambiar tema');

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
        actionsGroup.appendChild(themeBtn);
    }

    const roleBadge = document.createElement('span');
    roleBadge.id = 'topbarRoleBadge';
    roleBadge.className = `badge ${badgeClass}`;
    roleBadge.textContent = role;
    actionsGroup.appendChild(roleBadge);

    const userPill = document.createElement('div');
    userPill.className = 'user-pill';

    const avatarEl = document.createElement('span');
    avatarEl.id = 'topbarAvatar';
    avatarEl.className = 'avatar';
    avatarEl.textContent = initials;

    const userNameEl = document.createElement('span');
    userNameEl.id = 'topbarUserName';
    userNameEl.className = 'topbar-user-name';
    userNameEl.textContent = resolvedUser;

    userPill.appendChild(avatarEl);
    userPill.appendChild(userNameEl);
    actionsGroup.appendChild(userPill);

    header.appendChild(leftGroup);
    header.appendChild(actionsGroup);

    if (!isListening) {
        onEvent('topbar:title', (e) => {
            const targetTitle = document.getElementById('topbarTitle');
            const targetSubtitle = document.getElementById('topbarSubtitle');

            if (targetTitle && e.detail?.title !== undefined) {
                targetTitle.textContent = e.detail.title;
            }
            if (targetSubtitle && e.detail?.subtitle !== undefined) {
                targetSubtitle.textContent = e.detail.subtitle;
                targetSubtitle.hidden = !e.detail.subtitle;
            }
        });
        onEvent('auth:user-updated', () => {
            const current = getCurrentUser();
            const info = resolveUserInfo(current, userLabel, roleLabel);
            const targetBadge = document.getElementById('topbarRoleBadge');
            const targetAvatar = document.getElementById('topbarAvatar');
            const targetName = document.getElementById('topbarUserName');

            if (targetBadge) {
                targetBadge.className = `badge ${info.badgeClass}`;
                targetBadge.textContent = info.role;
            }
            if (targetAvatar) {
                targetAvatar.textContent = info.initials;
            }
            if (targetName) {
                targetName.textContent = info.name;
            }
        });
        isListening = true;
    }

    return header;
}
