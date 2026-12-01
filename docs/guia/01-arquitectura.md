# 01 - Arquitectura y configuracion

## Como funciona esta SPA sin Node.js

Esta plantilla usa **ES Modules nativos del navegador** (`<script type="module">`) y **Hash Routing** (`#/login`, `#/dashboard`).
No necesita compilacion, Webpack, Vite ni Node.js: basta con servir los archivos con cualquier servidor estatico (Live Server, `python3 -m http.server`, Nginx, Apache).

## Flujo de arranque paso a paso

1. El navegador abre `index.html`, carga `src/styles/main.css` y ejecuta `src/app.js`.
2. `src/app.js` inicializa:
   - `initTheme()`: aplica el tema guardado (`light` o `dark`) en `<html>`.
   - `initToast()`: si `ENABLE_TOAST` es `true`, activa las notificaciones flotantes.
   - `initAuth()`: escucha cambios de sesion en `localStorage` entre pestanas.
   - `router.init(routes, document.getElementById('app'))`: arranca el router con el arbol de rutas de `src/routes.js`.
3. `src/core/router.js` resuelve la ruta actual, valida `requiresAuth` y `roles`, y monta solo los niveles de layout o vista que cambiaron.

## Configuracion central (`src/config.js`)

- **`APP_NAME`**: Nombre de la aplicacion.
- **`API_BASE_URL`**: URL base de tu backend (detecta automaticamente entorno local vs produccion).
- **`STORAGE_PREFIX`**: Prefijo para llaves de `localStorage` y `sessionStorage`.
- **`TOKEN_KEY`**: Llave donde se guarda el JWT.
- **`DEFAULT_AUTH_ROUTE`**: Ruta por defecto tras iniciar sesion (`/dashboard`).
- **`LOGIN_ROUTE`**: Ruta del login (`/login`).
- **`MOCK_AUTH`**: Solo puede activarse en entorno local (`localhost`, `127.0.0.1`, `0.0.0.0`); en produccion siempre queda desactivado. Cambialo a `false` cuando conectes tu API real y elimina `createMockJwt` de `authService.js` antes de desplegar.
- **`ENABLE_TOAST`**: Desactivado por defecto (`false`).

## Estructura de carpetas

- `src/core/`: Nucleo (`router.js`, `auth.js`, `api.js`, `events.js`, `dom.js`, `store.js`, `theme.js`, `validators.js`, `storage.js`).
- `src/layouts/`: 3 layouts base de disposicion visual (`AppLayout`, `ClassicLayout` y `PublicLayout`, cada uno con `.js` + `.css`).
- `src/templates/`: Templates listos para `routes.js` que combinan un layout con sus componentes (ej. `DashboardTemplate.js`).
- `src/components/`: Piezas reutilizables (`ui/`, `navigation/`, `containers/`).
- `src/views/`: Pantallas organizadas por seccion o template (`auth/`, `dashboard/`, `errors/`).
- `src/services/`: Llamadas al backend usando `apiRequest`.
- `src/routes.js`: Arbol de rutas y permisos.
- `src/styles/main.css`: Variables `:root` (tema claro y `[data-theme="dark"]`), reset y botones base.
