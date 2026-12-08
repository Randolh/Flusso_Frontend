import { loadStyle } from '../../core/dom.js';
import { getCurrentUser } from '../../core/auth.js';
import { emitEvent } from '../../core/events.js';
import { getUserRole } from '../../core/ticketPermissions.js';
import {
    obtenerTicket,
    cambiarEstadoTicket,
    listarComentariosTicket,
    listarHistorialTicket,
    obtenerEstadoSlaTicket
} from '../../services/ticketService.js';
import Link from '../../components/ui/Link.js';
import Tabs from '../../components/ui/Tabs.js';
import { Loader, ErrorState } from '../../components/ui/StateViews.js';
import TicketDetailHeader from '../../components/tickets/TicketDetailHeader.js';
import TicketSlaCard from '../../components/tickets/TicketSlaCard.js';
import TicketInfoCard from '../../components/tickets/TicketInfoCard.js';
import TicketHistoryTimeline from '../../components/tickets/TicketHistoryTimeline.js';
import TicketCommentsPanel from '../../components/tickets/TicketCommentsPanel.js';
import TicketFormModal from '../../components/tickets/TicketFormModal.js';
import AssignTechnicianModal from '../../components/tickets/AssignTechnicianModal.js';

loadStyle(new URL('./TicketDetail.css', import.meta.url).href);

const STATUS_SUCCESS_MESSAGES = {
    EN_PROCESO: 'Atención del ticket iniciada.',
    RESUELTA: 'Ticket marcado como resuelto.',
    CERRADA: 'Ticket cerrado correctamente.'
};

export default {
    render() {
        const wrapper = document.createElement('div');
        wrapper.id = 'ticket-detail-page';
        wrapper.className = 'ticket-detail-page';

        const topbar = document.createElement('div');
        topbar.className = 'ticket-detail-topbar';
        topbar.appendChild(
            Link({
                to: '/dashboard/tickets',
                text: 'Volver a la lista',
                icon: 'fa-solid fa-arrow-left',
                iconSize: 14,
                className: 'back-link'
            })
        );

        const contentSlot = document.createElement('div');
        contentSlot.id = 'ticket-detail-slot';
        contentSlot.className = 'ticket-detail-content';

        wrapper.appendChild(topbar);
        wrapper.appendChild(contentSlot);
        return wrapper;
    },

    mount(container, params, signal) {
        emitEvent('topbar:title', {
            title: 'Detalle del Ticket',
            subtitle: 'Seguimiento, historial inmutable y comentarios cronológicos.'
        });

        const pageEl = container.querySelector('#ticket-detail-page');
        const slot = container.querySelector('#ticket-detail-slot');
        const currentUser = getCurrentUser();
        const role = getUserRole(currentUser);
        const ticketId = params?.id;

        let activeTab = 'history';
        let activeRequestController = null;

        const ticketFormModal =
            role === 'USER'
                ? TicketFormModal({
                      signal,
                      onSaved: () => loadDetail()
                  })
                : null;

        const assignModal =
            role === 'ADMIN'
                ? AssignTechnicianModal({
                      signal,
                      onAssigned: () => loadDetail()
                  })
                : null;

        if (ticketFormModal) pageEl.appendChild(ticketFormModal.element);
        if (assignModal) pageEl.appendChild(assignModal.element);

        const handleChangeStatus = async (nextStatus, triggerBtn) => {
            if (!ticketId) return;
            if (triggerBtn) triggerBtn.disabled = true;

            try {
                await cambiarEstadoTicket(ticketId, nextStatus);
                emitEvent('toast:show', {
                    message: STATUS_SUCCESS_MESSAGES[nextStatus] || 'Estado actualizado correctamente.',
                    type: 'success'
                });
                await loadDetail();
            } catch (err) {
                emitEvent('toast:show', {
                    message: err.message || 'No se pudo actualizar el estado del ticket.',
                    type: 'error'
                });
                if (triggerBtn) triggerBtn.disabled = false;
            }
        };

        const renderDetail = (ticket, history, comments, slaStatus) => {
            slot.replaceChildren();

            slot.appendChild(
                TicketDetailHeader({
                    ticket,
                    currentUser,
                    onEdit: (t) => ticketFormModal?.openForEdit(t),
                    onAssign: (t) => assignModal?.openForTicket(t),
                    onChangeStatus: handleChangeStatus
                })
            );

            slot.appendChild(TicketSlaCard({ ticket, slaStatus }));

            const grid = document.createElement('section');
            grid.className = 'detail-grid';

            grid.appendChild(TicketInfoCard({ ticket }));

            const activityCard = document.createElement('article');
            activityCard.className = 'card ticket-activity-card';

            const historyContent = TicketHistoryTimeline({ history });
            const commentsContent = TicketCommentsPanel({
                ticket,
                comments,
                currentUser,
                signal,
                onCommentCreated: () => {
                    activeTab = 'comments';
                    loadDetail();
                }
            });

            const tabs = Tabs({
                ariaLabel: 'Historial y comentarios del ticket',
                initialTab: activeTab,
                signal,
                items: [
                    {
                        id: 'history',
                        label: `Historial (${Array.isArray(history) ? history.length : 0})`,
                        content: historyContent
                    },
                    {
                        id: 'comments',
                        label: `Comentarios (${Array.isArray(comments) ? comments.length : 0})`,
                        content: commentsContent
                    }
                ]
            });

            tabs.element.querySelectorAll('.ui-tab-btn').forEach((btn) => {
                btn.addEventListener(
                    'click',
                    () => {
                        activeTab = btn.id === 'tab-comments' ? 'comments' : 'history';
                    },
                    { signal }
                );
            });

            activityCard.appendChild(tabs.element);
            grid.appendChild(activityCard);
            slot.appendChild(grid);
        };

        const loadDetail = async () => {
            if (!ticketId || !/^\d+$/.test(String(ticketId))) {
                slot.replaceChildren(
                    ErrorState({
                        title: 'Ticket inválido',
                        message: 'El identificador del ticket no es válido.'
                    })
                );
                return;
            }

            if (activeRequestController) {
                activeRequestController.abort();
            }
            activeRequestController = new AbortController();

            const onViewAbort = () => activeRequestController?.abort();
            signal.addEventListener('abort', onViewAbort, { once: true });

            slot.replaceChildren(Loader('Cargando detalle del ticket...'));

            try {
                const reqSignal = activeRequestController.signal;
                const [ticket, history, comments, slaStatus] = await Promise.all([
                    obtenerTicket(ticketId, reqSignal),
                    listarHistorialTicket(ticketId, reqSignal),
                    listarComentariosTicket(ticketId, reqSignal),
                    obtenerEstadoSlaTicket(ticketId, reqSignal).catch(() => null)
                ]);

                if (signal.aborted) return;
                renderDetail(ticket, history, comments, slaStatus);
            } catch (err) {
                if (err.name === 'AbortError' || signal.aborted) return;
                slot.replaceChildren(
                    ErrorState({
                        title: 'No se pudo cargar el ticket',
                        message: err.message || 'Verifica tus permisos o intenta nuevamente.',
                        onRetry: loadDetail
                    })
                );
            }
        };

        loadDetail();
    }
};
