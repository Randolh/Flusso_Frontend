import { loadStyle } from '../../core/dom.js';
import { formatDateTime } from '../../core/formatters.js';

loadStyle(new URL('./TicketInfoCard.css', import.meta.url).href);

function createInfoRow(label, content, { muted = false } = {}) {
    const row = document.createElement('div');
    row.className = 'info-row';

    const labelEl = document.createElement('span');
    labelEl.className = 'info-label';
    labelEl.textContent = label;

    const valueEl = document.createElement('div');
    valueEl.className = muted ? 'info-value is-muted' : 'info-value';
    if (content instanceof HTMLElement) {
        valueEl.appendChild(content);
    } else {
        valueEl.textContent = content ?? '—';
    }

    row.appendChild(labelEl);
    row.appendChild(valueEl);
    return row;
}

export default function TicketInfoCard({ ticket } = {}) {
    const card = document.createElement('article');
    card.className = 'card ticket-info-card';

    const header = document.createElement('div');
    header.className = 'card-header';
    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = 'Información general';
    header.appendChild(title);

    const list = document.createElement('div');
    list.className = 'info-list';

    list.appendChild(createInfoRow('Categoría', ticket.categoria || '—'));
    list.appendChild(createInfoRow('Descripción', ticket.descripcion || 'Sin descripción.'));
    list.appendChild(createInfoRow('Solicitante', ticket.nombreSolicitante || '—'));

    const hasTech = ticket.tecnicoAsignadoId != null;
    list.appendChild(
        createInfoRow(
            'Técnico asignado',
            hasTech ? ticket.nombreTecnico || `Técnico #${ticket.tecnicoAsignadoId}` : 'Sin asignar',
            { muted: !hasTech }
        )
    );

    const datesBox = document.createElement('div');
    datesBox.className = 'info-dates';

    const createdLine = document.createElement('span');
    createdLine.textContent = `Creación: ${formatDateTime(ticket.fechaCreacion)}`;
    datesBox.appendChild(createdLine);

    const updatedLine = document.createElement('span');
    updatedLine.textContent = `Última actualización: ${formatDateTime(ticket.fechaActualizacion)}`;
    datesBox.appendChild(updatedLine);

    if (ticket.fechaResolucion) {
        const resolvedLine = document.createElement('span');
        resolvedLine.textContent = `Resolución: ${formatDateTime(ticket.fechaResolucion)}`;
        datesBox.appendChild(resolvedLine);
    }

    if (ticket.fechaLimiteResolucion) {
        const slaLine = document.createElement('span');
        slaLine.textContent = `Límite SLA: ${formatDateTime(ticket.fechaLimiteResolucion)}`;
        datesBox.appendChild(slaLine);
    }

    list.appendChild(createInfoRow('Fechas', datesBox));

    card.appendChild(header);
    card.appendChild(list);
    return card;
}
