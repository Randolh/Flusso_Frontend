# 04 - Autenticacion JWT y consumo de API

## 1. Flujo de autenticacion con JWT en `localStorage`

1. Al hacer login exitoso (`services/authService.js`), el token JWT se guarda en `localStorage` mediante `setToken(token)`.
2. Al navegar a una ruta con `requiresAuth: true`, `router.js` llama a `isAuthenticated()` en `core/auth.js`:
   - Verifica que el token tenga formato JWT valido (3 partes separadas por punto).
   - Decodifica el payload (Base64URL -> JSON) y revisa `exp` (`payload.exp * 1000 > Date.now()`). Si expiro, borra el token y devuelve `false`.
   - **Nota de seguridad:** La decodificacion en el cliente es solo para leer datos de UI (`name`, `email`, `role`, `exp`). La firma criptografica siempre la valida el backend.
3. Si la ruta tiene `roles: ['admin']`, `hasRole()` revisa `user.role` o `user.roles` del payload; si no coincide, redirige a `#/access-denied`.
4. **Sincronizacion entre pestanas:** `initAuth()` escucha el evento nativo `storage` de `localStorage`. Si el usuario cierra sesion en una pestana, las demas pestanas abiertas se enteran y recargan la ruta actual para redirigir al login.

## 2. Centralizacion de la API (`src/config.js` + `src/core/api.js`)

La URL base del servidor se define una sola vez en `CONFIG.API_BASE_URL` dentro de `src/config.js`.
En `src/services/` nunca escribas `http://localhost...` ni repitas `/api` si `API_BASE_URL` ya termina en `/api`.

### Que hace `apiRequest(endpoint, options)` automaticamente

- Une `CONFIG.API_BASE_URL` + `endpoint`.
- Adjunta `Authorization: Bearer <token>` si hay sesion.
- Convierte `params` a query string con `URLSearchParams`, ignorando valores `null`, `undefined` o `''`.
- Detecta si `body` es `FormData` para no forzar `Content-Type: application/json`.
- Soporta respuestas vacias como `204 No Content`.
- Ante `401 Unauthorized`, ejecuta `logout()` y redirige a `#/login?next=...` (salvo que pases `skipAuthRedirect: true`).
- Normaliza errores de red (`status: 0`) y HTTP (`4xx`/`5xx`) lanzando un `Error` con `{ status, message, data }`.

## 3. Ejemplos de uso en `src/services/`

### GET con query params (`?status=open&page=2`) y cancelacion (`signal`)

```javascript
// src/services/ticketsService.js
import { apiRequest } from '../core/api.js';

export const getTickets = (filters, signal) =>
    apiRequest('/tickets', { params: filters, signal });

// Llamada desde una vista:
// getTickets({ status: 'open', page: 2 }, signal)
// URL final: <API_BASE_URL>/tickets?status=open&page=2
```

### Rutas REST con parametros en medio (`/tickets/{id}/status`)

Usa `encodeURIComponent(id)` para evitar problemas con caracteres especiales:

```javascript
export const updateTicketStatus = (id, status) =>
    apiRequest(`/tickets/${encodeURIComponent(id)}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
    });
```

### Subir archivos (`FormData`)

```javascript
export const uploadAttachment = (ticketId, file) => {
    const formData = new FormData();
    formData.append('file', file);

    return apiRequest(`/tickets/${encodeURIComponent(ticketId)}/attachments`, {
        method: 'POST',
        body: formData
    });
};
```

### Login (`skipAuthRedirect: true`)

Evita que un `401` (credenciales invalidas) recargue la pantalla de login antes de mostrar el error:

```javascript
export const loginRequest = (email, password) =>
    apiRequest('/auth/login', {
        method: 'POST',
        skipAuthRedirect: true,
        body: JSON.stringify({ email, password })
    });
```

## 4. Manejo de errores en las vistas

```javascript
try {
    const tickets = await getTickets({ status: 'open' }, signal);
    // Renderizar datos o EmptyState si tickets.length === 0
} catch (err) {
    if (err.name === 'AbortError') return; // El usuario cambio de vista antes de terminar
    // Mostrar ErrorState({ message: err.message, onRetry: ... })
}
```
