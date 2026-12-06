import Icon from '../ui/Icon.js';
import { createFormField, createSubmitButton, createSwitchNote } from './AuthFormControls.js';

const PASSWORD_RULES = [
    { key: 'length', label: '8–72 caracteres' },
    { key: 'upper', label: '1 mayúscula' },
    { key: 'lower', label: '1 minúscula' },
    { key: 'digit', label: '1 número' },
    { key: 'symbol', label: '1 símbolo (!@#...)' }
];

function createRegisterPasswordField() {
    const group = document.createElement('div');
    group.className = 'form-group';

    const labelEl = document.createElement('label');
    labelEl.className = 'form-label';
    labelEl.htmlFor = 'reg-password';
    labelEl.appendChild(document.createTextNode('Contraseña '));

    const req = document.createElement('span');
    req.className = 'required';
    req.textContent = '*';
    labelEl.appendChild(req);

    const wrap = document.createElement('div');
    wrap.className = 'auth-password-wrap';

    const input = document.createElement('input');
    input.className = 'form-control';
    input.id = 'reg-password';
    input.type = 'password';
    input.placeholder = 'Ej. Password123!';
    input.autocomplete = 'new-password';
    input.maxLength = 72;
    input.required = true;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.id = 'reg-password-toggle';
    toggleBtn.className = 'auth-password-toggle';
    toggleBtn.setAttribute('aria-label', 'Mostrar contraseña');
    toggleBtn.setAttribute('aria-pressed', 'false');
    toggleBtn.appendChild(Icon({ name: 'fa-regular fa-eye', size: 15 }));

    wrap.append(input, toggleBtn);

    const rulesList = document.createElement('ul');
    rulesList.className = 'password-rules';
    rulesList.id = 'reg-password-rules';
    rulesList.setAttribute('aria-live', 'polite');

    PASSWORD_RULES.forEach((rule) => {
        const li = document.createElement('li');
        li.className = 'password-rule';
        li.dataset.rule = rule.key;

        const icon = document.createElement('i');
        icon.className = 'fa-regular fa-circle';
        icon.setAttribute('aria-hidden', 'true');

        const text = document.createElement('span');
        text.textContent = rule.label;

        li.append(icon, text);
        rulesList.appendChild(li);
    });

    group.append(labelEl, wrap, rulesList);
    return group;
}

export default function RegisterForm() {
    const form = document.createElement('form');
    form.className = 'auth-form';
    form.id = 'form-register';
    form.hidden = true;
    form.noValidate = true;

    const header = document.createElement('div');
    header.className = 'auth-header';

    const title = document.createElement('h2');
    title.textContent = 'Crear cuenta';

    const subtitle = document.createElement('p');
    subtitle.textContent = 'El registro público asigna automáticamente el rol USER';

    header.appendChild(title);
    header.appendChild(subtitle);

    form.appendChild(header);
    form.appendChild(
        createFormField({
            id: 'reg-name',
            label: 'Nombre completo',
            type: 'text',
            placeholder: 'Claire Redfield',
            autocomplete: 'name'
        })
    );
    form.appendChild(
        createFormField({
            id: 'reg-email',
            label: 'Correo electrónico',
            type: 'email',
            placeholder: 'usuario@technova.com',
            autocomplete: 'email'
        })
    );
    form.appendChild(createRegisterPasswordField());
    form.appendChild(createSubmitButton('reg-submit', 'Crear Cuenta', 'fa-solid fa-user-plus'));
    form.appendChild(createSwitchNote('¿Ya tienes una cuenta?', 'Inicia sesión', 'login'));

    return form;
}
