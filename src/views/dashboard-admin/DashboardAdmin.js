
import { getCurrentUser } from '../../core/auth.js';
import { emitEvent } from '../../core/events.js';
import { loadStyle } from '../../core/dom.js';

import PageContainer from '../../components/containers/PageContainer.js';
import { EmptyState, Loader } from '../../components/ui/StateViews.js';

import StatsCard from '../../components/dashboard/StatsCard.js';
import TicketStatusChart from '../../components/dashboard/TicketStatusChart.js';
import ResolutionStatsChart from '../../components/dashboard/ResolutionStatsChart.js';
import TechnicianPerformance from '../../components/dashboard/TechnicianPerformance.js';

import { listarTickets } from '../../services/ticketService.js';
import { listarTecnicos } from '../../services/userService.js';

loadStyle(new URL('./DashboardAdmin.css', import.meta.url).href);
loadStyle(new URL('../../components/dashboard/StatsCard.css', import.meta.url).href);
loadStyle(new URL('../../components/dashboard/TicketStatusChart.css', import.meta.url).href);

const KPI_CONFIG = [
    { type: 'total', label: 'Total de tickets' },
    { type: 'abiertos', label: 'Abiertos', status: 'ABIERTA' },
    { type: 'asignados', label: 'Asignados', status: 'ASIGNADA' },
    { type: 'enProceso', label: 'En proceso', status: 'EN_PROCESO' },
    { type: 'resueltos', label: 'Resueltos', status: 'RESUELTA' },
    { type: 'cerrados', label: 'Cerrados', status: 'CERRADA' }
];

function obtenerLista(response) {
    if (Array.isArray(response)) return response;
    if (Array.isArray(response?.content)) return response.content;
    if (Array.isArray(response?.data)) return response.data;

    return [];
}

function calcularResumen(tickets) {
    const resumen = {
        total: tickets.length,
        ABIERTA: 0,
        ASIGNADA: 0,
        EN_PROCESO: 0,
        RESUELTA: 0,
        CERRADA: 0
    };

    tickets.forEach((ticket) => {
        if (Object.hasOwn(resumen, ticket.estado) && ticket.estado !== 'total') {
            resumen[ticket.estado]++;
        }
    });

    return resumen;
}

function crearBienvenida(user) {
    const welcome = document.createElement('section');
    welcome.className = 'admin-welcome';

    const heading = document.createElement('h2');
    heading.textContent = `Bienvenido, ${user?.nombre || 'Administrador'}`;

    const description = document.createElement('p');
    description.textContent =
        'Consulta el estado general de los tickets y el rendimiento del equipo.';

    welcome.append(heading, description);

    return welcome;
}

function crearKpis(resumen) {
    const grid = document.createElement('div');
    grid.className = 'kpi-grid';

    KPI_CONFIG.forEach(({ type, label, status }) => {
        grid.appendChild(
            StatsCard({
                type,
                label,
                value: status ? resumen[status] : resumen.total
            })
        );
    });

    return grid;
}

function crearSeccion(titulo, contenido, className = '') {
    const section = document.createElement('section');
    section.className = `admin-section ${className}`.trim();

    const heading = document.createElement('h2');
    heading.className = 'admin-section-title';
    heading.textContent = titulo;

    section.append(heading, contenido);

    return section;
}

function mostrarError(element, mensaje) {
    element.replaceChildren(
        EmptyState({
            title: 'No se pudieron cargar los datos',
            message: mensaje
        })
    );
}

export default {
    render() {
        const user = getCurrentUser();

        const kpiContent = document.createElement('div');
        kpiContent.id = 'adminKpiContent';
        kpiContent.appendChild(Loader('Consultando indicadores...'));

        const statusContent = document.createElement('div');
        statusContent.id = 'adminStatusContent';
        statusContent.appendChild(Loader('Consultando estados...'));

        const resolutionContent = document.createElement('div');
        resolutionContent.id = 'adminResolutionContent';
        resolutionContent.appendChild(Loader('Calculando tiempos...'));

        const technicianContent = document.createElement('div');
        technicianContent.id = 'adminTechnicianContent';
        technicianContent.appendChild(Loader('Consultando técnicos...'));

        const content = [
            crearBienvenida(user),
            crearSeccion('Resumen general', kpiContent, 'admin-kpi-section'),
            crearSeccion('Distribución de tickets', statusContent, 'admin-status-section'),
            crearSeccion('Estadísticas de resolución', resolutionContent, 'admin-resolution-section'),
            crearSeccion('Rendimiento del equipo', technicianContent, 'admin-technician-section')
        ];

        return PageContainer({
            title: 'Dashboard administrativo',
            content
        });
    },

    async mount(container, params, signal) {
        emitEvent('topbar:title', {
            title: 'Dashboard administrativo'
        });

        const kpiContent = container.querySelector('#adminKpiContent');
        const statusContent = container.querySelector('#adminStatusContent');
        const resolutionContent = container.querySelector('#adminResolutionContent');
        const technicianContent = container.querySelector('#adminTechnicianContent');

        if (!kpiContent || !statusContent || !resolutionContent || !technicianContent) {
            return;
        }

        const results = await Promise.allSettled([
            listarTickets({
                page: 0,
                size: 100,
                sort: 'fechaCreacion,desc'
            }, signal),

            listarTecnicos(signal)
        ]);

        if (signal.aborted) return;

        const [ticketsResult, techniciansResult] = results;

        // Procesar tickets
        if (ticketsResult.status === 'fulfilled') {
            const tickets = obtenerLista(ticketsResult.value);
            const resumen = calcularResumen(tickets);

            kpiContent.replaceChildren(crearKpis(resumen));

            statusContent.replaceChildren(
                TicketStatusChart({ stats: resumen })
            );

            resolutionContent.replaceChildren(
                ResolutionStatsChart({ tickets })
            );

            // Guardamos los tickets para utilizarlos con los técnicos.
            technicianContent.dataset.ticketsLoaded = 'true';
            technicianContent._tickets = tickets;

        } else {
            const message = ticketsResult.reason?.message ||
                'No fue posible consultar los tickets.';

            mostrarError(kpiContent, message);
            mostrarError(statusContent, message);
            mostrarError(resolutionContent, message);
        }

        // Procesar técnicos
        if (techniciansResult.status === 'fulfilled') {
            const technicians = obtenerLista(techniciansResult.value);
            const tickets = technicianContent._tickets || [];

            technicianContent.replaceChildren(
                TechnicianPerformance({
                    technicians,
                    tickets
                })
            );

        } else {
            mostrarError(
                technicianContent,
                techniciansResult.reason?.message ||
                'No fue posible consultar los técnicos.'
            );
        }
    }
};
