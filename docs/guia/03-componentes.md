# 03 - Componentes, slots y CSS modular

## 1. Como crear un componente reutilizable

Los componentes son funciones en `src/components/` que reciben un objeto de configuracion (`props`) y devuelven un `HTMLElement` creado con `document.createElement`.
Usa siempre `textContent` para textos dinamicos (protege automaticamente contra XSS).

```javascript
// src/components/ui/StatusBadge.js
import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./StatusBadge.css', import.meta.url).href);

export default function StatusBadge({ text, variant = 'info', onClick }) {
    const badge = document.createElement('span');
    badge.className = `ui-badge ui-badge-${variant}`;
    badge.textContent = text;

    if (typeof onClick === 'function') {
        badge.addEventListener('click', onClick);
    }

    return badge;
}
```

## 2. Contenedores con Slots (`src/components/containers/`)

Cuando varias vistas comparten el mismo formato visual, en lugar de repetir `div` de cabecera y cuerpo en cada vista, crea o usa un contenedor que reciba los nodos hijos por parametro:

- **`PageContainer({ title, actions, content })`**: Estructura estandar de pagina interna (titulo + botones a la derecha + cuerpo).
- **`AuthCardLayout({ title, subtitle, content })`**: Tarjeta centrada para pantallas como `Login`, `AccessDenied` o `NotFound`.

Ejemplo usando `PageContainer`:

```javascript
const newBtn = document.createElement('button');
newBtn.className = 'btn btn-primary';
newBtn.textContent = 'Nuevo ticket';

const info = document.createElement('p');
info.textContent = 'Listado principal';

return PageContainer({
    title: 'Tickets',
    actions: [newBtn],
    content: [info]
});
```

## 3. CSS modular por componente (`loadStyle`)

`index.html` solo carga `src/styles/main.css` (variables `:root`, reset y clases base como `.btn`).
Cada componente o vista carga su propio `.css` usando `loadStyle`:

```javascript
import { loadStyle } from '../../core/dom.js';

loadStyle(new URL('./MiComponente.css', import.meta.url).href);
```

- `new URL('./MiComponente.css', import.meta.url).href` calcula la ruta exacta junto al archivo `.js`, sin importar desde donde se importe el componente.
- `loadStyle` revisa `<head>` para insertar el `<link>` **una sola vez**, aunque el componente se renderice 50 veces.
- **Regla de nombres:** Como los estilos viven globales en `<head>`, prefija todas tus clases con el nombre del componente o vista (ej. `.tickets-table`, `.login-card`, `.ui-badge`) para evitar colisiones entre archivos del equipo.

## 4. Iconos y Enlaces (`Icon.js` y `Link.js`)

La plantilla incluye Font Awesome en `index.html` y el componente `Icon` para insertar iconos con tamano, color o rotacion facilmente:

```javascript
import Icon from '../components/ui/Icon.js';

const icono = Icon({
    name: 'fa-solid fa-gear',
    size: 20,                       // px o string ('1.5rem')
    color: 'var(--color-primary)',  // cualquier color CSS
    rotate: 90,                     // grados (o spin: true para girar continuo)
    label: 'Configuracion'          // opcional (accesibilidad)
});
```

Para enlaces internos de la SPA sin recargar la pagina, usa `Link`:

```javascript
import Link from '../components/ui/Link.js';

const link = Link({
    to: '/dashboard',
    text: 'Ir al inicio',
    icon: 'fa-solid fa-house',      // opcional
    className: 'btn btn-primary'
});
```

## 5. Atajos DOM (`qs` y `qsa`) y validadores (`core/validators.js`)

En `src/core/dom.js` tienes dos atajos opcionales:
- `qs('#miId', container)`: equivalente a `container.querySelector('#miId')`.
- `qsa('.mi-clase', container)`: equivalente a `[...container.querySelectorAll('.mi-clase')]` (devuelve un `Array` real para poder usar `.map()` o `.filter()`).

En `src/core/validators.js` tienes validaciones listas para formularios:
- `isRequired(valor)`: verifica que no este vacio ni sean solo espacios.
- `isEmail(valor)`: valida formato basico de correo.
- `minLength(valor, min)` y `maxLength(valor, max)`: validan longitud de texto.

