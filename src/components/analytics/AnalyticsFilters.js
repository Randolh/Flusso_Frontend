import { loadStyle } from '../../core/dom.js';
import { emitEvent } from '../../core/events.js';

loadStyle(new URL('./AnalyticsFilters.css', import.meta.url).href);

function formatIsoDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export function getPresetRange(preset) {
    const today = new Date();
    const todayStr = formatIsoDate(today);

    if (preset === 'all') {
        return { from: '', to: '', all: true };
    }

    if (preset === 'week') {
        const monday = new Date(today);
        const day = monday.getDay();
        const diff = day === 0 ? -6 : 1 - day;
        monday.setDate(monday.getDate() + diff);
        return { from: formatIsoDate(monday), to: todayStr, all: false };
    }

    if (preset === 'last7') {
        const start = new Date(today);
        start.setDate(start.getDate() - 6);
        return { from: formatIsoDate(start), to: todayStr, all: false };
    }

    const firstOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    return { from: formatIsoDate(firstOfMonth), to: todayStr, all: false };
}

const PRESETS = [
    { id: 'month', label: 'Mes actual' },
    { id: 'week', label: 'Esta semana' },
    { id: 'last7', label: 'Últimos 7 días' },
    { id: 'all', label: 'Histórico completo' }
];

export default function AnalyticsFilters({
    initialPreset = 'month',
    onApply,
    onRefresh,
    onExportCsv,
    onPrint,
    signal
} = {}) {
    let activePreset = initialPreset;
    let currentRange = getPresetRange(initialPreset);

    const card = document.createElement('section');
    card.className = 'analytics-filters-card';

    const topRow = document.createElement('div');
    topRow.className = 'analytics-filters-top';

    const presetsGroup = document.createElement('div');
    presetsGroup.className = 'analytics-presets';
    presetsGroup.setAttribute('role', 'group');
    presetsGroup.setAttribute('aria-label', 'Rangos rápidos');

    const presetButtons = PRESETS.map((preset) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'analytics-preset-btn';
        btn.textContent = preset.label;
        btn.dataset.preset = preset.id;

        const isActive = preset.id === activePreset;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));

        presetsGroup.appendChild(btn);
        return btn;
    });

    const topActions = document.createElement('div');
    topActions.className = 'analytics-top-actions';

    const exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'btn btn-secondary btn-sm';
    exportBtn.textContent = 'Exportar CSV';

    const printBtn = document.createElement('button');
    printBtn.type = 'button';
    printBtn.className = 'btn btn-secondary btn-sm';
    printBtn.textContent = 'Imprimir';

    const refreshBtn = document.createElement('button');
    refreshBtn.type = 'button';
    refreshBtn.className = 'btn btn-primary btn-sm analytics-refresh-btn';
    refreshBtn.textContent = 'Actualizar';

    topActions.append(exportBtn, printBtn, refreshBtn);
    topRow.append(presetsGroup, topActions);

    const form = document.createElement('form');
    form.className = 'analytics-date-form';
    form.noValidate = true;

    const fromGroup = document.createElement('div');
    fromGroup.className = 'analytics-field';
    const fromLabel = document.createElement('label');
    fromLabel.htmlFor = 'analytics-from';
    fromLabel.textContent = 'Desde';
    const fromInput = document.createElement('input');
    fromInput.type = 'date';
    fromInput.id = 'analytics-from';
    fromInput.value = currentRange.from;
    fromGroup.append(fromLabel, fromInput);

    const toGroup = document.createElement('div');
    toGroup.className = 'analytics-field';
    const toLabel = document.createElement('label');
    toLabel.htmlFor = 'analytics-to';
    toLabel.textContent = 'Hasta';
    const toInput = document.createElement('input');
    toInput.type = 'date';
    toInput.id = 'analytics-to';
    toInput.value = currentRange.to;
    toGroup.append(toLabel, toInput);

    const formActions = document.createElement('div');
    formActions.className = 'analytics-form-actions';

    const applyBtn = document.createElement('button');
    applyBtn.type = 'submit';
    applyBtn.className = 'btn btn-secondary btn-sm';
    applyBtn.textContent = 'Aplicar rango';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn btn-secondary btn-sm';
    resetBtn.textContent = 'Restablecer';

    formActions.append(applyBtn, resetBtn);
    form.append(fromGroup, toGroup, formActions);

    const rangeBadge = document.createElement('p');
    rangeBadge.className = 'analytics-range-info';
    rangeBadge.textContent = 'Mostrando: Mes actual';

    card.append(topRow, form, rangeBadge);

    const syncPresetUI = (presetId) => {
        activePreset = presetId;
        presetButtons.forEach((btn) => {
            const active = btn.dataset.preset === activePreset;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
    };

    const syncInputs = (range) => {
        fromInput.value = range.from || '';
        toInput.value = range.to || '';
    };

    const triggerApply = (range) => {
        currentRange = range;
        if (typeof onApply === 'function') {
            onApply(buildQueryParams(currentRange));
        }
    };

    presetButtons.forEach((btn) => {
        btn.addEventListener(
            'click',
            () => {
                const presetId = btn.dataset.preset;
                const range = getPresetRange(presetId);
                syncPresetUI(presetId);
                syncInputs(range);
                triggerApply(range);
            },
            { signal }
        );
    });

    form.addEventListener(
        'submit',
        (e) => {
            e.preventDefault();
            const from = fromInput.value.trim();
            const to = toInput.value.trim();

            if (from && to && from > to) {
                emitEvent('toast:show', {
                    message: 'La fecha "Desde" no puede ser mayor que "Hasta".',
                    type: 'error'
                });
                return;
            }

            syncPresetUI('');
            triggerApply({ from, to, all: false });
        },
        { signal }
    );

    resetBtn.addEventListener(
        'click',
        () => {
            const range = getPresetRange('month');
            syncPresetUI('month');
            syncInputs(range);
            triggerApply(range);
        },
        { signal }
    );

    refreshBtn.addEventListener(
        'click',
        () => {
            if (typeof onRefresh === 'function') {
                onRefresh(buildQueryParams(currentRange));
            }
        },
        { signal }
    );

    exportBtn.addEventListener(
        'click',
        () => {
            if (typeof onExportCsv === 'function') {
                onExportCsv();
            }
        },
        { signal }
    );

    printBtn.addEventListener(
        'click',
        () => {
            if (typeof onPrint === 'function') {
                onPrint();
            }
        },
        { signal }
    );

    return {
        element: card,
        getParams: () => buildQueryParams(currentRange),
        setRangeInfo: (fechaInicio, fechaFin) => {
            if (!fechaInicio && !fechaFin) {
                rangeBadge.textContent = 'Mostrando: Histórico completo';
                return;
            }
            rangeBadge.textContent = `Período aplicado: ${fechaInicio || '—'} a ${fechaFin || '—'}`;
        },
        setLoading: (loading) => {
            refreshBtn.disabled = loading;
            applyBtn.disabled = loading;
            exportBtn.disabled = loading;
        }
    };
}

export function buildQueryParams(range = {}) {
    if (range.all) {
        return { all: true };
    }
    const params = {};
    if (range.from) params.from = range.from;
    if (range.to) params.to = range.to;
    return params;
}
