const STATUS_CONFIG = [
    {
        key: 'ABIERTA',
        label: 'Abiertas',
        color: 'var(--color-danger)'
    },
    {
        key: 'ASIGNADA',
        label: 'Asignadas',
        color: 'var(--color-info)'
    },
    {
        key: 'EN_PROCESO',
        label: 'En proceso',
        color: 'var(--color-warning)'
    },
    {
        key: 'RESUELTA',
        label: 'Resueltas',
        color: 'var(--color-success)'
    },
    {
        key: 'CERRADA',
        label: 'Cerradas',
        color: 'var(--color-text-muted)'
    }
];

export default function TicketStatusChart({ stats = {} } = {}) {
    const container = document.createElement('div');
    container.className = 'chart-layout';

    const total = STATUS_CONFIG.reduce(
        (sum, status) => sum + (stats[status.key] || 0),
        0
    );

    const chart = document.createElement('div');
    chart.className = 'donut-chart';

    if (total > 0) {
        let currentDeg = 0;
        const segments = [];

        STATUS_CONFIG.forEach((status) => {
            const count = stats[status.key] || 0;
            if (count <= 0) return;

            const sliceDeg = (count / total) * 360;
            segments.push(`${status.color} ${currentDeg}deg ${currentDeg + sliceDeg}deg`);
            currentDeg += sliceDeg;
        });

        chart.style.background = `conic-gradient(${segments.join(', ')})`;
    } else {
        chart.style.background = 'var(--color-border)';
    }

    const hole = document.createElement('div');
    hole.className = 'donut-hole';

    const totalValue = document.createElement('strong');
    totalValue.textContent = total;

    const totalLabel = document.createElement('span');
    totalLabel.textContent = 'Tickets';

    hole.append(totalValue, totalLabel);
    chart.appendChild(hole);

    const legend = document.createElement('div');
    legend.className = 'chart-legend';

    STATUS_CONFIG.forEach((status) => {
        const count = stats[status.key] || 0;
        const percentage = total > 0
            ? Math.round((count / total) * 100)
            : 0;

        const item = document.createElement('div');
        item.className = 'legend-item';

        const dot = document.createElement('span');
        dot.className = 'legend-dot';
        dot.style.backgroundColor = status.color;

        const label = document.createElement('span');
        label.className = 'legend-label';
        label.textContent = status.label;

        const value = document.createElement('strong');
        value.className = 'legend-value';
        value.textContent = `${count} (${percentage}%)`;

        item.append(dot, label, value);
        legend.appendChild(item);
    });

    container.append(chart, legend);

    return container;
}