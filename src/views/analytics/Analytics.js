import { qs, loadStyle } from '../../core/dom.js';
import { emitEvent } from '../../core/events.js';

import PageContainer from '../../components/containers/PageContainer.js';
import { EmptyState, Loader } from '../../components/ui/StateViews.js';
import StatsCard from '../../components/dashboard/StatsCard.js';
import TicketStatusChart from '../../components/dashboard/TicketStatusChart.js';
import ResolutionStatsChart from '../../components/dashboard/ResolutionStatsChart.js';
import TechnicianPerformance from '../../components/dashboard/TechnicianPerformance.js';
import { adaptSummary } from '../../components/dashboard/DashboardPeriodFilter.js';
import AnalyticsFilters from '../../components/analytics/AnalyticsFilters.js';
import AnalyticsInsights from '../../components/analytics/AnalyticsInsights.js';
import TechnicianChart from '../../components/analytics/TechnicianChart.js';

import {
    obtenerResumen,
    obtenerReporteAvanzado
} from '../../services/reportService.js';

loadStyle(new URL('./Analytics.css', import.meta.url).href);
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

function createKpiGrid(summary) {
    const grid = document.createElement('div');
    grid.className = 'kpi-grid';

    KPI_CONFIG.forEach(({ type, label, status }) => {
        grid.appendChild(
            StatsCard({
                type,
                label,
                value: status ? summary[status] : summary.total
            })
        );
    });

    return grid;
}

function createSection(titleText, slotId, className = '', periodNote = '') {
    const section = document.createElement('section');
    section.className = `analytics-section ${className}`.trim();

    const header = document.createElement('div');
    header.className = 'analytics-section-header';

    const heading = document.createElement('h2');
    heading.className = 'analytics-section-title';
    heading.textContent = titleText;
    header.appendChild(heading);

    if (periodNote) {
        const note = document.createElement('span');
        note.className = 'analytics-section-note';
        note.textContent = periodNote;
        header.appendChild(note);
    }

    const slot = document.createElement('div');
    slot.id = slotId;
    slot.appendChild(Loader('Cargando...'));

    section.append(header, slot);
    return section;
}

function formatIsoDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function getPreviousPeriodParams(queryParams = {}) {
    if (queryParams.all || !queryParams.from || !queryParams.to) {
        return null;
    }

    const [fy, fm, fd] = queryParams.from.split('-').map(Number);
    const [ty, tm, td] = queryParams.to.split('-').map(Number);
    const fromDate = new Date(fy, fm - 1, fd);
    const toDate = new Date(ty, tm - 1, td);

    if (Number.isNaN(fromDate.getTime()) || Number.isNaN(toDate.getTime()) || fromDate > toDate) {
        return null;
    }

    const spanDays = Math.round((toDate - fromDate) / 86400000) + 1;
    const prevTo = new Date(fromDate);
    prevTo.setDate(prevTo.getDate() - 1);

    const prevFrom = new Date(prevTo);
    prevFrom.setDate(prevFrom.getDate() - (spanDays - 1));

    return {
        from: formatIsoDate(prevFrom),
        to: formatIsoDate(prevTo)
    };
}

function escapeCsv(value) {
    const str = String(value ?? '');
    if (/[",\n]/.test(str)) {
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
}

function downloadAnalyticsCsv({ summary, report, rangeText }) {
    const rows = [
        ['Reporte', 'Estadísticas avanzadas'],
        ['Período', rangeText],
        [],
        ['Resumen de tickets', 'Cantidad'],
        ['Total', summary?.total ?? 0],
        ['Abiertos', summary?.ABIERTA ?? 0],
        ['Asignados', summary?.ASIGNADA ?? 0],
        ['En proceso', summary?.EN_PROCESO ?? 0],
        ['Resueltos', summary?.RESUELTA ?? 0],
        ['Cerrados', summary?.CERRADA ?? 0],
        ['Promedio global de resolución (h)', report?.promedioHorasResolucion ?? 0],
        [],
        ['Técnico', 'Asignados', 'Resueltos', 'Promedio resolución (h)']
    ];

    (report?.ticketsPorTecnico || []).forEach((tech) => {
        rows.push([
            tech.nombreTecnico || `Técnico ${tech.tecnicoId}`,
            tech.cantidadAsignados ?? 0,
            tech.cantidadResueltos ?? 0,
            tech.promedioHorasResolucion ?? 0
        ]);
    });

    const csvContent = '\uFEFF' + rows.map((row) => row.map(escapeCsv).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `reporte-estadisticas-${formatIsoDate(new Date())}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

function renderSectionError(slot, message) {
    slot.replaceChildren(
        EmptyState({
            title: 'No se pudieron cargar los datos',
            message
        })
    );
}

export default {
    render() {
        const wrapper = document.createElement('div');
        wrapper.className = 'analytics-page';

        const filtersSlot = document.createElement('div');
        filtersSlot.id = 'analyticsFiltersSlot';

        const insightsSection = createSection('Indicadores de eficiencia', 'analyticsInsightsSlot', 'analytics-insights-section');
        const kpiSection = createSection('Resumen de tickets', 'analyticsKpiSlot', 'analytics-kpi-section');
        const statusSection = createSection('Distribución por estado', 'analyticsStatusSlot', 'analytics-status-section');
        const resolutionSection = createSection(
            'Tiempos de resolución',
            'analyticsResolutionSlot',
            'analytics-resolution-section',
            'Promedio del rango · Gráfica de esta semana'
        );
        const technicianSection = createSection(
            'Rendimiento por técnico',
            'analyticsTechnicianSlot',
            'analytics-technician-section'
        );

        const chartsGrid = document.createElement('div');
        chartsGrid.className = 'analytics-charts-grid';
        chartsGrid.append(statusSection, resolutionSection);

        wrapper.append(
            filtersSlot,
            insightsSection,
            kpiSection,
            chartsGrid,
            technicianSection
        );

        return PageContainer({
            content: [wrapper]
        });
    },

    mount(container, params, signal) {
        emitEvent('topbar:title', {
            title: 'Estadísticas avanzadas',
            subtitle: 'Análisis por rango de fechas e histórico completo del sistema.'
        });

        const filtersSlot = qs('#analyticsFiltersSlot', container);
        const insightsSlot = qs('#analyticsInsightsSlot', container);
        const kpiSlot = qs('#analyticsKpiSlot', container);
        const statusSlot = qs('#analyticsStatusSlot', container);
        const resolutionSlot = qs('#analyticsResolutionSlot', container);
        const technicianSlot = qs('#analyticsTechnicianSlot', container);

        if (!filtersSlot || !insightsSlot || !kpiSlot || !statusSlot || !resolutionSlot || !technicianSlot) {
            return;
        }

        let activeController = null;
        let latestExportState = {
            summary: null,
            report: null,
            rangeText: 'Mes actual'
        };

        const loadAnalytics = async (queryParams) => {
            if (signal?.aborted) return;

            if (activeController) {
                activeController.abort();
            }
            activeController = new AbortController();

            const onParentAbort = () => activeController?.abort();
            signal?.addEventListener('abort', onParentAbort, { once: true });

            const reqSignal = activeController.signal;
            filters.setLoading(true);

            insightsSlot.replaceChildren(Loader('Calculando indicadores...'));
            kpiSlot.replaceChildren(Loader('Consultando resumen...'));
            statusSlot.replaceChildren(Loader('Consultando distribución...'));
            resolutionSlot.replaceChildren(Loader('Consultando tiempos...'));
            technicianSlot.replaceChildren(Loader('Consultando técnicos...'));

            try {
                const prevParams = getPreviousPeriodParams(queryParams);
                const requests = [
                    obtenerResumen(queryParams, reqSignal),
                    obtenerReporteAvanzado(queryParams, reqSignal)
                ];

                if (prevParams) {
                    requests.push(obtenerReporteAvanzado(prevParams, reqSignal));
                }

                const [summaryResult, advancedResult, prevAdvancedResult] =
                    await Promise.allSettled(requests);

                if (reqSignal.aborted || signal?.aborted) return;

                let summaryData = null;
                let reportData = null;

                if (summaryResult.status === 'fulfilled') {
                    const rawSummary = summaryResult.value;
                    summaryData = adaptSummary(rawSummary);
                    filters.setRangeInfo(rawSummary.fechaInicio, rawSummary.fechaFin);

                    kpiSlot.replaceChildren(createKpiGrid(summaryData));
                    statusSlot.replaceChildren(TicketStatusChart({ stats: summaryData }));
                } else {
                    const msg = summaryResult.reason?.message || 'No fue posible consultar el resumen.';
                    renderSectionError(kpiSlot, msg);
                    renderSectionError(statusSlot, msg);
                }

                if (advancedResult.status === 'fulfilled') {
                    reportData = advancedResult.value;
                    if (summaryResult.status !== 'fulfilled') {
                        filters.setRangeInfo(reportData.fechaInicio, reportData.fechaFin);
                    }

                    const weeklyData = Array.isArray(reportData.resolucionSemanal)
                        ? reportData.resolucionSemanal
                        : [];

                    let variacionPorcentual = null;
                    if (prevAdvancedResult?.status === 'fulfilled') {
                        const prevAvg = Number(prevAdvancedResult.value?.promedioHorasResolucion) || 0;
                        const currAvg = Number(reportData.promedioHorasResolucion) || 0;
                        if (prevAvg > 0) {
                            variacionPorcentual = ((currAvg - prevAvg) / prevAvg) * 100;
                        }
                    }

                    resolutionSlot.replaceChildren(
                        ResolutionStatsChart({
                            promedioHorasResolucion: reportData.promedioHorasResolucion,
                            variacionPorcentual,
                            datosSemanales: weeklyData
                        })
                    );

                    technicianSlot.replaceChildren(
                        TechnicianChart({
                            ticketsPorTecnico: reportData.ticketsPorTecnico
                        }),
                        TechnicianPerformance({
                            ticketsPorTecnico: reportData.ticketsPorTecnico
                        })
                    );
                } else {
                    const msg = advancedResult.reason?.message || 'No fue posible consultar el reporte avanzado.';
                    renderSectionError(resolutionSlot, msg);
                    renderSectionError(technicianSlot, msg);
                }

                if (summaryData || reportData) {
                    const start = summaryResult.status === 'fulfilled'
                        ? summaryResult.value.fechaInicio
                        : reportData?.fechaInicio;
                    const end = summaryResult.status === 'fulfilled'
                        ? summaryResult.value.fechaFin
                        : reportData?.fechaFin;

                    latestExportState = {
                        summary: summaryData,
                        report: reportData,
                        rangeText: !start && !end ? 'Histórico completo' : `${start || '—'} a ${end || '—'}`
                    };

                    insightsSlot.replaceChildren(
                        AnalyticsInsights({
                            summary: summaryData || {},
                            report: reportData || {}
                        })
                    );
                } else {
                    renderSectionError(insightsSlot, 'No fue posible calcular los indicadores.');
                }
            } finally {
                signal?.removeEventListener('abort', onParentAbort);
                if (!reqSignal.aborted && !signal?.aborted) {
                    filters.setLoading(false);
                }
            }
        };

        const filters = AnalyticsFilters({
            initialPreset: 'month',
            onApply: loadAnalytics,
            onRefresh: loadAnalytics,
            onExportCsv: () => {
                if (!latestExportState.summary && !latestExportState.report) {
                    emitEvent('toast:show', {
                        message: 'No hay datos cargados para exportar.',
                        type: 'warning'
                    });
                    return;
                }
                downloadAnalyticsCsv(latestExportState);
                emitEvent('toast:show', {
                    message: 'Reporte CSV descargado.',
                    type: 'success'
                });
            },
            onPrint: () => window.print(),
            signal
        });

        filtersSlot.replaceChildren(filters.element);
        loadAnalytics(filters.getParams());
    }
};
