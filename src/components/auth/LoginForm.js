import { CONFIG } from '../../config.js';
import { createFormField, createSubmitButton, createSwitchNote } from './AuthFormControls.js';

export default function LoginForm() {
    const form = document.createElement('form');
    form.className = 'auth-form';
    form.id = 'form-login';
    form.noValidate = true;

    const header = document.createElement('div');
    header.className = 'auth-header';

    const title = document.createElement('h2');
    title.textContent = 'Bienvenido de nuevo';

    const subtitle = document.createElement('p');
    subtitle.textContent = `Inicia sesión en tu cuenta de ${CONFIG.APP_NAME}`;

    header.appendChild(title);
    header.appendChild(subtitle);

    form.appendChild(header);
    form.appendChild(
        createFormField({
            id: 'login-email',
            label: 'Correo electrónico',
            type: 'email',
            placeholder: 'usuario@technova.com',
            autocomplete: 'email'
        })
    );
    form.appendChild(
        createFormField({
            id: 'login-password',
            label: 'Contraseña',
            type: 'password',
            placeholder: '••••••••',
            autocomplete: 'current-password'
        })
    );
    form.appendChild(createSubmitButton('login-submit', 'Iniciar Sesión', 'fa-solid fa-right-to-bracket'));
    form.appendChild(createSwitchNote('¿Aún no tienes una cuenta?', 'Regístrate', 'register'));

    return form;
}
