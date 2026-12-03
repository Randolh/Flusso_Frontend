import { loadStyle } from '../../core/dom.js';
import { formatDateTime } from '../../core/formatters.js';
import {
    getUserRole,
    canEditTicket,
    canAssignTicket,
    canStartTicket,
    canResolveTicket,
    canCloseTicket
} from '../../core/ticketPermissions.js';
import Badge from '../ui/Badge.js';
import Icon from '../ui/Icon.js';

loadStyle(new URL('./TicketDetailHeader.css', import.meta.url).href);

function createActionButton({ label, icon, variant = 'btn-primary', onClick }) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn ${variant}`;
    if (icon) {
        btn.appendChild(Icon({ name: icon, size: 14 }));
    }
    const span = document.createElement('span');
    span.textContent = label;
    btn.appendChild(span);
    btn.addEventListener('click', onClick);
    return btn;
}

export default function TicketDetailHeader({
    ticket,
    currentUser,
    onEdit,
    onAssign,
    onChangeStatus
} = {}) {
    const card = document.createElement('section');
    card.className = 'card ticket-header-card';
    card.setAttribute('aria-label', 'Encabezado del ticket');

    const meta = document.createElement('div');
    meta.className = 'ticket-header-meta';

    const titleRow = document.createElement('div');
    titleRow.className = 'ticket-title-row';

    const idSpan = document.createElement('span');
    idSpan.className = 'ticket-detail-id';
    idSpan.textContent = `#TK-${ticket.id}`;

    const titleEl = document.createElement('h2');
    titleEl.className = 'ticket-detail-title';
    titleEl.textContent = ticket.titulo || 'Sin título';

    titleRow.appendChild(idSpan);
    titleRow.appendChild(titleEl);
    if (ticket.estado) titleRow.appendChild(Badge({ text: ticket.estado }));
    if (ticket.prioridad) {
        titleRow.appendChild(
            Badge({ text: `Prioridad: ${ticket.prioridad}`, variant: ticket.prioridad })
        );
    }

    const submeta = document.createElement('p');
    submeta.className = 'ticket-submeta';
    submeta.append('Creado por: ');
    const creatorStrong = document.createElement('strong');
    creatorStrong.textContent = ticket.nombreSolicitante || '—';
    submeta.appendChild(creatorStrong);
    submeta.append(` • ${formatDateTime(ticket.fechaCreacion)}`);

    meta.appendChild(titleRow);
    meta.appendChild(submeta);
    card.appendChild(meta);

    const actions = document.createElement('div');
    actions.className = 'ticket-actions';
    actions.setAttribute('aria-label', 'Acciones disponibles según rol y estado');

    const role = getUserRole(currentUser);

    if (canAssignTicket(ticket, role)) {
        const hasTech = ticket.tecnicoAsignadoId != null;
        actions.appendChild(
            createActionButton({
                label: hasTech ? 'Reasignar técnico' : 'Asignar técnico',
                icon: 'fa-solid fa-user-gear',
                variant: 'btn-primary',
                onClick: () => onAssign?.(ticket)
            })
        );
    }

    if (canEditTicket(ticket, currentUser)) {
        actions.appendChild(
            createActionButton({
                label: 'Editar ticket',
                icon: 'fa-solid fa-pen-to-square',
                variant: 'btn-secondary',
                onClick: () => onEdit?.(ticket)
            })
        );
    }

    if (canStartTicket(ticket, currentUser)) {
        actions.appendChild(
            createActionButton({
                label: 'Iniciar Atención',
                icon: 'fa-solid fa-play',
                variant: 'btn-primary',
                onClick: (e) => onChangeStatus?.('EN_PROCESO', e.currentTarget)
            })
        );
    }

    if (canResolveTicket(ticket, currentUser)) {
        actions.appendChild(
            createActionButton({
                label: 'Marcar Resuelta',
                icon: 'fa-solid fa-check',
                variant: 'btn-primary',
                onClick: (e) => onChangeStatus?.('RESUELTA', e.currentTarget)
            })
        );
    }

    if (canCloseTicket(ticket, currentUser)) {
        actions.appendChild(
            createActionButton({
                label: 'Cerrar Ticket',
                icon: 'fa-solid fa-lock',
                variant: 'btn-primary',
                onClick: (e) => onChangeStatus?.('CERRADA', e.currentTarget)
            })
        );
    }

    if (actions.childElementCount > 0) {
        card.appendChild(actions);
    }

    return card;
}
