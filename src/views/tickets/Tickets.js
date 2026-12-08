import { loadStyle } from '../../core/dom.js';
import { getCurrentUser } from '../../core/auth.js';
import { emitEvent } from '../../core/events.js';
import { listarTickets, listarTicketsVencidos } from '../../services/ticketService.js';
import Icon from '../../components/ui/Icon.js';
import Pagination from '../../components/ui/Pagination.js';
import { Loader, EmptyState, ErrorState } from '../../components/ui/StateViews.js';
import TicketFilters from '../../components/tickets/TicketFilters.js';
import TicketTable from '../../components/tickets/TicketTable.js';
import TicketFormModal from '../../components/tickets/TicketFormModal.js';
import AssignTechnicianModal from '../../components/tickets/AssignTechnicianModal.js';

loadStyle(new URL('./Tickets.css', import.meta.url).href);

const ROLE_HEADER = {
    ADMIN: {
        title: 'Todos los Tickets',
        subtitle: 'Supervisa todas las solicitudes, filtra incidencias y gestiona asignaciones.'
    },
    TECHNICIAN: {
        title: 'Tickets Asignados',
        subtitle: 'Consulta y atiende los tickets que tienes asignados.'
    },
    USER: {
        title: 'Mis Tickets',
        subtitle: 'Consulta, filtra y da seguimiento a tus incidencias tecnológicas.'
    }
};

function parseSearchQuery(raw) {
    if (!raw) return { id: undefined, search: undefined };
    const normalized = raw.replace(/^#?TK-/i, '').trim();
    if (/^\d+$/.test(normalized)) {
        return { id: Number(normalized), search: undefined };
    }
    return { id: undefined, search: raw };
}

export default {
    render() {
        const user = getCurrentUser();
        const role = String(user?.role || user?.rol || 'USER').toUpperCase();

        const contentWrapper = document.createElement('div');
        contentWrapper.id = 'tickets-view-body';
        contentWrapper.className = 'tickets-page';

        if (role === 'USER' || role === 'ADMIN') {
            const toolbar = document.createElement('div');
            toolbar.className = 'tickets-toolbar';

            if (role === 'USER') {
                const newBtn = document.createElement('button');
                newBtn.type = 'button';
                newBtn.id = 'btn-open-ticket-modal';
                newBtn.className = 'btn btn-primary';
                newBtn.appendChild(Icon({ name: 'fa-solid fa-plus', size: 14 }));

                const newBtnText = document.createElement('span');
                newBtnText.textContent = 'Nuevo Ticket';
                newBtn.appendChild(newBtnText);

                toolbar.appendChild(newBtn);
            }

            if (role === 'ADMIN') {
                const overdueBtn = document.createElement('button');
                overdueBtn.type = 'button';
                overdueBtn.id = 'btn-toggle-overdue-sla';
                overdueBtn.className = 'btn btn-secondary';
                overdueBtn.appendChild(Icon({ name: 'fa-solid fa-triangle-exclamation', size: 14 }));

                const overdueText = document.createElement('span');
                overdueText.textContent = 'Ver SLA vencidos';
                overdueBtn.appendChild(overdueText);

                toolbar.appendChild(overdueBtn);
            }

            contentWrapper.appendChild(toolbar);
        }

        const listCard = document.createElement('section');
        listCard.className = 'tickets-card';
        listCard.setAttribute('aria-label', 'Listado de tickets');

        const listSlot = document.createElement('div');
        listSlot.id = 'tickets-list-slot';
        listSlot.className = 'tickets-list-container';
        listCard.appendChild(listSlot);

        contentWrapper.appendChild(listCard);
        return contentWrapper;
    },

    mount(container, params, signal) {
        const currentUser = getCurrentUser();
        const role = String(currentUser?.role || currentUser?.rol || 'USER').toUpperCase();
        const headerInfo = ROLE_HEADER[role] || ROLE_HEADER.USER;

        emitEvent('topbar:title', headerInfo);

        const bodyEl = container.querySelector('#tickets-view-body');
        const listSlot = container.querySelector('#tickets-list-slot');
        const openModalBtn = container.querySelector('#btn-open-ticket-modal');
        const toggleOverdueBtn = container.querySelector('#btn-toggle-overdue-sla');

        const state = {
            page: 0,
            size: 10,
            sort: 'fechaCreacion,desc',
            rawSearch: '',
            status: '',
            priority: '',
            category: '',
            onlyOverdue: false
        };

        let activeRequestController = null;

        const loadTickets = async () => {
            if (activeRequestController) {
                activeRequestController.abort();
            }
            activeRequestController = new AbortController();

            const onViewAbort = () => activeRequestController?.abort();
            signal.addEventListener('abort', onViewAbort, { once: true });

            listSlot.replaceChildren(Loader(state.onlyOverdue ? 'Cargando tickets con SLA vencido...' : 'Cargando tickets...'));

            if (state.onlyOverdue) {
                try {
                    const overdueItems = await listarTicketsVencidos(activeRequestController.signal);
                    const items = Array.isArray(overdueItems) ? overdueItems : [];

                    if (items.length === 0) {
                        listSlot.replaceChildren(
                            EmptyState({
                                title: 'Sin tickets vencidos',
                                message: 'Todos los tickets activos se encuentran dentro de su SLA.'
                            })
                        );
                        return;
                    }

                    const tableEl = TicketTable({
                        tickets: items,
                        currentUser,
                        onEdit: (ticket) => formModal.openForEdit(ticket),
                        onAssign: (ticket) => assignModal?.openForTicket(ticket)
                    });
                    listSlot.replaceChildren(tableEl);
                } catch (err) {
                    if (err.name === 'AbortError') return;
                    listSlot.replaceChildren(
                        ErrorState({
                            title: 'No se pudieron cargar los tickets vencidos',
                            message: err.message || 'Verifica tu conexión e intenta nuevamente.',
                            onRetry: loadTickets
                        })
                    );
                }
                return;
            }

            const { id, search } = parseSearchQuery(state.rawSearch);
            const queryParams = {
                page: state.page,
                size: state.size,
                sort: state.sort,
                id,
                search,
                status: state.status,
                priority: state.priority,
                category: state.category
            };

            try {
                const pageData = await listarTickets(queryParams, activeRequestController.signal);
                const items = pageData?.contenido || [];

                if (items.length === 0) {
                    listSlot.replaceChildren(
                        EmptyState({
                            title: 'No se encontraron tickets',
                            message:
                                role === 'USER'
                                    ? 'Prueba ajustando los filtros o crea un nuevo ticket.'
                                    : 'No hay tickets que coincidan con los filtros actuales.'
                        })
                    );
                    return;
                }

                const tableEl = TicketTable({
                    tickets: items,
                    currentUser,
                    onEdit: (ticket) => formModal.openForEdit(ticket),
                    onAssign: (ticket) => assignModal?.openForTicket(ticket)
                });

                const paginationEl = Pagination({
                    page: pageData.pagina ?? state.page,
                    size: pageData.tamanio ?? state.size,
                    totalElements: pageData.totalElementos ?? items.length,
                    totalPages: pageData.totalPaginas ?? 1,
                    itemLabel: 'tickets',
                    onPageChange: (nextPage) => {
                        state.page = nextPage;
                        loadTickets();
                    }
                });

                listSlot.replaceChildren(tableEl, paginationEl);
            } catch (err) {
                if (err.name === 'AbortError') return;
                listSlot.replaceChildren(
                    ErrorState({
                        title: 'No se pudieron cargar los tickets',
                        message: err.message || 'Verifica tu conexión e intenta nuevamente.',
                        onRetry: loadTickets
                    })
                );
            }
        };

        const filters = TicketFilters({
            signal,
            onFilterChange: (nextFilters) => {
                Object.assign(state, nextFilters, { page: 0 });
                loadTickets();
            }
        });

        const formModal = TicketFormModal({
            signal,
            onSaved: loadTickets
        });

        const assignModal =
            role === 'ADMIN'
                ? AssignTechnicianModal({
                      signal,
                      onAssigned: loadTickets
                  })
                : null;

        bodyEl.insertBefore(filters.element, listSlot.parentElement);
        bodyEl.appendChild(formModal.element);
        if (assignModal) {
            bodyEl.appendChild(assignModal.element);
        }

        if (openModalBtn) {
            openModalBtn.addEventListener('click', () => formModal.openForCreate(), { signal });
        }

        if (toggleOverdueBtn) {
            toggleOverdueBtn.addEventListener(
                'click',
                () => {
                    state.onlyOverdue = !state.onlyOverdue;
                    const labelEl = toggleOverdueBtn.querySelector('span');
                    if (labelEl) {
                        labelEl.textContent = state.onlyOverdue ? 'Ver todos los tickets' : 'Ver SLA vencidos';
                    }
                    toggleOverdueBtn.classList.toggle('btn-danger', state.onlyOverdue);
                    toggleOverdueBtn.classList.toggle('btn-secondary', !state.onlyOverdue);
                    filters.element.style.display = state.onlyOverdue ? 'none' : '';
                    loadTickets();
                },
                { signal }
            );
        }

        if (role === 'USER' && params?.new === '1') {
            formModal.openForCreate();
        }

        loadTickets();
    }
};
