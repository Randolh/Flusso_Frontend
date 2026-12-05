import { loadStyle } from '../../core/dom.js';
import Badge from '../ui/Badge.js';

loadStyle(new URL('./ProfileHeader.css', import.meta.url).href);

// Se usa la misma regla de iniciales que el avatar del TopBar para que ambos coincidan
function getInitials(name) {
    const clean = String(name || '').trim();
    if (!clean) return 'US';

    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
        return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
}

/**
 * Cabecera del perfil: avatar con iniciales, nombre, correo y rol.
 */
export default function ProfileHeader({ user = {} } = {}) {
    const hero = document.createElement('div');
    hero.className = 'profile-hero';

    const avatar = document.createElement('span');
    avatar.className = 'profile-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = getInitials(user.nombre || user.email);

    const identity = document.createElement('div');
    identity.className = 'profile-identity';

    const name = document.createElement('h2');
    name.textContent = user.nombre || 'Usuario';

    const email = document.createElement('p');
    email.textContent = user.email || '—';

    const role = String(user.rol || 'USER').toUpperCase();

    identity.appendChild(name);
    identity.appendChild(email);
    identity.appendChild(Badge({ text: role }));

    hero.appendChild(avatar);
    hero.appendChild(identity);
    return hero;
}
