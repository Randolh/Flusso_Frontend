# SPA Vanilla Template

Plantilla base para crear aplicaciones Single Page Application (SPA) usando unicamente HTML5, CSS3 y JavaScript Vanilla (ES Modules), sin Node.js ni frameworks.

## Como ejecutar en local

Al usar `<script type="module">`, el navegador bloquea los `import` si abres `index.html` con doble clic (`file://`). Debes levantarlo con un servidor estatico:

- **VS Code:** Instala la extension **Live Server**, haz clic derecho en `index.html` y selecciona **Open with Live Server**.
- **Python:** Ejecuta en la carpeta del proyecto:
  ```bash
  python3 -m http.server 5500
  ```
  Luego abre `http://localhost:5500`.

## Credenciales demo (MOCK_AUTH: true)

Por defecto `src/config.js` trae `MOCK_AUTH: true` (solo activo en local) para probar roles sin backend:
- **Admin:** `admin@demo.com` / `123456`
- **Usuario:** `user@demo.com` / `123456`

Cuando conectes tu API real, cambia `MOCK_AUTH` a `false` y ajusta `API_BASE_URL` en `src/config.js`.

## Documentacion para el equipo

- [01 - Arquitectura y configuracion](docs/guia/01-arquitectura.md)
- [02 - Rutas y vistas](docs/guia/02-rutas-y-vistas.md)
- [03 - Componentes, slots y CSS modular](docs/guia/03-componentes.md)
- [04 - Autenticacion JWT y consumo de API](docs/guia/04-autenticacion-jwt.md)
- [05 - Eventos y estados](docs/guia/05-eventos-y-estado.md)
