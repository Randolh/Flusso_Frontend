import Icon from '../ui/Icon.js';

export function createFormField({
    id,
    label,
    type = 'text',
    placeholder = '',
    autocomplete = '',
    required = true,
    hint = ''
}) {
    const group = document.createElement('div');
    group.className = 'form-group';

    const labelEl = document.createElement('label');
    labelEl.className = 'form-label';
    labelEl.htmlFor = id;
    labelEl.appendChild(document.createTextNode(`${label} `));

    if (required) {
        const req = document.createElement('span');
        req.className = 'required';
        req.textContent = '*';
        labelEl.appendChild(req);
    }

    const input = document.createElement('input');
    input.className = 'form-control';
    input.id = id;
    input.type = type;
    input.placeholder = placeholder;
    if (autocomplete) input.autocomplete = autocomplete;
    input.required = required;

    group.appendChild(labelEl);
    group.appendChild(input);

    if (hint) {
        const hintEl = document.createElement('span');
        hintEl.className = 'form-hint';
        hintEl.textContent = hint;
        group.appendChild(hintEl);
    }

    return group;
}

export function createSubmitButton(id, text, iconName) {
    const btn = document.createElement('button');
    btn.className = 'btn btn-primary auth-submit';
    btn.id = id;
    btn.type = 'submit';
    btn.appendChild(Icon({ name: iconName, size: 15 }));

    const span = document.createElement('span');
    span.textContent = text;
    btn.appendChild(span);

    return btn;
}

export function createSwitchNote(promptText, linkText, targetTab) {
    const note = document.createElement('p');
    note.className = 'auth-note';
    note.appendChild(document.createTextNode(`${promptText} `));

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = linkText;
    btn.dataset.switch = targetTab;
    note.appendChild(btn);

    return note;
}
