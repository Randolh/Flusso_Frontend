
import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./ResolutionStatsChart.css', import.meta.url).href);

const DIAS_SEMANA = [
    'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'
];

function formatearTiempo(horas) {
    const minutos = Number(horas) * 60;

    if (minutos < 60) {
        return `${minutos.toFixed(1)} min`;
    }

    return `${Number(horas).toFixed(1)} h`;
}

function crearGrafico(datosSemanales) {
    const chart = document.createElement('div');
    chart.className = 'resolution-week-chart';

    const maxHoras = Math.max(
        ...datosSemanales.map(dia => Number(dia.horas) || 0),
        0
    );

    DIAS_SEMANA.forEach((dia) => {
        const dato = datosSemanales.find(item => item.dia === dia);
        const horas = Number(dato?.horas) || 0;

        const column = document.createElement('div');
        column.className = 'resolution-day';

        const barContainer = document.createElement('div');
        barContainer.className = 'resolution-day-bar-container';

        const bar = document.createElement('div');
        bar.className = 'resolution-day-bar';

        if (maxHoras > 0 && dato) {
            bar.style.height = `${(horas / maxHoras) * 100}%`;
            bar.title = `${dia}: ${formatearTiempo(horas)}`;
        } else {
            bar.classList.add('resolution-day-bar-empty');
        }

        const label = document.createElement('span');
        label.textContent = dia;

        barContainer.appendChild(bar);
        column.append(barContainer, label);
        chart.appendChild(column);
    });

    return chart;
}

export default function ResolutionStatsChart({
    promedioHorasResolucion = 0,
    variacionPorcentual = null,
    datosSemanales = []
} = {}) {
    const container = document.createElement('section');
    container.className = 'resolution-chart';

    const header = document.createElement('div');
    header.className = 'resolution-chart-header';

    const title = document.createElement('h3');
    title.textContent = 'Estadísticas avanzadas';

    const description = document.createElement('p');
    description.textContent = 'Tiempo promedio de resolución';

    header.append(title, description);

    const summary = document.createElement('div');
    summary.className = 'resolution-chart-summary';

    const value = document.createElement('strong');
    const promedio = Number(promedioHorasResolucion) || 0;
    value.textContent = formatearTiempo(promedio);

    summary.appendChild(value);

    if (variacionPorcentual !== null &&
        Number.isFinite(Number(variacionPorcentual))) {

        const variation = document.createElement('span');
        const porcentaje = Number(variacionPorcentual);
        const reduccion = porcentaje < 0;

        variation.className = reduccion
            ? 'resolution-variation resolution-variation-positive'
            : 'resolution-variation resolution-variation-negative';

        variation.textContent =
            `${reduccion ? '▼' : '▲'} ${Math.abs(porcentaje).toFixed(1)}% vs. período anterior`;

        summary.appendChild(variation);
    }

    const chartSection = document.createElement('div');
    chartSection.className = 'resolution-chart-body';

    if (datosSemanales.length > 0) {
        chartSection.appendChild(crearGrafico(datosSemanales));
    } else {
        const empty = document.createElement('p');
        empty.className = 'resolution-chart-empty';
        empty.textContent =
            'Las estadísticas semanales estarán disponibles cuando el backend proporcione esos datos.';
        chartSection.appendChild(empty);
    }

    container.append(header, summary, chartSection);

    return container;
}
