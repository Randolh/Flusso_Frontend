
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

import { listarTickets } from '../../services/ticketService.js';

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

const DIAS_SEMANA = [
    'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'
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

// Obtiene los tickets de la respuesta paginada.
function obtenerLista(response) {
    if (Array.isArray(response)) return response;
    if (Array.isArray(response?.contenido)) return response.contenido;
    if (Array.isArray(response?.data)) return response.data;
    return [];
}

// Formatea una fecha como YYYY-MM-DD usando la fecha local.
function obtenerClaveFecha(fecha) {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');

    return `${anio}-${mes}-${dia}`;
}

// Calcula el promedio de resolución de cada día de la semana actual.
function calcularDatosSemanales(tickets) {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    // Obtener el lunes de la semana actual.
    const lunes = new Date(hoy);
    const diaSemana = lunes.getDay();
    const diferencia = diaSemana === 0 ? -6 : 1 - diaSemana;
    lunes.setDate(lunes.getDate() + diferencia);

    const dias = DIAS_SEMANA.map((dia, index) => {
        const fecha = new Date(lunes);
        fecha.setDate(lunes.getDate() + index);

        return {
            dia,
            fecha: obtenerClaveFecha(fecha),
            totalHoras: 0,
            cantidad: 0
        };
    });

    tickets.forEach((ticket) => {
        if (
            ticket.estado !== 'RESUELTA' &&
            ticket.estado !== 'CERRADA'
        ) {
            return;
        }

        if (!ticket.fechaCreacion || !ticket.fechaResolucion) {
            return;
        }

        const creacion = new Date(ticket.fechaCreacion);
        const resolucion = new Date(ticket.fechaResolucion);

        if (
            Number.isNaN(creacion.getTime()) ||
            Number.isNaN(resolucion.getTime()) ||
            resolucion < creacion
        ) {
            return;
        }

        const claveFecha = obtenerClaveFecha(resolucion);
        const dia = dias.find(item => item.fecha === claveFecha);

        if (!dia) return;

        const horas =
            (resolucion.getTime() - creacion.getTime()) / 3600000;

        dia.totalHoras += horas;
        dia.cantidad++;
    });

    return dias.map(({ dia, totalHoras, cantidad }) => ({
        dia,
        horas: cantidad > 0 ? totalHoras / cantidad : 0
    }));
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
            obtenerReporteAvanzado({}, signal),
            listarTickets({
                page: 0,
                size: 100,
                sort: 'fechaCreacion,desc'
            }, signal)
        ]);

        if (signal.aborted) return;

        const [summaryResult, advancedResult, ticketsResult] = results;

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

            const tickets = ticketsResult.status === 'fulfilled'
                ? obtenerLista(ticketsResult.value)
                : [];

            const datosSemanales = calcularDatosSemanales(tickets);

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
