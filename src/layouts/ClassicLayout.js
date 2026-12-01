import { appendSlot, loadStyle } from '../core/dom.js';

loadStyle(new URL('./ClassicLayout.css', import.meta.url).href);

export default function ClassicLayout({ header, content, footer } = {}) {
    const shell = document.createElement('div');
    shell.className = 'layout-classic';

    if (header) {
        const headerEl = document.createElement('header');
        headerEl.className = 'layout-classic-header';
        appendSlot(headerEl, header);
        shell.appendChild(headerEl);
    }

    const main = document.createElement('main');
    main.className = 'layout-classic-main';
    appendSlot(main, content);
    shell.appendChild(main);

    if (footer) {
        const footerEl = document.createElement('footer');
        footerEl.className = 'layout-classic-footer';
        appendSlot(footerEl, footer);
        shell.appendChild(footerEl);
    }

    return shell;
}
