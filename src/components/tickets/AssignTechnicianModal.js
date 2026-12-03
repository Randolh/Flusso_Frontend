import { loadStyle } from '../../core/dom.js';
import { emitEvent } from '../../core/events.js';
import { listarTecnicos } from '../../services/userService.js';
import { asignarTecnico } from '../../services/ticketService.js';
import Badge from '../ui/Badge.js';
import Modal from '../ui/Modal.js';
import FormField from '../ui/FormField.js';

loadStyle(new URL('./TicketFormModal.css', import.meta.url).href);
loadStyle(new URL('./AssignTechnicianModal.css', import.meta.url).href);

function formatDate(isoString) {
    if (!isoString) return '—';
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return isoString;
    return date.toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}

function createMetaItem(label, value, { muted = false } = {}) {
    const item = document.createElement('div');
    item.className = 'assign-meta-item';

    const labelEl = document.createElement('span');
    labelEl.className = 'assign-meta-label';
    labelEl.textContent = label;

    const valueEl = document.createElement('span');
    valueEl.className = muted ? 'assign-meta-value is-unassigned' : 'assign-meta-value';
    valueEl.textContent = value;

    item.appendChild(labelEl);
    item.appendChild(valueEl);
    return item;
}

export default function AssignTechnicianModal({ onAssigned, signal } = {}) {
    let currentTicket = null;
    let loadController = null;
    let loadedTechnicians = [];

    const form = document.createElement('form');
    form.className = 'modal-form';
    form.noValidate = true;

    const ticketSummary = document.createElement('div');
    ticketSummary.className = 'assign-ticket-summary';

    const techField = FormField({
        id: 'assign-technician-select',
        label: 'Técnico activo',
        as: 'select',
        options: [{ value: '', label: 'Cargando técnicos...' }],
        required: true
    });

    const selectionHint = document.createElement('p');
    selectionHint.className = 'assign-selection-hint';

    const footer = document.createElement('div');
    footer.className = 'modal-footer';

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'btn btn-secondary';
    cancelBtn.textContent = 'Cancelar';

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn btn-primary';
    submitBtn.textContent = 'Asignar';

    footer.appendChild(cancelBtn);
    footer.appendChild(submitBtn);

    form.appendChild(ticketSummary);
    form.appendChild(techField.group);
    form.appendChild(selectionHint);
    form.appendChild(footer);

    const modal = Modal({
        id: 'modal-assign-technician',
        title: 'Asignar Técnico',
        content: form,
        signal
    });

    const renderTicketSummary = (ticket) => {
        ticketSummary.replaceChildren();

        const topRow = document.createElement('div');
        topRow.className = 'assign-ticket-top';

        const idEl = document.createElement('span');
        idEl.className = 'assign-ticket-id';
        idEl.textContent = `#TK-${ticket.id}`;

        const badges = document.createElement('div');
        badges.className = 'assign-ticket-badges';
        if (ticket.prioridad) badges.appendChild(Badge({ text: ticket.prioridad }));
        if (ticket.estado) badges.appendChild(Badge({ text: ticket.estado }));

        topRow.appendChild(idEl);
        topRow.appendChild(badges);

        const titleEl = document.createElement('p');
        titleEl.className = 'assign-ticket-title';
        titleEl.textContent = ticket.titulo || 'Sin título';

        const metaGrid = document.createElement('div');
        metaGrid.className = 'assign-ticket-meta';

        const hasTech = ticket.tecnicoAsignadoId != null;
        metaGrid.appendChild(createMetaItem('Solicitante', ticket.nombreSolicitante || '—'));
        metaGrid.appendChild(createMetaItem('Categoría', ticket.categoria || '—'));
        metaGrid.appendChild(
            createMetaItem(
                'Técnico actual',
                hasTech ? ticket.nombreTecnico || `Técnico #${ticket.tecnicoAsignadoId}` : 'Sin asignar',
                { muted: !hasTech }
            )
        );
        metaGrid.appendChild(createMetaItem('Creación', formatDate(ticket.fechaCreacion)));

        ticketSummary.appendChild(topRow);
        ticketSummary.appendChild(titleEl);
        ticketSummary.appendChild(metaGrid);
    };

    const populateSelect = (technicians, currentTechId) => {
        const select = techField.control;
        select.replaceChildren();

        const placeholder = document.createElement('option');
        placeholder.value = '';
        placeholder.textContent =
            technicians.length > 0
                ? 'Selecciona un técnico activo...'
                : 'No hay técnicos activos disponibles';
        select.appendChild(placeholder);

        technicians.forEach((tech) => {
            const opt = document.createElement('option');
            opt.value = String(tech.id);
            const isCurrent = currentTechId != null && Number(tech.id) === Number(currentTechId);
            opt.textContent = isCurrent
                ? `${tech.nombre} (${tech.email}) — Actual`
                : `${tech.nombre} (${tech.email})`;
            select.appendChild(opt);
        });

        if (currentTechId != null) {
            select.value = String(currentTechId);
        }
    };

    const updateSelectionState = () => {
        if (!currentTicket) return;
        const hadTechnician = currentTicket.tecnicoAsignadoId != null;
        submitBtn.textContent = hadTechnician ? 'Reasignar' : 'Asignar';

        const selectedId = techField.control.value;
        selectionHint.className = 'assign-selection-hint';

        if (techField.control.disabled) {
            selectionHint.textContent = 'Cargando lista de técnicos activos...';
            return;
        }

        if (!selectedId) {
            selectionHint.textContent = hadTechnician
                ? 'Selecciona un nuevo técnico activo para reasignar este ticket.'
                : 'Selecciona un técnico activo para asignarlo a este ticket.';
            submitBtn.disabled = true;
            return;
        }

        const isSameTech =
            hadTechnician && Number(selectedId) === Number(currentTicket.tecnicoAsignadoId);

        if (isSameTech) {
            selectionHint.textContent =
                'Este técnico ya está asignado actualmente. Elige otro de la lista para reasignar.';
            submitBtn.disabled = true;
            return;
        }

        const selectedTech = loadedTechnicians.find((t) => String(t.id) === String(selectedId));
        const targetLabel = selectedTech ? selectedTech.nombre : `Técnico #${selectedId}`;

        selectionHint.className = 'assign-selection-hint is-ready';
        selectionHint.textContent = hadTechnician
            ? `Se reasignará de ${currentTicket.nombreTecnico || 'técnico actual'} a ${targetLabel}.`
            : `Se asignará a ${targetLabel} y el ticket pasará a estado ASIGNADA.`;
        submitBtn.disabled = false;
    };

    techField.control.addEventListener('change', updateSelectionState, { signal });
    cancelBtn.addEventListener('click', () => modal.close(), { signal });

    if (signal) {
        signal.addEventListener('abort', () => loadController?.abort(), { once: true });
    }

    form.addEventListener(
        'submit',
        async (e) => {
            e.preventDefault();
            if (!currentTicket) return;

            const selectedId = techField.control.value;
            if (!selectedId) {
                emitEvent('toast:show', {
                    message: 'Selecciona un técnico activo.',
                    type: 'error'
                });
                return;
            }

            const tecnicoId = Number(selectedId);
            if (
                currentTicket.tecnicoAsignadoId != null &&
                tecnicoId === Number(currentTicket.tecnicoAsignadoId)
            ) {
                emitEvent('toast:show', {
                    message: 'Selecciona un técnico diferente al asignado actualmente.',
                    type: 'warning'
                });
                return;
            }

            const hadTechnician = currentTicket.tecnicoAsignadoId != null;
            submitBtn.disabled = true;
            submitBtn.textContent = hadTechnician ? 'Reasignando...' : 'Asignando...';

            try {
                await asignarTecnico(currentTicket.id, tecnicoId);
                emitEvent('toast:show', {
                    message: hadTechnician
                        ? 'Técnico reasignado correctamente.'
                        : 'Técnico asignado correctamente.',
                    type: 'success'
                });
                modal.close();
                onAssigned?.();
            } catch (err) {
                emitEvent('toast:show', {
                    message: err.message || 'No se pudo asignar el técnico.',
                    type: 'error'
                });
            } finally {
                submitBtn.disabled = false;
                updateSelectionState();
            }
        },
        { signal }
    );

    return {
        element: modal.element,
        openForTicket: async (ticket) => {
            currentTicket = ticket;
            loadedTechnicians = [];
            const hadTechnician = ticket.tecnicoAsignadoId != null;

            renderTicketSummary(ticket);
            techField.control.disabled = true;
            submitBtn.disabled = true;
            populateSelect([], null);
            updateSelectionState();
            modal.open(hadTechnician ? `Reasignar Técnico — #TK-${ticket.id}` : `Asignar Técnico — #TK-${ticket.id}`);

            loadController?.abort();
            loadController = new AbortController();

            try {
                const technicians = await listarTecnicos(loadController.signal);
                loadedTechnicians = Array.isArray(technicians) ? technicians : [];
                populateSelect(loadedTechnicians, ticket.tecnicoAsignadoId);
                techField.control.disabled = false;
                updateSelectionState();
                techField.control.focus();
            } catch (err) {
                if (err.name === 'AbortError') return;
                emitEvent('toast:show', {
                    message: err.message || 'No se pudieron cargar los técnicos activos.',
                    type: 'error'
                });
                modal.close();
            }
        }
    };
}
