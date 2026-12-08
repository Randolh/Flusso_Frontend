import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./Badge.css', import.meta.url).href);

const VARIANT_MAP = {
    ABIERTA: 'badge-abierta',
    ASIGNADA: 'badge-asignada',
    EN_PROCESO: 'badge-en-proceso',
    RESUELTA: 'badge-resuelta',
    CERRADA: 'badge-cerrada',
    BAJA: 'badge-baja',
    MEDIA: 'badge-media',
    ALTA: 'badge-alta',
    CRITICA: 'badge-critica',
    ADMIN: 'badge-admin',
    TECHNICIAN: 'badge-technician',
    USER: 'badge-user',
    SLA_VENCIDO: 'badge-sla-vencido',
    SLA_VIGENTE: 'badge-sla-vigente',
    SLA_CONGELADO: 'badge-sla-congelado'
};

export default function Badge({ text = '', variant = '' } = {}) {
    const key = String(variant || text).toUpperCase();
    const badgeClass = VARIANT_MAP[key] || 'badge-cerrada';

    const span = document.createElement('span');
    span.className = `badge ${badgeClass}`;
    span.textContent = text;
    return span;
}
