import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./ui.css', import.meta.url).href);

export function Loader(message = 'Cargando...') {
    const box = document.createElement('div');
    box.className = 'ui-state-box';

    const spinner = document.createElement('div');
    spinner.className = 'ui-spinner';

    const text = document.createElement('p');
    text.className = 'ui-state-text';
    text.textContent = message;

    box.appendChild(spinner);
    box.appendChild(text);

    return box;
}

export function EmptyState({ title = 'Sin registros', message = 'No hay datos para mostrar.' } = {}) {
    const box = document.createElement('div');
    box.className = 'ui-state-box';

    const heading = document.createElement('h3');
    heading.className = 'ui-state-title';
    heading.textContent = title;

    const text = document.createElement('p');
    text.className = 'ui-state-text';
    text.textContent = message;

    box.appendChild(heading);
    box.appendChild(text);

    return box;
}

export function ErrorState({ title = 'Ocurrio un error', message = 'Intenta nuevamente.', onRetry } = {}) {
    const box = document.createElement('div');
    box.className = 'ui-state-box';

    const heading = document.createElement('h3');
    heading.className = 'ui-state-title ui-state-error';
    heading.textContent = title;

    const text = document.createElement('p');
    text.className = 'ui-state-text';
    text.textContent = message;

    box.appendChild(heading);
    box.appendChild(text);

    if (typeof onRetry === 'function') {
        const retryBtn = document.createElement('button');
        retryBtn.type = 'button';
        retryBtn.className = 'btn btn-secondary';
        retryBtn.textContent = 'Reintentar';
        retryBtn.addEventListener('click', onRetry);
        box.appendChild(retryBtn);
    }

    return box;
}
