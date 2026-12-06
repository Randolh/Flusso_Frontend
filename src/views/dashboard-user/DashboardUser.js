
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

loadStyle(new URL('./DashboardUser.css', import.meta.url).href);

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
        dashboardContent.id = 'dashboardContent';
        dashboardContent.className = 'dashboard-page';
        const headerRow = document.createElement('div');
        headerRow.className = 'dashboard-header';

        const welcome = document.createElement('div');
        welcome.className = 'dashboard-welcome';

        const heading = document.createElement('h2');
        heading.textContent = `Bienvenido, ${user?.nombre || user?.email || 'Usuario'}`;

        const description = document.createElement('p');
        description.textContent =
            'Aquí puedes consultar el estado de tus solicitudes de soporte.';

        welcome.append(heading, description);

        const refreshBtn = document.createElement('button');
        refreshBtn.type = 'button';
        refreshBtn.id = 'refreshDashboardBtn';
        refreshBtn.className = 'btn btn-primary';
        refreshBtn.textContent = 'Actualizar';

        headerRow.append(welcome, refreshBtn);

        const statsGrid = document.createElement('div');
        statsGrid.id = 'dashboardStats';
        statsGrid.className = 'kpi-grid';

        const dashboardGrid = document.createElement('div');
        dashboardGrid.className = 'dashboard-grid';

        const recentSection = document.createElement('section');
        recentSection.className = 'dashboard-card';

        const recentTitle = document.createElement('h3');
        recentTitle.className = 'dashboard-section-title';
        recentTitle.textContent = 'Tickets recientes';

        const recentSlot = document.createElement('div');
        recentSlot.id = 'dashboardRecent';

        recentSection.append(recentTitle, recentSlot);

        const chartSection = document.createElement('section');
        chartSection.className = 'dashboard-card';

        const chartTitle = document.createElement('h3');
        chartTitle.className = 'dashboard-section-title';
        chartTitle.textContent = 'Tickets por estado';

        const chartSlot = document.createElement('div');
        chartSlot.id = 'dashboardChart';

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
            subtitle: 'Resumen de tus solicitudes de soporte.'
        });

        const statsGrid = qs('#dashboardStats', container);
        const recentSlot = qs('#dashboardRecent', container);
        const chartSlot = qs('#dashboardChart', container);
        const refreshBtn = qs('#refreshDashboardBtn', container);

        async function loadDashboard() {
            if (signal?.aborted) return;

            statsGrid.replaceChildren(
                Loader('Cargando estadísticas...')
            );

            recentSlot.replaceChildren(
                Loader('Cargando tickets...')
            );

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
                        type: 'abiertos',
                        label: 'Abiertos',
                        value: stats.ABIERTA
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
                    },
                    {
                        type: 'cerrados',
                        label: 'Cerrados',
                        value: stats.CERRADA
                    }
                ];

                statsGrid.replaceChildren(
                    ...cards.map((card) => StatsCard(card))
                );

                recentSlot.replaceChildren(
                    RecentTickets({ tickets })
                );

                // Gráfico por estado
                chartSlot.replaceChildren(
                    TicketStatusChart({ stats })
                );

            } catch (error) {
                if (error.name === 'AbortError' || signal?.aborted) {
                    return;
                }

                console.error('Error al cargar Dashboard:', error);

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

        // Eventos
        refreshBtn.addEventListener(
            'click',
            handleRefresh,
            { signal }
        );

        // Carga inicial
        loadDashboard();
    }
};
