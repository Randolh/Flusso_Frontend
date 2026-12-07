import { loadStyle } from '../../core/dom.js';
import { minLength } from '../../core/validators.js';
import { emitEvent } from '../../core/events.js';
import { crearTicket, actualizarTicket } from '../../services/ticketService.js';
import Modal from '../ui/Modal.js';
import FormField from '../ui/FormField.js';

loadStyle(new URL('./TicketFormModal.css', import.meta.url).href);

const CATEGORY_OPTIONS = [
    { value: '', label: 'Selecciona una categoría' },
    { value: 'HARDWARE', label: 'HARDWARE' },
    { value: 'SOFTWARE', label: 'SOFTWARE' },
    { value: 'REDES', label: 'REDES' },
    { value: 'ACCESOS', label: 'ACCESOS' },
    { value: 'OTROS', label: 'OTROS' }
];

const PRIORITY_OPTIONS = [
    { value: '', label: 'Selecciona una prioridad' },
    { value: 'BAJA', label: 'BAJA' },
    { value: 'MEDIA', label: 'MEDIA' },
    { value: 'ALTA', label: 'ALTA' },
    { value: 'CRITICA', label: 'CRITICA' }
];

export default function TicketFormModal({ onSaved, signal } = {}) {
    let editingTicketId = null;

    const form = document.createElement('form');
    form.className = 'modal-form';
    form.noValidate = true;

    const titleField = FormField({
        id: 'ticket-title',
        label: 'Título de la incidencia',
        placeholder: 'Ej. No puedo acceder al portal de nómina',
        required: true
    });

    const row = document.createElement('div');
    row.className = 'modal-row';

    const categoryField = FormField({
        id: 'ticket-category',
        label: 'Categoría',
        as: 'select',
        options: CATEGORY_OPTIONS,
        required: true
    });

    const priorityField = FormField({
        id: 'ticket-priority',
        label: 'Prioridad',
        as: 'select',
        options: PRIORITY_OPTIONS,
        required: true
    });

    row.appendChild(categoryField.group);
    row.appendChild(priorityField.group);

    const descField = FormField({
        id: 'ticket-description',
        label: 'Descripción detallada',
        as: 'textarea',
        rows: 4,
        placeholder: 'Describe el problema, pasos para reproducirlo y mensajes de error...',
        required: true,
        hint: 'El ticket se registrará automáticamente con estado ABIERTA.'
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
    submitBtn.textContent = 'Crear Ticket';

    footer.appendChild(cancelBtn);
    footer.appendChild(submitBtn);

    form.appendChild(titleField.group);
    form.appendChild(row);
    form.appendChild(descField.group);
    form.appendChild(footer);

    const modal = Modal({
        id: 'modal-ticket-form',
        title: 'Crear Nuevo Ticket',
        content: form,
        signal
    });

    cancelBtn.addEventListener('click', () => modal.close(), { signal });

    form.addEventListener(
        'submit',
        async (e) => {
            e.preventDefault();

            const titulo = titleField.control.value.trim();
            const categoria = categoryField.control.value;
            const prioridad = priorityField.control.value;
            const descripcion = descField.control.value.trim();

            if (!minLength(titulo, 5) || titulo.length > 150) {
                emitEvent('toast:show', {
                    message: 'El título debe tener entre 5 y 150 caracteres.',
                    type: 'error'
                });
                return;
            }
            if (!categoria) {
                emitEvent('toast:show', { message: 'Selecciona una categoría.', type: 'error' });
                return;
            }
            if (!prioridad) {
                emitEvent('toast:show', { message: 'Selecciona una prioridad.', type: 'error' });
                return;
            }
            if (!minLength(descripcion, 10)) {
                emitEvent('toast:show', {
                    message: 'La descripción debe tener al menos 10 caracteres.',
                    type: 'error'
                });
                return;
            }

            const isEditing = editingTicketId !== null;
            submitBtn.disabled = true;
            submitBtn.textContent = isEditing ? 'Guardando...' : 'Creando...';

            try {
                if (isEditing) {
                    await actualizarTicket(editingTicketId, {
                        titulo,
                        descripcion,
                        categoria,
                        prioridad
                    });
                    emitEvent('toast:show', {
                        message: 'Ticket actualizado correctamente.',
                        type: 'success'
                    });
                } else {
                    await crearTicket({ titulo, descripcion, categoria, prioridad });
                    emitEvent('toast:show', {
                        message: 'Ticket creado correctamente.',
                        type: 'success'
                    });
                }
                modal.close();
                onSaved?.();
            } catch (err) {
                emitEvent('toast:show', {
                    message: err.message || 'No se pudo guardar el ticket.',
                    type: 'error'
                });
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = isEditing ? 'Guardar Cambios' : 'Crear Ticket';
            }
        },
        { signal }
    );

    return {
        element: modal.element,
        openForCreate: () => {
            editingTicketId = null;
            form.reset();
            submitBtn.textContent = 'Crear Ticket';
            modal.open('Crear Nuevo Ticket');
            titleField.control.focus();
        },
        openForEdit: (ticket) => {
            editingTicketId = ticket.id;
            titleField.control.value = ticket.titulo || '';
            categoryField.control.value = ticket.categoria || '';
            priorityField.control.value = ticket.prioridad || '';
            descField.control.value = ticket.descripcion || '';
            submitBtn.textContent = 'Guardar Cambios';
            modal.open(`Editar Ticket #TK-${ticket.id}`);
            titleField.control.focus();
        }
    };
}
