import { loadStyle } from '../../core/dom.js';
import FormField from '../ui/FormField.js';

loadStyle(new URL('./AuditFilters.css', import.meta.url).href);

// Se dejaron solo los tipos de entidad que hoy registra el backend (TicketService y UsuarioService)
const ENTITY_OPTIONS = [
    { value: '', label: 'Todas' },
    { value: 'TICKET', label: 'TICKET' },
    { value: 'USER', label: 'USER' }
];

export default function AuditFilters({ onFilterChange, signal } = {}) {
    const section = document.createElement('section');
    section.className = 'audit-filters-card';
    section.setAttribute('aria-label', 'Búsqueda y filtros de la bitácora');

    const form = document.createElement('form');
    form.className = 'audit-filters';

    const searchField = FormField({
        id: 'search-audit',
        label: 'Buscar en bitácora',
        type: 'search',
        placeholder: 'Buscar por usuario, acción o entidad...'
    });
    const entityField = FormField({
        id: 'filter-audit-entity',
        label: 'Entidad',
        as: 'select',
        options: ENTITY_OPTIONS
    });
    const dateField = FormField({
        id: 'filter-audit-date',
        label: 'Fecha',
        type: 'date'
    });

    const resetBtn = document.createElement('button');
    resetBtn.type = 'reset';
    resetBtn.className = 'btn btn-secondary';
    resetBtn.textContent = 'Limpiar';

    form.appendChild(searchField.group);
    form.appendChild(entityField.group);
    form.appendChild(dateField.group);
    form.appendChild(resetBtn);
    section.appendChild(form);

    const readFilters = () => ({
        search: searchField.control.value.trim(),
        entityType: entityField.control.value,
        date: dateField.control.value
    });

    // Igual que en TicketFilters: la busqueda espera 300ms para no pedir a la API en cada tecla
    let debounceTimer = null;
    const emitChange = () => onFilterChange?.(readFilters());

    searchField.control.addEventListener(
        'input',
        () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(emitChange, 300);
        },
        { signal }
    );

    [entityField.control, dateField.control].forEach((control) => {
        control.addEventListener('change', emitChange, { signal });
    });

    form.addEventListener(
        'submit',
        (e) => {
            e.preventDefault();
            clearTimeout(debounceTimer);
            emitChange();
        },
        { signal }
    );

    form.addEventListener(
        'reset',
        () => {
            clearTimeout(debounceTimer);
            setTimeout(emitChange, 0);
        },
        { signal }
    );

    if (signal) {
        signal.addEventListener('abort', () => clearTimeout(debounceTimer), { once: true });
    }

    return {
        element: section,
        getFilters: readFilters
    };
}
