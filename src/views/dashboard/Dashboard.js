
import { getCurrentUser } from '../../core/auth.js';
import { getUserRole } from '../../core/ticketPermissions.js';
import ComingSoon from './ComingSoon.js';
import DashboardUser from '../dashboard-user/DashboardUser.js';
import DashboardTechnician from '../dashboard-technician/DashboardTechnician.js';
import DashboardAdmin from '../dashboard-admin/DashboardAdmin.js';


function getDashboardByRole() {
    const role = getUserRole(getCurrentUser());

    if (role === 'USER') return DashboardUser;
    if (role === 'TECHNICIAN') return DashboardTechnician;
    if (role === 'ADMIN') return DashboardAdmin;

    return ComingSoon;
}

export default {
    render(params) {
        return getDashboardByRole().render(params);
    },

    mount(container, params, signal) {
        return getDashboardByRole().mount?.(container, params, signal);
    },

    unmount() {
        return getDashboardByRole().unmount?.();
    }
};
