import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./PageContainer.css', import.meta.url).href);

export default function PageContainer({ title, actions = [], content = [] }) {
    const section = document.createElement('section');
    section.className = 'page-section';

    const header = document.createElement('div');
    header.className = 'page-header';

    const h1 = document.createElement('h1');
    h1.className = 'page-title';
    h1.textContent = title;
    header.appendChild(h1);

    const actionsBox = document.createElement('div');
    actionsBox.className = 'page-actions';
    actions.forEach((node) => {
        if (node) actionsBox.appendChild(node);
    });
    header.appendChild(actionsBox);

    const body = document.createElement('div');
    body.className = 'page-body';
    content.forEach((node) => {
        if (node) body.appendChild(node);
    });

    section.appendChild(header);
    section.appendChild(body);

    return section;
}
