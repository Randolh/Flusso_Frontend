import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./TechnicianChart.css', import.meta.url).href);

export default function TechnicianChart({ ticketsPorTecnico = [] } = {}) {
    const card = document.createElement('section');
    card.className = 'technician-chart-card';

    const header = document.createElement('div');
    header.className = 'technician-chart-header';

    const title = document.createElement('h3');
    title.textContent = 'Carga vs. resolución por técnico';

    const legend = document.createElement('div');
    legend.className = 'technician-chart-legend';

    const assignedTag = document.createElement('span');
    assignedTag.className = 'tech-legend-item';
    assignedTag.innerHTML = '<span class="tech-legend-dot is-assigned"></span>Asignados';

    const resolvedTag = document.createElement('span');
    resolvedTag.className = 'tech-legend-item';
    resolvedTag.innerHTML = '<span class="tech-legend-dot is-resolved"></span>Resueltos';

    legend.append(assignedTag, resolvedTag);
    header.append(title, legend);
    card.appendChild(header);

    if (!ticketsPorTecnico.length) {
        const empty = document.createElement('p');
        empty.className = 'technician-chart-empty';
        empty.textContent = 'No hay datos de técnicos para graficar en este período.';
        card.appendChild(empty);
        return card;
    }

    const maxAssigned = Math.max(
        ...ticketsPorTecnico.map((t) => Number(t.cantidadAsignados) || 0),
        1
    );

    const list = document.createElement('div');
    list.className = 'technician-chart-list';

    ticketsPorTecnico.forEach((tech) => {
        const assigned = Number(tech.cantidadAsignados) || 0;
        const resolved = Number(tech.cantidadResueltos) || 0;

        const row = document.createElement('div');
        row.className = 'technician-chart-row';

        const meta = document.createElement('div');
        meta.className = 'technician-chart-meta';

        const name = document.createElement('span');
        name.className = 'technician-chart-name';
        name.textContent = tech.nombreTecnico || `Técnico ${tech.tecnicoId}`;

        const counts = document.createElement('span');
        counts.className = 'technician-chart-counts';
        counts.textContent = `${resolved}/${assigned} resueltos`;

        meta.append(name, counts);

        const bars = document.createElement('div');
        bars.className = 'technician-chart-bars';

        const assignedTrack = document.createElement('div');
        assignedTrack.className = 'tech-bar-track';
        const assignedFill = document.createElement('div');
        assignedFill.className = 'tech-bar-fill is-assigned';
        assignedFill.style.width = `${(assigned / maxAssigned) * 100}%`;
        assignedFill.title = `Asignados: ${assigned}`;
        assignedTrack.appendChild(assignedFill);

        const resolvedTrack = document.createElement('div');
        resolvedTrack.className = 'tech-bar-track';
        const resolvedFill = document.createElement('div');
        resolvedFill.className = 'tech-bar-fill is-resolved';
        resolvedFill.style.width = `${(resolved / maxAssigned) * 100}%`;
        resolvedFill.title = `Resueltos: ${resolved}`;
        resolvedTrack.appendChild(resolvedFill);

        bars.append(assignedTrack, resolvedTrack);
        row.append(meta, bars);
        list.appendChild(row);
    });

    card.appendChild(list);
    return card;
}
