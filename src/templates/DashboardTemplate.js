
import AppLayout from '../layouts/AppLayout.js';
import Sidebar from '../components/navigation/Sidebar.js';
import TopBar from '../components/navigation/TopBar.js';
import { CONFIG } from '../config.js';

export default {
    render(children) {
        const footerText = document.createElement('span');
        footerText.textContent = `${CONFIG.APP_NAME} - Plantilla SPA Vanilla`;

        return AppLayout({
            sidebar: Sidebar({
                brand: CONFIG.APP_NAME,
                items: [
                    { path: '/dashboard',                  label: 'Dashboard',              icon: 'fa-solid fa-house' },
                    { path: '/dashboard/gestion-usuarios', label: 'Gestión de usuarios',    icon: 'fa-solid fa-users',          roles: ['ADMIN'] },
                    { path: '/dashboard/users/create',     label: 'Crear usuarios',         icon: 'fa-solid fa-user-plus',      roles: ['ADMIN'] },
                    { path: '/dashboard/roles',            label: 'Cambiar roles',          icon: 'fa-solid fa-user-shield',    roles: ['ADMIN'] },
                    { path: '/dashboard/analytics',        label: 'Estadisticas avanzadas', icon: 'fa-solid fa-chart-line',     roles: ['ADMIN'] },
                    { path: '/dashboard/audit',            label: 'Auditoria',              icon: 'fa-solid fa-clipboard-list', roles: ['ADMIN'] },
                    { path: '/dashboard/tickets',          label: 'Tickets',                icon: 'fa-solid fa-ticket',         roles: ['USER', 'TECHNICIAN', 'ADMIN'] },
                    { path: '/dashboard/profile',          label: 'Perfil',                 icon: 'fa-solid fa-user',           roles: ['USER', 'TECHNICIAN', 'ADMIN'] }
                ]
            }),
            topbar: TopBar({
                title: 'Dashboard',
                subtitle: '',
                showToggleBtn: true,
                showThemeToggle: true
            }),
            content: children,
            footer: footerText
        });
    }
};
