
const STATUS_LABELS = {
    ABIERTA: 'Abierta',
    ASIGNADA: 'Asignada',
    EN_PROCESO: 'En proceso',
    RESUELTA: 'Resuelta',
    CERRADA: 'Cerrada'
};

const PRIORITY_LABELS = {
    BAJA: 'Baja',
    MEDIA: 'Media',
    ALTA: 'Alta',
    CRITICA: 'Crítica'
};

function formatDate(dateValue) {
    if (!dateValue) return 'Fecha no disponible';

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return 'Fecha no disponible';
    }

    return new Intl.DateTimeFormat('es-GT', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }).format(date);
}

export default function RecentTickets({ tickets = [] } = {}) {
    const list = document.createElement('div');
    list.className = 'recent-list';

    if (tickets.length === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.className = 'recent-empty';
        emptyMessage.textContent = 'Todavía no tienes tickets registrados.';

        list.appendChild(emptyMessage);
        return list;
    }

    tickets.slice(0, 5).forEach((ticket) => {
        const item = document.createElement('article');
        item.className = 'recent-item';

        const main = document.createElement('div');
        main.className = 'recent-item-main';

        const title = document.createElement('h3');
        title.className = 'recent-item-title';
        title.textContent = ticket.titulo || 'Sin título';

        const metadata = document.createElement('p');
        metadata.className = 'recent-item-meta';
        metadata.textContent =
            `TK-${ticket.id} · ${formatDate(ticket.fechaCreacion)}`;

        const details = document.createElement('div');
        details.className = 'recent-item-details';

        const status = document.createElement('span');
        status.className = `recent-item-status status-${ticket.estado?.toLowerCase() || 'unknown'}`;
        status.textContent = STATUS_LABELS[ticket.estado] || 'Sin estado';

        const priority = document.createElement('span');
        priority.className = 'recent-item-priority';
        priority.textContent = PRIORITY_LABELS[ticket.prioridad] || 'Sin prioridad';

        main.append(title, metadata);
        details.append(status, priority);
        item.append(main, details);

        list.appendChild(item);
    });

    return list;
}
