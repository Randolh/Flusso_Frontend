
import Icon from '../ui/Icon.js';

const ICONS = {
    total: 'fa-solid fa-layer-group',
    abiertos: 'fa-solid fa-circle-exclamation',
    asignados: 'fa-solid fa-user-check',
    enProceso: 'fa-solid fa-spinner',
    resueltos: 'fa-solid fa-circle-check',
    cerrados: 'fa-solid fa-lock'
};

const ICON_CLASSES = {
    total: 'kpi-icon-total',
    abiertos: 'kpi-icon-abierta',
    asignados: 'kpi-icon-asignada',
    enProceso: 'kpi-icon-proceso',
    resueltos: 'kpi-icon-resuelta',
    cerrados: 'kpi-icon-cerrada'
};

export default function StatsCard({
    type,
    label,
    value = 0
} = {}) {
    const card = document.createElement('article');
    card.className = 'kpi-card';

    const iconContainer = document.createElement('div');
    iconContainer.className = `kpi-icon ${ICON_CLASSES[type] || ''}`;

    iconContainer.appendChild(
        Icon({
            name: ICONS[type],
            size: 17
        })
    );

    const valueElement = document.createElement('p');
    valueElement.className = 'kpi-value';
    valueElement.textContent = value;

    const labelElement = document.createElement('span');
    labelElement.className = 'kpi-label';
    labelElement.textContent = label;

    card.append(
        iconContainer,
        valueElement,
        labelElement
    );

    return card;
}
