
import { qs, loadStyle } from '../../core/dom.js';
import { getCurrentUser } from '../../core/auth.js';
import { emitEvent } from '../../core/events.js';
import { router } from '../../core/router.js';

import PageContainer from '../../components/containers/PageContainer.js';
import { EmptyState, Loader } from '../../components/ui/StateViews.js';

import { fetchCurrentUser } from '../../services/authService.js';
import { listarTickets } from '../../services/ticketService.js';

import StatsCard from '../../components/dashboard/StatsCard.js';
import RecentTickets from '../../components/dashboard/RecentTickets.js';
import TicketStatusChart from '../../components/dashboard/TicketStatusChart.js';


loadStyle(new URL('./DashboardTechnician.css', import.meta.url).href);

loadStyle(new URL('../../components/dashboard/StatsCard.css', import.meta.url).href);
loadStyle(new URL('../../components/dashboard/RecentTickets.css', import.meta.url).href);
loadStyle(new URL('../../components/dashboard/TicketStatusChart.css', import.meta.url).href);

const STATUS_KEYS = [
    'ABIERTA',
    'ASIGNADA',
    'EN_PROCESO',
    'RESUELTA',
    'CERRADA'
];

function calculateStats(tickets = []) {
    const stats = {
        total: tickets.length,
        ABIERTA: 0,
        ASIGNADA: 0,
        EN_PROCESO: 0,
        RESUELTA: 0,
        CERRADA: 0
    };

    tickets.forEach((ticket) => {
        if (STATUS_KEYS.includes(ticket.estado)) {
            stats[ticket.estado]++;
        }
    });

    return stats;
}

export default {
    render() {
        const user = getCurrentUser();

        const dashboardContent = document.createElement('div');
        dashboardContent.id = 'technicianDashboardContent';
        dashboardContent.className = 'dashboard-page technician-dashboard';

        const headerRow = document.createElement('div');
        headerRow.className = 'dashboard-header';

        const welcome = document.createElement('div');
        welcome.className = 'dashboard-welcome';

        const heading = document.createElement('h2');
        heading.textContent = `Bienvenido, ${user?.nombre || user?.email || 'Técnico'}`;

        const description = document.createElement('p');
        description.textContent =
            'Consulta tus tickets asignados y da seguimiento a las solicitudes de soporte.';

        welcome.append(heading, description);

        const refreshBtn = document.createElement('button');
        refreshBtn.type = 'button';
        refreshBtn.id = 'refreshTechnicianDashboardBtn';
        refreshBtn.className = 'btn btn-primary';
        refreshBtn.textContent = 'Actualizar';

        headerRow.append(welcome, refreshBtn);

        const statsGrid = document.createElement('div');
        statsGrid.id = 'technicianStats';
        statsGrid.className = 'kpi-grid';

        const dashboardGrid = document.createElement('div');
        dashboardGrid.className = 'dashboard-grid';

        const recentSection = document.createElement('section');
        recentSection.className = 'dashboard-card';

        const recentTitle = document.createElement('h3');
        recentTitle.className = 'dashboard-section-title';
        recentTitle.textContent = 'Tickets asignados';

        const recentSlot = document.createElement('div');
        recentSlot.id = 'technicianRecent';

        recentSection.append(recentTitle, recentSlot);

        const chartSection = document.createElement('section');
        chartSection.className = 'dashboard-card';

        const chartTitle = document.createElement('h3');
        chartTitle.className = 'dashboard-section-title';
        chartTitle.textContent = 'Estado de mis tickets';

        const chartSlot = document.createElement('div');
        chartSlot.id = 'technicianChart';

        chartSection.append(chartTitle, chartSlot);

        dashboardGrid.append(recentSection, chartSection);

        dashboardContent.append(
            headerRow,
            statsGrid,
            dashboardGrid
        );

        return PageContainer({
            content: [dashboardContent]
        });
    },

    mount(container, params, signal) {
        emitEvent('topbar:title', {
            title: 'Dashboard',
            subtitle: 'Resumen de tus tickets asignados.'
        });

        const statsGrid = qs('#technicianStats', container);
        const recentSlot = qs('#technicianRecent', container);
        const chartSlot = qs('#technicianChart', container);
        const refreshBtn = qs('#refreshTechnicianDashboardBtn', container);

        async function loadDashboard() {
            if (signal?.aborted) return;

            statsGrid.replaceChildren(Loader('Cargando estadísticas...'));
            recentSlot.replaceChildren(Loader('Cargando tickets...'));
            chartSlot.replaceChildren();

            try {
                const pageData = await listarTickets(
                    {
                        page: 0,
                        size: 100,
                        sort: 'fechaCreacion,desc'
                    },
                    signal
                );

                if (signal?.aborted) return;

                const tickets = pageData?.contenido || [];
                const stats = calculateStats(tickets);

                const cards = [
                    {
                        type: 'total',
                        label: 'Total de tickets',
                        value: stats.total
                    },
                    {
                        type: 'asignados',
                        label: 'Asignados',
                        value: stats.ASIGNADA
                    },
                    {
                        type: 'enProceso',
                        label: 'En proceso',
                        value: stats.EN_PROCESO
                    },
                    {
                        type: 'resueltos',
                        label: 'Resueltos',
                        value: stats.RESUELTA
                    }
                ];

                statsGrid.replaceChildren(
                    ...cards.map((card) => StatsCard(card))
                );

                recentSlot.replaceChildren(
                    RecentTickets({ tickets })
                );

                chartSlot.replaceChildren(
                    TicketStatusChart({ stats })
                );

            } catch (error) {
                if (error.name === 'AbortError' || signal?.aborted) return;

                console.error('Error al cargar Dashboard Técnico:', error);

                statsGrid.replaceChildren(
                    EmptyState({
                        title: 'Error al cargar estadísticas',
                        message: 'No fue posible consultar la información.'
                    })
                );

                recentSlot.replaceChildren(
                    EmptyState({
                        title: 'No se pudieron cargar los tickets',
                        message: 'Intenta actualizar la página.'
                    })
                );

                chartSlot.replaceChildren();
            }
        }

        async function handleRefresh() {
            if (signal?.aborted) return;
            refreshBtn.disabled = true;

            try {
                const { changed } = await fetchCurrentUser();
                if (signal?.aborted) return;

                if (changed) {
                    router.reload(true);
                    return;
                }
            } catch {
                if (signal?.aborted) return;
            } finally {
                if (!signal?.aborted) {
                    refreshBtn.disabled = false;
                }
            }

            await loadDashboard();
        }

        refreshBtn.addEventListener('click', handleRefresh, { signal });

        loadDashboard();
    }
};
