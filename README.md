# Flusso — TechNova Solutions (Frontend SPA)

Interfaz web de **Flusso**, plataforma de mesa de ayuda y gestión de incidencias tecnológicas de **TechNova Solutions**. Desarrollada exclusivamente con **HTML5**, **CSS3** y **JavaScript Vanilla (ES Modules)** sin frameworks externos.

- **Documento completo de requerimientos y análisis:** [docs/documentacion-requerimientos.md](docs/documentacion-requerimientos.md)
- **Repositorio Backend:** https://github.com/Randolh/Flusso_Backend
- **Repositorio Frontend:** https://github.com/Randolh/Flusso_Frontend

---

## Integrantes

- Stefanny Lisseth Estevez Solares — https://github.com/StefannyEstevezSolares
- Lesli Mayerli Zuñiga Mendez — https://github.com/LeZuni
- Randolh Estuardo Tecún — https://github.com/Randolh

---

## Tecnologías utilizadas

- **HTML5** semántico
- **CSS3** modular con variables CSS y soporte de tema claro/oscuro
- **JavaScript Vanilla (ES6+ / ES Modules)** con `fetch()` y `async/await`
- **Font Awesome** (iconografía)

---

## Arquitectura del proyecto

El frontend sigue una arquitectura **SPA modular** basada en enrutamiento por hash (`#`), separación de servicios HTTP, componentes reutilizables y vistas por rol dentro de `src/`:

```text
Flusso_Frontend/
├── index.html                  # Punto de entrada único de la SPA
├── favicon.svg                 # Ícono de la aplicación
└── src/
    ├── app.js                  # Inicialización de tema, notificaciones, sesión y router
    ├── config.js               # Configuración central (URL de API según entorno, rutas, claves)
    ├── routes.js               # Definición de rutas públicas, privadas y permisos por rol
    ├── core/                   # Infraestructura: api.js (fetch + JWT), auth.js, router.js, dom.js, events.js, theme.js, validators.js
    ├── services/               # Clientes REST: authService.js, ticketService.js, userService.js, reportService.js, auditService.js
    ├── layouts/                # Estructuras base (ClassicLayout, AppLayout, PublicLayout)
    ├── templates/              # Plantillas compuestas (DashboardTemplate con Sidebar y TopBar)
    ├── components/             # Componentes UI reutilizables (auth, dashboard, tickets, users, audit, navigation, ui)
    └── views/                  # Vistas por pantalla y rol (public, auth, dashboard, dashboard-admin, dashboard-technician, dashboard-user, tickets, analytics, audit, gestion-usuarios, profile, errors)
```

---

## Funcionalidades implementadas

- **Autenticación y registro:** Inicio de sesión con JWT, cierre de sesión, manejo de token expirado/no autorizado y validación en tiempo real de requisitos de contraseña en el registro.
- **Dashboards por rol:**
  - **Usuario (`USER`) y Técnico (`TECHNICIAN`):** KPIs y gráfica de estado obtenidos de `/api/reports/summary` con filtro de período (`Mensual`, `Semanal`, `Todos`), listado de los 5 tickets más recientes y sincronización automática de rol al actualizar.
  - **Administrador (`ADMIN`):** Indicadores del mes actual, distribución por estado, tiempos promedio de resolución con gráfica semanal (`Lun`–`Dom`) y rendimiento por técnico.
- **Estadísticas avanzadas (`/dashboard/analytics`):** Filtros por presets (`Mes actual`, `Esta semana`, `Últimos 7 días`, `Histórico completo`) y rango personalizado (`Desde`/`Hasta`), indicadores derivados de eficiencia, comparativa contra período anterior, gráfica de carga por técnico, exportación a CSV e impresión.
- **Gestión y detalle de tickets:** Listado paginado con filtros combinados (`estado`, `prioridad`, `categoría` y búsqueda), modales de creación/edición y asignación de técnico, línea de tiempo inmutable de cambios de estado y comentarios cronológicos.
- **Administración y auditoría:** Gestión de usuarios (creación en modal, cambio de rol y activación/desactivación) y bitácora de auditoría con filtros y paginación.
- **Experiencia de usuario:** Notificaciones globales tipo Toast, indicadores de carga, prevención de envíos duplicados, tema claro/oscuro y diseño responsivo.

---

## Requisitos previos

- Navegador web moderno compatible con ES Modules
- Servidor web estático local (por ejemplo, extensión **Live Server** de VS Code, `python3` o `npx serve`)
- Backend de **Flusso** (`Flusso_Backend`) en ejecución (por defecto en el puerto `8080`)

---

## Configuración y ejecución

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/Randolh/Flusso_Frontend.git
   cd Flusso_Frontend
   ```

2. Verificar la configuración de la API en `src/config.js`:
   - En entorno local (`localhost`, `127.0.0.1`, `0.0.0.0` o IP privada), apunta automáticamente a `http://<hostname>:8080/api`.
   - En producción, actualizar la URL en `API_BASE_URL` y asegurarse de que el dominio del frontend esté permitido en `app.cors.allowed-origins` del backend.

3. Levantar el servidor estático en el puerto `5500` (puerto permitido por defecto en el CORS del backend):
   ```bash
   python3 -m http.server 5500
   ```
   O abrir `index.html` usando **Live Server** en VS Code en el puerto `5500`.

4. Abrir en el navegador:
   - `http://localhost:5500`

---

## Wireframes y diseño de interfaz

Antes de implementar las vistas modulares de la SPA se realizó la maquetación previa en HTML y CSS dentro de [`/docs/wireframes`](/docs/wireframes):

- `/docs/wireframes/index.html` — Maquetación de página inicial
- `/docs/wireframes/auth.html` — Maquetación de inicio de sesión y registro
- `/docs/wireframes/dashboard.html` y `/docs/wireframes/dashboard-admin.html` — Maquetación de dashboards por rol
- `/docs/wireframes/tickets.html` y `/docs/wireframes/ticket-detail.html` — Maquetación de listado y detalle de tickets
- `/docs/wireframes/admin.html`, `/docs/wireframes/audit.html` y `/docs/wireframes/profile.html` — Maquetación de administración, auditoría y perfil

![Wireframes del proyecto](/docs/wireframes/image.png)

---

## Evidencias de funcionamiento

### Página inicial
![Página inicial](docs/screenshots/sc_home.png)

### Inicio de sesión y registro
![Autenticación](docs/screenshots/sc_auth.png)

### Gestión de tickets
![Gestión de tickets](docs/screenshots/sc_tickets.png)

### Detalle de ticket, historial y comentarios
![Detalle de ticket](docs/screenshots/sc_tickets_details.png)

### Panel administrativo y gestión de usuarios
![Panel administrativo](docs/screenshots/sc_admin.png)

### Panel de estadísticas avanzadas
![Estadísticas avanzadas](docs/screenshots/sc_stats.png)

### Bitácora de auditoría
![Bitácora de auditoría](docs/screenshots/sc_audit.png)
