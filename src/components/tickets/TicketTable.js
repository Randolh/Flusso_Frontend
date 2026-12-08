import { loadStyle } from '../../core/dom.js';
import { formatDate } from '../../core/formatters.js';
import { getUserRole, canEditTicket, canAssignTicket } from '../../core/ticketPermissions.js';
import Badge from '../ui/Badge.js';
import Icon from '../ui/Icon.js';
import Link from '../ui/Link.js';

loadStyle(new URL('./TicketTable.css', import.meta.url).href);

export default function TicketTable({
    tickets = [],
    currentUser = null,
    onEdit,
    onAssign
} = {}) {
    const role = getUserRole(currentUser);
    const showRequester = role === 'ADMIN' || role === 'TECHNICIAN';
    const showTechnician = role === 'ADMIN';

    const wrapper = document.createElement('div');
    wrapper.className = 'table-responsive';

    const table = document.createElement('table');
    table.className = 'data-table';

    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');

    const columns = [
        { label: 'ID', cls: 'col-id' },
        { label: 'Título', cls: 'col-title' }
    ];
    if (showRequester) columns.push({ label: 'Solicitante', cls: 'col-requester' });
    if (showTechnician) columns.push({ label: 'Técnico', cls: 'col-technician' });
    columns.push(
        { label: 'Categoría', cls: 'col-category' },
        { label: 'Prioridad', cls: 'col-priority' },
        { label: 'Estado', cls: 'col-status' },
        { label: 'SLA', cls: 'col-sla' },
        { label: 'Creación', cls: 'col-date' },
        { label: 'Acciones', cls: 'col-actions' }
    );

    columns.forEach((col) => {
        const th = document.createElement('th');
        th.className = col.cls;
        th.textContent = col.label;
        headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');

    tickets.forEach((ticket) => {
        const tr = document.createElement('tr');

        const idCell = document.createElement('td');
        idCell.className = 'ticket-id col-id';
        idCell.textContent = `#TK-${ticket.id}`;
        tr.appendChild(idCell);

        const titleCell = document.createElement('td');
        titleCell.className = 'ticket-title-cell col-title';
        const titleText = document.createElement('span');
        titleText.className = 'ticket-title-text';
        titleText.textContent = ticket.titulo;
        titleText.title = ticket.titulo || '';
        titleCell.appendChild(titleText);
        tr.appendChild(titleCell);

        if (showRequester) {
            const reqCell = document.createElement('td');
            reqCell.className = 'col-requester';
            reqCell.textContent = ticket.nombreSolicitante || '—';
            tr.appendChild(reqCell);
        }

        if (showTechnician) {
            const techCell = document.createElement('td');
            techCell.className = 'col-technician';
            techCell.textContent = ticket.nombreTecnico || 'Sin asignar';
            tr.appendChild(techCell);
        }

        const catCell = document.createElement('td');
        catCell.className = 'col-category';
        catCell.textContent = ticket.categoria;
        tr.appendChild(catCell);

        const prioCell = document.createElement('td');
        prioCell.className = 'col-priority';
        prioCell.appendChild(Badge({ text: ticket.prioridad }));
        tr.appendChild(prioCell);

        const statusCell = document.createElement('td');
        statusCell.className = 'col-status';
        statusCell.appendChild(Badge({ text: ticket.estado }));
        tr.appendChild(statusCell);

        const slaCell = document.createElement('td');
        slaCell.className = 'col-sla';
        if (!ticket.fechaLimiteResolucion) {
            slaCell.textContent = '—';
        } else if (ticket.slaVencido) {
            slaCell.appendChild(Badge({ text: 'Vencido', variant: 'SLA_VENCIDO' }));
        } else if (ticket.estado === 'RESUELTA' || ticket.estado === 'CERRADA') {
            slaCell.appendChild(Badge({ text: 'Cumplido', variant: 'SLA_CONGELADO' }));
        } else {
            slaCell.appendChild(Badge({ text: 'En tiempo', variant: 'SLA_VIGENTE' }));
        }
        tr.appendChild(slaCell);

        const dateCell = document.createElement('td');
        dateCell.className = 'col-date';
        dateCell.textContent = formatDate(ticket.fechaCreacion);
        tr.appendChild(dateCell);

        const actionsCell = document.createElement('td');
        actionsCell.className = 'col-actions';
        const actionGroup = document.createElement('div');
        actionGroup.className = 'action-group';

        const viewLink = Link({
            to: `/dashboard/tickets/${ticket.id}`,
            icon: 'fa-solid fa-eye',
            iconSize: 14,
            className: 'icon-btn'
        });
        viewLink.setAttribute('aria-label', `Ver detalle del ticket #TK-${ticket.id}`);
        viewLink.title = 'Ver detalle';
        actionGroup.appendChild(viewLink);

        if (canEditTicket(ticket, currentUser)) {
            const editBtn = document.createElement('button');
            editBtn.type = 'button';
            editBtn.className = 'icon-btn';
            editBtn.setAttribute('aria-label', `Editar ticket #TK-${ticket.id}`);
            editBtn.title = 'Editar (solo ABIERTA sin asignar)';
            editBtn.appendChild(Icon({ name: 'fa-solid fa-pen-to-square', size: 14 }));
            editBtn.addEventListener('click', () => onEdit?.(ticket));
            actionGroup.appendChild(editBtn);
        }

        if (canAssignTicket(ticket, role)) {
            const hasTech = ticket.tecnicoAsignadoId != null;
            const assignBtn = document.createElement('button');
            assignBtn.type = 'button';
            assignBtn.className = 'icon-btn';
            assignBtn.setAttribute(
                'aria-label',
                hasTech
                    ? `Reasignar técnico al ticket #TK-${ticket.id}`
                    : `Asignar técnico al ticket #TK-${ticket.id}`
            );
            assignBtn.title = hasTech ? 'Reasignar técnico' : 'Asignar técnico';
            assignBtn.appendChild(
                Icon({
                    name: hasTech ? 'fa-solid fa-user-pen' : 'fa-solid fa-user-plus',
                    size: 14
                })
            );
            assignBtn.addEventListener('click', () => onAssign?.(ticket));
            actionGroup.appendChild(assignBtn);
        }

        actionsCell.appendChild(actionGroup);
        tr.appendChild(actionsCell);
        tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    wrapper.appendChild(table);
    return wrapper;
}
