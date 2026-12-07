import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./DashboardPeriodFilter.css', import.meta.url).href);

const PERIOD_OPTIONS = [
    { value: 'all', label: 'Todos' },
    { value: 'month', label: 'Mensual' },
    { value: 'week', label: 'Semanal' }
];

function formatLocalIsoDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export function getSummaryParams(period = 'month') {
    if (period === 'week') {
        const today = new Date();
        const monday = new Date(today);
        const day = monday.getDay();
        const diff = day === 0 ? -6 : 1 - day;
        monday.setDate(monday.getDate() + diff);

        return {
            from: formatLocalIsoDate(monday),
            to: formatLocalIsoDate(today)
        };
    }

    if (period === 'month') {
        return {};
    }

    return { all: true };
}

export function adaptSummary(response = {}) {
    return {
        total: response.totalTickets ?? 0,
        ABIERTA: response.ticketsAbiertos ?? 0,
        ASIGNADA: response.ticketsAsignados ?? 0,
        EN_PROCESO: response.ticketsEnProceso ?? 0,
        RESUELTA: response.ticketsResueltos ?? 0,
        CERRADA: response.ticketsCerrados ?? 0
    };
}

export default function DashboardPeriodFilter({
    value = 'month',
    onChange,
    signal
} = {}) {
    let currentValue = value;

    const group = document.createElement('div');
    group.className = 'dashboard-period-filter';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Rango de estadísticas');

    const buttons = PERIOD_OPTIONS.map((option) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'period-filter-btn';
        btn.textContent = option.label;
        btn.dataset.period = option.value;

        const isActive = option.value === currentValue;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));

        btn.addEventListener(
            'click',
            () => {
                if (option.value === currentValue) return;
                currentValue = option.value;

                buttons.forEach((b) => {
                    const active = b.dataset.period === currentValue;
                    b.classList.toggle('is-active', active);
                    b.setAttribute('aria-pressed', String(active));
                });

                if (typeof onChange === 'function') {
                    onChange(currentValue);
                }
            },
            { signal }
        );

        group.appendChild(btn);
        return btn;
    });

    return {
        element: group,
        getValue: () => currentValue
    };
}
