# 02 - Rutas, Layouts y Vistas

## Rutas anidadas en `src/routes.js`

Las rutas se definen como un arreglo en arbol. Una ruta padre puede definir un `layout` y un arreglo `children`:

```javascript
export const routes = [
    { path: '/login', component: Login, requiresAuth: false },
    {
        path: '/dashboard',
        layout: DashboardTemplate, // Permanece montado entre todas sus subrutas
        requiresAuth: true,
        children: [
            { path: '',       component: Dashboard },                 // #/dashboard
            { path: 'users',  component: Users, roles: ['admin'] },   // #/dashboard/users
            {
                path: 'settings',
                layout: SettingsTemplate,                             // Anidacion de 2do nivel
                children: [
                    { path: '',        component: ProfileSettings },  // #/dashboard/settings
                    { path: 'billing', component: BillingSettings }   // #/dashboard/settings/billing
                ]
            }
        ]
    }
];
```

### Ventajas de `layout` + `children`
- **El layout padre no se destruye** al navegar entre sus hijas (conserva el sidebar colapsado, scroll y estado).
- **Anidacion multiple:** Puedes anidar tantos niveles como necesites (`DashboardTemplate -> SettingsTemplate -> Vista`).
- **Herencia de permisos:** `requiresAuth` y `roles` del padre se heredan a las rutas hijas.

## Como funciona un Template con `children`

El router crea un slot `children` y se lo pasa a `render(children)` del template (en `src/templates/`):

```javascript
import AppLayout from '../layouts/AppLayout.js';
import Sidebar from '../components/navigation/Sidebar.js';
import TopBar from '../components/navigation/TopBar.js';

export default {
    render(children) {
        return AppLayout({
            sidebar: Sidebar({
                brand: 'Mi App',
                items: [
                    { path: '/dashboard', label: 'Dashboard', icon: 'fa-solid fa-house' }
                ]
            }),
            topbar: TopBar({ title: 'Dashboard' }),
            content: children
        });
    }
};
```

Para rutas sueltas sin hijos (como `Login` o `NotFound`), la vista importa directamente `PublicLayout` o `ClassicLayout` en su `render()`.

## Ciclo de vida de una Vista

- `render(params)`: Construye y devuelve el nodo `HTMLElement` principal.
- `mount(container, params, signal)`: Se ejecuta tras insertar en el DOM.
  - `container`: nodo padre donde se monto la vista.
  - `params`: mezcla de parametros dinamicos (`:id`) y query params (`?tab=...`).
  - `signal`: `AbortSignal` que el router aborta al salir de la vista.
- `unmount()`: Opcional, para limpiar timers o librerias externas.

## Navegacion

- Con `Link`: `Link({ to: '/dashboard/users', text: 'Usuarios', className: 'btn btn-primary' })`
- Desde JS: `router.navigate('/dashboard/users')`
