import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./AuthCardLayout.css', import.meta.url).href);

export default function AuthCardLayout({ title, subtitle, content = [] }) {
    const wrapper = document.createElement('div');
    wrapper.className = 'auth-wrapper';

    const card = document.createElement('div');
    card.className = 'auth-card';

    const header = document.createElement('header');
    header.className = 'auth-card-header';

    const h1 = document.createElement('h1');
    h1.className = 'auth-card-title';
    h1.textContent = title;
    header.appendChild(h1);

    if (subtitle) {
        const sub = document.createElement('p');
        sub.className = 'auth-card-subtitle';
        sub.textContent = subtitle;
        header.appendChild(sub);
    }

    const body = document.createElement('div');
    body.className = 'auth-card-body';
    content.forEach((node) => {
        if (node) body.appendChild(node);
    });

    card.appendChild(header);
    card.appendChild(body);
    wrapper.appendChild(card);

    return wrapper;
}
