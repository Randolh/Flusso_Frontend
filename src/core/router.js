import { CONFIG } from '../config.js';
import { isAuthenticated, hasRole } from './auth.js';

function joinPaths(parent, child) {
    const p = parent.replace(/\/+$/, '');
    const c = child.replace(/^\/+/, '');
    if (!p && !c) return '/';
    if (!c) return p || '/';
    return `${p}/${c}`;
}

function matchPattern(pattern, basePath) {
    if (pattern === basePath) return {};
    if (!pattern.includes('/:')) return null;

    const regexPath = pattern.replace(/:([a-zA-Z0-9_]+)/g, '([^/]+)');
    const match = basePath.match(new RegExp(`^${regexPath}$`));
    if (!match) return null;

    const paramNames = [...pattern.matchAll(/:([a-zA-Z0-9_]+)/g)].map((m) => m[1]);
    const params = {};
    paramNames.forEach((name, idx) => {
        params[name] = decodeURIComponent(match[idx + 1]);
    });
    return params;
}

export const router = {
    routes: [],
    root: null,
    activeLevels: [],
    beforeNavigate: null,

    init(routes, root, { beforeNavigate } = {}) {
        this.routes = routes;
        this.root = root;
        this.beforeNavigate = typeof beforeNavigate === 'function' ? beforeNavigate : null;

        window.addEventListener('hashchange', () => this.navigate(this.getPath(), false));

        document.body.addEventListener('click', (e) => {
            const target = e.target.closest('[data-link]');
            if (target) {
                e.preventDefault();
                this.navigate(target.getAttribute('href'));
            }
        });

        this.navigate(this.getPath(), false);
    },

    getPath() {
        return window.location.hash.slice(1) || '/';
    },

    findMatch(basePath, routeList = this.routes, parentPath = '', inherited = {}) {
        for (const route of routeList) {
            const fullPath = joinPaths(parentPath, route.path || '');
            const requiresAuth = route.requiresAuth ?? inherited.requiresAuth ?? false;
            const roles = route.roles || inherited.roles || null;

            if (Array.isArray(route.children) && route.children.length > 0) {
                const childMatch = this.findMatch(basePath, route.children, fullPath, {
                    requiresAuth,
                    roles
                });
                if (childMatch) {
                    const chain = route.layout
                        ? [route.layout, ...childMatch.chain]
                        : childMatch.chain;
                    return { ...childMatch, chain };
                }
            }

            if (route.component) {
                const routeParams = matchPattern(fullPath, basePath);
                if (routeParams !== null) {
                    const chain = route.layout
                        ? [route.layout, route.component]
                        : [route.component];
                    return { chain, routeParams, requiresAuth, roles };
                }
            }
        }
        return null;
    },

    updateActiveNavLinks(basePath) {
        document.querySelectorAll('[data-nav-link]').forEach((link) => {
            const target = link.getAttribute('href')?.replace(/^#/, '');
            if (target === basePath) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    },

    async navigate(path, pushState = true, force = false) {
        if (!path) path = '/';
        if (path.startsWith('#')) path = path.slice(1);

        if (pushState) {
            window.location.hash = path;
            return;
        }

        const [basePath, searchString] = path.split('?');
        const queryParams = Object.fromEntries(new URLSearchParams(searchString || '').entries());

        let matched = this.findMatch(basePath);
        if (!matched) {
            matched = this.findMatch('/404');
        }
        if (!matched) return;

        const params = { ...queryParams, ...matched.routeParams };
        const authed = isAuthenticated();

        // Guard 1: Ruta protegida sin sesion valida
        if (matched.requiresAuth && !authed) {
            this.navigate(`${CONFIG.LOGIN_ROUTE}?next=${encodeURIComponent(path)}`);
            return;
        }

        let forceRemount = Boolean(force);
        if (matched.requiresAuth && authed && this.beforeNavigate) {
            forceRemount = forceRemount || Boolean(await this.beforeNavigate(basePath, matched));
            if (!isAuthenticated()) return;
        }

        // Guard 2: Ruta con roles especificos
        if (matched.requiresAuth && matched.roles && !hasRole(matched.roles)) {
            this.navigate('/access-denied');
            return;
        }

        // Guard 3: Ya autenticado intentando entrar a login
        if (basePath === CONFIG.LOGIN_ROUTE && authed) {
            const target = params.next && params.next !== '/' ? params.next : CONFIG.DEFAULT_AUTH_ROUTE;
            this.navigate(target);
            return;
        }

        const { chain } = matched;

        // Encontrar cuantos niveles padre siguen siendo exactamente iguales
        let commonPrefix = 0;
        if (!forceRemount) {
            while (
                commonPrefix < this.activeLevels.length &&
                commonPrefix < chain.length - 1 &&
                this.activeLevels[commonPrefix].component === chain[commonPrefix]
            ) {
                commonPrefix++;
            }
        }

        // Desmontar solo los niveles que cambiaron (de adentro hacia afuera)
        for (let i = this.activeLevels.length - 1; i >= commonPrefix; i--) {
            const level = this.activeLevels[i];
            level.abortController.abort();
            if (typeof level.component.unmount === 'function') {
                level.component.unmount();
            }
        }
        this.activeLevels.length = commonPrefix;

        // Montar los niveles nuevos
        for (let i = commonPrefix; i < chain.length; i++) {
            const comp = chain[i];
            const isLast = i === chain.length - 1;
            const targetContainer = i === 0 ? this.root : this.activeLevels[i - 1].childrenSlot;
            const abortController = new AbortController();

            if (!isLast) {
                const childrenSlot = document.createElement('div');
                childrenSlot.setAttribute('data-children-slot', '');
                childrenSlot.style.display = 'contents';

                targetContainer.replaceChildren(comp.render(childrenSlot, params));
                if (typeof comp.mount === 'function') {
                    await comp.mount(targetContainer, params, abortController.signal);
                }

                this.activeLevels.push({
                    component: comp,
                    container: targetContainer,
                    childrenSlot,
                    abortController
                });
            } else {
                targetContainer.replaceChildren(comp.render(params));
                if (typeof comp.mount === 'function') {
                    await comp.mount(targetContainer, params, abortController.signal);
                }

                this.activeLevels.push({
                    component: comp,
                    container: targetContainer,
                    childrenSlot: null,
                    abortController
                });
            }
        }

        this.updateActiveNavLinks(basePath);
    },

    reload(force = false) {
        return this.navigate(this.getPath(), false, force);
    }
};
