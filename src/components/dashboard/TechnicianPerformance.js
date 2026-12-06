
import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./TechnicianPerformance.css', import.meta.url).href);

// Convierte horas a minutos cuando el promedio es inferior a una hora.
function formatearTiempo(horas) {
    const valor = Number(horas) || 0;
    const minutos = valor * 60;

    if (minutos < 60) {
        return `${minutos.toFixed(1)} min`;
    }

    return `${valor.toFixed(1)} h`;
}

function crearCelda(texto, className = '') {
    const cell = document.createElement('td');
    cell.textContent = texto;
    if (className) cell.className = className;
    return cell;
}

export default function TechnicianPerformance({
    ticketsPorTecnico = []
} = {}) {
    const container = document.createElement('section');
    container.className = 'technician-performance';

    const header = document.createElement('div');
    header.className = 'technician-performance-header';

    const title = document.createElement('h3');
    title.textContent = 'Rendimiento de técnicos';

    const subtitle = document.createElement('p');
    subtitle.textContent = 'Resumen de tickets atendidos por cada técnico';

    header.append(title, subtitle);

    const tableWrapper = document.createElement('div');
    tableWrapper.className = 'technician-table-wrapper';

    const table = document.createElement('table');
    table.className = 'technician-table';

    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');

    [
        'Técnico',
        'Tickets asignados',
        'Tickets resueltos',
        'Tiempo promedio'
    ].forEach((label) => {
        const th = document.createElement('th');
        th.scope = 'col';
        th.textContent = label;
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);

    const tbody = document.createElement('tbody');

    if (!ticketsPorTecnico.length) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');

        cell.colSpan = 4;
        cell.className = 'technician-empty';
        cell.textContent = 'No hay estadísticas de técnicos disponibles.';

        row.appendChild(cell);
        tbody.appendChild(row);
    } else {
        ticketsPorTecnico.forEach((tecnico) => {
            const row = document.createElement('tr');

            const nameCell = crearCelda(
                tecnico.nombreTecnico || `Técnico ${tecnico.tecnicoId}`,
                'technician-name'
            );

            const assignedCell = crearCelda(
                String(tecnico.cantidadAsignados)
            );

            const resolvedCell = crearCelda(
                String(tecnico.cantidadResueltos)
            );

            const averageCell = crearCelda(
                formatearTiempo(tecnico.promedioHorasResolucion)
            );

            row.append(
                nameCell,
                assignedCell,
                resolvedCell,
                averageCell
            );

            tbody.appendChild(row);
        });
    }

    table.append(thead, tbody);
    tableWrapper.appendChild(table);

    container.append(header, tableWrapper);

    return container;
}
