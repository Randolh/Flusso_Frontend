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
                const [summaryResult, advancedResult] = await Promise.allSettled([
                    obtenerResumen(queryParams, reqSignal),
                    obtenerReporteAvanzado(queryParams, reqSignal)
                ]);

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

                    resolutionSlot.replaceChildren(
                        ResolutionStatsChart({
                            promedioHorasResolucion: reportData.promedioHorasResolucion,
                            datosSemanales: weeklyData
                        })
                    );

                    technicianSlot.replaceChildren(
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
            signal
        });

        filtersSlot.replaceChildren(filters.element);
        loadAnalytics(filters.getParams());
    }
};
