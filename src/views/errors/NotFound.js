import PublicLayout from '../../layouts/PublicLayout.js';
import AuthCardLayout from '../../components/containers/AuthCardLayout.js';
import Link from '../../components/ui/Link.js';

export default {
    render() {
        const homeLink = Link({
            to: '/dashboard',
            text: 'Volver al inicio',
            className: 'btn btn-primary'
        });

        return PublicLayout({
            content: AuthCardLayout({
                title: '404 - Pagina no encontrada',
                subtitle: 'La ruta que intentas abrir no existe.',
                content: [homeLink]
            })
        });
    }
};
