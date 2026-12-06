import { loadStyle } from '../../core/dom.js';
import { CONFIG } from '../../config.js';
import { isAuthenticated } from '../../core/auth.js';
import ClassicLayout from '../../layouts/ClassicLayout.js';
import Navbar from '../../components/navigation/Navbar.js';
import Link from '../../components/ui/Link.js';
import Icon from '../../components/ui/Icon.js';

loadStyle(new URL('./Home.css', import.meta.url).href);

const FEATURES = [
    {
        icon: 'fa-solid fa-ticket',
        title: 'Gestión de tickets',
        description: 'Registra solicitudes de soporte, filtra por estado y colabora mediante comentarios.'
    },
    {
        icon: 'fa-solid fa-clock-rotate-left',
        title: 'Trazabilidad completa',
        description: 'Consulta el historial cronológico de cambios desde la apertura hasta el cierre.'
    },
    {
        icon: 'fa-solid fa-shield-halved',
        title: 'Control por roles',
        description: 'Vistas y permisos diferenciados para usuarios, técnicos y administradores.'
    }
];

export default {
    render() {
        const authed = isAuthenticated();

        const navAction = Link({
            to: authed ? '/dashboard' : '/login',
            text: authed ? 'Ir al Dashboard' : 'Iniciar sesion',
            icon: authed ? 'fa-solid fa-gauge' : 'fa-solid fa-right-to-bracket',
            className: 'btn btn-primary'
        });

        const header = Navbar({
            brand: CONFIG.APP_NAME,
            items: [
                { path: '/', label: 'Inicio', icon: 'fa-solid fa-house' }
            ],
            action: navAction
        });

        // Contenido principal
        const wrapper = document.createElement('div');
        wrapper.className = 'home-wrapper';

        const hero = document.createElement('section');
        hero.className = 'home-hero';

        const title = document.createElement('h1');
        title.className = 'home-title';
        title.textContent = `Bienvenido a ${CONFIG.APP_NAME}`;

        const subtitle = document.createElement('p');
        subtitle.className = 'home-subtitle';
        subtitle.textContent =
            'Portal de soporte técnico de TechNova Solutions para gestionar incidencias y dar seguimiento a cada solicitud.';

        const heroActions = document.createElement('div');
        heroActions.className = 'home-actions';

        heroActions.appendChild(
            Link({
                to: authed ? '/dashboard' : '/login',
                text: authed ? 'Entrar al panel' : 'Comenzar ahora',
                className: 'btn btn-primary'
            })
        );

        hero.appendChild(title);
        hero.appendChild(subtitle);
        hero.appendChild(heroActions);
        wrapper.appendChild(hero);

        const grid = document.createElement('section');
        grid.className = 'home-grid';

        FEATURES.forEach((feat) => {
            const card = document.createElement('article');
            card.className = 'home-card';

            const iconBox = document.createElement('div');
            iconBox.className = 'home-card-icon';
            iconBox.appendChild(Icon({ name: feat.icon, size: 20, color: 'var(--color-primary)' }));

            const cardTitle = document.createElement('h2');
            cardTitle.className = 'home-card-title';
            cardTitle.textContent = feat.title;

            const cardDesc = document.createElement('p');
            cardDesc.className = 'home-card-desc';
            cardDesc.textContent = feat.description;

            card.appendChild(iconBox);
            card.appendChild(cardTitle);
            card.appendChild(cardDesc);
            grid.appendChild(card);
        });

        wrapper.appendChild(grid);

        const footer = document.createElement('div');
        footer.className = 'home-footer';

        const copy = document.createElement('p');
        copy.className = 'home-footer-copy';
        copy.textContent = `© ${new Date().getFullYear()} ${CONFIG.APP_NAME}`;

        const devs = document.createElement('div');
        devs.className = 'home-footer-devs';

        const devsLabel = document.createElement('span');
        devsLabel.textContent = 'Developers:';
        devs.appendChild(devsLabel);

        const developers = [
            { name: 'Stefanny', url: 'https://github.com/StefannyEstevezSolares' },
            { name: 'Lesli', url: 'https://github.com/LeZuni' },
            { name: 'Randolh', url: 'https://github.com/Randolh' }
        ];

        developers.forEach((dev) => {
            const link = document.createElement('a');
            link.href = dev.url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.className = 'home-footer-link';
            link.appendChild(Icon({ name: 'fa-brands fa-github', size: 14 }));
            link.appendChild(document.createTextNode(dev.name));
            devs.appendChild(link);
        });

        footer.append(copy, devs);

        return ClassicLayout({
            header,
            content: wrapper,
            footer
        });
    }
};
