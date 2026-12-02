import { CONFIG } from '../../config.js';
import { isAuthenticated, consumeSessionExpired } from '../../core/auth.js';
import PublicLayout from '../../layouts/PublicLayout.js';
import AuthCardLayout from '../../components/containers/AuthCardLayout.js';
import Link from '../../components/ui/Link.js';

export default {
    render(params) {
        const authed = isAuthenticated();
        const expired = !authed && (params.expired === '1' || consumeSessionExpired());
        const nextQuery = params.next ? `?next=${encodeURIComponent(params.next)}` : '';

        let title = '403 - Acceso denegado';
        let subtitle = 'No tienes una sesión activa para ver esta página.';
        let actionTo = `${CONFIG.LOGIN_ROUTE}${nextQuery}`;
        let actionText = 'Ir al login';

        if (authed) {
            subtitle = 'No tienes los permisos necesarios para ver esta página.';
            actionTo = CONFIG.DEFAULT_AUTH_ROUTE;
            actionText = 'Volver al dashboard';
        } else if (expired) {
            title = 'Sesión expirada';
            subtitle = 'Tu token de acceso ha expirado. Inicia sesión nuevamente para continuar.';
        }

        const actionLink = Link({
            to: actionTo,
            text: actionText,
            className: 'btn btn-primary'
        });

        return PublicLayout({
            content: AuthCardLayout({
                title,
                subtitle,
                content: [actionLink]
            })
        });
    }
};
