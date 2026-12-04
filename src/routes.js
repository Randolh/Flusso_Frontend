import Home from './views/public/Home.js';
import Login from './views/auth/Login.js';
import Dashboard from './views/dashboard/Dashboard.js';
import Tickets from './views/tickets/Tickets.js';
import TicketDetail from './views/tickets/TicketDetail.js';
import AccessDenied from './views/errors/AccessDenied.js';
import NotFound from './views/errors/NotFound.js';
import DashboardTemplate from './templates/DashboardTemplate.js';
import DashboardUser from './views/dashboard-user/DashboardUser.js';
import DashboardTechnician from './views/dashboard-technician/DashboardTechnician.js';

export const routes = [
    { path: '/',              component: Home,         requiresAuth: false },
    { path: '/login',         component: Login,        requiresAuth: false },
    {
        path: '/dashboard',
        layout: DashboardTemplate,
        requiresAuth: true,
        children: [

    { path: '',             component: DashboardUser, roles: ['USER'] },
    { path: 'technician', component: DashboardTechnician, roles: ['TECHNICIAN'] },        

    { path: 'users/create', component: Dashboard, roles: ['ADMIN'] },
    { path: 'roles',        component: Dashboard, roles: ['ADMIN'] },
    { path: 'analytics',    component: Dashboard, roles: ['ADMIN'] },

    

    { path: 'profile',      component: Dashboard, roles: ['USER', 'TECHNICIAN', 'ADMIN'] },
    { path: 'tickets',      component: Tickets, roles: ['USER', 'TECHNICIAN', 'ADMIN'] },
    { path: 'tickets/:id',  component: TicketDetail, roles: ['USER', 'TECHNICIAN', 'ADMIN'] },
    { path: 'my-tickets',   component: Tickets, roles: ['USER', 'TECHNICIAN', 'ADMIN'] }
]
    },
    { path: '/access-denied', component: AccessDenied, requiresAuth: false },
    { path: '/404',           component: NotFound,     requiresAuth: false }
];
