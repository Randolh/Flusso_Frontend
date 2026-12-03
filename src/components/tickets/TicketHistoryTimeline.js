import { loadStyle } from '../../core/dom.js';
import { formatDateTime } from '../../core/formatters.js';
import Badge from '../ui/Badge.js';
import { EmptyState } from '../ui/StateViews.js';

loadStyle(new URL('./TicketHistoryTimeline.css', import.meta.url).href);

const DOT_CLASS_MAP = {
    ABIERTA: 'is-abierta',
    ASIGNADA: 'is-asignada',
    EN_PROCESO: 'is-en-proceso',
    RESUELTA: 'is-resuelta',
    CERRADA: 'is-cerrada'
};

export default function TicketHistoryTimeline({ history = [] } = {}) {
    if (!Array.isArray(history) || history.length === 0) {
        return EmptyState({
            title: 'Sin historial',
            message: 'Aún no se han registrado cambios de estado en este ticket.'
        });
    }

    const list = document.createElement('ul');
    list.className = 'timeline';
    list.setAttribute('aria-label', 'Historial inmutable de cambios de estado');

    history.forEach((entry) => {
        const item = document.createElement('li');
        item.className = 'timeline-item';

        const dot = document.createElement('span');
        const nextStatus = String(entry.estadoNuevo || '').toUpperCase();
        dot.className = `timeline-dot ${DOT_CLASS_MAP[nextStatus] || ''}`.trim();
        dot.setAttribute('aria-hidden', 'true');

        const transitionText = entry.estadoAnterior
            ? `${entry.estadoAnterior} → ${entry.estadoNuevo}`
            : entry.estadoNuevo || '—';

        const badge = Badge({ text: transitionText, variant: nextStatus });

        const desc = document.createElement('p');
        desc.className = 'timeline-desc';
        const responsible = entry.nombreResponsable || 'Sistema';
        desc.textContent = entry.estadoAnterior
            ? `Estado actualizado por ${responsible}.`
            : `Ticket registrado por ${responsible}.`;

        const time = document.createElement('span');
        time.className = 'timeline-time';
        time.textContent = formatDateTime(entry.fechaCambio);

        item.appendChild(dot);
        item.appendChild(badge);
        item.appendChild(desc);
        item.appendChild(time);
        list.appendChild(item);
    });

    return list;
}
