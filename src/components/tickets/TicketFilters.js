import { loadStyle } from '../../core/dom.js';
import FormField from '../ui/FormField.js';

loadStyle(new URL('./TicketFilters.css', import.meta.url).href);

const STATUS_OPTIONS = [
    { value: '', label: 'Todos' },
    { value: 'ABIERTA', label: 'ABIERTA' },
    { value: 'ASIGNADA', label: 'ASIGNADA' },
    { value: 'EN_PROCESO', label: 'EN_PROCESO' },
    { value: 'RESUELTA', label: 'RESUELTA' },
    { value: 'CERRADA', label: 'CERRADA' }
];

const PRIORITY_OPTIONS = [
    { value: '', label: 'Todas' },
    { value: 'BAJA', label: 'BAJA' },
    { value: 'MEDIA', label: 'MEDIA' },
    { value: 'ALTA', label: 'ALTA' },
    { value: 'CRITICA', label: 'CRITICA' }
];

const CATEGORY_OPTIONS = [
    { value: '', label: 'Todas' },
    { value: 'HARDWARE', label: 'HARDWARE' },
    { value: 'SOFTWARE', label: 'SOFTWARE' },
    { value: 'REDES', label: 'REDES' },
    { value: 'ACCESOS', label: 'ACCESOS' },
    { value: 'OTROS', label: 'OTROS' }
];

const SORT_OPTIONS = [
    { value: 'fechaCreacion,desc', label: 'Más recientes' },
    { value: 'fechaCreacion,asc', label: 'Más antiguos' },
    { value: 'prioridad,desc', label: 'Mayor prioridad' },
    { value: 'prioridad,asc', label: 'Menor prioridad' }
];

export default function TicketFilters({ onFilterChange, signal } = {}) {
    const section = document.createElement('section');
    section.className = 'card filters-card';
    section.setAttribute('aria-label', 'Búsqueda y filtros de tickets');

    const form = document.createElement('form');
    form.className = 'filters-bar';

    const searchField = FormField({
        id: 'search-ticket',
        label: 'Buscar',
        type: 'search',
        placeholder: 'Buscar por ID o título...'
    });
    const statusField = FormField({
        id: 'filter-status',
        label: 'Estado',
        as: 'select',
        options: STATUS_OPTIONS
    });
    const priorityField = FormField({
        id: 'filter-priority',
        label: 'Prioridad',
        as: 'select',
        options: PRIORITY_OPTIONS
    });
    const categoryField = FormField({
        id: 'filter-category',
        label: 'Categoría',
        as: 'select',
        options: CATEGORY_OPTIONS
    });
    const sortField = FormField({
        id: 'filter-sort',
        label: 'Ordenar',
        as: 'select',
        options: SORT_OPTIONS,
        value: 'fechaCreacion,desc'
    });

    const resetBtn = document.createElement('button');
    resetBtn.type = 'reset';
    resetBtn.className = 'btn btn-secondary';
    resetBtn.textContent = 'Limpiar';

    form.appendChild(searchField.group);
    form.appendChild(statusField.group);
    form.appendChild(priorityField.group);
    form.appendChild(categoryField.group);
    form.appendChild(sortField.group);
    form.appendChild(resetBtn);
    section.appendChild(form);

    const readFilters = () => ({
        rawSearch: searchField.control.value.trim(),
        status: statusField.control.value,
        priority: priorityField.control.value,
        category: categoryField.control.value,
        sort: sortField.control.value || 'fechaCreacion,desc'
    });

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

    [statusField.control, priorityField.control, categoryField.control, sortField.control].forEach(
        (select) => {
            select.addEventListener('change', emitChange, { signal });
        }
    );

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
