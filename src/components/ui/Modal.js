import { loadStyle } from '../../core/dom.js';
import Icon from './Icon.js';

loadStyle(new URL('./Modal.css', import.meta.url).href);

export default function Modal({ id, title = '', content, signal } = {}) {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    if (id) backdrop.id = id;
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.hidden = true;

    const card = document.createElement('div');
    card.className = 'modal-card';

    const header = document.createElement('div');
    header.className = 'modal-header';

    const titleEl = document.createElement('h2');
    titleEl.className = 'modal-title';
    titleEl.textContent = title;
    if (id) {
        titleEl.id = `${id}-title`;
        backdrop.setAttribute('aria-labelledby', titleEl.id);
    }

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-secondary btn-sm';
    closeBtn.setAttribute('aria-label', 'Cerrar modal');
    closeBtn.appendChild(Icon({ name: 'fa-solid fa-xmark', size: 14 }));

    header.appendChild(titleEl);
    header.appendChild(closeBtn);
    card.appendChild(header);

    const body = document.createElement('div');
    body.className = 'modal-body';
    if (content instanceof Node) {
        body.appendChild(content);
    }
    card.appendChild(body);
    backdrop.appendChild(card);

    const close = () => {
        backdrop.hidden = true;
    };

    const open = (newTitle) => {
        if (newTitle !== undefined) {
            titleEl.textContent = newTitle;
        }
        backdrop.hidden = false;
    };

    closeBtn.addEventListener('click', close, { signal });
    backdrop.addEventListener(
        'click',
        (e) => {
            if (e.target === backdrop) close();
        },
        { signal }
    );
    document.addEventListener(
        'keydown',
        (e) => {
            if (e.key === 'Escape' && !backdrop.hidden) close();
        },
        { signal }
    );

    return {
        element: backdrop,
        body,
        open,
        close,
        setTitle: (text) => {
            titleEl.textContent = text;
        }
    };
}
