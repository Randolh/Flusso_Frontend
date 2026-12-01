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
                    { path: '/dashboard',              label: 'Dashboard',              icon: 'fa-solid fa-house' },
                    { path: '/dashboard/users/create', label: 'Crear usuarios',         icon: 'fa-solid fa-user-plus',   roles: ['admin'] },
                    { path: '/dashboard/roles',        label: 'Cambiar roles',          icon: 'fa-solid fa-user-shield', roles: ['admin'] },
                    { path: '/dashboard/analytics',    label: 'Estadisticas avanzadas', icon: 'fa-solid fa-chart-line',  roles: ['admin'] },
                    { path: '/dashboard/profile',      label: 'Perfil',                 icon: 'fa-solid fa-user',        roles: ['user'] },
                    { path: '/dashboard/my-tickets',   label: 'Mis tickets',            icon: 'fa-solid fa-ticket',      roles: ['user'] }
                ]
            }),
            topbar: TopBar({ title: 'Dashboard', showToggleBtn: true, showThemeToggle: true }),
            content: children,
            footer: footerText
        });
    }
};
