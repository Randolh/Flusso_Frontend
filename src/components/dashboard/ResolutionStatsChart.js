import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./ResolutionStatsChart.css', import.meta.url).href);


export default function ResolutionStatsChart({ tickets = [] } = {}) {
    const container = document.createElement('section');
    container.className = 'resolution-chart';

    const header = document.createElement('div');
    header.className = 'resolution-chart-header';

    const title = document.createElement('h3');
    title.textContent = 'Tiempo promedio de resolución';

    const description = document.createElement('p');
    description.textContent =
        'Promedio del tiempo que toma resolver los tickets.';

    header.append(title, description);

    const summary = document.createElement('div');
    summary.className = 'resolution-chart-summary';

    const label = document.createElement('span');
    label.textContent = 'Tiempo promedio';

    const validDurations = tickets
        .filter((ticket) => ticket.fechaCreacion && ticket.fechaResolucion)
        .map((ticket) => {
            const created = new Date(ticket.fechaCreacion).getTime();
            const resolved = new Date(ticket.fechaResolucion).getTime();

            return resolved >= created &&
                Number.isFinite(created) &&
                Number.isFinite(resolved)
                ? (resolved - created) / 3600000
                : null;
        })
        .filter((hours) => hours !== null);

    if (validDurations.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'resolution-chart-empty';
        empty.textContent = 'No hay tickets resueltos con fechas disponibles.';

        container.append(header, empty);
        return container;
    }

    const average =
        validDurations.reduce((total, hours) => total + hours, 0) /
        validDurations.length;

    const value = document.createElement('strong');
    value.textContent = `${average.toFixed(1)} horas`;

    summary.append(label, value);
    container.append(header, summary);

    return container;
}
