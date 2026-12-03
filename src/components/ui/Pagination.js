import { loadStyle } from '../../core/dom.js';
import Icon from './Icon.js';

loadStyle(new URL('./Pagination.css', import.meta.url).href);

function buildPageNumbers(current, total) {
    if (total <= 5) {
        return Array.from({ length: total }, (_, i) => i);
    }

    const pages = new Set([0, total - 1, current, current - 1, current + 1]);
    const sorted = [...pages].filter((p) => p >= 0 && p < total).sort((a, b) => a - b);

    const result = [];
    sorted.forEach((p, idx) => {
        if (idx > 0 && p - sorted[idx - 1] > 1) {
            result.push('...');
        }
        result.push(p);
    });
    return result;
}

export default function Pagination({
    page = 0,
    size = 10,
    totalElements = 0,
    totalPages = 0,
    itemLabel = 'registros',
    onPageChange
} = {}) {
    const bar = document.createElement('div');
    bar.className = 'pagination-bar';

    const info = document.createElement('span');
    info.className = 'pagination-info';

    if (totalElements === 0) {
        info.textContent = `Mostrando 0 de 0 ${itemLabel}`;
    } else {
        const start = page * size + 1;
        const end = Math.min((page + 1) * size, totalElements);
        info.textContent = `Mostrando ${start}–${end} de ${totalElements} ${itemLabel}`;
    }

    bar.appendChild(info);

    if (totalPages <= 1) {
        return bar;
    }

    const nav = document.createElement('nav');
    nav.className = 'pagination-controls';
    nav.setAttribute('aria-label', `Paginación de ${itemLabel}`);

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'page-btn';
    prevBtn.setAttribute('aria-label', 'Página anterior');
    prevBtn.disabled = page <= 0;
    prevBtn.appendChild(Icon({ name: 'fa-solid fa-chevron-left', size: 12 }));
    prevBtn.addEventListener('click', () => onPageChange?.(page - 1));
    nav.appendChild(prevBtn);

    buildPageNumbers(page, totalPages).forEach((entry) => {
        if (entry === '...') {
            const dots = document.createElement('span');
            dots.className = 'pagination-info';
            dots.textContent = '...';
            nav.appendChild(dots);
            return;
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = entry === page ? 'page-btn is-active' : 'page-btn';
        btn.textContent = String(entry + 1);
        if (entry === page) {
            btn.setAttribute('aria-current', 'page');
        }
        btn.addEventListener('click', () => {
            if (entry !== page) onPageChange?.(entry);
        });
        nav.appendChild(btn);
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'page-btn';
    nextBtn.setAttribute('aria-label', 'Página siguiente');
    nextBtn.disabled = page >= totalPages - 1;
    nextBtn.appendChild(Icon({ name: 'fa-solid fa-chevron-right', size: 12 }));
    nextBtn.addEventListener('click', () => onPageChange?.(page + 1));
    nav.appendChild(nextBtn);

    bar.appendChild(nav);
    return bar;
}
