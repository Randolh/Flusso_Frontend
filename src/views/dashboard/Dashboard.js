import { qs } from '../../core/dom.js';
import { getCurrentUser } from '../../core/auth.js';
import { emitEvent } from '../../core/events.js';
import PageContainer from '../../components/containers/PageContainer.js';
import { EmptyState, Loader } from '../../components/ui/StateViews.js';

export default {
    render() {
        const user = getCurrentUser();

        const welcomeCard = document.createElement('div');
        welcomeCard.className = 'ui-state-box';
        welcomeCard.id = 'dashboardContent';

        const heading = document.createElement('h3');
        heading.className = 'ui-state-title';
        heading.textContent = `Bienvenido, ${user?.nombre || user?.email || 'Usuario'}`;

        const info = document.createElement('p');
        info.className = 'ui-state-text';
        info.textContent = `Rol actual: ${user?.rol || 'sin rol'} | DashboardTemplate permanece montado al navegar entre subrutas.`;

        welcomeCard.appendChild(heading);
        welcomeCard.appendChild(info);

        const refreshBtn = document.createElement('button');
        refreshBtn.type = 'button';
        refreshBtn.id = 'refreshDashboardBtn';
        refreshBtn.className = 'btn btn-primary';
        refreshBtn.textContent = 'Simular carga';

        return PageContainer({
            title: 'Dashboard',
            actions: [refreshBtn],
            content: [welcomeCard]
        });
    },

    mount(container, params, signal) {
        emitEvent('topbar:title', { title: 'Dashboard' });

        const refreshBtn = qs('#refreshDashboardBtn', container);
        const body = qs('.page-body', container);

        refreshBtn.addEventListener(
            'click',
            () => {
                body.replaceChildren(Loader('Consultando datos...'));
                setTimeout(() => {
                    if (signal.aborted) return;
                    body.replaceChildren(
                        EmptyState({
                            title: 'Listo para conectar tu API',
                            message: 'Reemplaza esta simulacion por una llamada a tu servicio en src/services/.'
                        })
                    );
                }, 600);
            },
            { signal }
        );
    }
};
