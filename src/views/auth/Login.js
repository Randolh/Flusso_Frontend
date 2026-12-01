import { loadStyle, qs } from '../../core/dom.js';
import { CONFIG } from '../../config.js';
import { isEmail, minLength } from '../../core/validators.js';
import { login } from '../../services/authService.js';
import { router } from '../../core/router.js';
import PublicLayout from '../../layouts/PublicLayout.js';
import AuthCardLayout from '../../components/containers/AuthCardLayout.js';

loadStyle(new URL('./Login.css', import.meta.url).href);

export default {
    render() {
        const form = document.createElement('form');
        form.id = 'loginForm';
        form.className = 'login-form';
        form.noValidate = true;

        const errorBox = document.createElement('div');
        errorBox.id = 'loginError';
        errorBox.className = 'login-error';
        errorBox.hidden = true;
        form.appendChild(errorBox);

        // Campo correo
        const emailField = document.createElement('div');
        emailField.className = 'login-field';

        const emailLabel = document.createElement('label');
        emailLabel.htmlFor = 'loginEmail';
        emailLabel.textContent = 'Correo electronico';

        const emailInput = document.createElement('input');
        emailInput.type = 'email';
        emailInput.id = 'loginEmail';
        emailInput.className = 'login-input';
        emailInput.placeholder = 'admin@demo.com';
        emailInput.required = true;
        emailInput.autocomplete = 'username';

        emailField.appendChild(emailLabel);
        emailField.appendChild(emailInput);
        form.appendChild(emailField);

        // Campo contrasena
        const passwordField = document.createElement('div');
        passwordField.className = 'login-field';

        const passwordLabel = document.createElement('label');
        passwordLabel.htmlFor = 'loginPassword';
        passwordLabel.textContent = 'Contrasena';

        const passwordInput = document.createElement('input');
        passwordInput.type = 'password';
        passwordInput.id = 'loginPassword';
        passwordInput.className = 'login-input';
        passwordInput.placeholder = '123456';
        passwordInput.required = true;
        passwordInput.autocomplete = 'current-password';

        passwordField.appendChild(passwordLabel);
        passwordField.appendChild(passwordInput);
        form.appendChild(passwordField);

        // Boton enviar
        const submitBtn = document.createElement('button');
        submitBtn.type = 'submit';
        submitBtn.id = 'loginSubmit';
        submitBtn.className = 'btn btn-primary login-submit';
        submitBtn.textContent = 'Entrar';
        form.appendChild(submitBtn);

        const content = [form];

        if (CONFIG.MOCK_AUTH) {
            const hint = document.createElement('p');
            hint.className = 'login-hint';
            hint.textContent = 'Demo (pass 123456): admin@demo.com o user@demo.com';
            content.push(hint);
        }

        return PublicLayout({
            content: AuthCardLayout({
                title: CONFIG.APP_NAME,
                subtitle: 'Inicia sesion para continuar',
                content
            })
        });
    },

    mount(container, params, signal) {
        const form = qs('#loginForm', container);
        const emailInput = qs('#loginEmail', container);
        const passwordInput = qs('#loginPassword', container);
        const errorBox = qs('#loginError', container);
        const submitBtn = qs('#loginSubmit', container);

        const showError = (msg) => {
            errorBox.textContent = msg;
            errorBox.hidden = false;
        };

        form.addEventListener(
            'submit',
            async (e) => {
                e.preventDefault();
                errorBox.hidden = true;

                const email = emailInput.value.trim();
                const password = passwordInput.value;

                if (!isEmail(email)) {
                    showError('Ingresa un correo electronico valido.');
                    return;
                }
                if (!minLength(password, 4)) {
                    showError('La contrasena debe tener al menos 4 caracteres.');
                    return;
                }

                submitBtn.disabled = true;
                submitBtn.textContent = 'Ingresando...';

                try {
                    await login(email, password);
                    const nextUrl =
                        params.next && params.next !== '/' ? params.next : CONFIG.DEFAULT_AUTH_ROUTE;
                    router.navigate(nextUrl);
                } catch (err) {
                    showError(err.message || 'No se pudo iniciar sesion.');
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Entrar';
                }
            },
            { signal }
        );
    }
};
