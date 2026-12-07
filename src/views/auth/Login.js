import { loadStyle, qs, qsa } from '../../core/dom.js';
import { CONFIG } from '../../config.js';
import { isEmail, isRequired, minLength } from '../../core/validators.js';
import { emitEvent } from '../../core/events.js';
import { consumeSessionExpired } from '../../core/auth.js';
import { login, register } from '../../services/authService.js';
import { router } from '../../core/router.js';
import PublicLayout from '../../layouts/PublicLayout.js';
import AuthHero from '../../components/auth/AuthHero.js';
import LoginForm from '../../components/auth/LoginForm.js';
import RegisterForm from '../../components/auth/RegisterForm.js';

loadStyle(new URL('./Login.css', import.meta.url).href);

function buildAuthTabs() {
    const tabs = document.createElement('div');
    tabs.className = 'auth-tabs';
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', 'Modo de autenticación');

    const items = [
        { mode: 'login', label: 'Iniciar Sesión', active: true },
        { mode: 'register', label: 'Registro', active: false }
    ];

    items.forEach(({ mode, label, active }) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = active ? 'auth-tab is-active' : 'auth-tab';
        btn.textContent = label;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(active));
        btn.dataset.tab = mode;
        tabs.appendChild(btn);
    });

    return tabs;
}

export default {
    render() {
        const page = document.createElement('div');
        page.className = 'auth-page';

        const container = document.createElement('div');
        container.className = 'auth-container';

        const card = document.createElement('section');
        card.className = 'auth-split-card';
        card.setAttribute('aria-label', `Acceso a la plataforma ${CONFIG.APP_NAME}`);

        const panel = document.createElement('div');
        panel.className = 'auth-panel';

        const viewport = document.createElement('div');
        viewport.className = 'auth-forms-viewport';

        const track = document.createElement('div');
        track.className = 'auth-forms-track';

        const registerForm = RegisterForm();
        registerForm.hidden = false;

        track.appendChild(LoginForm());
        track.appendChild(registerForm);
        viewport.appendChild(track);

        panel.appendChild(buildAuthTabs());
        panel.appendChild(viewport);

        card.appendChild(AuthHero());
        card.appendChild(panel);
        container.appendChild(card);
        page.appendChild(container);

        return PublicLayout({ content: page });
    },

    mount(container, params, signal) {
        const tabs = qsa('.auth-tab', container);
        const switchBtns = qsa('[data-switch]', container);

        const track = qs('.auth-forms-track', container);
        const loginForm = qs('#form-login', container);
        const loginEmail = qs('#login-email', container);
        const loginPassword = qs('#login-password', container);
        const loginSubmit = qs('#login-submit', container);

        const regForm = qs('#form-register', container);
        const regName = qs('#reg-name', container);
        const regEmail = qs('#reg-email', container);
        const regPassword = qs('#reg-password', container);
        const regPasswordToggle = qs('#reg-password-toggle', container);
        const regPasswordRules = qsa('#reg-password-rules .password-rule', container);
        const regSubmit = qs('#reg-submit', container);

        const evaluatePasswordRules = (value = '') => ({
            length: value.length >= 8 && value.length <= 72,
            upper: /\p{Lu}/u.test(value),
            lower: /\p{Ll}/u.test(value),
            digit: /\d/.test(value),
            symbol: /[^\p{L}\p{N}\s]/u.test(value)
        });

        const updatePasswordRulesUI = (value = '') => {
            const status = evaluatePasswordRules(value);
            regPasswordRules.forEach((item) => {
                const met = Boolean(status[item.dataset.rule]);
                item.classList.toggle('is-valid', met);
                const icon = item.querySelector('i');
                if (icon) {
                    icon.className = met ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle';
                }
            });
            return status;
        };

        regPassword?.addEventListener(
            'input',
            () => updatePasswordRulesUI(regPassword.value),
            { signal }
        );

        regPasswordToggle?.addEventListener(
            'click',
            () => {
                const show = regPassword.type === 'password';
                regPassword.type = show ? 'text' : 'password';
                regPasswordToggle.setAttribute('aria-pressed', String(show));
                regPasswordToggle.setAttribute(
                    'aria-label',
                    show ? 'Ocultar contraseña' : 'Mostrar contraseña'
                );
                const icon = regPasswordToggle.querySelector('i');
                if (icon) {
                    icon.className = show ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye';
                }
            },
            { signal }
        );

        const showFeedback = (message, type = 'error') => {
            emitEvent('toast:show', { message, type });
        };

        if (params.expired === '1' || consumeSessionExpired()) {
            showFeedback('Tu sesión ha expirado. Inicia sesión nuevamente.', 'warning');
        }

        const setMode = (mode) => {
            const isLogin = mode === 'login';
            track.classList.toggle('is-register', !isLogin);
            loginForm.inert = !isLogin;
            regForm.inert = isLogin;

            tabs.forEach((tab) => {
                const active = tab.dataset.tab === mode;
                tab.classList.toggle('is-active', active);
                tab.setAttribute('aria-selected', String(active));
            });
        };

        setMode('login');

        tabs.forEach((tab) => {
            tab.addEventListener('click', () => setMode(tab.dataset.tab), { signal });
        });

        switchBtns.forEach((btn) => {
            btn.addEventListener('click', () => setMode(btn.dataset.switch), { signal });
        });

        loginForm.addEventListener(
            'submit',
            async (e) => {
                e.preventDefault();

                const email = loginEmail.value.trim();
                const password = loginPassword.value;

                if (!isEmail(email)) {
                    showFeedback('Ingresa un correo electrónico válido.');
                    return;
                }
                if (!isRequired(password)) {
                    showFeedback('Ingresa tu contraseña.');
                    return;
                }

                loginSubmit.disabled = true;
                loginSubmit.querySelector('span').textContent = 'Ingresando...';

                try {
                    await login(email, password);
                    const nextUrl =
                        params.next && params.next !== '/' ? params.next : CONFIG.DEFAULT_AUTH_ROUTE;
                    router.navigate(nextUrl);
                } catch (err) {
                    showFeedback(err.message || 'No se pudo iniciar sesión.');
                } finally {
                    loginSubmit.disabled = false;
                    loginSubmit.querySelector('span').textContent = 'Iniciar Sesión';
                }
            },
            { signal }
        );

        regForm.addEventListener(
            'submit',
            async (e) => {
                e.preventDefault();

                const nombre = regName.value.trim();
                const email = regEmail.value.trim();
                const password = regPassword.value;

                if (!minLength(nombre, 3)) {
                    showFeedback('El nombre debe tener al menos 3 caracteres.');
                    return;
                }
                if (!isEmail(email)) {
                    showFeedback('Ingresa un correo electrónico válido.');
                    return;
                }
                if (!minLength(password, 8) || password.length > 72) {
                    showFeedback('La contraseña debe tener entre 8 y 72 caracteres.');
                    return;
                }
                const rulesStatus = evaluatePasswordRules(password);
                if (!rulesStatus.upper || !rulesStatus.lower || !rulesStatus.digit || !rulesStatus.symbol) {
                    showFeedback('La contraseña debe incluir al menos una mayúscula, una minúscula, un número y un símbolo.');
                    return;
                }

                regSubmit.disabled = true;
                regSubmit.querySelector('span').textContent = 'Creando cuenta...';

                try {
                    await register({ nombre, email, password });
                    regForm.reset();
                    updatePasswordRulesUI('');
                    if (regPassword.type !== 'password') {
                        regPasswordToggle?.click();
                    }
                    loginEmail.value = email;
                    loginPassword.value = '';
                    setMode('login');
                    showFeedback('Cuenta creada correctamente. Ya puedes iniciar sesión.', 'success');
                } catch (err) {
                    showFeedback(err.message || 'No se pudo completar el registro.');
                } finally {
                    regSubmit.disabled = false;
                    regSubmit.querySelector('span').textContent = 'Crear Cuenta';
                }
            },
            { signal }
        );
    }
};
