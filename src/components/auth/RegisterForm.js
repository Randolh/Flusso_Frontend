import { createFormField, createSubmitButton, createSwitchNote } from './AuthFormControls.js';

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
    form.appendChild(
        createFormField({
            id: 'reg-password',
            label: 'Contraseña',
            type: 'password',
            placeholder: 'Mínimo 8 caracteres',
            autocomplete: 'new-password',
            hint: 'Debe tener entre 8 y 72 caracteres.'
        })
    );
    form.appendChild(createSubmitButton('reg-submit', 'Crear Cuenta', 'fa-solid fa-user-plus'));
    form.appendChild(createSwitchNote('¿Ya tienes una cuenta?', 'Inicia sesión', 'login'));

    return form;
}
