import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./AnalyticsInsights.css', import.meta.url).href);

function formatHours(hours) {
    const val = Number(hours) || 0;
    const mins = val * 60;
    if (mins > 0 && mins < 60) {
        return `${mins.toFixed(1)} min`;
    }
    return `${val.toFixed(1)} h`;
}

function getTopTechnician(ticketsPorTecnico = []) {
    const withResolved = ticketsPorTecnico.filter((t) => Number(t.cantidadResueltos) > 0);
    if (withResolved.length === 0) return null;

    return [...withResolved].sort((a, b) => {
        if (b.cantidadResueltos !== a.cantidadResueltos) {
            return b.cantidadResueltos - a.cantidadResueltos;
        }
        return (Number(a.promedioHorasResolucion) || 0) - (Number(b.promedioHorasResolucion) || 0);
    })[0];
}

function createInsightCard({ label, value, detail }) {
    const card = document.createElement('article');
    card.className = 'analytics-insight-card';

    const labelEl = document.createElement('span');
    labelEl.className = 'analytics-insight-label';
    labelEl.textContent = label;

    const valueEl = document.createElement('strong');
    valueEl.className = 'analytics-insight-value';
    valueEl.textContent = value;

    const detailEl = document.createElement('p');
    detailEl.className = 'analytics-insight-detail';
    detailEl.textContent = detail;

    card.append(labelEl, valueEl, detailEl);
    return card;
}

export default function AnalyticsInsights({ summary = {}, report = {} } = {}) {
    const grid = document.createElement('div');
    grid.className = 'analytics-insights-grid';

    const total = Number(summary.total) || 0;
    const resolved = (Number(summary.RESUELTA) || 0) + (Number(summary.CERRADA) || 0);
    const activePending =
        (Number(summary.ABIERTA) || 0) +
        (Number(summary.ASIGNADA) || 0) +
        (Number(summary.EN_PROCESO) || 0);
    const unassigned = Number(summary.ABIERTA) || 0;

    const resolutionRate = total > 0 ? ((resolved / total) * 100).toFixed(1) : '0.0';
    const topTech = getTopTechnician(report.ticketsPorTecnico || []);

    grid.append(
        createInsightCard({
            label: 'Tasa de resolución',
            value: `${resolutionRate}%`,
            detail: `${resolved} de ${total} tickets resueltos o cerrados`
        }),
        createInsightCard({
            label: 'Pendientes activos',
            value: String(activePending),
            detail: `${unassigned} sin técnico asignado`
        }),
        createInsightCard({
            label: 'Técnico destacado',
            value: topTech ? topTech.nombreTecnico || `Técnico ${topTech.tecnicoId}` : 'Sin datos',
            detail: topTech
                ? `${topTech.cantidadResueltos} resueltos · ${formatHours(topTech.promedioHorasResolucion)} prom.`
                : 'Aún no hay tickets resueltos en el rango'
        })
    );

    return grid;
}
