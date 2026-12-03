import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./FormField.css', import.meta.url).href);

export default function FormField({
    id,
    label,
    as = 'input',
    type = 'text',
    placeholder = '',
    value = '',
    options = [],
    rows = 4,
    required = false,
    hint = ''
} = {}) {
    const group = document.createElement('div');
    group.className = 'form-group';

    if (label) {
        const labelEl = document.createElement('label');
        labelEl.className = 'form-label';
        if (id) labelEl.htmlFor = id;
        labelEl.appendChild(document.createTextNode(`${label} `));

        if (required) {
            const req = document.createElement('span');
            req.className = 'required';
            req.textContent = '*';
            labelEl.appendChild(req);
        }

        group.appendChild(labelEl);
    }

    let control;
    if (as === 'select') {
        control = document.createElement('select');
        options.forEach((opt) => {
            const optionEl = document.createElement('option');
            optionEl.value = opt.value ?? opt;
            optionEl.textContent = opt.label ?? opt;
            control.appendChild(optionEl);
        });
    } else if (as === 'textarea') {
        control = document.createElement('textarea');
        control.rows = rows;
        if (placeholder) control.placeholder = placeholder;
    } else {
        control = document.createElement('input');
        control.type = type;
        if (placeholder) control.placeholder = placeholder;
    }

    control.className = 'form-control';
    if (id) control.id = id;
    if (required) control.required = true;
    if (value !== undefined && value !== null && value !== '') {
        control.value = value;
    }

    group.appendChild(control);

    if (hint) {
        const hintEl = document.createElement('span');
        hintEl.className = 'form-hint';
        hintEl.textContent = hint;
        group.appendChild(hintEl);
    }

    return { group, control };
}
