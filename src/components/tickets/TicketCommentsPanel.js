import { loadStyle } from '../../core/dom.js';
import { formatDateTime } from '../../core/formatters.js';
import { canCommentTicket, getUserRole } from '../../core/ticketPermissions.js';
import { emitEvent } from '../../core/events.js';
import { crearComentarioTicket } from '../../services/ticketService.js';
import FormField from '../ui/FormField.js';
import { EmptyState } from '../ui/StateViews.js';

loadStyle(new URL('./TicketCommentsPanel.css', import.meta.url).href);

function resolveCommentRole(comment, ticket, currentUser) {
    const explicitRole = comment?.autorRol || comment?.rol;
    if (explicitRole) return String(explicitRole).toUpperCase();
    if (currentUser && Number(comment?.autorId) === Number(currentUser.id)) {
        return getUserRole(currentUser);
    }
    if (ticket && Number(comment?.autorId) === Number(ticket.usuarioSolicitanteId)) {
        return 'USER';
    }
    if (
        ticket &&
        ticket.tecnicoAsignadoId != null &&
        Number(comment?.autorId) === Number(ticket.tecnicoAsignadoId)
    ) {
        return 'TECHNICIAN';
    }
    return 'ADMIN';
}

export default function TicketCommentsPanel({
    ticket,
    comments = [],
    currentUser = null,
    onCommentCreated,
    signal
} = {}) {
    const wrapper = document.createElement('div');
    wrapper.className = 'comments-panel';

    const listEl = document.createElement('div');
    listEl.className = 'comments-list';

    if (!Array.isArray(comments) || comments.length === 0) {
        listEl.appendChild(
            EmptyState({
                title: 'Sin comentarios',
                message: 'Aún no hay comentarios registrados en este ticket.'
            })
        );
    } else {
        comments.forEach((comment) => {
            const item = document.createElement('div');
            const isOwn = currentUser && Number(comment.autorId) === Number(currentUser.id);
            item.className = isOwn ? 'comment-item is-own' : 'comment-item';

            const header = document.createElement('div');
            header.className = 'comment-header';

            const author = document.createElement('span');
            author.className = 'comment-author';
            author.textContent = comment.autorNombre || 'Usuario';

            const authorRole = resolveCommentRole(comment, ticket, currentUser);
            const roleSpan = document.createElement('span');
            roleSpan.className = `comment-author-role is-${authorRole.toLowerCase()}`;
            roleSpan.textContent = ` (${authorRole})`;
            author.appendChild(roleSpan);

            const date = document.createElement('span');
            date.className = 'comment-date';
            date.textContent = formatDateTime(comment.fechaCreacion);

            header.appendChild(author);
            header.appendChild(date);

            const body = document.createElement('p');
            body.className = 'comment-body';
            body.textContent = comment.contenido || '';

            item.appendChild(header);
            item.appendChild(body);
            listEl.appendChild(item);
        });
    }

    wrapper.appendChild(listEl);

    if (canCommentTicket(ticket, currentUser)) {
        const form = document.createElement('form');
        form.className = 'comment-form';
        form.noValidate = true;

        const commentField = FormField({
            id: 'new-ticket-comment',
            label: 'Agregar comentario',
            as: 'textarea',
            rows: 3,
            placeholder: 'Escribe una actualización o respuesta...',
            required: true
        });

        const actions = document.createElement('div');
        actions.className = 'comment-form-actions';

        const submitBtn = document.createElement('button');
        submitBtn.type = 'submit';
        submitBtn.className = 'btn btn-primary btn-sm';
        submitBtn.textContent = 'Enviar comentario';
        actions.appendChild(submitBtn);

        form.appendChild(commentField.group);
        form.appendChild(actions);

        form.addEventListener(
            'submit',
            async (e) => {
                e.preventDefault();

                const content = commentField.control.value.trim();
                if (!content) {
                    emitEvent('toast:show', {
                        message: 'El comentario no puede estar vacío.',
                        type: 'error'
                    });
                    commentField.control.focus();
                    return;
                }

                submitBtn.disabled = true;
                submitBtn.textContent = 'Enviando...';

                try {
                    const created = await crearComentarioTicket(ticket.id, content);
                    commentField.control.value = '';
                    emitEvent('toast:show', {
                        message: 'Comentario agregado correctamente.',
                        type: 'success'
                    });
                    onCommentCreated?.(created);
                } catch (err) {
                    emitEvent('toast:show', {
                        message: err.message || 'No se pudo agregar el comentario.',
                        type: 'error'
                    });
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Enviar comentario';
                }
            },
            { signal }
        );

        wrapper.appendChild(form);
    } else if (String(ticket?.estado).toUpperCase() === 'CERRADA') {
        const notice = document.createElement('p');
        notice.className = 'comment-closed-notice';
        notice.textContent = 'Este ticket está cerrado y no admite nuevos comentarios.';
        wrapper.appendChild(notice);
    }

    return wrapper;
}
