
import { emitEvent } from '../../core/events.js';
import { EmptyState } from '../../components/ui/StateViews.js';
import Link from '../../components/ui/Link.js';

const SECTION_META = {
    '/dashboard': {
        title: 'Dashboard',
        subtitle: 'Panel general de administración.'
    },
    '/dashboard/users/create': {
        title: 'Crear usuarios',
        subtitle: 'Módulo de aprovisionamiento de cuentas.'
    },
    '/dashboard/roles': {
        title: 'Cambiar roles',
        subtitle: 'Gestión de permisos y roles de usuarios.'
    },
    '/dashboard/analytics': {
        title: 'Estadísticas avanzadas',
        subtitle: 'Métricas de rendimiento y tiempos de resolución.'
    },
    '/dashboard/profile': {
        title: 'Perfil',
        subtitle: 'Información de la cuenta autenticada.'
    }
};

function getCurrentSectionMeta() {
    const path = (window.location.hash.slice(1) || '/').split('?')[0];
    return (
        SECTION_META[path] || {
            title: 'Sección en desarrollo',
            subtitle: 'Esta vista estará disponible próximamente.'
        }
    );
}

export default {
    render() {
        const meta = getCurrentSectionMeta();
        const path = (window.location.hash.slice(1) || '/').split('?')[0];

        const card = document.createElement('section');
        card.className = 'card';

        const stateBox = EmptyState({
            title: `${meta.title} — Próximamente`,
            message: 'Esta sección aún está en construcción y estará disponible pronto.'
        });

        if (path !== '/dashboard') {
            const backLink = Link({
                to: '/dashboard',
                text: 'Volver al Dashboard',
                icon: 'fa-solid fa-arrow-left',
                iconSize: 14,
                className: 'btn btn-secondary'
            });
            stateBox.appendChild(backLink);
        }

        card.appendChild(stateBox);
        return card;
    },

    mount() {
        emitEvent('topbar:title', getCurrentSectionMeta());
    }
};
