import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./Tabs.css', import.meta.url).href);

/**
 * Componente reutilizable de pestañas accesibles.
 * @param {object} props
 * @param {Array<{ id: string, label: string, content: HTMLElement }>} props.items
 * @param {string} [props.ariaLabel='Pestañas']
 * @param {string} [props.initialTab]
 * @param {AbortSignal} [props.signal]
 */
export default function Tabs({ items = [], ariaLabel = 'Pestañas', initialTab, signal } = {}) {
    const container = document.createElement('div');
    container.className = 'ui-tabs-container';

    const tabList = document.createElement('div');
    tabList.className = 'ui-tabs';
    tabList.setAttribute('role', 'tablist');
    tabList.setAttribute('aria-label', ariaLabel);

    const panelsWrapper = document.createElement('div');
    panelsWrapper.className = 'ui-tab-panels';

    const activeDefault = initialTab || items[0]?.id;
    const buttons = new Map();
    const panels = new Map();

    const activate = (id) => {
        buttons.forEach((btn, key) => {
            const isActive = key === id;
            btn.classList.toggle('is-active', isActive);
            btn.setAttribute('aria-selected', String(isActive));
            btn.tabIndex = isActive ? 0 : -1;
        });

        panels.forEach((panel, key) => {
            panel.hidden = key !== id;
        });
    };

    items.forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ui-tab-btn';
        btn.id = `tab-${item.id}`;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-controls', `panel-${item.id}`);
        btn.textContent = item.label;

        const panel = document.createElement('div');
        panel.className = 'ui-tab-panel';
        panel.id = `panel-${item.id}`;
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', btn.id);
        if (item.content) {
            panel.appendChild(item.content);
        }

        btn.addEventListener('click', () => activate(item.id), { signal });

        buttons.set(item.id, btn);
        panels.set(item.id, panel);
        tabList.appendChild(btn);
        panelsWrapper.appendChild(panel);
    });

    activate(activeDefault);

    container.appendChild(tabList);
    container.appendChild(panelsWrapper);

    return {
        element: container,
        activate,
        setLabel(id, label) {
            const btn = buttons.get(id);
            if (btn) btn.textContent = label;
        }
    };
}
