import Home from './views/public/Home.js';
import Login from './views/auth/Login.js';
import Dashboard from './views/dashboard/Dashboard.js';
import AccessDenied from './views/errors/AccessDenied.js';
import NotFound from './views/errors/NotFound.js';
import DashboardTemplate from './templates/DashboardTemplate.js';

export const routes = [
    { path: '/',              component: Home,         requiresAuth: false },
    { path: '/login',         component: Login,        requiresAuth: false },
    {
        path: '/dashboard',
        layout: DashboardTemplate,
        requiresAuth: true,
        children: [
            { path: '',             component: Dashboard },
            { path: 'users/create', component: Dashboard, roles: ['admin'] },
            { path: 'roles',        component: Dashboard, roles: ['admin'] },
            { path: 'analytics',    component: Dashboard, roles: ['admin'] },
            { path: 'profile',      component: Dashboard, roles: ['user'] },
            { path: 'my-tickets',   component: Dashboard, roles: ['user'] }
        ]
    },
    { path: '/access-denied', component: AccessDenied, requiresAuth: false },
    { path: '/404',           component: NotFound,     requiresAuth: false }
];
