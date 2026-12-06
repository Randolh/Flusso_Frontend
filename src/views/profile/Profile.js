import { loadStyle } from '../../core/dom.js';
import { emitEvent } from '../../core/events.js';
import { fetchCurrentUser } from '../../services/authService.js';
import { Loader, ErrorState } from '../../components/ui/StateViews.js';
import Icon from '../../components/ui/Icon.js';
import ProfileHeader from '../../components/profile/ProfileHeader.js';
import ProfileDetails from '../../components/profile/ProfileDetails.js';

loadStyle(new URL('./Profile.css', import.meta.url).href);

function buildActions() {
    const actions = document.createElement('div');
    actions.className = 'profile-actions';

    const hint = document.createElement('span');
    hint.className = 'form-hint';
    hint.textContent = 'Información obtenida en tiempo real desde el servidor.';

    const logoutBtn = document.createElement('button');
    logoutBtn.type = 'button';
    logoutBtn.className = 'btn btn-danger';
    logoutBtn.appendChild(Icon({ name: 'fa-solid fa-right-from-bracket', size: 14 }));

    const logoutText = document.createElement('span');
    logoutText.textContent = 'Cerrar sesión';
    logoutBtn.appendChild(logoutText);

    // Se usa el mismo evento que el boton del Sidebar, asi el cierre de sesion queda en un solo lugar
    logoutBtn.addEventListener('click', () => emitEvent('auth:logout'));

    actions.appendChild(hint);
    actions.appendChild(logoutBtn);
    return actions;
}

export default {
    render() {
        const card = document.createElement('section');
        card.id = 'profile-card';
        card.className = 'profile-card';
        card.setAttribute('aria-label', 'Información del usuario autenticado');
        return card;
    },

    mount(container, params, signal) {
        emitEvent('topbar:title', {
            title: 'Mi Perfil',
            subtitle: 'Consulta la información de tu cuenta.'
        });

        const card = container.querySelector('#profile-card');

        const loadProfile = async () => {
            card.replaceChildren(Loader('Cargando perfil...'));

            try {
                // fetchCurrentUser consulta GET /api/users/me y de paso actualiza la sesion guardada
                const { user } = await fetchCurrentUser();
                if (signal.aborted) return;

                card.replaceChildren(
                    ProfileHeader({ user }),
                    ProfileDetails({ user }),
                    buildActions()
                );
            } catch (err) {
                if (signal.aborted) return;
                card.replaceChildren(
                    ErrorState({
                        title: 'No se pudo cargar tu perfil',
                        message: err.message || 'Verifica tu conexión e intenta nuevamente.',
                        onRetry: loadProfile
                    })
                );
            }
        };

        loadProfile();
    }
};
