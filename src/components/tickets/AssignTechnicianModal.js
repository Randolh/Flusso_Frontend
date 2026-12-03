import { loadStyle } from '../../core/dom.js';
import { emitEvent } from '../../core/events.js';
import { listarTecnicos } from '../../services/userService.js';
import { asignarTecnico } from '../../services/ticketService.js';
import Modal from '../ui/Modal.js';
import FormField from '../ui/FormField.js';

loadStyle(new URL('./TicketFormModal.css', import.meta.url).href);

export default function AssignTechnicianModal({ onAssigned, signal } = {}) {
    let currentTicket = null;
    let loadController = null;

    const form = document.createElement('form');
    form.className = 'modal-form';
    form.noValidate = true;

    const ticketInfo = document.createElement('p');
    ticketInfo.className = 'form-hint';

    const techField = FormField({
        id: 'assign-technician-select',
        label: 'Técnico activo',
        as: 'select',
        options: [{ value: '', label: 'Cargando técnicos...' }],
        required: true
    });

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

    form.appendChild(ticketInfo);
    form.appendChild(techField.group);
    form.appendChild(footer);

    const modal = Modal({
        id: 'modal-assign-technician',
        title: 'Asignar Técnico',
        content: form,
        signal
    });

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
            opt.textContent = `${tech.nombre} (${tech.email})`;
            select.appendChild(opt);
        });

        if (currentTechId != null) {
            select.value = String(currentTechId);
        }
    };

    const updateActionLabel = () => {
        if (!currentTicket) return;
        const hadTechnician = currentTicket.tecnicoAsignadoId != null;
        submitBtn.textContent = hadTechnician ? 'Reasignar' : 'Asignar';
    };

    techField.control.addEventListener('change', updateActionLabel, { signal });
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
                updateActionLabel();
            }
        },
        { signal }
    );

    return {
        element: modal.element,
        openForTicket: async (ticket) => {
            currentTicket = ticket;
            const hadTechnician = ticket.tecnicoAsignadoId != null;
            ticketInfo.textContent = hadTechnician
                ? `Ticket #TK-${ticket.id}: ${ticket.titulo} (Actual: ${ticket.nombreTecnico || 'Asignado'})`
                : `Ticket #TK-${ticket.id}: ${ticket.titulo}`;

            updateActionLabel();
            techField.control.disabled = true;
            submitBtn.disabled = true;
            populateSelect([], null);
            modal.open(hadTechnician ? `Reasignar Técnico — #TK-${ticket.id}` : `Asignar Técnico — #TK-${ticket.id}`);

            loadController?.abort();
            loadController = new AbortController();

            try {
                const technicians = await listarTecnicos(loadController.signal);
                populateSelect(Array.isArray(technicians) ? technicians : [], ticket.tecnicoAsignadoId);
                techField.control.disabled = false;
                submitBtn.disabled = false;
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
