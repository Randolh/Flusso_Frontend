import { loadStyle } from '../../core/dom.js';
import { formatDateTime } from '../../core/formatters.js';
import Badge from '../ui/Badge.js';
import Link from '../ui/Link.js';

// Se reutilizan los estilos base de tabla (.data-table) que ya existen en TicketTable
loadStyle(new URL('../tickets/TicketTable.css', import.meta.url).href);
loadStyle(new URL('./AuditTable.css', import.meta.url).href);

/**
 * Acciones que registra el backend en audit_logs.
 * Para el color se usan variantes que ya tiene Badge, asi se mantiene
 * la misma paleta del wireframe sin crear clases nuevas.
 */
const ACTION_MAP = {
    TICKET_ASIGNADO: { label: 'Asignación', variant: 'ASIGNADA' },
    TICKET_REASIGNADO: { label: 'Reasignación', variant: 'EN_PROCESO' },
    USER_CREATED: { label: 'Creación', variant: 'RESUELTA' },
    USER_ROLE_UPDATED: { label: 'Cambio de rol', variant: 'ADMIN' },
    USER_ACTIVATED: { label: 'Activación', variant: 'RESUELTA' },
    USER_DEACTIVATED: { label: 'Desactivación', variant: 'ABIERTA' }
};

function buildActionBadge(accion) {
    const info = ACTION_MAP[accion];
    // Si llega una accion que todavia no esta en el mapa se muestra tal cual en gris
    return info ? Badge({ text: info.label, variant: info.variant }) : Badge({ text: accion || '—' });
}

function buildEntityCell(registro) {
    const label = `${registro.tipoEntidad} #${registro.entidadId}`;

    // Los tickets tienen vista de detalle, por eso se dejan como enlace
    if (registro.tipoEntidad === 'TICKET' && registro.entidadId != null) {
        const link = Link({
            to: `/dashboard/tickets/${registro.entidadId}`,
            text: label,
            className: 'ticket-id audit-entity-link'
        });
        link.title = 'Ver detalle del ticket';
        return link;
    }

    const span = document.createElement('span');
    span.className = 'audit-entity';
    span.textContent = label;
    return span;
}

export default function AuditTable({ registros = [] } = {}) {
    const wrapper = document.createElement('div');
    wrapper.className = 'table-responsive';

    const table = document.createElement('table');
    table.className = 'data-table audit-table';

    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');

    const columns = [
        { label: 'Fecha y hora', cls: 'audit-col-date' },
        { label: 'Usuario', cls: 'audit-col-user' },
        { label: 'Acción', cls: 'audit-col-action' },
        { label: 'Entidad', cls: 'audit-col-entity' },
        { label: 'Detalle', cls: 'audit-col-details' }
    ];

    columns.forEach((col) => {
        const th = document.createElement('th');
        th.className = col.cls;
        th.textContent = col.label;
        headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');

    registros.forEach((registro) => {
        const tr = document.createElement('tr');

        const dateCell = document.createElement('td');
        dateCell.className = 'audit-col-date';
        dateCell.textContent = formatDateTime(registro.fechaRegistro);
        tr.appendChild(dateCell);

        const userCell = document.createElement('td');
        userCell.className = 'audit-col-user';
        userCell.textContent = registro.nombreResponsable || '—';
        tr.appendChild(userCell);

        const actionCell = document.createElement('td');
        actionCell.className = 'audit-col-action';
        actionCell.appendChild(buildActionBadge(registro.accion));
        tr.appendChild(actionCell);

        const entityCell = document.createElement('td');
        entityCell.className = 'audit-col-entity';
        entityCell.appendChild(buildEntityCell(registro));
        tr.appendChild(entityCell);

        const detailsCell = document.createElement('td');
        detailsCell.className = 'audit-col-details';
        detailsCell.textContent = registro.detalles || '—';
        tr.appendChild(detailsCell);

        tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    wrapper.appendChild(table);
    return wrapper;
}
