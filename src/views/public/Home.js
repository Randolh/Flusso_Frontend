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
        description: 'Registra solicitudes de soporte por categoría y prioridad, filtra por estado y colabora mediante comentarios.'
    },
    {
        icon: 'fa-solid fa-clock-rotate-left',
        title: 'Trazabilidad completa',
        description: 'Consulta el historial cronológico e inmutable de cambios desde la apertura hasta el cierre del incidente.'
    },
    {
        icon: 'fa-solid fa-chart-line',
        title: 'Métricas y rendimiento',
        description: 'Visualiza tiempos promedio de resolución, carga por técnico, comparativas de período y exportación a CSV.'
    }
];

const WORKFLOW_STEPS = [
    {
        step: '01',
        icon: 'fa-solid fa-pen-to-square',
        title: 'Reporta la incidencia',
        description: 'Selecciona categoría (Hardware, Software, Redes, Accesos u Otros), prioridad y describe el problema.'
    },
    {
        step: '02',
        icon: 'fa-solid fa-user-check',
        title: 'Asignación y seguimiento',
        description: 'El equipo asigna un técnico responsable, actualiza el estado y mantiene comunicación en el hilo del ticket.'
    },
    {
        step: '03',
        icon: 'fa-solid fa-circle-check',
        title: 'Resolución y análisis',
        description: 'Al resolver y cerrar el ticket, se registran las métricas de tiempo y auditoría automáticamente.'
    }
];

const ROLE_CARDS = [
    {
        icon: 'fa-solid fa-user',
        role: 'Usuario',
        badge: 'USER',
        description: 'Crea solicitudes de soporte, consulta el progreso en tu panel y comenta con el técnico asignado.'
    },
    {
        icon: 'fa-solid fa-screwdriver-wrench',
        role: 'Técnico',
        badge: 'TECHNICIAN',
        description: 'Atiende los tickets asignados, cambia estados a En proceso o Resuelta y documenta cada avance.'
    },
    {
        icon: 'fa-solid fa-user-shield',
        role: 'Administrador',
        badge: 'ADMIN',
        description: 'Asigna técnicos, administra usuarios y roles, revisa la bitácora de auditoría y analiza reportes.'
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

        const heroContent = document.createElement('div');
        heroContent.className = 'home-hero-content';

        const heroBadge = document.createElement('span');
        heroBadge.className = 'home-hero-badge';
        heroBadge.textContent = 'TechNova Solutions · Mesa de Ayuda TI';

        const title = document.createElement('h1');
        title.className = 'home-title';
        title.textContent = `Gestiona tus incidencias técnicas con ${CONFIG.APP_NAME}`;

        const subtitle = document.createElement('p');
        subtitle.className = 'home-subtitle';
        subtitle.textContent =
            'Centraliza solicitudes de soporte, asigna técnicos especializados, sigue el historial en tiempo real y mide el rendimiento de tu equipo desde un solo lugar.';

        const heroActions = document.createElement('div');
        heroActions.className = 'home-actions';

        heroActions.appendChild(
            Link({
                to: authed ? '/dashboard' : '/login',
                text: authed ? 'Entrar al panel' : 'Comenzar ahora',
                icon: authed ? 'fa-solid fa-gauge' : 'fa-solid fa-arrow-right',
                className: 'btn btn-primary'
            })
        );

        const howItWorksBtn = document.createElement('a');
        howItWorksBtn.href = '#como-funciona';
        howItWorksBtn.className = 'btn btn-secondary';
        howItWorksBtn.textContent = 'Cómo funciona';
        howItWorksBtn.addEventListener('click', (e) => {
            e.preventDefault();
            wrapper.querySelector('#como-funciona')?.scrollIntoView({ behavior: 'smooth' });
        });
        heroActions.appendChild(howItWorksBtn);

        const heroVisual = document.createElement('div');
        heroVisual.className = 'home-hero-visual';
        heroVisual.setAttribute('aria-hidden', 'true');

        const heroImg = document.createElement('img');
        heroImg.src = new URL('./home-hero-illustration.svg', import.meta.url).href;
        heroImg.alt = '';
        heroImg.className = 'home-illustration-svg';
        heroVisual.appendChild(heroImg);

        heroContent.append(heroBadge, title, subtitle, heroActions);
        hero.append(heroContent, heroVisual);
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

        const stepsSection = document.createElement('section');
        stepsSection.className = 'home-section';
        stepsSection.id = 'como-funciona';

        const stepsHeader = document.createElement('div');
        stepsHeader.className = 'home-section-header';
        const stepsTitle = document.createElement('h2');
        stepsTitle.textContent = '¿Cómo funciona?';
        const stepsSub = document.createElement('p');
        stepsSub.textContent = 'Un flujo claro desde que se reporta el problema hasta su solución.';
        stepsHeader.append(stepsTitle, stepsSub);

        const stepsGrid = document.createElement('div');
        stepsGrid.className = 'home-steps-grid';

        WORKFLOW_STEPS.forEach((item) => {
            const stepCard = document.createElement('article');
            stepCard.className = 'home-step-card';

            const stepTop = document.createElement('div');
            stepTop.className = 'home-step-top';

            const stepNum = document.createElement('span');
            stepNum.className = 'home-step-number';
            stepNum.textContent = item.step;

            const stepIcon = document.createElement('span');
            stepIcon.className = 'home-step-icon';
            stepIcon.appendChild(Icon({ name: item.icon, size: 16, color: 'var(--color-primary)' }));

            stepTop.append(stepNum, stepIcon);

            const stepHeading = document.createElement('h3');
            stepHeading.textContent = item.title;

            const stepDesc = document.createElement('p');
            stepDesc.textContent = item.description;

            stepCard.append(stepTop, stepHeading, stepDesc);
            stepsGrid.appendChild(stepCard);
        });

        stepsSection.append(stepsHeader, stepsGrid);
        wrapper.appendChild(stepsSection);

        const rolesSection = document.createElement('section');
        rolesSection.className = 'home-section';

        const rolesHeader = document.createElement('div');
        rolesHeader.className = 'home-section-header';
        const rolesTitle = document.createElement('h2');
        rolesTitle.textContent = 'Diseñado para cada rol';
        const rolesSub = document.createElement('p');
        rolesSub.textContent = 'Cada perfil cuenta con herramientas y permisos adaptados a su trabajo.';
        rolesHeader.append(rolesTitle, rolesSub);

        const rolesGrid = document.createElement('div');
        rolesGrid.className = 'home-grid';

        ROLE_CARDS.forEach((item) => {
            const roleCard = document.createElement('article');
            roleCard.className = 'home-card';

            const roleTop = document.createElement('div');
            roleTop.className = 'home-role-top';

            const iconBox = document.createElement('div');
            iconBox.className = 'home-card-icon';
            iconBox.appendChild(Icon({ name: item.icon, size: 18, color: 'var(--color-primary)' }));

            const badge = document.createElement('span');
            badge.className = 'home-role-badge';
            badge.textContent = item.badge;

            roleTop.append(iconBox, badge);

            const roleTitle = document.createElement('h3');
            roleTitle.className = 'home-card-title';
            roleTitle.textContent = item.role;

            const roleDesc = document.createElement('p');
            roleDesc.className = 'home-card-desc';
            roleDesc.textContent = item.description;

            roleCard.append(roleTop, roleTitle, roleDesc);
            rolesGrid.appendChild(roleCard);
        });

        rolesSection.append(rolesHeader, rolesGrid);
        wrapper.appendChild(rolesSection);

        const ctaSection = document.createElement('section');
        ctaSection.className = 'home-cta';

        const ctaText = document.createElement('div');
        ctaText.className = 'home-cta-copy';
        const ctaTitle = document.createElement('h2');
        ctaTitle.textContent = authed ? 'Tu espacio de trabajo está listo' : '¿Listo para optimizar tu soporte técnico?';
        const ctaDesc = document.createElement('p');
        ctaDesc.textContent = authed
            ? 'Accede a tu panel para revisar tickets activos y métricas.'
            : 'Inicia sesión o crea una cuenta para comenzar a registrar y dar seguimiento a tus tickets.';
        ctaText.append(ctaTitle, ctaDesc);

        ctaSection.append(
            ctaText,
            Link({
                to: authed ? '/dashboard' : '/login',
                text: authed ? 'Ir al Dashboard' : 'Iniciar sesión',
                icon: authed ? 'fa-solid fa-gauge' : 'fa-solid fa-right-to-bracket',
                className: 'btn btn-primary'
            })
        );

        wrapper.appendChild(ctaSection);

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
