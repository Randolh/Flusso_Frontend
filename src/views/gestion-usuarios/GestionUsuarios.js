
import { emitEvent } from '../../core/events.js';
import PageContainer from '../../components/containers/PageContainer.js';
import UserManagement from '../../components/users/UserManagement.js';

export default {
    render() {
        const content = document.createElement('div');
        content.id = 'gestion-usuarios-content';

        return PageContainer({
            content: [content]
        });
    },

    mount(container, params, signal) {
        emitEvent('topbar:title', {
            title: 'Gestión de usuarios',
            subtitle: 'Consulta y administra las cuentas de la plataforma.'
        });

        const content = container.querySelector('#gestion-usuarios-content');

        if (content) {
            content.appendChild(UserManagement(signal));
        }
    }
};
