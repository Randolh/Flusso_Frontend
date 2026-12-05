
import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./TechnicianPerformance.css', import.meta.url).href);

function crearCelda(texto, className = '') {
    const cell = document.createElement('td');
    cell.textContent = texto;
    if (className) cell.className = className;
    return cell;
}

function calcularTiempoPromedio(tickets) {
    const durations = tickets
        .filter((ticket) => ticket.fechaCreacion && ticket.fechaResolucion)
        .map((ticket) => {
            const created = new Date(ticket.fechaCreacion);
            const resolved = new Date(ticket.fechaResolucion);

            if (
                Number.isNaN(created.getTime()) ||
                Number.isNaN(resolved.getTime()) ||
                resolved < created
            ) {
                return null;
            }

            return (resolved.getTime() - created.getTime()) / 3600000;
        })
        .filter((duration) => duration !== null);

    if (!durations.length) return 'Sin datos';

    const average =
        durations.reduce((sum, duration) => sum + duration, 0) /
        durations.length;

    return `${average.toFixed(1)} h`;
}

function obtenerEstadisticas(tecnico, tickets) {
    const ticketsTecnico = tickets.filter(
        (ticket) => ticket.tecnicoAsignadoId === tecnico.id
    );

    const resueltos = ticketsTecnico.filter(
        (ticket) =>
            ticket.estado === 'RESUELTA' ||
            ticket.estado === 'CERRADA'
    );

    return {
        asignados: ticketsTecnico.length,
        resueltos: resueltos.length,
        tiempoPromedio: calcularTiempoPromedio(resueltos)
    };
}

export default function TechnicianPerformance({
    technicians = [],
    tickets = []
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

    if (!technicians.length) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');

        cell.colSpan = 4;
        cell.className = 'technician-empty';
        cell.textContent = 'No hay técnicos disponibles.';

        row.appendChild(cell);
        tbody.appendChild(row);
    } else {
        technicians.forEach((tecnico) => {
            const stats = obtenerEstadisticas(tecnico, tickets);

            const row = document.createElement('tr');

            const nameCell = crearCelda(
                tecnico.nombre || tecnico.email || `Técnico ${tecnico.id}`,
                'technician-name'
            );

            const assignedCell = crearCelda(
                String(stats.asignados)
            );

            const resolvedCell = crearCelda(
                String(stats.resueltos)
            );

            const averageCell = crearCelda(
                stats.tiempoPromedio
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
