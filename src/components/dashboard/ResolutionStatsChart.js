
import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./ResolutionStatsChart.css', import.meta.url).href);

export default function ResolutionStatsChart({
    promedioHorasResolucion = 0
} = {}) {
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

    const icon = document.createElement('div');
    icon.className = 'resolution-chart-icon';
    icon.textContent = '◷';

    const summaryContent = document.createElement('div');
    summaryContent.className = 'resolution-chart-summary-content';

    const label = document.createElement('span');
    label.textContent = 'Tiempo promedio';

    const value = document.createElement('strong');
    value.textContent =
        `${Number(promedioHorasResolucion).toFixed(1)} horas`;

    summaryContent.append(label, value);
    summary.append(icon, summaryContent);

    container.append(header, summary);

    return container;
}
