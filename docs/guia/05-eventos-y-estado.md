# 05 - Eventos y estados

## 1. Limpieza automatica de eventos con `{ signal }`

En una SPA, el navegador no recarga la pagina al cambiar de ruta. Si registras eventos sin limpiarlos al salir de una vista, cada vez que vuelvas a entrar se acumularan listeners repetidos.

El `router` resuelve esto automaticamente creando un `AbortController` por vista y pasando su `signal` a `mount(container, params, signal)`.
Pasa siempre `{ signal }` en tus `addEventListener`, `onEvent` y llamadas a `apiRequest`:

```javascript
mount(container, params, signal) {
    const btn = qs('#miBoton', container);

    btn.addEventListener('click', () => {
        // accion del boton
    }, { signal });

    onEvent('tickets:updated', () => {
        // recargar lista
    }, { signal });
}
```

Cuando el usuario navega a otra ruta, el `router` ejecuta `abort()` y desconecta todo automaticamente.

## 2. Delegacion de eventos en listas y tablas

Cuando tienes una lista o tabla dinamica (por ejemplo 50 filas con botones de editar/eliminar), **no** agregues un `addEventListener` por cada boton. Registra un solo listener en el contenedor padre y detecta el boton con `closest`:

```javascript
// Al crear cada boton en la lista:
const deleteBtn = document.createElement('button');
deleteBtn.textContent = 'Eliminar';
deleteBtn.dataset.action = 'delete';
deleteBtn.dataset.id = item.id;

// En mount(), un solo listener en el contenedor de la lista:
listContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="delete"]');
    if (!btn) return;

    const id = btn.dataset.id;
    console.log('Eliminar elemento:', id);
}, { signal });
```

## 3. Bus de eventos global (`core/events.js`)

Sirve para comunicar componentes que no tienen relacion directa (por ejemplo, el boton de salir en `Sidebar` con `core/auth.js`):

- `emitEvent(nombre, detail)`: dispara un evento global sobre `document`.
- `onEvent(nombre, callback, { signal })`: escucha un evento global.
- `offEvent(nombre, callback)`: quita manualmente un listener si no usaste `{ signal }`.

Eventos incluidos en la plantilla:
- `auth:logout`: cierra la sesion y redirige al login.
- `auth:logged-out`: se emite cuando la sesion se acaba de limpiar.
- `topbar:title`: actualiza dinamicamente el titulo del `TopBar` (ej. `emitEvent('topbar:title', { title: 'Ticket #42' })`).
- `theme:changed`: se emite al cambiar entre tema `light` y `dark`.
- `toast:show`: muestra una notificacion visual si `CONFIG.ENABLE_TOAST` esta en `true`.

## 4. Contextos / Stores en memoria (`core/store.js`) y Temas (`core/theme.js`)

Cuando varias vistas o un layout y sus subrutas necesitan compartir datos en vivo en memoria (filtros, notificaciones, carrito), usa `createStore`:

```javascript
import { createStore } from '../core/store.js';

export const dashboardContext = createStore({ filtro: 'todos' });

// Leer:
const { filtro } = dashboardContext.get();

// Actualizar (notifica a los suscriptores):
dashboardContext.set({ filtro: 'pendientes' });

// Escuchar cambios (se limpia solo al salir de la vista con { signal }):
dashboardContext.subscribe((state) => {
    console.log('Nuevo filtro:', state.filtro);
}, { signal });
```

Para cambiar el tema claro/oscuro desde cualquier boton, usa `toggleTheme()` o `setTheme('dark')` de `src/core/theme.js` (persiste automaticamente en `localStorage`).

## 5. Notificaciones Toast (opcional)

Por defecto `CONFIG.ENABLE_TOAST` esta en `false` en `src/config.js`.
Si tu proyecto necesita alertas flotantes:
1. Cambia `ENABLE_TOAST: true` en `src/config.js`.
2. Emite el evento desde cualquier vista o servicio:
   ```javascript
   import { emitEvent } from '../core/events.js';

   emitEvent('toast:show', {
       message: 'Ticket guardado correctamente',
       type: 'success', // 'info' | 'success' | 'warning' | 'error'
       duration: 3500
   });
   ```

## 6. Estados visuales de una vista (`StateViews.js`)

Usa los componentes de `src/components/ui/StateViews.js` para manejar los estados de carga, vacio y error en tus vistas:

```javascript
import { Loader, EmptyState, ErrorState } from '../components/ui/StateViews.js';

const cargar = async () => {
    body.replaceChildren(Loader('Cargando tickets...'));
    try {
        const items = await getTickets({}, signal);
        if (items.length === 0) {
            body.replaceChildren(EmptyState({ title: 'Sin tickets', message: 'Aun no hay registros.' }));
            return;
        }
        body.replaceChildren(TicketList(items));
    } catch (err) {
        if (err.name === 'AbortError') return;
        body.replaceChildren(ErrorState({ message: err.message, onRetry: cargar }));
    }
};
```
