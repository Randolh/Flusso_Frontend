
import Home from './views/public/Home.js';
import Login from './views/auth/Login.js';
import Dashboard from './views/dashboard/Dashboard.js';
import ComingSoon from './views/dashboard/ComingSoon.js';
import Tickets from './views/tickets/Tickets.js';
import TicketDetail from './views/tickets/TicketDetail.js';
import GestionUsuarios from './views/gestion-usuarios/GestionUsuarios.js';
import Audit from './views/audit/Audit.js';
import Profile from './views/profile/Profile.js';
import AccessDenied from './views/errors/AccessDenied.js';
import NotFound from './views/errors/NotFound.js';
import DashboardTemplate from './templates/DashboardTemplate.js';

export const routes = [
    { path: '/', component: Home, requiresAuth: false },
    { path: '/login', component: Login, requiresAuth: false },
    {
        path: '/dashboard',
        layout: DashboardTemplate,
        requiresAuth: true,
        children: [
            { path: '', component: Dashboard, roles: ['USER', 'TECHNICIAN', 'ADMIN'] },
            { path: 'gestion-usuarios', component: GestionUsuarios, roles: ['ADMIN'] },
            { path: 'users/create', component: ComingSoon, roles: ['ADMIN'] },
            { path: 'roles', component: ComingSoon, roles: ['ADMIN'] },
            { path: 'analytics', component: ComingSoon, roles: ['ADMIN'] },
            { path: 'audit', component: Audit, roles: ['ADMIN'] },
            { path: 'profile', component: Profile, roles: ['USER', 'TECHNICIAN', 'ADMIN'] },
            { path: 'tickets', component: Tickets, roles: ['USER', 'TECHNICIAN', 'ADMIN'] },
            { path: 'tickets/:id', component: TicketDetail, roles: ['USER', 'TECHNICIAN', 'ADMIN'] },
            { path: 'my-tickets', component: Tickets, roles: ['USER', 'TECHNICIAN', 'ADMIN'] }
        ]
    },
    { path: '/access-denied', component: AccessDenied, requiresAuth: false },
    { path: '/404', component: NotFound, requiresAuth: false }
];
