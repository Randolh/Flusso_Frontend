import PublicLayout from '../../layouts/PublicLayout.js';
import AuthCardLayout from '../../components/containers/AuthCardLayout.js';
import Link from '../../components/ui/Link.js';

export default {
    render(params) {
        const nextQuery = params.next ? `?next=${encodeURIComponent(params.next)}` : '';

        const loginLink = Link({
            to: `/login${nextQuery}`,
            text: 'Ir al login',
            className: 'btn btn-primary'
        });

        return PublicLayout({
            content: AuthCardLayout({
                title: '403 - Acceso denegado',
                subtitle: 'No tienes sesion activa o los permisos necesarios para ver esta pagina.',
                content: [loginLink]
            })
        });
    }
};
