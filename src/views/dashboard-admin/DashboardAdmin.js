
import { getCurrentUser } from '../../core/auth.js';
import { emitEvent } from '../../core/events.js';
import { loadStyle } from '../../core/dom.js';

import PageContainer from '../../components/containers/PageContainer.js';
import { EmptyState, Loader } from '../../components/ui/StateViews.js';

import StatsCard from '../../components/dashboard/StatsCard.js';
import TicketStatusChart from '../../components/dashboard/TicketStatusChart.js';
import ResolutionStatsChart from '../../components/dashboard/ResolutionStatsChart.js';
import TechnicianPerformance from '../../components/dashboard/TechnicianPerformance.js';

import {
    obtenerResumen,
    obtenerReporteAvanzado
} from '../../services/reportService.js';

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

function adaptarResumen(response) {
    return {
        total: response.totalTickets,
        ABIERTA: response.ticketsAbiertos,
        ASIGNADA: response.ticketsAsignados,
        EN_PROCESO: response.ticketsEnProceso,
        RESUELTA: response.ticketsResueltos,
        CERRADA: response.ticketsCerrados
    };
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

function crearSeccion(titulo, contenido, className = '', periodo = '') {
    const section = document.createElement('section');
    section.className = `admin-section ${className}`.trim();

    const header = document.createElement('div');
    header.className = 'admin-section-header';

    const heading = document.createElement('h2');
    heading.className = 'admin-section-title';
    heading.textContent = titulo;
    header.appendChild(heading);

    if (periodo) {
        const periodLabel = document.createElement('span');
        periodLabel.className = 'admin-section-period';
        periodLabel.textContent = periodo;
        header.appendChild(periodLabel);
    }

    section.append(header, contenido);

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
            crearSeccion('Resumen general', kpiContent, 'admin-kpi-section', 'Mes actual'),
            crearSeccion('Distribución de tickets', statusContent, 'admin-status-section', 'Mes actual'),
            crearSeccion('Estadísticas de resolución', resolutionContent, 'admin-resolution-section', 'Mes actual · Gráfica de esta semana'),
            crearSeccion('Rendimiento del equipo', technicianContent, 'admin-technician-section', 'Mes actual')
        ];

        return PageContainer({
            content
        });
    },

    async mount(container, params, signal) {
        emitEvent('topbar:title', {
            title: 'Dashboard administrativo',
            subtitle: 'Resumen general de soporte, métricas y rendimiento.'
        });

        const kpiContent = container.querySelector('#adminKpiContent');
        const statusContent = container.querySelector('#adminStatusContent');
        const resolutionContent = container.querySelector('#adminResolutionContent');
        const technicianContent = container.querySelector('#adminTechnicianContent');

        if (!kpiContent || !statusContent || !resolutionContent || !technicianContent) {
            return;
        }

        const results = await Promise.allSettled([
            obtenerResumen({}, signal),
            obtenerReporteAvanzado({}, signal)
        ]);

        if (signal.aborted) return;

        const [summaryResult, advancedResult] = results;

        // Procesar indicadores generales.
        if (summaryResult.status === 'fulfilled') {
            const resumen = adaptarResumen(summaryResult.value);

            kpiContent.replaceChildren(crearKpis(resumen));

            statusContent.replaceChildren(
                TicketStatusChart({ stats: resumen })
            );
        } else {
            const message = summaryResult.reason?.message ||
                'No fue posible consultar los indicadores generales.';

            mostrarError(kpiContent, message);
            mostrarError(statusContent, message);
        }

        // Procesar estadísticas avanzadas.
        if (advancedResult.status === 'fulfilled') {
            const reporte = advancedResult.value;
            const datosSemanales = Array.isArray(reporte.resolucionSemanal)
                ? reporte.resolucionSemanal
                : [];

            resolutionContent.replaceChildren(
                ResolutionStatsChart({
                    promedioHorasResolucion: reporte.promedioHorasResolucion,
                    datosSemanales
                })
            );

            technicianContent.replaceChildren(
                TechnicianPerformance({
                    ticketsPorTecnico: reporte.ticketsPorTecnico
                })
            );
        } else {
            const message = advancedResult.reason?.message ||
                'No fue posible consultar las estadísticas avanzadas.';

            mostrarError(resolutionContent, message);
            mostrarError(technicianContent, message);
        }
    }
};
