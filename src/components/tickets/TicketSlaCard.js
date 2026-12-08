import { loadStyle } from '../../core/dom.js';
import { formatDateTime } from '../../core/formatters.js';
import Badge from '../ui/Badge.js';
import Icon from '../ui/Icon.js';

loadStyle(new URL('./TicketSlaCard.css', import.meta.url).href);

function formatRemainingMinutes(totalMinutes) {
    const mins = Math.max(0, Number(totalMinutes) || 0);
    if (mins === 0) return '0 min';

    const days = Math.floor(mins / 1440);
    const hours = Math.floor((mins % 1440) / 60);
    const remMins = mins % 60;

    const parts = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (remMins > 0 || parts.length === 0) parts.push(`${remMins}m`);
    return `${parts.join(' ')} (${mins} min)`;
}

export default function TicketSlaCard({ ticket, slaStatus } = {}) {
    const card = document.createElement('section');
    card.className = 'card ticket-sla-card';
    card.setAttribute('aria-label', 'Estado del Acuerdo de Nivel de Servicio (SLA)');

    const isFrozen = ticket?.estado === 'RESUELTA' || ticket?.estado === 'CERRADA';
    const estaVencido = Boolean(slaStatus?.estaVencido ?? ticket?.slaVencido);
    const minutosRestantes = Number(slaStatus?.minutosRestantes ?? 0);
    const porcentaje = Math.min(100, Math.max(0, Number(slaStatus?.porcentajeConsumido ?? 0)));

    const header = document.createElement('div');
    header.className = 'sla-card-header';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'sla-card-title-wrap';
    titleWrap.appendChild(Icon({ name: 'fa-solid fa-stopwatch', size: 16 }));

    const title = document.createElement('h3');
    title.className = 'sla-card-title';
    title.textContent = 'Acuerdo de Nivel de Servicio (SLA)';
    titleWrap.appendChild(title);
    header.appendChild(titleWrap);

    const badgeGroup = document.createElement('div');
    badgeGroup.className = 'sla-badge-group';

    if (isFrozen) {
        badgeGroup.appendChild(Badge({ text: 'Congelado al resolver', variant: 'SLA_CONGELADO' }));
    }
    badgeGroup.appendChild(
        Badge({
            text: estaVencido ? 'SLA Vencido' : 'En Tiempo',
            variant: estaVencido ? 'SLA_VENCIDO' : 'SLA_VIGENTE'
        })
    );
    header.appendChild(badgeGroup);
    card.appendChild(header);

    const metrics = document.createElement('div');
    metrics.className = 'sla-metrics-grid';

    const limitBox = document.createElement('div');
    limitBox.className = 'sla-metric';
    limitBox.innerHTML = `<span class="sla-metric-label">Fecha límite</span>`;
    const limitVal = document.createElement('span');
    limitVal.className = 'sla-metric-value';
    limitVal.textContent = ticket?.fechaLimiteResolucion
        ? formatDateTime(ticket.fechaLimiteResolucion)
        : 'No definida';
    limitBox.appendChild(limitVal);

    const remainingBox = document.createElement('div');
    remainingBox.className = 'sla-metric';
    remainingBox.innerHTML = `<span class="sla-metric-label">Tiempo restante</span>`;
    const remainingVal = document.createElement('span');
    remainingVal.className = `sla-metric-value ${estaVencido ? 'is-danger' : ''}`;
    remainingVal.textContent = estaVencido ? '0 min (Vencido)' : formatRemainingMinutes(minutosRestantes);
    remainingBox.appendChild(remainingVal);

    const consumedBox = document.createElement('div');
    consumedBox.className = 'sla-metric';
    consumedBox.innerHTML = `<span class="sla-metric-label">Tiempo consumido</span>`;
    const consumedVal = document.createElement('span');
    consumedVal.className = 'sla-metric-value';
    consumedVal.textContent = `${porcentaje.toFixed(2)}%`;
    consumedBox.appendChild(consumedVal);

    metrics.appendChild(limitBox);
    metrics.appendChild(remainingBox);
    metrics.appendChild(consumedBox);
    card.appendChild(metrics);

    const progressTrack = document.createElement('div');
    progressTrack.className = 'sla-progress-track';
    progressTrack.setAttribute('role', 'progressbar');
    progressTrack.setAttribute('aria-valuemin', '0');
    progressTrack.setAttribute('aria-valuemax', '100');
    progressTrack.setAttribute('aria-valuenow', String(porcentaje));

    const progressFill = document.createElement('div');
    let levelClass = 'is-ok';
    if (estaVencido || porcentaje >= 100) {
        levelClass = 'is-danger';
    } else if (porcentaje >= 75) {
        levelClass = 'is-warning';
    }
    progressFill.className = `sla-progress-fill ${levelClass}`;
    progressFill.style.width = `${porcentaje}%`;
    progressTrack.appendChild(progressFill);
    card.appendChild(progressTrack);

    return card;
}
