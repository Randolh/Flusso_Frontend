import { appendSlot, loadStyle } from '../core/dom.js';

loadStyle(new URL('./PublicLayout.css', import.meta.url).href);

export default function PublicLayout({ content } = {}) {
    const shell = document.createElement('div');
    shell.className = 'layout-public';

    const main = document.createElement('main');
    main.className = 'layout-public-main';
    appendSlot(main, content);

    shell.appendChild(main);
    return shell;
}
