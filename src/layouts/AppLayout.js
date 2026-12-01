import { appendSlot, loadStyle } from '../core/dom.js';

loadStyle(new URL('./AppLayout.css', import.meta.url).href);

export default function AppLayout({ sidebar, topbar, content, footer } = {}) {
    const shell = document.createElement('div');
    shell.className = 'app-shell';

    if (sidebar) {
        appendSlot(shell, sidebar);
    }

    const mainWrapper = document.createElement('div');
    mainWrapper.className = sidebar ? 'app-main' : 'app-main app-main-full';

    if (topbar) {
        appendSlot(mainWrapper, topbar);
    }

    const main = document.createElement('main');
    main.className = 'app-page-container';
    appendSlot(main, content);
    mainWrapper.appendChild(main);

    if (footer) {
        const footerEl = document.createElement('footer');
        footerEl.className = 'app-footer';
        appendSlot(footerEl, footer);
        mainWrapper.appendChild(footerEl);
    }

    shell.appendChild(mainWrapper);
    return shell;
}
