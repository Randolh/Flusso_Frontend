import { loadStyle } from '../../core/dom.js';
import { emitEvent } from '../../core/events.js';
import { listarAuditoria } from '../../services/auditService.js';
import Pagination from '../../components/ui/Pagination.js';
import { Loader, EmptyState, ErrorState } from '../../components/ui/StateViews.js';
import AuditFilters from '../../components/audit/AuditFilters.js';
import AuditTable from '../../components/audit/AuditTable.js';

loadStyle(new URL('./Audit.css', import.meta.url).href);

export default {
    render() {
        const contentWrapper = document.createElement('div');
        contentWrapper.id = 'audit-view-body';
        contentWrapper.className = 'audit-page';

        const listCard = document.createElement('section');
        listCard.className = 'audit-card';
        listCard.setAttribute('aria-label', 'Registros de auditoría');

        const listSlot = document.createElement('div');
        listSlot.id = 'audit-list-slot';
        listSlot.className = 'audit-list-container';
        listCard.appendChild(listSlot);

        contentWrapper.appendChild(listCard);
        return contentWrapper;
    },

    mount(container, params, signal) {
        emitEvent('topbar:title', {
            title: 'Bitácora de Auditoría',
            subtitle: 'Registro inmutable de operaciones administrativas del sistema.'
        });

        const bodyEl = container.querySelector('#audit-view-body');
        const listSlot = container.querySelector('#audit-list-slot');

        const state = {
            page: 0,
            size: 10,
            search: '',
            entityType: '',
            date: ''
        };

        let activeRequestController = null;

        // Se sigue el mismo flujo de Tickets.js: cancelar la peticion anterior, mostrar loader y pintar
        const loadRegistros = async () => {
            if (activeRequestController) {
                activeRequestController.abort();
            }
            activeRequestController = new AbortController();

            const onViewAbort = () => activeRequestController?.abort();
            signal.addEventListener('abort', onViewAbort, { once: true });

            listSlot.replaceChildren(Loader('Cargando bitácora...'));

            const queryParams = {
                page: state.page,
                size: state.size,
                search: state.search,
                entityType: state.entityType,
                date: state.date
            };

            try {
                const pageData = await listarAuditoria(queryParams, activeRequestController.signal);
                const items = pageData?.contenido || [];

                if (items.length === 0) {
                    listSlot.replaceChildren(
                        EmptyState({
                            title: 'No hay registros de auditoría',
                            message: 'No se encontraron operaciones que coincidan con los filtros actuales.'
                        })
                    );
                    return;
                }

                const tableEl = AuditTable({ registros: items });

                const paginationEl = Pagination({
                    page: pageData.pagina ?? state.page,
                    size: pageData.tamanio ?? state.size,
                    totalElements: pageData.totalElementos ?? items.length,
                    totalPages: pageData.totalPaginas ?? 1,
                    itemLabel: 'registros',
                    onPageChange: (nextPage) => {
                        state.page = nextPage;
                        loadRegistros();
                    }
                });

                listSlot.replaceChildren(tableEl, paginationEl);
            } catch (err) {
                if (err.name === 'AbortError') return;
                listSlot.replaceChildren(
                    ErrorState({
                        title: 'No se pudo cargar la bitácora',
                        message: err.message || 'Verifica tu conexión e intenta nuevamente.',
                        onRetry: loadRegistros
                    })
                );
            }
        };

        const filters = AuditFilters({
            signal,
            onFilterChange: (nextFilters) => {
                // Al cambiar un filtro se vuelve a la primera pagina
                Object.assign(state, nextFilters, { page: 0 });
                loadRegistros();
            }
        });

        bodyEl.insertBefore(filters.element, listSlot.parentElement);

        loadRegistros();
    }
};
