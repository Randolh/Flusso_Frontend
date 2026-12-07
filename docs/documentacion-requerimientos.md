# Documentación Integral de Requerimientos y Arquitectura — Flusso (TechNova Solutions)

## 1\. Contexto General, Alcance y Metodología

### 1.1. Portada y Metadatos del Proyecto

| Campo | Detalle |
| :---- | :---- |
| **Nombre del Sistema** | **Flusso** — Plataforma de Gestión de Incidencias Tecnológicas |
| **Empresa / Cliente** | TechNova Solutions |
| **Metodología** | SCRUM |
| **Año / Ciudad** | 2026 — Ciudad de Guatemala |
| **Institución / Programa** | Campuslands |
| **Docente / Trainer** | *Juan Mariño* |
| **Integrantes del Equipo** | *Stefanny Lisseth Estevez Solares Lesli Mayerli Zuñiga Mendez Randolh Estuardo Tecún* |
| **Repositorio Backend** | [https\://github.com/Randolh/Flusso\_Backend](https://github.com/Randolh/Flusso_Backend) |
| **Repositorio Frontend** | [https\://github.com/Randolh/Flusso\_Frontend](https://github.com/Randolh/Flusso_Frontend) |

### 1.2. Situación Problema

La empresa **TechNova Solutions** cuenta con más de **200 colaboradores** distribuidos en distintas áreas operativas y administrativas. De forma diaria, su departamento de tecnología recibe múltiples solicitudes relacionadas con fallas de equipos, problemas de conectividad, errores de software y dificultades de acceso a los sistemas corporativos.

Actualmente, estas solicitudes se atienden de manera informal a través de correos electrónicos, llamadas telefónicas y mensajes directos. La ausencia de una plataforma centralizada ha generado deficiencias críticas en la operación del soporte técnico:

* **Pérdida de solicitudes y falta de seguimiento:** Al no existir un registro único y estructurado, los reportes quedan dispersos en bandejas de entrada o chats personales, provocando olvidos o demoras injustificadas.  
* **Asignación desorganizada de técnicos:** No existe un mecanismo centralizado para visualizar la disponibilidad del personal técnico ni distribuir la carga de trabajo de forma controlada.  
* **Ausencia de un historial de atención:** No se conserva trazabilidad de las acciones realizadas, comentarios técnicos ni cambios de estado de cada incidencia a lo largo del tiempo.  
* **Desconocimiento del estado de cada incidencia:** Tanto los colaboradores solicitantes como los administradores carecen de visibilidad en tiempo real sobre si un problema está pendiente, en atención o resuelto.  
* **Dificultad para medir el desempeño del área tecnológica:** Sin datos consolidados en una base de datos, resulta imposible obtener métricas confiables sobre volumen de incidencias, cuellos de botella o tasas de resolución.  
* **Acceso no controlado a información de otros colaboradores:** El manejo informal de solicitudes impide aplicar controles de privacidad y autorización por rol, exponiendo información que debería restringirse al solicitante, técnico asignado o administrador.

Ante esta situación, TechNova Solutions requiere implementar **Flusso**, una plataforma web que centralice las solicitudes de soporte tecnológico y gestione su ciclo de vida completo de forma organizada, trazable y segura.

### 1.3. Objetivos del Sistema

#### Objetivo General

Desarrollar la aplicación web **Flusso** para la gestión integral de incidencias tecnológicas de TechNova Solutions, utilizando **Spring Boot**, **MySQL** y **JavaScript Vanilla**, aplicando una arquitectura backend **Package by Feature** por capas, persistencia mediante **Spring Data JPA**, API REST documentada con **Swagger**, manejo centralizado de excepciones, seguridad basada en **Spring Security \+ JWT**, configuración **CORS** y un frontend **SPA modular (ES Modules)** alojado en un repositorio independiente.

#### Objetivos Específicos

1. Diseñar una base de datos relacional en **MySQL** que modele de forma íntegra los usuarios, tickets, comentarios, historial de cambios y bitácora de auditoría del sistema.  
2. Implementar una arquitectura backend organizada por funcionalidades (*Package by Feature*) con clara separación de responsabilidades entre controladores, servicios, repositorios, entidades y DTOs.  
3. Aplicar Java Beans, inyección de dependencias administrada por Spring y principios de programación orientada a objetos.  
4. Gestionar la persistencia y consultas de datos mediante **Spring Data JPA**.  
5. Construir una **API REST** que implemente las operaciones, reglas de negocio, búsqueda, filtros, paginación y el ciclo de vida controlado de las incidencias.  
6. Documentar y habilitar la prueba interactiva de los endpoints mediante **Swagger / OpenAPI**.  
7. Implementar validaciones de entrada y un manejo global de excepciones con respuestas JSON consistentes y códigos HTTP apropiados.  
8. Proteger los recursos del sistema mediante autenticación con **JWT** (y hash **BCrypt** para contraseñas) y autorización estricta por roles y propiedad del recurso.  
9. Configurar **CORS** para habilitar la comunicación segura entre el repositorio Frontend y el repositorio Backend.  
10. Desarrollar una interfaz web funcional tipo **SPA modular en HTML5, CSS3 y JavaScript Vanilla** que consuma los servicios de la API REST.

### 1.4. Alcance del Sistema

#### Funcionalidades Incluidas

El sistema **Flusso** comprende una solución web desacoplada en dos repositorios (Backend REST API y Frontend SPA) con el siguiente alcance funcional:

* **Gestión de Usuarios, Perfiles y Roles:** Soporte para tres roles diferenciados (`ADMIN`, `TECHNICIAN`, `USER`), registro público restringido únicamente al rol `USER`, aprovisionamiento seguro para cuentas `ADMIN` y `TECHNICIAN`, consulta de perfil propio y modificación controlada de roles por parte del administrador.  
* **Autenticación y Autorización Segura:** Inicio de sesión mediante correo electrónico y contraseña, emisión y validación de tokens **JWT**, expiración y cierre de sesión, y control de acceso por rol y pertenencia del recurso.  
* **Gestión de Tickets de Soporte:** Creación, consulta y edición condicionada de incidencias con título, descripción, categoría (`HARDWARE`, `SOFTWARE`, `REDES`, `ACCESOS`, `OTROS`) y prioridad (`BAJA`, `MEDIA`, `ALTA`, `CRITICA`).  
* **Ciclo de Vida Controlado:** Flujo estricto de estados (`ABIERTA → ASIGNADA → EN_PROCESO → RESUELTA → CERRADA`) validado íntegramente en el backend.  
* **Sistema de Comentarios:** Registro y visualización cronológica de comentarios en tickets activos por parte de los actores autorizados.  
* **Historial Automático de Cambios:** Registro inmutable y transaccional de cada transición de estado, indicando estado anterior, estado nuevo, usuario responsable y fecha/hora.  
* **Panel de Indicadores (Dashboard) y Estadísticas Avanzadas:** Visualización de métricas en tiempo real consultadas desde MySQL (total de tickets y conteo por cada estado), además de tiempos promedio de resolución y cantidad de tickets atendidos por técnico, respetando el alcance de cada rol.  
* **Búsqueda, Filtros Combinados y Paginación:** Filtrado y búsqueda de incidencias procesado en el backend por estado, prioridad, categoría, identificador o título, con soporte de paginación y ordenamiento desde la API.  
* **Auditoría Administrativa:** Registro automático e inmutable de cambios de asignación/reasignación de técnicos, cambios de rol y otras operaciones administrativas relevantes.  
* **Calidad y Pruebas Automatizadas:** Suite de pruebas unitarias y de integración en el backend con **JUnit**, **Mockito** y utilidades de prueba de Spring Boot.  
* **Experiencia de Usuario y Accesibilidad (Vanilla JS):** Indicadores de carga, prevención de envíos duplicados, notificaciones visuales (*toasts*/alertas), validación de sesión/token y mejoras de accesibilidad (etiquetas semánticas, navegación por teclado y atributos ARIA) sin incorporar frameworks frontend.  
* **Documentación Interactiva de API:** Exposición de contratos y pruebas mediante Swagger UI con soporte de autenticación Bearer.

#### Exclusiones del Sistema

Las siguientes características quedan **fuera del alcance** de esta primera versión:

* **Notificaciones Externas en Tiempo Real:** No se incluye envío de correos electrónicos, SMS, notificaciones *push* ni mensajería vía WebSockets.  
* **Carga de Archivos Adjuntos:** Los tickets y comentarios no contemplan almacenamiento ni descarga de imágenes, capturas o documentos binarios.  
* **Chat en Vivo:** La comunicación dentro del ticket se limita al sistema de comentarios cronológicos.  
* **Integración con Directorios Corporativos Externos:** No se implementa autenticación federada (OAuth2, SAML, Active Directory / LDAP).  
* **Aplicación Móvil Nativa:** El acceso se realiza exclusivamente mediante navegador web moderno compatible con ES Modules.

### 1.5. Levantamiento de Requerimientos y Metodología

Para definir el alcance técnico y funcional de **Flusso**, se realizó un levantamiento de requerimientos detallado y un análisis estructurado a partir de las necesidades operativas de TechNova Solutions:

1. **Descubrimiento y Análisis del Problema:** Identificación de los puntos críticos del soporte actual (pérdida de tickets, falta de trazabilidad y ausencia de control de acceso).  
2. **Definición de Actores y Reglas de Negocio:** Delimitación granular de permisos para `USER`, `TECHNICIAN` y `ADMIN`, junto con la máquina de estados obligatoria para evitar transiciones inválidas.  
3. **Estructuración Detallada y Backlog:** Desglose atómico de requerimientos funcionales (`RF-01` a `RF-10`) y no funcionales (`RNF-01` a `RNF-11`), consolidados en épicas del Product Backlog (`PB-01` a `PB-07`) e Historias de Usuario (`HU-01` a `HU-18`) con criterios de aceptación y restricciones verificables.  
4. **Diseño Desacoplado y Desarrollo Secuencial (Dos Repositorios):** Definición clara de contratos de comunicación vía API REST/JSON para construir y validar primero de forma íntegra el Backend (*Package by Feature* en Spring Boot, MySQL y Swagger) y, una vez finalizado, desarrollar el Frontend (*SPA modular en Vanilla JS*) consumiendo los endpoints ya probados.

## 2\. Requerimientos Funcionales Detallados (`RF`)

### RF-01. Gestión de usuarios

#### Administrador (`ADMIN`)

* **RF-01.01.** El sistema debe permitir al administrador consultar todos los usuarios registrados.  
* **RF-01.02.** El sistema debe permitir al administrador consultar todos los tickets registrados.  
* **RF-01.03.** El sistema debe permitir al administrador visualizar los detalles de cualquier ticket.  
* **RF-01.04.** El sistema debe permitir al administrador consultar los técnicos registrados y disponibles.  
* **RF-01.05.** El sistema debe permitir al administrador asignar técnicos a los tickets.  
* **RF-01.06.** El sistema debe permitir al administrador reasignar técnicos a los tickets.  
* **RF-01.07.** El sistema debe permitir al administrador modificar el rol de un usuario.  
* **RF-01.08.** El sistema debe permitir al administrador consultar las estadísticas generales de los tickets.  
* **RF-01.09.** El sistema debe permitir al administrador consultar el historial de cualquier ticket.  
* **RF-01.10.** El sistema debe permitir al administrador agregar comentarios a cualquier ticket activo.

#### Técnico (`TECHNICIAN`)

* **RF-01.11.** El sistema debe permitir al técnico consultar los tickets asignados a su cuenta.  
* **RF-01.12.** El sistema debe permitir al técnico visualizar los detalles de sus tickets asignados.  
* **RF-01.13.** El sistema debe permitir al técnico modificar el estado de sus tickets asignados (dentro de sus transiciones autorizadas).  
* **RF-01.14.** El sistema debe permitir al técnico agregar comentarios a sus tickets asignados.  
* **RF-01.15.** El sistema debe permitir al técnico consultar el historial de sus tickets asignados.  
* **RF-01.16.** El sistema debe permitir al técnico consultar su información de perfil.

#### Usuario (`USER`)

* **RF-01.17.** El sistema debe permitir a los usuarios registrarse.  
* **RF-01.18.** El sistema debe permitir a los usuarios iniciar sesión.  
* **RF-01.19.** El sistema debe permitir a los usuarios consultar sus propios tickets.  
* **RF-01.20.** El sistema debe permitir a los usuarios crear solicitudes de soporte tecnológico.  
* **RF-01.21.** El sistema debe permitir a los usuarios modificar sus tickets mientras se encuentren en estado `ABIERTA` y no tengan un técnico asignado.  
* **RF-01.22.** El sistema debe permitir a los usuarios agregar comentarios a sus tickets en estado `ABIERTA`.  
* **RF-01.23.** El sistema debe permitir a los usuarios agregar comentarios a sus tickets en estado `ASIGNADA`.  
* **RF-01.24.** El sistema debe permitir a los usuarios agregar comentarios a sus tickets en estado `EN_PROCESO`.  
* **RF-01.25.** El sistema debe permitir a los usuarios consultar el estado actual de sus tickets.  
* **RF-01.26.** El sistema debe permitir a los usuarios consultar el historial de sus tickets.  
* **RF-01.27.** El sistema debe permitir a los usuarios cerrar sus tickets cuando se encuentren en estado `RESUELTA`.  
* **RF-01.28.** El sistema debe permitir a los usuarios consultar su información de perfil.

#### Restricciones de gestión de usuarios

* **RF-01.29.** El sistema debe asignar automáticamente el rol `USER` durante el registro público.  
* **RF-01.30.** El sistema debe permitir la creación de administradores mediante un mecanismo de aprovisionamiento seguro.  
* **RF-01.31.** El sistema debe permitir la creación de técnicos mediante un mecanismo de aprovisionamiento seguro.  
* **RF-01.32.** El sistema **NO** debe permitir a los usuarios modificar su propio rol.  
* **RF-01.33.** El sistema **NO** debe permitir a los técnicos asignar roles a otros usuarios.  
* **RF-01.34.** El sistema **NO** debe permitir el registro público de usuarios con roles `ADMIN` o `TECHNICIAN`.

### RF-02. Autenticación y autorización

* **RF-02.01.** El sistema debe permitir autenticar usuarios mediante correo electrónico y contraseña.  
* **RF-02.02.** El sistema debe generar un token JWT después de una autenticación exitosa.  
* **RF-02.03.** El sistema debe validar el token JWT en cada solicitud protegida.  
* **RF-02.04.** El sistema debe identificar al usuario autenticado mediante su token.  
* **RF-02.05.** El sistema debe identificar el rol del usuario autenticado.  
* **RF-02.06.** El sistema debe restringir el acceso a los endpoints según el rol del usuario.  
* **RF-02.07.** El sistema debe validar la propiedad del ticket antes de permitir su consulta u operación por un `USER`.  
* **RF-02.08.** El sistema debe validar la asignación del técnico antes de permitir operaciones sobre un ticket por un `TECHNICIAN`.  
* **RF-02.09.** El sistema debe rechazar solicitudes que no contengan un token cuando el endpoint requiera autenticación.  
* **RF-02.10.** El sistema debe rechazar tokens JWT inválidos.  
* **RF-02.11.** El sistema debe rechazar tokens JWT expirados.  
* **RF-02.12.** El sistema debe permitir cerrar la sesión del usuario (limpieza de sesión/token en el frontend y redirección controlada al inicio de sesión).  
* **RF-02.13.** El sistema debe permitir al usuario autenticarse nuevamente después de cerrar sesión.

### RF-03. Gestión de tickets

* **RF-03.01.** El sistema debe permitir crear tickets de soporte tecnológico.  
* **RF-03.02.** El sistema debe permitir consultar los tickets registrados según los permisos del usuario.  
* **RF-03.03.** El sistema debe permitir consultar los detalles de un ticket.  
* **RF-03.04.** El sistema debe permitir modificar el título de un ticket cuando esté autorizado.  
* **RF-03.05.** El sistema debe permitir modificar la descripción de un ticket cuando esté autorizado.  
* **RF-03.06.** El sistema debe permitir modificar la categoría de un ticket cuando esté autorizado.  
* **RF-03.07.** El sistema debe permitir modificar la prioridad de un ticket cuando esté autorizado.  
* **RF-03.08.** El sistema debe permitir asignar un técnico responsable a un ticket.  
* **RF-03.09.** El sistema debe permitir modificar el técnico responsable de un ticket mediante una reasignación autorizada.  
* **RF-03.10.** El sistema debe registrar automáticamente la fecha de creación de cada ticket.  
* **RF-03.11.** El sistema debe actualizar automáticamente la fecha de modificación de cada ticket.  
* **RF-03.12.** El sistema debe relacionar cada ticket con su usuario solicitante.  
* **RF-03.13.** El sistema debe relacionar cada ticket con su técnico responsable cuando exista una asignación.

#### Categorías permitidas

* **RF-03.14.** El sistema debe permitir utilizar la categoría `HARDWARE`.  
* **RF-03.15.** El sistema debe permitir utilizar la categoría `SOFTWARE`.  
* **RF-03.16.** El sistema debe permitir utilizar la categoría `REDES`.  
* **RF-03.17.** El sistema debe permitir utilizar la categoría `ACCESOS`.  
* **RF-03.18.** El sistema debe permitir utilizar la categoría `OTROS`.

#### Prioridades permitidas

* **RF-03.19.** El sistema debe permitir utilizar la prioridad `BAJA`.  
* **RF-03.20.** El sistema debe permitir utilizar la prioridad `MEDIA`.  
* **RF-03.21.** El sistema debe permitir utilizar la prioridad `ALTA`.  
* **RF-03.22.** El sistema debe permitir utilizar la prioridad `CRITICA` (crítica).

### RF-04. Gestión del ciclo de vida de los tickets

* **RF-04.01.** El sistema debe asignar automáticamente el estado `ABIERTA` a cada ticket nuevo.  
* **RF-04.02.** El sistema debe permitir cambiar el estado de un ticket de `ABIERTA` a `ASIGNADA` mediante la asignación de un técnico por un administrador.  
* **RF-04.03.** El sistema debe permitir cambiar el estado de un ticket de `ASIGNADA` a `EN_PROCESO` mediante el técnico responsable.  
* **RF-04.04.** El sistema debe permitir cambiar el estado de un ticket de `EN_PROCESO` a `RESUELTA` mediante el técnico responsable, registrando la fecha de resolución.  
* **RF-04.05.** El sistema debe permitir cambiar el estado de un ticket de `RESUELTA` a `CERRADA` mediante el usuario solicitante.  
* **RF-04.06.** El sistema debe permitir al administrador reasignar el técnico responsable de un ticket `ASIGNADA`.  
* **RF-04.07.** El sistema debe mantener el estado actual de cada ticket.  
* **RF-04.08.** El sistema debe validar cada transición de estado antes de actualizar el ticket.  
* **RF-04.09.** El sistema debe registrar cada transición de estado en el historial de cambios.  
* **RF-04.10.** El sistema **NO** debe permitir cerrar tickets que no se encuentren en estado `RESUELTA`.  
* **RF-04.11.** El sistema **NO** debe permitir resolver tickets que no hayan pasado por `EN_PROCESO`.  
* **RF-04.12.** El sistema **NO** debe permitir que un técnico modifique el estado de tickets que no tenga asignados.  
* **RF-04.13.** El sistema **NO** debe permitir que un usuario modifique el estado de tickets que no le pertenezcan.  
* **RF-04.14.** El sistema **NO** debe permitir modificar tickets que se encuentren en estado `CERRADA`.  
* **RF-04.15.** El sistema **NO** debe permitir agregar comentarios a tickets que se encuentren en estado `CERRADA`.  
* **RF-04.16.** El sistema **NO** debe permitir transiciones de estado diferentes al flujo establecido.

### RF-05. Gestión de comentarios

* **RF-05.01.** El sistema debe permitir registrar comentarios en los tickets autorizados.  
* **RF-05.02.** El sistema debe almacenar el contenido de cada comentario.  
* **RF-05.03.** El sistema debe relacionar cada comentario con un ticket.  
* **RF-05.04.** El sistema debe identificar al usuario que registra cada comentario.  
* **RF-05.05.** El sistema debe registrar automáticamente la fecha de creación de cada comentario.  
* **RF-05.06.** El sistema debe permitir consultar los comentarios de un ticket.  
* **RF-05.07.** El sistema debe mostrar los comentarios en orden cronológico.  
* **RF-05.08.** El sistema debe permitir a los administradores comentar tickets activos (todos los estados distintos a `CERRADA`).  
* **RF-05.09.** El sistema debe permitir a los técnicos comentar tickets activos asignados a su cuenta.  
* **RF-05.10.** El sistema debe permitir a los usuarios comentar sus propios tickets activos (incluyendo `ABIERTA`, `ASIGNADA`, `EN_PROCESO` y `RESUELTA`).  
* **RF-05.11.** El sistema **NO** debe permitir registrar comentarios vacíos.  
* **RF-05.12.** El sistema **NO** debe permitir agregar comentarios a tickets cerrados (`CERRADA`).

### RF-06. Gestión del historial de cambios

* **RF-06.01.** El sistema debe generar automáticamente un registro cuando cambia el estado de un ticket.  
* **RF-06.02.** El sistema debe almacenar el estado anterior del ticket.  
* **RF-06.03.** El sistema debe almacenar el estado nuevo del ticket.  
* **RF-06.04.** El sistema debe identificar al usuario responsable del cambio.  
* **RF-06.05.** El sistema debe registrar la fecha y hora del cambio.  
* **RF-06.06.** El sistema debe relacionar cada registro con su ticket correspondiente.  
* **RF-06.07.** El sistema debe permitir al administrador consultar el historial de cualquier ticket.  
* **RF-06.08.** El sistema debe permitir al técnico consultar el historial de sus tickets asignados.  
* **RF-06.09.** El sistema debe permitir al usuario consultar el historial de sus propios tickets.  
* **RF-06.10.** El sistema **NO** debe permitir modificar manualmente los registros históricos desde la interfaz ni mediante la API.  
* **RF-06.11.** El sistema **NO** debe permitir eliminar registros históricos desde la interfaz ni mediante la API.

### RF-07. Panel de indicadores y estadísticas

* **RF-07.01.** El sistema debe mostrar el total de tickets registrados.  
* **RF-07.02.** El sistema debe mostrar la cantidad de tickets en estado `ABIERTA`.  
* **RF-07.03.** El sistema debe mostrar la cantidad de tickets en estado `ASIGNADA`.  
* **RF-07.04.** El sistema debe mostrar la cantidad de tickets en estado `EN_PROCESO`.  
* **RF-07.05.** El sistema debe mostrar la cantidad de tickets en estado `RESUELTA`.  
* **RF-07.06.** El sistema debe mostrar la cantidad de tickets en estado `CERRADA`.  
* **RF-07.07.** El sistema debe obtener los indicadores mediante consultas reales a la base de datos MySQL.  
* **RF-07.08.** El sistema debe permitir al administrador consultar las estadísticas generales.  
* **RF-07.09.** El sistema debe restringir las estadísticas de los técnicos a sus tickets asignados.  
* **RF-07.10.** El sistema debe restringir las estadísticas de los usuarios a sus propios tickets.  
* **RF-07.11.** *(Adaptado)* El sistema debe calcular estadísticas avanzadas desde MySQL para el administrador, incluyendo el tiempo promedio de resolución de incidencias (`fecha_creacion` vs `fecha_resolucion`).  
* **RF-07.12.** *(Adaptado)* El sistema debe calcular la cantidad de tickets asignados y resueltos atendidos por cada técnico para el panel administrativo.

### RF-08. Búsqueda, filtros y paginación

* **RF-08.01.** El sistema debe permitir filtrar tickets por estado.  
* **RF-08.02.** El sistema debe permitir filtrar tickets por prioridad.  
* **RF-08.03.** El sistema debe permitir filtrar tickets por categoría.  
* **RF-08.04.** El sistema debe permitir combinar varios criterios de filtrado.  
* **RF-08.05.** El sistema debe permitir buscar tickets mediante su identificador.  
* **RF-08.06.** El sistema debe permitir buscar tickets mediante su título (coincidencia parcial).  
* **RF-08.07.** El sistema debe aplicar las restricciones de acceso por rol durante las búsquedas y filtros.  
* **RF-08.08.** El sistema debe devolver únicamente resultados que coincidan con los criterios de búsqueda.  
* **RF-08.09.** *(Adaptado)* El sistema debe incorporar paginación de resultados (`page`, `size`) desde la API para optimizar la consulta de listados.  
* **RF-08.10.** *(Adaptado)* El sistema debe permitir ordenar los resultados (`sort`) por criterios como fecha de creación, actualización o prioridad.

### RF-09. Validaciones y manejo de errores

#### Registro de usuarios

* **RF-09.01.** El sistema debe validar que el nombre no esté vacío durante el registro.  
* **RF-09.02.** El sistema debe validar que el correo electrónico no esté vacío.  
* **RF-09.03.** El sistema debe validar que el correo electrónico tenga un formato válido.  
* **RF-09.04.** El sistema debe validar que el correo electrónico no se encuentre registrado previamente.  
* **RF-09.05.** El sistema debe validar que la contraseña no esté vacía.  
* **RF-09.06.** El sistema debe validar que la contraseña cumpla los requisitos mínimos de seguridad.  
* **RF-09.07.** El sistema debe rechazar registros que contengan campos obligatorios incompletos.  
* **RF-09.08.** El sistema debe informar cuando el correo electrónico ya esté registrado (`409 Conflict`).

#### Inicio de sesión

* **RF-09.09.** El sistema debe verificar que el correo electrónico esté registrado y activo antes de autenticar al usuario.  
* **RF-09.10.** El sistema debe verificar que la contraseña corresponda con la credencial almacenada (BCrypt).  
* **RF-09.11.** El sistema debe rechazar credenciales incorrectas (`401 Unauthorized`).  
* **RF-09.12.** El sistema debe informar cuando las credenciales proporcionadas no sean válidas sin revelar si falló el correo o la contraseña.  
* **RF-09.13.** El sistema debe controlar los errores producidos durante la generación o validación del token JWT.

#### Creación y actualización de tickets

* **RF-09.14.** El sistema debe validar que el título del ticket no esté vacío.  
* **RF-09.15.** El sistema debe validar que la descripción del ticket no esté vacía.  
* **RF-09.16.** El sistema debe validar que la categoría del ticket corresponda con los valores permitidos.  
* **RF-09.17.** El sistema debe validar que la prioridad del ticket corresponda con los valores permitidos.  
* **RF-09.18.** El sistema debe rechazar tickets con valores de categoría inexistentes (`400 Bad Request`).  
* **RF-09.19.** El sistema debe rechazar tickets con valores de prioridad inexistentes (`400 Bad Request`).  
* **RF-09.20.** El sistema debe rechazar modificaciones de tickets que no cumplan las reglas de negocio (por ejemplo, editar un ticket ya asignado o cerrado).  
* **RF-09.21.** El sistema debe informar cuando se intente consultar un ticket inexistente (`404 Not Found`).  
* **RF-09.22.** El sistema debe informar cuando se intente modificar un ticket inexistente (`404 Not Found`).

#### Asignación de técnicos

* **RF-09.23.** El sistema debe verificar que el técnico exista y esté activo antes de realizar una asignación.  
* **RF-09.24.** El sistema debe verificar que el usuario seleccionado tenga el rol `TECHNICIAN`.  
* **RF-09.25.** El sistema debe rechazar asignaciones dirigidas a usuarios que no sean técnicos (`409 Conflict`).  
* **RF-09.26.** El sistema debe rechazar asignaciones realizadas por usuarios sin permisos administrativos (`403 Forbidden`).  
* **RF-09.27.** El sistema debe informar cuando se intente asignar un técnico inexistente (`404 Not Found`).

#### Cambios de estado

* **RF-09.28.** El sistema debe validar que el nuevo estado pertenezca a los valores permitidos.  
* **RF-09.29.** El sistema debe rechazar transiciones de estado no autorizadas (`409 Conflict` / `403 Forbidden`).  
* **RF-09.30.** El sistema debe informar cuando un usuario intente realizar una transición de estado no permitida.  
* **RF-09.31.** El sistema debe rechazar cambios de estado en tickets cerrados (`409 Conflict`).  
* **RF-09.32.** El sistema debe impedir que se actualice el estado cuando falle el registro correspondiente en el historial (operación atómica transaccional).

#### Comentarios e historial

* **RF-09.33.** El sistema debe validar que el contenido de los comentarios no esté vacío ni compuesto solo por espacios.  
* **RF-09.34.** El sistema debe validar que el ticket relacionado con un comentario exista.  
* **RF-09.35.** El sistema debe rechazar comentarios realizados por usuarios sin autorización (`403 Forbidden`).  
* **RF-09.36.** El sistema debe informar cuando se intente consultar el historial de un ticket inexistente (`404 Not Found`).

#### Manejo de solicitudes y respuestas

* **RF-09.37.** El sistema debe rechazar solicitudes que contengan datos con formatos incorrectos.  
* **RF-09.38.** El sistema debe rechazar solicitudes que contengan campos obligatorios faltantes.  
* **RF-09.39.** El sistema debe informar cuando se envíe un método HTTP no permitido para un endpoint (`405 Method Not Allowed`).  
* **RF-09.40.** El sistema debe informar cuando se solicite un endpoint inexistente (`404 Not Found`).  
* **RF-09.41.** El sistema debe manejar de forma centralizada las excepciones producidas durante el procesamiento de solicitudes.  
* **RF-09.42.** El sistema debe devolver respuestas de error con una estructura JSON consistente.

### RF-10. Auditoría administrativa *(Adaptado de la arquitectura integral)*

* **RF-10.01.** El sistema debe registrar automáticamente en una bitácora de auditoría cada asignación y reasignación de técnicos, cambios de rol y operaciones administrativas relevantes.  
* **RF-10.02.** Cada registro de auditoría debe almacenar la acción ejecutada, el tipo y el identificador de la entidad afectada, el detalle del cambio, el usuario responsable y la fecha/hora.  
* **RF-10.03.** La escritura en la bitácora de auditoría debe ejecutarse dentro de la misma transacción atómica que la operación que la origina.  
* **RF-10.04.** El sistema debe permitir únicamente al rol `ADMIN` consultar la bitácora de auditoría, manteniendo los registros como inmutables (solo lectura).

## 3\. Requerimientos No Funcionales Detallados (`RNF`)

### RNF-01. Seguridad

* **RNF-01.01.** El sistema debe implementar **Spring Security** para la autenticación y autorización.  
* **RNF-01.02.** El sistema debe utilizar **JWT** para la gestión de sesiones autenticadas sin estado (*stateless*).  
* **RNF-01.03.** El sistema debe utilizar **BCrypt** para almacenar las contraseñas cifradas.  
* **RNF-01.04.** El sistema debe establecer un tiempo de expiración para los tokens JWT.  
* **RNF-01.05.** El sistema debe proteger todos los endpoints privados mediante autenticación JWT.  
* **RNF-01.06.** El sistema debe validar los permisos (rol y propiedad del recurso) directamente desde el backend.  
* **RNF-01.07.** El sistema debe proteger la información de los usuarios contra accesos no autorizados.  
* **RNF-01.08.** El sistema debe proteger la información de los tickets contra accesos no autorizados.  
* **RNF-01.09.** El sistema debe almacenar las credenciales de configuración y secretos fuera del código fuente (mediante variables de entorno).  
* **RNF-01.10.** El sistema debe configurar **CORS** para aceptar únicamente los orígenes autorizados del frontend.  
* **RNF-01.11.** El sistema debe evitar exponer contraseñas o hashes en las respuestas de la API.  
* **RNF-01.12.** El sistema debe evitar exponer tokens JWT en los mensajes de error.  
* **RNF-01.13.** El sistema debe evitar exponer credenciales de conexión a la base de datos.  
* **RNF-01.14.** El sistema debe proteger los endpoints contra la asignación de roles no autorizada.

### RNF-02. Arquitectura y mantenibilidad

* **RNF-02.01.** El backend debe desarrollarse utilizando **Spring Boot**.  
* **RNF-02.02.** El sistema debe implementar una arquitectura **Package by Feature** (paquetes por dominio funcional) combinada con separación interna por capas (`Controller`, `Service`, `Repository`, `Entity`, `DTO`).  
* **RNF-02.03.** El sistema debe mantener controladores delgados, separando sus responsabilidades de la lógica de negocio y el acceso a datos.  
* **RNF-02.04.** El sistema debe centralizar la lógica del negocio en la capa `Service`.  
* **RNF-02.05.** El sistema debe utilizar la capa `Repository` para acceder a los datos mediante Spring Data JPA.  
* **RNF-02.06.** El sistema debe utilizar entidades JPA para representar la información persistente.  
* **RNF-02.07.** El sistema debe utilizar DTOs para transferir información entre las capas y el contrato HTTP.  
* **RNF-02.08.** El sistema debe utilizar inyección de dependencias administrada por Spring.  
* **RNF-02.09.** El sistema debe centralizar el manejo de excepciones (`@RestControllerAdvice`).  
* **RNF-02.10.** El código fuente debe utilizar nombres descriptivos.  
* **RNF-02.11.** El código fuente debe mantener una organización consistente entre los paquetes funcionales.  
* **RNF-02.12.** El sistema debe facilitar la incorporación de nuevas funcionalidades sin acoplamiento innecesario.

### RNF-03. Persistencia e integridad de datos

* **RNF-03.01.** El sistema debe utilizar **MySQL** como único gestor de base de datos para la persistencia principal.  
* **RNF-03.02.** El sistema debe utilizar **Spring Data JPA** para gestionar la persistencia.  
* **RNF-03.03.** El sistema debe implementar claves primarias autoincrementales en todas las entidades.  
* **RNF-03.04.** El sistema debe implementar claves foráneas explícitas para las relaciones entre entidades.  
* **RNF-03.05.** El sistema debe garantizar la integridad referencial de los registros.  
* **RNF-03.06.** El sistema debe garantizar la unicidad de los correos electrónicos (`UNIQUE`).  
* **RNF-03.07.** El sistema debe garantizar la persistencia de los tickets registrados.  
* **RNF-03.08.** El sistema debe garantizar la persistencia de los comentarios registrados.  
* **RNF-03.09.** El sistema debe garantizar la persistencia del historial de cambios y de la bitácora de auditoría.  
* **RNF-03.10.** El sistema debe utilizar transacciones (`@Transactional`) para las operaciones que involucren varias modificaciones relacionadas.  
* **RNF-03.11.** El sistema debe garantizar la consistencia atómica entre el estado del ticket, su historial y los registros de auditoría.  
* **RNF-03.12.** El sistema debe evitar la eliminación accidental de registros relacionados.  
* **RNF-03.13.** El sistema **NO** debe utilizar colecciones en memoria como mecanismo principal de persistencia.

### RNF-04. Rendimiento y eficiencia

* **RNF-04.01.** El sistema debe optimizar las consultas realizadas a la base de datos mediante índices adecuados.  
* **RNF-04.02.** El sistema debe evitar recuperar información que no sea necesaria para una operación.  
* **RNF-04.03.** El sistema debe utilizar consultas eficientes en MySQL para obtener los indicadores del dashboard y estadísticas avanzadas.  
* **RNF-04.04.** El sistema debe procesar los filtros y búsquedas directamente desde el backend.  
* **RNF-04.05.** El sistema debe evitar consultas innecesarias o repetitivas (ej. problema N+1) a la base de datos.  
* **RNF-04.06.** El sistema debe implementar paginación y ordenamiento de resultados en los listados de tickets y registros de auditoría (objetivo de respuesta \< 2 segundos en entorno local).

### RNF-05. Disponibilidad y tolerancia a fallos

* **RNF-05.01.** El sistema debe manejar los errores de conexión con la base de datos sin exponer información sensible.  
* **RNF-05.02.** El sistema debe controlar las excepciones producidas durante las operaciones de persistencia.  
* **RNF-05.03.** El sistema debe evitar que una excepción no controlada interrumpa el funcionamiento general de la aplicación.  
* **RNF-05.04.** El sistema debe mantener la integridad de los datos mediante *rollback* cuando una transacción falle.  
* **RNF-05.05.** El sistema debe devolver respuestas controladas cuando un servicio no se encuentre disponible.  
* **RNF-05.06.** El sistema debe controlar los tiempos de espera de las conexiones a la base de datos.  
* **RNF-05.07.** El sistema debe registrar los errores técnicos en logs internos para facilitar su diagnóstico.  
* **RNF-05.08.** El sistema debe permitir recuperar su funcionamiento después de una interrupción del servicio.  
* **RNF-05.09.** El sistema debe evitar que los errores de una solicitud afecten las operaciones independientes de otros usuarios.

### RNF-06. Interoperabilidad y comunicación

* **RNF-06.01.** El sistema debe exponer sus funcionalidades mediante una **API REST**.  
* **RNF-06.02.** El sistema debe utilizar **JSON (UTF-8)** para el intercambio de información.  
* **RNF-06.03.** El sistema debe utilizar códigos HTTP adecuados para representar los resultados de las operaciones.  
* **RNF-06.04.** El frontend debe consumir los servicios mediante `fetch()`.  
* **RNF-06.05.** El frontend debe utilizar `async/await` para gestionar las operaciones asíncronas.  
* **RNF-06.06.** El sistema debe permitir la comunicación entre frontend y backend mediante **CORS**.  
* **RNF-06.07.** El sistema debe mantener una estructura consistente en las respuestas de la API.  
* **RNF-06.08.** El sistema debe documentar y permitir probar sus endpoints mediante **Swagger / OpenAPI** (con autenticación Bearer).

### RNF-07. Interfaz, usabilidad y accesibilidad

* **RNF-07.01.** El frontend debe desarrollarse utilizando **HTML5** semántico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`).  
* **RNF-07.02.** El frontend debe desarrollarse utilizando **CSS3**.  
* **RNF-07.03.** El frontend debe desarrollarse utilizando **JavaScript Vanilla (ES Modules)** como una SPA modular en un repositorio independiente.  
* **RNF-07.04.** El sistema debe presentar una interfaz organizada y responsiva.  
* **RNF-07.05.** El sistema debe presentar una navegación adaptada dinámicamente al rol del usuario y validar la sesión/token JWT al cargar rutas privadas, redirigiendo al inicio de sesión cuando falte o expire.  
* **RNF-07.06.** El sistema debe mostrar mensajes de confirmación visuales (*toasts*/alertas) después de operaciones exitosas.  
* **RNF-07.07.** El sistema debe mostrar mensajes comprensibles cuando ocurra un error de validación o comunicación.  
* **RNF-07.08.** El sistema debe mostrar indicadores de carga (*spinners* o estados de carga) durante las operaciones asíncronas y estados vacíos claros cuando no existan datos.  
* **RNF-07.09.** El sistema debe evitar la ejecución repetida de una misma operación mientras se encuentre en proceso (deshabilitando botones durante la petición).  
* **RNF-07.10.** El sistema **NO** debe utilizar frameworks frontend como React, Angular o Vue.  
* **RNF-07.11.** El sistema **NO** debe utilizar Bootstrap.  
* **RNF-07.12.** El sistema **NO** debe utilizar Tailwind CSS.  
* **RNF-07.13.** El sistema **NO** debe utilizar jQuery.  
* **RNF-07.14.** *(Adaptado)* El frontend debe incorporar buenas prácticas de accesibilidad: `<label for="...">` en formularios, navegación por teclado con foco visible y atributos ARIA esenciales (`aria-live="polite"`, `aria-label`).

### RNF-08. Validación y control de errores

* **RNF-08.01.** El backend debe implementar validaciones para todos los datos recibidos (Bean Validation y validaciones de negocio).  
* **RNF-08.02.** El backend debe implementar un mecanismo global de manejo de excepciones.  
* **RNF-08.03.** El sistema debe devolver el código HTTP [`200 OK`](https://http.cat/status/200) para consultas y actualizaciones procesadas correctamente.  
* **RNF-08.04.** El sistema debe devolver el código HTTP [`201 Created`](https://http.cat/status/201) para recursos creados correctamente.  
* **RNF-08.05.** El sistema debe devolver el código HTTP [`204 No Content`](https://http.cat/status/204) para operaciones exitosas sin contenido de respuesta.  
* **RNF-08.06.** El sistema debe devolver el código HTTP [`400 Bad Reques`](https://http.cat/status/400)`t` para solicitudes con datos inválidos, campos vacíos o JSON malformado.  
* **RNF-08.07.** El sistema debe devolver el código HTTP [`401 Unauthorized`](https://http.cat/status/401) para solicitudes sin autenticación válida, token ausente, inválido o expirado.  
* **RNF-08.08.** El sistema debe devolver el código HTTP [`403 Forbidden`](https://http.cat/status/403) para operaciones sin permisos suficientes o acceso a recursos ajenos.  
* **RNF-08.09.** El sistema debe devolver el código HTTP [`404 Not Found`](https://http.cat/status/404) para recursos o endpoints inexistentes.  
* **RNF-08.10.** El sistema debe devolver el código HTTP [`405 Method Not Allowed`](https://http.cat/status/405) para métodos HTTP no permitidos.  
* **RNF-08.11.** El sistema debe devolver el código HTTP [`500 Internal Server Error`](https://http.cat/status/500) para errores internos no previstos.  
* **RNF-08.12.** *(Adaptado)* El sistema debe devolver el código HTTP [`409 Conflict`](https://http.cat/status/409) para conflictos con reglas de negocio (correo duplicado, transición de estado inválida, edición de ticket asignado, comentarios en ticket cerrado o asignación a un usuario sin rol `TECHNICIAN`).  
* **RNF-08.13.** El sistema debe proporcionar mensajes de error comprensibles.  
* **RNF-08.14.** El sistema debe evitar exponer trazas de ejecución (*stacktraces*) en las respuestas de error.  
* **RNF-08.15.** El sistema debe registrar información técnica de los errores en los registros internos del servidor.  
* **RNF-08.16.** El sistema debe diferenciar los errores de validación (`400`) de los errores de autenticación (`401`), autorización (`403`) y conflicto de negocio (`409`).  
* **RNF-08.17.** El sistema debe evitar que los errores internos revelen información de configuración o consultas SQL.

### RNF-09. Documentación

* **RNF-09.01.** El sistema debe contar con documentación interactiva de la API mediante **Swagger / OpenAPI**.  
* **RNF-09.02.** Cada repositorio (Backend y Frontend) debe incluir un archivo `README.md` completo.  
* **RNF-09.03.** El `README.md` debe incluir la descripción general del proyecto y los integrantes del equipo.  
* **RNF-09.04.** El `README.md` debe incluir las tecnologías utilizadas.  
* **RNF-09.05.** El `README.md` debe incluir los requisitos previos para ejecutar el proyecto.  
* **RNF-09.06.** El `README.md` debe incluir las instrucciones de instalación.  
* **RNF-09.07.** El `README.md` del backend debe incluir las instrucciones de configuración de la base de datos MySQL y ejecución del script SQL.  
* **RNF-09.08.** El `README.md` debe incluir las variables de entorno necesarias (`.env.example` / configuración de `API_BASE_URL`).  
* **RNF-09.09.** El `README.md` del backend debe incluir las instrucciones para compilar, probar y ejecutar el backend.  
* **RNF-09.10.** El `README.md` del frontend debe incluir las instrucciones para servir el frontend mediante un servidor estático compatible con ES Modules.  
* **RNF-09.11.** El `README.md` debe incluir la descripción de los roles disponibles (`ADMIN`, `TECHNICIAN`, `USER`) y cuentas de demostración.  
* **RNF-09.12.** El `README.md` debe incluir la dirección de acceso a Swagger UI y evidencias de funcionamiento.

### RNF-10. Entrega y despliegue

* **RNF-10.01.** El proyecto debe almacenarse en repositorios privados de GitHub (separados para Backend y Frontend), salvo indicación diferente del trainer.  
* **RNF-10.02.** El repositorio Backend debe contener el código fuente completo en Spring Boot.  
* **RNF-10.03.** El repositorio Frontend debe contener el código fuente completo de la SPA en HTML5, CSS3 y JavaScript Vanilla.  
* **RNF-10.04.** El repositorio Backend debe contener el script SQL necesario para crear la estructura de la base de datos en MySQL.  
* **RNF-10.05.** El repositorio Backend debe incluir datos de prueba coherentes para demostrar todas las funcionalidades.  
* **RNF-10.06.** *(Adaptado)* El repositorio debe incluir un archivo `.env.example` que documente todas las variables de entorno requeridas sin exponer valores sensibles reales.  
* **RNF-10.07.** Los repositorios **NO** deben contener contraseñas reales, secretos JWT ni credenciales de base de datos en texto plano.

### RNF-11. Calidad y pruebas automatizadas *(Adaptado de la arquitectura integral)*

* **RNF-11.01.** El backend debe contar con pruebas unitarias y de integración utilizando **JUnit 5**, **Mockito** y utilidades de prueba de **Spring Boot**.  
* **RNF-11.02.** Las pruebas deben verificar reglas de negocio críticas, validaciones de entrada, transiciones de la máquina de estados, autorización por rol/propiedad y manejo global de excepciones.  
* **RNF-11.03.** Las pruebas deben poder ejecutarse de forma reproducible desde Maven/Gradle antes de cada entrega.

## 4\. Product Backlog e Historias de Usuario (`HU`)

### 4.1. Product Backlog por Épicas

| Código | Módulo / Épica | Prioridad | Requerimientos Asociados |
| :---- | :---- | :---- | :---- |
| **PB-01** | Autenticación, Registro, Perfiles y Gestión de Sesión | Alta | `RF-01.16`–`RF-01.18`, `RF-01.28`–`RF-01.34`, `RF-02`, `RNF-01`, `RNF-07.05`, `RNF-08` |
| **PB-02** | Creación, Consulta y Edición de Tickets | Alta | `RF-01.19`–`RF-01.21`, `RF-03`, `RF-04.01`, `RF-04.14` |
| **PB-03** | Asignación de Técnicos, Roles y Control de Ciclo de Vida | Alta | `RF-01.01`–`RF-01.13`, `RF-01.27`, `RF-04`, `RF-06`, `RF-10` |
| **PB-04** | Sistema de Comentarios, Historial y Auditoría Administrativa | Media | `RF-05`, `RF-06`, `RF-10`, `RNF-03.10`–`RNF-03.11` |
| **PB-05** | Búsqueda, Filtros Combinados y Paginación | Media | `RF-08`, `RNF-04.04`, `RNF-04.06`, `RNF-07` |
| **PB-06** | Panel de Indicadores (Dashboard) y Estadísticas Avanzadas | Media | `RF-01.08`, `RF-07`, `RNF-04.03` |
| **PB-07** | Pruebas Automatizadas y Mejoras de UX/Accesibilidad | Media | `RNF-07.06`–`RNF-07.14`, `RNF-11` |

### 4.2. Historias de Usuario (`HU-01` a `HU-18`)

#### HU-01 — Registro de nuevo usuario

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-01` — **Alta** |
| **RF Asociado** | `RF-01.17`, `RF-01.29`, `RF-01.34`, `RF-09.01`–`RF-09.08` |
| **Actor** | Usuario (`USER`) |
| **Descripción** | **Como** colaborador de TechNova Solutions, **quiero** registrarme en la plataforma con mis datos básicos, **para** poder acceder al sistema y reportar incidencias tecnológicas. |
| **Funcionalidad** | El usuario completa el formulario de registro con su nombre, correo electrónico y contraseña. El sistema valida los datos, cifra la contraseña con BCrypt y crea la cuenta asignando automáticamente el rol `USER`. |
| **Criterios de Aceptación** | 1\. El formulario solicita nombre completo, correo electrónico y contraseña. 2\. El sistema asigna automáticamente el rol `USER`, ignorando o rechazando cualquier intento de especificar un rol privilegiado. 3\. La contraseña se almacena cifrada con BCrypt en la tabla `usuarios`. 4\. El sistema responde con confirmación de creación (`201 Created`) y muestra retroalimentación positiva en el frontend. |
| **Restricciones** | \- No se permiten campos obligatorios vacíos. \- El correo electrónico debe tener formato válido y no puede estar duplicado (`409 Conflict`). \- La contraseña debe cumplir con los requisitos mínimos de seguridad definidos. \- El usuario no puede auto-asignarse el rol `ADMIN` ni `TECHNICIAN`. |

#### HU-02 — Inicio de sesión y obtención de JWT

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-02` — **Alta** |
| **RF Asociado** | `RF-01.18`, `RF-02.01`–`RF-02.05`, `RF-09.09`–`RF-09.13` |
| **Actor** | Usuario (`USER`), Técnico (`TECHNICIAN`), Administrador (`ADMIN`) |
| **Descripción** | **Como** usuario registrado, **quiero** iniciar sesión con mi correo electrónico y contraseña, **para** obtener acceso seguro a las funcionalidades correspondientes a mi rol. |
| **Funcionalidad** | El usuario ingresa sus credenciales; el backend verifica que la cuenta esté activa y compara la contraseña contra el hash BCrypt almacenado. Si es correcta, genera un token JWT con fecha de expiración y datos de rol para habilitar la navegación. |
| **Criterios de Aceptación** | 1\. Al ingresar credenciales válidas, la API devuelve un token JWT válido (`200 OK`) junto con la información básica de sesión. 2\. El frontend almacena el token y redirige al usuario a su vista principal según su rol. 3\. Ante credenciales inválidas, el backend rechaza el acceso (`401 Unauthorized`) y el frontend muestra un mensaje claro sin revelar detalles internos. |
| **Restricciones** | \- No se permiten campos vacíos ni correos con formato inválido. \- El token JWT debe incluir fecha de expiración. \- Las respuestas de error no deben indicar si falló específicamente el correo o la contraseña. |

#### HU-03 — Creación de solicitud de soporte (Ticket)

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-03` — **Alta** |
| **RF Asociado** | `RF-01.20`, `RF-03.01`, `RF-03.10`–`RF-03.22`, `RF-04.01`, `RF-09.14`–`RF-09.19` |
| **Actor** | Usuario (`USER`) |
| **Descripción** | **Como** usuario autenticado, **quiero** crear una solicitud de soporte describiendo mi problema, **para** que el departamento de tecnología pueda atenderlo. |
| **Funcionalidad** | Desde la vista de gestión de tickets, el usuario ingresa título, descripción, categoría y prioridad. El backend asocia automáticamente al usuario autenticado como solicitante e inicializa el ticket en estado `ABIERTA`. |
| **Criterios de Aceptación** | 1\. Se puede seleccionar categoría (`HARDWARE`, `SOFTWARE`, `REDES`, `ACCESOS`, `OTROS`) y prioridad (`BAJA`, `MEDIA`, `ALTA`, `CRITICA`). 2\. El ticket queda persistido en MySQL en estado inicial `ABIERTA` y sin técnico asignado. 3\. Se registra la fecha de creación y se retorna el detalle del ticket creado (`201 Created`). |
| **Restricciones** | \- Requiere token JWT válido. \- El título y la descripción son obligatorios y deben cumplir con las longitudes permitidas. \- No se aceptan categorías ni prioridades fuera de los valores permitidos (`400 Bad Request`). \- El solicitante no puede establecer manualmente el estado inicial ni asignar un técnico al crear. |

#### HU-04 — Consulta de solicitudes propias y perfil

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-04` — **Alta** |
| **RF Asociado** | `RF-01.16`, `RF-01.19`, `RF-01.25`, `RF-01.28`, `RF-02.07`, `RF-03.02`, `RF-03.03` |
| **Actor** | Usuario (`USER`) |
| **Descripción** | **Como** usuario, **quiero** consultar el listado y detalle de mis propias solicitudes así como mi perfil, **para** conocer su estado actual y seguimiento sin ver incidencias de otros colaboradores. |
| **Funcionalidad** | Al consultar los tickets o el detalle de uno específico, el backend filtra automáticamente por el identificador del usuario autenticado cuando su rol es `USER`. Además, los usuarios y técnicos pueden consultar su perfil mediante `/api/users/me`. |
| **Criterios de Aceptación** | 1\. El listado muestra únicamente los tickets creados por el usuario autenticado. 2\. Al abrir el detalle, se visualiza toda la información del ticket, técnico asignado (si existe), comentarios e historial. 3\. Si no existen tickets, el frontend muestra un estado vacío informativo. |
| **Restricciones** | \- Un usuario con rol `USER` no puede consultar tickets creados por otros usuarios; cualquier intento directo por ID ajeno debe ser rechazado (`403 Forbidden`). |

#### HU-05 — Modificación de solicitud abierta

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-05` — **Media** |
| **RF Asociado** | `RF-01.21`, `RF-03.04`–`RF-03.07`, `RF-03.11`, `RF-09.20`, `RF-09.22` |
| **Actor** | Usuario (`USER`) |
| **Descripción** | **Como** solicitante, **quiero** editar los datos de mi ticket mientras siga abierto y sin técnico asignado, **para** corregir o ampliar la información del problema reportado. |
| **Funcionalidad** | El usuario dueño del ticket puede actualizar título, descripción, categoría o prioridad únicamente si el ticket permanece en estado `ABIERTA` y sin técnico asignado. |
| **Criterios de Aceptación** | 1\. El botón de edición en el frontend solo se habilita si el ticket está `ABIERTA`, sin técnico asignado y pertenece al usuario. 2\. El backend actualiza los campos permitidos y la `fecha_actualizacion` (`200 OK`). |
| **Restricciones** | \- Solo el solicitante propietario puede editar el ticket (`403 Forbidden`). \- Si el ticket ya fue asignado o está en estado `ASIGNADA`, `EN_PROCESO`, `RESUELTA` o `CERRADA`, la operación debe rechazarse (`409 Conflict`). |

#### HU-06 — Cierre de ticket resuelto

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-06` — **Alta** |
| **RF Asociado** | `RF-01.27`, `RF-04.05`, `RF-04.08`–`RF-04.10`, `RF-04.13`–`RF-04.16`, `RF-06.01`–`RF-06.06` |
| **Actor** | Usuario (`USER`) |
| **Descripción** | **Como** solicitante, **quiero** confirmar el cierre de mi ticket cuando haya sido marcado como resuelto, **para** dar por finalizada la atención de mi incidencia. |
| **Funcionalidad** | Cuando un ticket se encuentra en estado `RESUELTA`, su solicitante puede cambiarlo a `CERRADA`. El sistema actualiza el estado y guarda el registro automático en `historial_cambios` dentro de la misma transacción. |
| **Criterios de Aceptación** | 1\. El estado del ticket cambia de `RESUELTA` a `CERRADA`. 2\. Se crea automáticamente un registro en `historial_cambios`. 3\. A partir de ese momento, la interfaz y la API deshabilitan ediciones, cambios de estado y nuevos comentarios. |
| **Restricciones** | \- Solo el usuario solicitante dueño del ticket puede cerrarlo (`403 Forbidden`). \- Únicamente un ticket en estado `RESUELTA` puede pasar a `CERRADA` (`409 Conflict`). \- Un ticket `CERRADA` es inmutable y no admite nuevos comentarios ni cambios de estado. |

#### HU-07 — Consulta global de tickets, usuarios, roles y técnicos disponibles

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-07` — **Alta** |
| **RF Asociado** | `RF-01.01`–`RF-01.04`, `RF-01.07`, `RF-01.32`–`RF-01.33`, `RF-10.01` |
| **Actor** | Administrador (`ADMIN`) |
| **Descripción** | **Como** administrador, **quiero** visualizar todos los tickets registrados, el listado de usuarios, los técnicos disponibles y gestionar roles de usuario, **para** coordinar la atención y permisos del departamento tecnológico. |
| **Funcionalidad** | El administrador accede a la vista de administración donde consulta el universo completo de solicitudes del sistema, el listado de usuarios registrados (pudiendo actualizar roles según `RF-01.07` con registro en auditoría) y el catálogo de usuarios activos con rol `TECHNICIAN`. |
| **Criterios de Aceptación** | 1\. El administrador visualiza todos los tickets sin restricción de propietario. 2\. Se lista únicamente a los usuarios activos con rol `TECHNICIAN` en el catálogo de técnicos para asignación. 3\. El administrador puede consultar todos los usuarios y modificar el rol de terceros usuarios registrando el evento en auditoría. |
| **Restricciones** | \- Endpoints exclusivos para el rol `ADMIN`; cualquier acceso con rol `USER` o `TECHNICIAN` debe rechazarse (`403 Forbidden`). \- Ningún usuario puede modificar su propio rol (`RF-01.32`). |

#### HU-08 — Asignación y reasignación de técnico a un ticket

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-08` — **Alta** |
| **RF Asociado** | `RF-01.05`, `RF-01.06`, `RF-03.08`, `RF-03.09`, `RF-04.02`, `RF-04.06`, `RF-09.23`–`RF-09.27`, `RF-10.01` |
| **Actor** | Administrador (`ADMIN`) |
| **Descripción** | **Como** administrador, **quiero** asignar o reasignar un técnico responsable a un ticket, **para** garantizar que cada incidencia sea atendida por personal calificado. |
| **Funcionalidad** | El administrador selecciona un ticket en estado `ABIERTA` (para asignar) o `ASIGNADA` (para reasignar) y le vincula un técnico válido. Al asignar por primera vez, el ticket pasa automáticamente a `ASIGNADA` y se registra en `historial_cambios` y `bitacora_auditoria`. |
| **Criterios de Aceptación** | 1\. Al asignar un técnico a un ticket `ABIERTA`, el estado cambia a `ASIGNADA` y se guarda el registro en `historial_cambios` y `bitacora_auditoria`. 2\. Si el ticket ya estaba `ASIGNADA`, el administrador puede reasignarlo a otro técnico manteniendo el estado `ASIGNADA` y registrando la reasignación en `bitacora_auditoria`. 3\. El frontend refleja inmediatamente el técnico asignado y el nuevo estado. |
| **Restricciones** | \- Solo el rol `ADMIN` puede asignar o reasignar técnicos (`403 Forbidden`). \- El usuario destino debe existir (`404 Not Found`), estar activo y poseer obligatoriamente el rol `TECHNICIAN` (`409 Conflict` si no es técnico). \- No se puede asignar ni reasignar un ticket en estado `EN_PROCESO`, `RESUELTA` o `CERRADA` (`409 Conflict`). |

#### HU-09 — Consulta de tickets asignados

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-09` — **Alta** |
| **RF Asociado** | `RF-01.11`, `RF-01.12`, `RF-02.08`, `RF-03.02`, `RF-03.03` |
| **Actor** | Técnico (`TECHNICIAN`) |
| **Descripción** | **Como** técnico, **quiero** consultar únicamente los tickets asignados a mi cuenta, **para** enfocarme en las incidencias bajo mi responsabilidad. |
| **Funcionalidad** | El técnico visualiza su bandeja de tickets asignados y puede entrar al detalle completo de cada uno para revisar la descripción, comentarios e historial. |
| **Criterios de Aceptación** | 1\. El listado devuelto por la API contiene exclusivamente los tickets donde el técnico autenticado es el responsable asignado. 2\. El técnico puede abrir el detalle, comentarios e historial de sus tickets asignados. |
| **Restricciones** | \- Un técnico no puede consultar ni modificar tickets que no tenga asignados (`403 Forbidden`). |

#### HU-10 — Atención y cambio de estado del ticket por el técnico

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-10` — **Alta** |
| **RF Asociado** | `RF-01.13`, `RF-04.03`, `RF-04.04`, `RF-04.08`, `RF-04.09`, `RF-04.11`, `RF-04.12`, `RF-09.28`–`RF-09.32` |
| **Actor** | Técnico (`TECHNICIAN`) |
| **Descripción** | **Como** técnico asignado, **quiero** actualizar el estado de mis tickets a `EN_PROCESO` y posteriormente a `RESUELTA`, **para** reflejar el avance real de la solución. |
| **Funcionalidad** | El técnico responsable inicia la atención cambiando el estado de `ASIGNADA` a `EN_PROCESO`, y al finalizar la solución lo cambia de `EN_PROCESO` a `RESUELTA` (registrando `fecha_resolucion`). Cada transición genera un registro automático en `historial_cambios`. |
| **Criterios de Aceptación** | 1\. Un ticket `ASIGNADA` puede pasar a `EN_PROCESO` por su técnico asignado. 2\. Un ticket `EN_PROCESO` puede pasar a `RESUELTA` por su técnico asignado, almacenando `fecha_resolucion`. 3\. Cada cambio actualiza `fecha_actualizacion` y crea un registro histórico transaccional. |
| **Restricciones** | \- No se permite pasar directamente de `ABIERTA` o `ASIGNADA` a `RESUELTA` sin haber pasado por `EN_PROCESO` (`409 Conflict`). \- Un técnico que no esté asignado al ticket no puede cambiar su estado (`403 Forbidden`). \- El técnico no puede cerrar (`CERRADA`) un ticket. |

#### HU-11 — Registro y visualización de comentarios

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-11` — **Media** |
| **RF Asociado** | `RF-01.10`, `RF-01.14`, `RF-01.22`–`RF-01.24`, `RF-05.01`–`RF-05.12`, `RF-09.33`–`RF-09.35` |
| **Actor** | Usuario (`USER`), Técnico (`TECHNICIAN`), Administrador (`ADMIN`) |
| **Descripción** | **Como** participante autorizado de un ticket, **quiero** agregar y leer comentarios en orden cronológico, **para** mantener comunicación clara sobre el diagnóstico y solución del problema. |
| **Funcionalidad** | Dentro del detalle del ticket, los actores autorizados pueden publicar mensajes de seguimiento que quedan almacenados en `comentarios` con autor y fecha, mostrándose ordenados del más antiguo al más reciente. |
| **Criterios de Aceptación** | 1\. Los comentarios se muestran en orden cronológico indicando autor, rol/nombre, fecha y contenido. 2\. Al registrar un comentario válido en un ticket activo, la API responde `201 Created` y la vista se actualiza. |
| **Restricciones** | \- No se permiten comentarios vacíos (`400 Bad Request`). \- Está prohibido agregar comentarios en tickets en estado `CERRADA` (`409 Conflict`). \- Un `USER` solo puede comentar sus propios tickets activos; un `TECHNICIAN` solo los que tiene asignados; un `ADMIN` puede comentar cualquier ticket activo (`403 Forbidden` si no cumple). |

#### HU-12 — Consulta del historial de cambios de estado

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-12` — **Media** |
| **RF Asociado** | `RF-01.09`, `RF-01.15`, `RF-01.26`, `RF-06.01`–`RF-06.11`, `RF-09.36` |
| **Actor** | Usuario (`USER`), Técnico (`TECHNICIAN`), Administrador (`ADMIN`) |
| **Descripción** | **Como** usuario autorizado, **quiero** consultar el historial completo de cambios de estado de un ticket, **para** auditar quién realizó cada avance y en qué momento ocurrió. |
| **Funcionalidad** | En el detalle del ticket se muestra una línea de tiempo con cada transición registrada automáticamente en `historial_cambios` (estado anterior, estado nuevo, responsable y fecha/hora). |
| **Criterios de Aceptación** | 1\. Cada transición de estado aparece registrada en orden cronológico. 2\. El historial es de solo lectura; no existen opciones ni endpoints para crear, editar o eliminar registros manualmente. |
| **Restricciones** | \- Sujeto a las mismas reglas de visibilidad del ticket según rol (`USER` solo propios, `TECHNICIAN` solo asignados, `ADMIN` cualquiera). |

#### HU-13 — Panel de indicadores (Dashboard)

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-13` — **Media** |
| **RF Asociado** | `RF-01.08`, `RF-07.01`–`RF-07.10` |
| **Actor** | Administrador (`ADMIN`), Técnico (`TECHNICIAN`), Usuario (`USER`) |
| **Descripción** | **Como** usuario autenticado, **quiero** visualizar un panel con indicadores reales de los tickets, **para** conocer el estado general de las incidencias a las que tengo acceso. |
| **Funcionalidad** | El frontend consulta el endpoint de resumen estadístico conectado a MySQL y muestra tarjetas con el total de tickets y el conteo por cada uno de los cinco estados (`ABIERTA`, `ASIGNADA`, `EN_PROCESO`, `RESUELTA`, `CERRADA`). |
| **Criterios de Aceptación** | 1\. Las métricas mostradas coinciden exactamente con los registros almacenados en MySQL. 2\. El `ADMIN` visualiza estadísticas globales; el `TECHNICIAN` y el `USER` visualizan métricas acotadas a sus tickets permitidos. |
| **Restricciones** | \- No se permiten datos estáticos ni simulados en el frontend. \- Requiere autenticación JWT válida. |

#### HU-14 — Búsqueda y filtrado de tickets

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-14` — **Media** |
| **RF Asociado** | `RF-08.01`–`RF-08.08` |
| **Actor** | Usuario (`USER`), Técnico (`TECHNICIAN`), Administrador (`ADMIN`) |
| **Descripción** | **Como** usuario autenticado, **quiero** buscar por identificador o título y filtrar los tickets por estado, prioridad y categoría, **para** localizar rápidamente incidencias específicas. |
| **Funcionalidad** | El usuario ingresa un criterio de búsqueda (ID o texto de título) y/o selecciona uno o más filtros en la vista de tickets; el frontend envía los parámetros de consulta al backend, el cual filtra directamente en MySQL respetando el rol del usuario. |
| **Criterios de Aceptación** | 1\. Se puede buscar por identificador o título y filtrar individualmente o de forma combinada por estado, prioridad y categoría. 2\. El filtrado se procesa en el backend y actualiza el listado en el frontend. 3\. Si ningún ticket coincide, se muestra un mensaje de resultados vacíos. |
| **Restricciones** | \- Los filtros nunca deben exponer tickets fuera del alcance de autorización del rol autenticado. \- Valores de filtro inválidos deben ser manejados adecuadamente (`400 Bad Request`). |

#### HU-15 — Validación de sesión/token y cierre de sesión en Frontend

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-15` — **Alta** |
| **RF Asociado** | `RF-02.09`–`RF-02.13`, `RNF-07.05` |
| **Actor** | Usuario (`USER`), Técnico (`TECHNICIAN`), Administrador (`ADMIN`) |
| **Descripción** | **Como** usuario de la aplicación web, **quiero** que el sistema valide si mi sesión es válida y me indique iniciar sesión cuando falte o expire el token, **para** evitar errores inesperados y mantener mi cuenta protegida. |
| **Funcionalidad** | Al cargar la SPA, navegar a una ruta privada o recibir un `401 Unauthorized` de la API, el frontend verifica la presencia y validez del token JWT. Si no existe o expiró, limpia la sesión, muestra un aviso claro de que debe iniciar sesión y redirige a la pantalla de login. Además, el usuario puede cerrar sesión manualmente y volver a autenticarse. |
| **Criterios de Aceptación** | 1\. Sin token válido, ninguna vista privada es accesible y se muestra el aviso para iniciar sesión junto con el formulario de acceso. 2\. Si el token expira durante el uso (respuesta `401`), la sesión se limpia y se redirige al login. 3\. Al presionar "Cerrar sesión", se elimina el token almacenado y se redirige al inicio de sesión, permitiendo re-autenticarse. |
| **Restricciones** | \- La validación en el frontend es de experiencia de usuario y nunca sustituye la validación obligatoria del token en el backend. |

#### HU-16 — Paginación y ordenamiento de tickets

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-16` — **Media** |
| **RF Asociado** | `RF-08.09`, `RF-08.10`, `RNF-04.06` |
| **Actor** | Usuario (`USER`), Técnico (`TECHNICIAN`), Administrador (`ADMIN`) |
| **Descripción** | **Como** usuario autenticado, **quiero** navegar por páginas de tickets y ordenarlos por fecha o prioridad, **para** consultar grandes volúmenes de incidencias de forma rápida y ordenada. |
| **Funcionalidad** | La API recibe parámetros de paginación y ordenamiento junto con los filtros combinados; el frontend muestra controles de página anterior/siguiente y selector de orden. |
| **Criterios de Aceptación** | 1\. El endpoint de listado acepta página, tamaño de página y criterio de ordenamiento. 2\. La respuesta incluye el contenido de la página y metadatos (total de elementos, total de páginas, página actual). 3\. El frontend permite cambiar de página conservando los filtros activos. |
| **Restricciones** | \- Respetar siempre el filtro de autorización por rol. \- Parámetros negativos o tamaños fuera de rango razonable deben manejarse con valores por defecto o error `400 Bad Request`. |

#### HU-17 — Estadísticas avanzadas por técnico y tiempo de resolución

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-17` — **Media** |
| **RF Asociado** | `RF-07.11`, `RF-07.12` |
| **Actor** | Administrador (`ADMIN`) |
| **Descripción** | **Como** administrador, **quiero** consultar el tiempo promedio de resolución y la cantidad de tickets atendidos por cada técnico, **para** medir el desempeño operativo del departamento de tecnología. |
| **Funcionalidad** | El backend calcula desde MySQL las métricas avanzadas usando `fecha_creacion` y `fecha_resolucion` de los tickets y las agrupa por técnico para mostrarlas en el panel administrativo. |
| **Criterios de Aceptación** | 1\. Se muestra el tiempo promedio de resolución calculado sobre tickets resueltos/cerrados. 2\. Se lista el desempeño por técnico (cantidad de tickets asignados y resueltos). 3\. Los cálculos provienen directamente de MySQL. |
| **Restricciones** | \- Disponible únicamente para el rol `ADMIN` (`403 Forbidden` para otros roles). \- Si aún no existen tickets resueltos, el promedio debe manejarse de forma segura (`0.0`) sin provocar errores de división por cero. |

#### HU-18 — Auditoría de asignaciones y operaciones administrativas

| Campo | Detalle |
| :---- | :---- |
| **Código / Prioridad** | `HU-18` — **Media** |
| **RF Asociado** | `RF-10.01`–`RF-10.04` |
| **Actor** | Administrador (`ADMIN`) / Sistema |
| **Descripción** | **Como** administrador, **quiero** que el sistema registre automáticamente cada asignación, reasignación, cambio de rol y operación administrativa relevante, **para** contar con una bitácora completa de trazabilidad operativa. |
| **Funcionalidad** | Cada vez que un administrador asigna o reasigna un técnico, modifica un rol o realiza una operación administrativa clave, el backend guarda de forma transaccional un registro en `bitacora_auditoria` indicando acción, entidad afectada, detalle, responsable y fecha/hora. |
| **Criterios de Aceptación** | 1\. Toda asignación, reasignación y cambio de rol genera un registro automático en `bitacora_auditoria`. 2\. El administrador puede consultar los registros de auditoría de forma paginada desde la API/interfaz. 3\. Los registros de auditoría son inmutables (solo lectura). |
| **Restricciones** | \- Solo el `ADMIN` puede consultar la bitácora administrativa (`403 Forbidden` para otros roles). \- La escritura en auditoría debe ser atómica junto con la operación que la origina. |

### 4.3. Priorización del Backlog

| Orden | Código | Historia de Usuario | Prioridad |
| :---- | :---- | :---- | :---- |
| 1 | `HU-01` | Registro de nuevo usuario | Alta |
| 2 | `HU-02` | Inicio de sesión y obtención de JWT | Alta |
| 3 | `HU-15` | Validación de sesión/token y cierre de sesión en Frontend | Alta |
| 4 | `HU-03` | Creación de solicitud de soporte (Ticket) | Alta |
| 5 | `HU-04` | Consulta de solicitudes propias y perfil | Alta |
| 6 | `HU-07` | Consulta global de tickets, usuarios, roles y técnicos disponibles | Alta |
| 7 | `HU-08` | Asignación y reasignación de técnico a un ticket | Alta |
| 8 | `HU-09` | Consulta de tickets asignados | Alta |
| 9 | `HU-10` | Atención y cambio de estado del ticket por el técnico | Alta |
| 10 | `HU-06` | Cierre de ticket resuelto | Alta |
| 11 | `HU-05` | Modificación de solicitud abierta | Media |
| 12 | `HU-11` | Registro y visualización de comentarios | Media |
| 13 | `HU-12` | Consulta del historial de cambios de estado | Media |
| 14 | `HU-13` | Panel de indicadores (Dashboard) | Media |
| 15 | `HU-14` | Búsqueda y filtrado de tickets | Media |
| 16 | `HU-16` | Paginación y ordenamiento de tickets | Media |
| 17 | `HU-17` | Estadísticas avanzadas por técnico y tiempo de resolución | Media |
| 18 | `HU-18` | Auditoría de asignaciones y operaciones administrativas | Media |

## 5\. Modelo de Datos y Persistencia (MySQL)

El esquema relacional consolida las tablas definidas en el levantamiento de requerimientos (`usuarios`, `tickets`, `comentarios`, `historial_cambios`) incorporando los campos de control (`activo`, `fecha_actualizacion`, `fecha_resolucion`) y la tabla de auditoría (`bitacora_auditoria`) exigidos por la arquitectura integral y los reportes avanzados.

### 5.1. Diagrama Entidad-Relación (ERD)

![][image1]

### 5.2. Catálogo de Enumeraciones (Enums)

Todos los valores enumerados deben persistirse como texto legible (`EnumType.STRING`) en MySQL para mantener claridad en consultas y evitar rupturas por reordenamiento numérico.

| Enum Java | Valores Permitidos | Descripción |
| :---- | :---- | :---- |
| **Role** | `ADMIN`, `TECHNICIAN`, `USER` | Define los permisos de acceso y acciones dentro de Flusso. |
| **Category** | `HARDWARE`, `SOFTWARE`, `REDES`, `ACCESOS`, `OTROS` | Clasifica el tipo de incidencia tecnológica reportada. |
| **Priority** | `BAJA`, `MEDIA`, `ALTA`, `CRITICA` | Indica el nivel de urgencia de atención del ticket. |
| **TicketStatus** | `ABIERTA`, `ASIGNADA`, `EN_PROCESO`, `RESUELTA`, `CERRADA` | Representa las etapas del ciclo de vida del ticket. |

### 5.3. Diccionario de Datos y Mapeo JPA ↔ MySQL

#### 1\. Entidad `Usuario` (Tabla MySQL: `usuarios`)

Almacena la información de identidad, credenciales seguras y rol de los usuarios del sistema.

| Atributo Java (JPA) | Columna MySQL | Tipo SQL | Longitud | Obligatorio | Único | Valor por Defecto / Notas |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `id` | `id` | `BIGINT` | — | Sí | Sí (`PK`) | `AUTO_INCREMENT`. |
| `nombre` | `nombre` | `VARCHAR` | `100` | Sí | No | Nombre completo del colaborador. |
| `email` | `email` | `VARCHAR` | `150` | Sí | Sí (`UK`) | Correo corporativo único para login. |
| `password` | `password` | `VARCHAR` | `255` | Sí | No | Hash **BCrypt** de la contraseña (nunca texto plano). |
| `rol` | `rol` | `VARCHAR` | `20` | Sí | No | Enum `Role`: `'ADMIN'`, `'TECHNICIAN'`, `'USER'`. |
| `activo` | `activo` | `BOOLEAN` | — | Sí | No | `TRUE` por defecto *(adaptado para desactivar cuentas sin perder historial)*. |
| `fechaCreacion` | `fecha_creacion` | `DATETIME` | — | Sí | No | `DEFAULT CURRENT_TIMESTAMP`. |
| `fechaActualizacion` | `fecha_actualizacion` | `DATETIME` | — | No | No | `DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP` *(adaptado)*. |

* **Relaciones e Índices:**  
  * Un usuario (`USER`) solicita cero o muchos tickets (`1:N`).  
  * Un usuario (`TECHNICIAN`) atiende cero o muchos tickets (`1:N`).  
  * Índice único sobre `email`; índice compuesto sobre `(rol, activo)` para listar técnicos disponibles rápidamente.

#### 2\. Entidad `Ticket` (Tabla MySQL: `tickets`)

Almacena cada incidencia reportada, sus responsables y su estado actual dentro del flujo de atención.

| Atributo Java (JPA) | Columna MySQL | Tipo SQL | Longitud | Obligatorio | Único | Valor por Defecto / Notas |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `id` | `id` | `BIGINT` | — | Sí | Sí (`PK`) | `AUTO_INCREMENT`. |
| `titulo` | `titulo` | `VARCHAR` | `150` | Sí | No | Resumen corto de la falla. |
| `descripcion` | `descripcion` | `TEXT` | — | Sí | No | Detalle completo de la solicitud. |
| `categoria` | `categoria` | `VARCHAR` | `30` | Sí | No | Enum `Category`: `'HARDWARE'`, `'SOFTWARE'`, `'REDES'`, `'ACCESOS'`, `'OTROS'`. |
| `prioridad` | `prioridad` | `VARCHAR` | `20` | Sí | No | Enum `Priority`: `'BAJA'`, `'MEDIA'`, `'ALTA'`, `'CRITICA'`. |
| `estado` | `estado` | `VARCHAR` | `20` | Sí | No | Enum `TicketStatus`, `DEFAULT 'ABIERTA'`. |
| `solicitante` | `usuario_id` | `BIGINT` | — | Sí | No | `FK` hacia `usuarios(id)` (solicitante). |
| `tecnico` | `tecnico_id` | `BIGINT` | — | No | No | `FK` hacia `usuarios(id)` (técnico responsable; `NULL` mientras esté `ABIERTA`). |
| `fechaResolucion` | `fecha_resolucion` | `DATETIME` | — | No | No | `NULL` por defecto; se asigna al pasar a `RESUELTA` *(adaptado para tiempo promedio de resolución)*. |
| `fechaCreacion` | `fecha_creacion` | `DATETIME` | — | Sí | No | `DEFAULT CURRENT_TIMESTAMP`. |
| `fechaActualizacion` | `fecha_actualizacion` | `DATETIME` | — | No | No | `DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP`. |

* **Relaciones e Índices:**  
  * Muchos tickets pertenecen a un solicitante (`N:1`, obligatorio) y opcionalmente a un técnico (`N:1`).  
  * Un ticket posee cero o muchos comentarios (`1:N`) y cero o muchos registros en `historial_cambios` (`1:N`).  
  * Índices recomendados sobre `estado`, `prioridad`, `categoria`, `usuario_id`, `tecnico_id` y `titulo` para optimizar filtros combinados, búsquedas y consultas por rol.

#### 3\. Entidad `Comentario` (Tabla MySQL: `comentarios`)

Almacena notas de soporte e interacción cronológica asociadas a un ticket activo.

| Atributo Java (JPA) | Columna MySQL | Tipo SQL | Longitud | Obligatorio | Único | Valor por Defecto / Notas |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `id` | `id` | `BIGINT` | — | Sí | Sí (`PK`) | `AUTO_INCREMENT`. |
| `contenido` | `contenido` | `TEXT` | — | Sí | No | Texto del comentario (no vacío). |
| `ticket` | `ticket_id` | `BIGINT` | — | Sí | No | `FK` hacia `tickets(id)`. |
| `autor` | `usuario_id` | `BIGINT` | — | Sí | No | `FK` hacia `usuarios(id)` (autor). |
| `fechaCreacion` | `fecha_creacion` | `DATETIME` | — | Sí | No | `DEFAULT CURRENT_TIMESTAMP`. |

* **Índices recomendados:** Índice compuesto `(ticket_id, fecha_creacion)` para recuperar los comentarios de un ticket en orden cronológico (`ASC`).

#### 4\. Entidad `HistorialCambio` (Tabla MySQL: `historial_cambios`)

Bitácora auditable e inmutable de las transiciones de estado de los tickets.

| Atributo Java (JPA) | Columna MySQL | Tipo SQL | Longitud | Obligatorio | Único | Valor por Defecto / Notas |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `id` | `id` | `BIGINT` | — | Sí | Sí (`PK`) | `AUTO_INCREMENT`. |
| `ticket` | `ticket_id` | `BIGINT` | — | Sí | No | `FK` hacia `tickets(id)`. |
| `estadoAnterior` | `estado_anterior` | `VARCHAR` | `20` | Sí | No | Enum `TicketStatus` previo a la transición. |
| `estadoNuevo` | `estado_nuevo` | `VARCHAR` | `20` | Sí | No | Enum `TicketStatus` resultante de la transición. |
| `responsable` | `usuario_id` | `BIGINT` | — | Sí | No | `FK` hacia `usuarios(id)` (quien ejecutó la acción). |
| `fechaCambio` | `fecha_cambio` | `DATETIME` | — | Sí | No | `DEFAULT CURRENT_TIMESTAMP`. |

* **Índices recomendados:** Índice compuesto `(ticket_id, fecha_cambio)` para consultar la línea de tiempo cronológica del ticket.

#### 5\. Entidad `BitacoraAuditoria` (Tabla MySQL: `bitacora_auditoria`) *(Adaptada)*

Bitácora inmutable de auditoría para registrar asignaciones, reasignaciones de técnicos, cambios de rol y operaciones administrativas relevantes.

| Atributo Java (JPA) | Columna MySQL | Tipo SQL | Longitud | Obligatorio | Único | Valor por Defecto / Notas |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `id` | `id` | `BIGINT` | — | Sí | Sí (`PK`) | `AUTO_INCREMENT`. |
| `accion` | `accion` | `VARCHAR` | `60` | Sí | No | Acción ejecutada (ej. `TICKET_ASSIGNED`, `TICKET_REASSIGNED`, `USER_ROLE_UPDATED`). |
| `tipoEntidad` | `tipo_entidad` | `VARCHAR` | `40` | Sí | No | Entidad afectada (`TICKET`, `USER`). |
| `entidadId` | `entidad_id` | `BIGINT` | — | Sí | No | Identificador del registro afectado. |
| `detalles` | `detalles` | `TEXT` | — | No | No | Detalle del cambio (ej. técnico anterior y nuevo, rol anterior y nuevo). |
| `usuario` | `usuario_id` | `BIGINT` | — | Sí | No | `FK` hacia `usuarios(id)` (administrador que ejecutó la acción). |
| `fechaRegistro` | `fecha_registro` | `DATETIME` | — | Sí | No | `DEFAULT CURRENT_TIMESTAMP`. |

* **Índices recomendados:** Índices sobre `(tipo_entidad, entidad_id)` y `fecha_registro` para consultas cronológicas y filtrado por recurso.

### 5.4. Estrategia de Inicialización, Transaccionalidad y Datos Semilla

1. **Aprovisionamiento Seguro de Roles Privilegiados:**  
   * Dado que el registro público solo crea cuentas `USER`, los usuarios iniciales `ADMIN` y `TECHNICIAN` deben crearse mediante un inicializador al arranque de la aplicación (leyendo credenciales desde **variables de entorno** y aplicando **BCrypt** antes de persistir) o mediante un script SQL controlado que almacene hashes BCrypt válidos.  
   * **Restricción:** Nunca se deben incluir contraseñas reales en texto plano dentro del código fuente ni en el repositorio.  
2. **Consistencia Transaccional:**  
   * Toda operación que modifique el estado de un ticket (`ABIERTA → ASIGNADA`, `ASIGNADA → EN_PROCESO`, `EN_PROCESO → RESUELTA`, `RESUELTA → CERRADA`) debe ejecutar la actualización de `tickets`, la inserción en `historial_cambios` y, cuando aplique, el registro en `bitacora_auditoria` dentro de una **misma transacción atómica (`@Transactional`)**, garantizando que si falla el historial o la auditoría no se actualice el ticket (`RF-09.32`).  
3. **Script SQL de Respaldo y Prueba:**  
   * El repositorio Backend incluirá el script SQL de creación de tablas (`usuarios`, `tickets`, `comentarios`, `historial_cambios`, `bitacora_auditoria`) y datos de prueba coherentes para demostraciones en MySQL.

## 6\. Arquitectura del Backend (*Package by Feature*)

### 6.1. Visión Arquitectónica y Principios

El repositorio Backend está construido en **Spring Boot** aplicando el enfoque **Package by Feature** (organización por dominio funcional) combinado con separación de responsabilidades por capas dentro de cada módulo (`Controller → Service → Repository → Entity / DTO`):

* **Alta cohesión por dominio:** Todo lo relacionado con una funcionalidad (controlador, servicio, repositorio, entidad y DTOs) vive dentro de su propio paquete de dominio, facilitando el mantenimiento y la escalabilidad.  
* **Controladores delgados:** Los controladores únicamente reciben peticiones HTTP, validan estructura básica (`@Valid`), delegan al servicio correspondiente y retornan respuestas con el código HTTP adecuado; **no contienen lógica de negocio** ni acceden directamente a repositorios.  
* **Uso estricto de DTOs:** Las entradas y salidas de la API utilizan DTOs para desacoplar el contrato HTTP del modelo de persistencia y evitar exponer información sensible (como `usuarios.password`).  
* **Inyección de dependencias:** Todas las dependencias entre componentes son administradas por el contenedor de Spring (inyección por constructor).

### 6.2. Estructura de Carpetas del Repositorio Backend

```
src/main/java/com/technova/flusso/
├── config/       # Configuración transversal (CORS, OpenAPI/Swagger, inicialización segura de datos)
├── security/     # Autenticación JWT, filtro de seguridad, BCrypt y reglas de acceso
├── exception/    # Manejo global de excepciones (@RestControllerAdvice) y formato estándar JSON
├── common/       # Utilidades y componentes compartidos entre módulos
├── auth/         # Registro público (USER) e inicio de sesión
├── user/         # Gestión de usuarios, perfil (/me), cambio de rol y consulta de técnicos
├── ticket/       # Gestión de incidencias, búsqueda, filtros, paginación y ciclo de vida
├── comment/      # Comentarios cronológicos asociados a tickets activos
├── history/      # Registro y consulta inmutable del historial de cambios de estado
├── audit/        # Bitácora de auditoría de asignaciones, roles y operaciones administrativas
└── report/       # Indicadores del dashboard (/summary) y estadísticas avanzadas (/advanced)
```

### 6.3. Máquina de Estados y Reglas de Negocio del Ticket

El ciclo de vida de todo ticket sigue una secuencia estricta validada íntegramente en la capa de servicio del backend:

```
stateDiagram-v2
    [*] --> ABIERTA : Creación por USER
    ABIERTA --> ASIGNADA : Asignación de técnico (ADMIN)
    ASIGNADA --> ASIGNADA : Reasignación de técnico (ADMIN)
    ASIGNADA --> EN_PROCESO : Inicio de atención (TECHNICIAN asignado)
    EN_PROCESO --> RESUELTA : Solución completada (TECHNICIAN asignado)
    RESUELTA --> CERRADA : Confirmación de cierre (USER solicitante)
    CERRADA --> [*]
```

#### Matriz de Transiciones y Reglas

| Estado Origen | Estado Destino | Rol Autorizado | Condiciones Obligatorias | Efectos Secundarios (Transaccionales) |
| :---- | :---- | :---- | :---- | :---- |
| *(Nuevo)* | `ABIERTA` | `USER` | Título, descripción, categoría y prioridad válidos. | `usuario_id` \= usuario autenticado; `tecnico_id` \= `NULL`. |
| `ABIERTA` | `ASIGNADA` | `ADMIN` | El técnico destino debe existir, estar activo y tener rol `TECHNICIAN`. | Asigna técnico, registra cambio en `historial_cambios` y registra acción en `bitacora_auditoria`. |
| `ASIGNADA` | `ASIGNADA` | `ADMIN` | Ticket en `ASIGNADA`; nuevo técnico activo y con rol `TECHNICIAN`. | Actualiza `tecnico_id`, registra reasignación en `bitacora_auditoria`. |
| `ASIGNADA` | `EN_PROCESO` | `TECHNICIAN` | El técnico autenticado debe ser el asignado al ticket. | Actualiza estado y registra cambio en `historial_cambios`. |
| `EN_PROCESO` | `RESUELTA` | `TECHNICIAN` | El técnico autenticado debe ser el asignado al ticket. | Actualiza estado, guarda `fecha_resolucion` y registra cambio en `historial_cambios`. |
| `RESUELTA` | `CERRADA` | `USER` | El usuario autenticado debe ser el solicitante creador del ticket. | Actualiza estado a `CERRADA` (inmutable) y registra cambio en `historial_cambios`. |

**Reglas transversales de negocio:**

* Cualquier transición fuera de la tabla anterior (por ejemplo, pasar de `ABIERTA` o `ASIGNADA` directamente a `RESUELTA`) debe rechazarse con `409 Conflict`.  
* Un ticket en estado `CERRADA` no permite ediciones, reasignaciones, cambios de estado ni nuevos comentarios (`409 Conflict`).  
* La edición de datos del ticket (`PUT`) solo está permitida para el `USER` solicitante mientras el ticket siga en estado `ABIERTA` y sin técnico asignado (`tecnico_id IS NULL`).

### 6.4. Seguridad, JWT y CORS

#### Flujo de Autenticación y Autorización

1. **Registro y Login:** Las contraseñas se cifran con **BCrypt**. Al autenticarse correctamente, el backend genera un token **JWT** firmado con fecha de expiración e información de identidad y rol.  
2. **Validación por Petición:** Un filtro de seguridad intercepta cada solicitud hacia rutas privadas, extrae el token del encabezado `Authorization: Bearer <token>`, valida su firma y vigencia, y carga el contexto de seguridad.  
3. **Doble Nivel de Autorización:**  
   * **Por rol (capa de seguridad/controlador):** Restringe endpoints exclusivos (ej. solo `ADMIN` puede asignar técnicos, cambiar roles, ver auditoría o consultar estadísticas avanzadas).  
   * **Por propiedad del recurso (capa de servicio):** Verifica que un `USER` solo acceda/edite/comente/cierre sus propios tickets, y que un `TECHNICIAN` solo consulte/atienda/comente los tickets que tiene asignados.

#### Configuración CORS y Variables de Entorno

* **CORS:** El backend habilita peticiones únicamente desde los orígenes configurados para el repositorio Frontend, permitiendo los métodos `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS` y las cabeceras `Authorization` y `Content-Type`.  
* **Gestión de Secretos:** Ninguna credencial se almacena en el código fuente. Toda configuración sensible se inyecta mediante variables de entorno:  
  * `DB_URL`, `DB_USER`, `DB_PASSWORD` (conexión a MySQL).  
  * `JWT_SECRET`, `JWT_EXPIRATION` (firma y tiempo de vida del token).  
  * `CORS_ALLOWED_ORIGINS` (orígenes permitidos del frontend).  
  * Credenciales iniciales para aprovisionamiento seguro de cuentas `ADMIN` y `TECHNICIAN`.

### 6.5. Manejo Global de Errores y Excepciones

El backend centraliza el manejo de errores para devolver siempre una estructura JSON uniforme, **sin exponer contraseñas, tokens, consultas SQL ni trazas internas (*stacktraces*)**.

#### Estructura Estándar de Respuesta de Error

```json
{
  "timestamp": "2026-11-26T10:15:30Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Error de validación en los datos enviados",
  "path": "/api/tickets",
  "details": [
    "title: el título es obligatorio"
  ]
}
```

*(El campo `details` es opcional y se utiliza principalmente para detallar errores de validación de campos).*

#### Escenarios de Error y Códigos HTTP

| Código HTTP | Situación | Escenarios / Excepciones Cubiertas |
| :---- | :---- | :---- |
| **400** | `Bad Request` | Campos obligatorios vacíos, formato de correo inválido, contraseña que no cumple seguridad mínima, valores de enum inexistentes, parámetros de paginación/filtro inválidos o JSON malformado. |
| **401** | `Unauthorized` | Credenciales inválidas en login, usuario inactivo, token JWT ausente en endpoint protegido, token expirado o firma inválida. |
| **403** | `Forbidden` | Rol sin permisos para la operación (ej. `USER` intentando asignar técnico, `TECHNICIAN` intentando cambiar rol) o intento de acceder/modificar/comentar un ticket ajeno. |
| **404** | `Not Found` | Consulta o acción sobre un ticket, usuario o técnico que no existe en la base de datos, o endpoint inexistente. |
| **405** | `Method Not Allowed` | Método HTTP no soportado por el endpoint solicitado. |
| **409** | `Conflict` | Correo electrónico ya registrado, transición de estado no permitida, intento de comentar o modificar un ticket `CERRADA`, editar un ticket ya asignado, asignar un usuario que no posee rol `TECHNICIAN`, o intento de cambiar el propio rol. |
| **500** | `Internal Server Error` | Fallo inesperado del servidor o base de datos (se registra en logs internos del servidor, pero al cliente solo se envía un mensaje genérico seguro). |

## 7\. Contrato de API REST (Endpoints, Permisos y Validaciones)

> **Nota de adaptación y reconciliación:** Este contrato unifica los endpoints base del levantamiento con la matriz completa de roles y las extensiones funcionales (`GET /api/users/me`, `PATCH /api/users/{id}/role`, `GET /api/reports/advanced`, `GET /api/audit`, paginación y búsqueda por ID/título). En particular, se asegura consistencia estricta con `RF-01`–`RF-08`: `PUT /api/tickets/{id}` pertenece al `USER` solicitante en estado `ABIERTA` sin asignar; `PATCH /api/tickets/{id}/status` corresponde al `TECHNICIAN` asignado (`ASIGNADA → EN_PROCESO → RESUELTA`) y al `USER` solicitante (`RESUELTA → CERRADA`); y `GET /api/tickets` / `GET /api/tickets/{id}/history` aplican visibilidad por rol para `ADMIN`, `TECHNICIAN` y `USER`.

### 7.1. Convenciones Generales de la API

* **URL Base:** `/api`  
* **Formato de intercambio:** `application/json` (UTF-8).  
* **Autenticación:** Los endpoints privados requieren el encabezado `Authorization: Bearer <token_jwt>`.  
* **Formato de fechas:** ISO-8601 (`YYYY-MM-DDTHH:mm:ss`).  
* **Documentación Interactiva:** Disponible mediante **Swagger UI** (`/swagger-ui/index.html`) y especificación OpenAPI (`/v3/api-docs`), configurada con soporte `BearerAuth`.

### 7.2. Ficha Detallada por Endpoint

#### 1\. `POST /api/auth/register` — Registro de usuario

* **Acceso:** Público (sin token).  
* **Request Body:**

```json
{
  "fullName": "Ana María López",
  "email": "ana.lopez@technova.com",
  "password": "Password123!"
}
```

* **Response (`201 Created`):**

```json
{
  "id": 4,
  "fullName": "Ana María López",
  "email": "ana.lopez@technova.com",
  "role": "USER",
  "createdAt": "2026-11-26T09:00:00"
}
```

* **Validaciones:**  
  * `fullName`: obligatorio, no vacío, longitud controlada (3–100 caracteres, mapeado a `usuarios.nombre`).  
  * `email`: obligatorio, formato válido, único en `usuarios.email`.  
  * `password`: obligatoria, cumplir longitud mínima y requisitos de seguridad (ej. mínimo 8 caracteres, mayúscula, minúscula, número y carácter especial).  
  * El rol se fuerza siempre a `USER` en el backend (cualquier intento de enviar rol privilegiado se rechaza o ignora según política de seguridad).  
* **Posibles errores:** `400 Bad Request`, `409 Conflict` (correo ya registrado).

#### 2\. `POST /api/auth/login` — Inicio de sesión

* **Acceso:** Público (sin token).  
* **Request Body:**

```json
{
  "email": "ana.lopez@technova.com",
  "password": "Password123!"
}
```

* **Response (`200 OK`):**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "type": "Bearer",
  "expiresIn": 3600000,
  "user": {
    "id": 4,
    "fullName": "Ana María López",
    "email": "ana.lopez@technova.com",
    "role": "USER"
  }
}
```

* **Validaciones:**  
  * `email`: obligatorio, formato válido.  
  * `password`: obligatoria, no vacía; verificar coincidencia contra el hash BCrypt (`usuarios.password`) y que `usuarios.activo` sea `true`.  
* **Posibles errores:** `400 Bad Request`, `401 Unauthorized` (credenciales incorrectas o usuario inactivo).

#### 3\. `GET /api/users/me` — Consultar perfil propio *(Adaptado para `RF-01.16` y `RF-01.28`)*

* **Acceso:** Privado — `USER`, `TECHNICIAN`, `ADMIN`.  
* **Headers:** `Authorization: Bearer <token>`  
* **Response (`200 OK`):**

```json
{
  "id": 4,
  "fullName": "Ana María López",
  "email": "ana.lopez@technova.com",
  "role": "USER",
  "active": true,
  "createdAt": "2026-11-26T09:00:00"
}
```

* **Validaciones:** Obtener identidad desde el JWT autenticado sin exponer la contraseña.  
* **Posibles errores:** `401 Unauthorized`.

#### 4\. `GET /api/users` — Listar usuarios registrados

* **Acceso:** Privado — Solo `ADMIN`.  
* **Headers:** `Authorization: Bearer <token>`  
* **Response (`200 OK`):** Lista de usuarios registrados (sin exponer `password`).  
* **Validaciones:** Verificar token válido y rol `ADMIN`.  
* **Posibles errores:** `401 Unauthorized`, `403 Forbidden`.

#### 5\. `GET /api/users/technicians` — Listar técnicos disponibles

* **Acceso:** Privado — Solo `ADMIN`.  
* **Headers:** `Authorization: Bearer <token>`  
* **Response (`200 OK`):**

```json
[
  {
    "id": 2,
    "fullName": "Carlos Méndez",
    "email": "carlos.mendez@technova.com",
    "role": "TECHNICIAN",
    "active": true
  }
]
```

* **Validaciones:** Verificar token válido y rol `ADMIN`; filtrar únicamente usuarios activos con rol `TECHNICIAN`.  
* **Posibles errores:** `401 Unauthorized`, `403 Forbidden`.

#### 6\. `PATCH /api/users/{id}/role` — Modificar rol de un usuario *(Adaptado para `RF-01.07`, `RF-01.32`, `RF-01.33`)*

* **Acceso:** Privado — Solo `ADMIN`.  
* **Headers:** `Authorization: Bearer <token>`  
* **Request Body:**

```json
{
  "role": "TECHNICIAN"
}
```

* **Response (`200 OK`):** Datos actualizados del usuario (sin contraseña).  
* **Validaciones:**  
  * Verificar rol `ADMIN` (ningún `USER` o `TECHNICIAN` puede modificar roles).  
  * `role` obligatorio y perteneciente a `Role` (`ADMIN`, `TECHNICIAN`, `USER`).  
  * Impedir que el usuario autenticado modifique su propio rol (`RF-01.32`).  
  * Registrar el cambio en `bitacora_auditoria` dentro de la misma transacción.  
* **Posibles errores:** `400 Bad Request` (rol inválido), `401 Unauthorized`, `403 Forbidden`, `404 Not Found` (usuario inexistente), `409 Conflict` (auto-modificación de rol).

#### 7\. `GET /api/tickets` — Listar tickets autorizados (búsqueda, filtros combinados y paginación)

* **Acceso:** Privado — `USER`, `TECHNICIAN`, `ADMIN`.  
* **Headers:** `Authorization: Bearer <token>`  
* **Query Params (opcionales):**  
  * Filtros: `status`, `priority`, `category`  
  * Búsqueda *(adaptado de `RF-08.05` y `RF-08.06`)*: `id` (identificador exacto) o `search` (coincidencia parcial en `titulo`)  
  * Paginación y orden: `page` (defecto `0`), `size` (defecto `10`), `sort` (ej. `fechaCreacion,desc`)  
* **Response (`200 OK`):**

```json
{
  "content": [
    {
      "id": 10,
      "title": "Falla en impresora de Contabilidad",
      "category": "HARDWARE",
      "priority": "ALTA",
      "status": "ASIGNADA",
      "requesterName": "Ana María López",
      "technicianName": "Carlos Méndez",
      "createdAt": "2026-11-26T09:15:00",
      "updatedAt": "2026-11-26T09:30:00"
    }
  ],
  "page": 0,
  "size": 10,
  "totalElements": 1,
  "totalPages": 1
}
```

* **Validaciones:**  
  * Aplicar filtro automático por rol en el backend: `USER` solo ve sus tickets; `TECHNICIAN` solo los asignados a él; `ADMIN` ve todos.  
  * Validar que `status`, `priority` y `category` (si se envían) pertenezcan a sus enums.  
  * Validar que `page >= 0` y `size` esté dentro de un rango permitido.  
* **Posibles errores:** `400 Bad Request`, `401 Unauthorized`.

#### 8\. `GET /api/tickets/{id}` — Consultar detalle de ticket

* **Acceso:** Privado — `USER` (solo propio), `TECHNICIAN` (solo asignado), `ADMIN` (cualquiera).  
* **Path Param:** `id` (entero positivo).  
* **Response (`200 OK`):** Objeto con todos los campos del ticket (`id`, `title`, `description`, `category`, `priority`, `status`, `requester`, `technician`, `resolvedAt`, `createdAt`, `updatedAt`).  
* **Validaciones:** Verificar existencia del ticket y propiedad/asignación según rol.  
* **Posibles errores:** `401 Unauthorized`, `403 Forbidden`, `404 Not Found`.

#### 9\. `POST /api/tickets` — Crear solicitud de soporte

* **Acceso:** Privado — `USER` (y usuarios autorizados a reportar incidencias).  
* **Request Body:**

```json
{
  "title": "Sin acceso a VPN corporativa",
  "description": "Al intentar conectar arroja error de certificado expirado.",
  "category": "REDES",
  "priority": "ALTA"
}
```

* **Response (`201 Created`):** Detalle del ticket creado con `status: "ABIERTA"` y `technician: null`.  
* **Validaciones:**  
  * `title`: obligatorio, no vacío, longitud válida (5–150 caracteres).  
  * `description`: obligatoria, no vacía.  
  * `category` y `priority`: obligatorios y valores válidos de enum.  
  * El estado inicial se fuerza a `ABIERTA` y el solicitante se obtiene del JWT.  
* **Posibles errores:** `400 Bad Request`, `401 Unauthorized`.

#### 10\. `PUT /api/tickets/{id}` — Actualizar solicitud permitida

* **Acceso:** Privado — Solo `USER` solicitante dueño del ticket.  
* **Request Body:** Campos editables (`title`, `description`, `category`, `priority`).  
* **Response (`200 OK`):** Detalle actualizado del ticket.  
* **Validaciones:**  
  * El ticket debe existir y pertenecer al usuario autenticado.  
  * El ticket debe encontrarse estrictamente en estado `ABIERTA` y sin técnico asignado (`tecnico_id IS NULL`).  
  * Validar formato y obligatoriedad de los campos enviados.  
* **Posibles errores:** `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict` (ya asignado o estado distinto a `ABIERTA`).

#### 11\. `PATCH /api/tickets/{id}/assign` — Asignar o reasignar técnico

* **Acceso:** Privado — Solo `ADMIN`.  
* **Request Body:**

```json
{
  "technicianId": 2
}
```

* **Response (`200 OK`):** Detalle actualizado del ticket (en estado `ASIGNADA` con el técnico asignado).  
* **Validaciones:**  
  * Verificar rol `ADMIN`.  
  * `technicianId` obligatorio; el usuario destino debe existir, estar activo y tener rol `TECHNICIAN`.  
  * Solo se permite asignar si está `ABIERTA` (pasa a `ASIGNADA` \+ registro en `historial_cambios`) o reasignar si está `ASIGNADA` (mantiene `ASIGNADA`).  
  * Registrar automáticamente la operación en `bitacora_auditoria` dentro de la misma transacción.  
* **Posibles errores:** `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict`.

#### 12\. `PATCH /api/tickets/{id}/status` — Cambiar estado del ticket

* **Acceso:** Privado — `TECHNICIAN` (asignado) o `USER` (solicitante).  
* **Request Body:**

```json
{
  "status": "EN_PROCESO"
}
```

* **Response (`200 OK`):** Detalle actualizado del ticket con el nuevo estado.  
* **Validaciones:**  
  * `status` obligatorio y valor válido de `TicketStatus`.  
  * Validar máquina de estados estricta (`ASIGNADA → EN_PROCESO` y `EN_PROCESO → RESUELTA` solo por el `TECHNICIAN` asignado; `RESUELTA → CERRADA` solo por el `USER` solicitante).  
  * Si pasa a `RESUELTA`, registrar `fecha_resolucion`.  
  * Crear automáticamente el registro en `historial_cambios` dentro de la misma transacción.  
* **Posibles errores:** `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict`.

#### 13\. `GET /api/tickets/{id}/comments` — Obtener comentarios cronológicos

* **Acceso:** Privado — `USER` (propio), `TECHNICIAN` (asignado), `ADMIN` (cualquiera).  
* **Response (`200 OK`):** Lista ordenada cronológicamente (`fechaCreacion ASC`) con `id`, `content`, `authorName`, `authorRole` y `createdAt`.  
* **Validaciones:** Verificar existencia del ticket y permisos de lectura según rol/propiedad.  
* **Posibles errores:** `401 Unauthorized`, `403 Forbidden`, `404 Not Found`.

#### 14\. `POST /api/tickets/{id}/comments` — Registrar comentario

* **Acceso:** Privado — `USER` (propio), `TECHNICIAN` (asignado), `ADMIN` (cualquiera).  
* **Request Body:**

```json
{
  "content": "Se reinició el servicio VPN y se validó conectividad."
}
```

* **Response (`201 Created`):** Comentario creado con autor y fecha.  
* **Validaciones:**  
  * `content`: obligatorio, no vacío ni solo espacios en blanco.  
  * Verificar existencia del ticket y autorización del usuario sobre ese ticket.  
  * El ticket **no** debe estar en estado `CERRADA`.  
* **Posibles errores:** `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict` (ticket `CERRADA`).

#### 15\. `GET /api/tickets/{id}/history` — Consultar historial de cambios de estado

* **Acceso:** Privado — `USER` (propio), `TECHNICIAN` (asignado), `ADMIN` (cualquiera).  
* **Response (`200 OK`):** Lista cronológica (`fechaCambio ASC`) con `id`, `previousStatus`, `newStatus`, `changedByName`, `changedAt`.  
* **Validaciones:** Verificar existencia del ticket y permisos de visualización según rol/propiedad.  
* **Posibles errores:** `401 Unauthorized`, `403 Forbidden`, `404 Not Found`.

#### 16\. `GET /api/reports/summary` — Obtener indicadores del dashboard

* **Acceso:** Privado — `ADMIN`, `TECHNICIAN`, `USER`.  
* **Response (`200 OK`):**

```json
{
  "totalTickets": 25,
  "openTickets": 5,
  "assignedTickets": 4,
  "inProgressTickets": 6,
  "resolvedTickets": 3,
  "closedTickets": 7
}
```

* **Validaciones:** Consultar los conteos directamente desde MySQL (`tickets`); `ADMIN` obtiene totales globales, mientras `TECHNICIAN` y `USER` obtienen únicamente el conteo de sus tickets permitidos.  
* **Posibles errores:** `401 Unauthorized`.

#### 17\. `GET /api/reports/advanced` — Estadísticas avanzadas (Desempeño y tiempos)

* **Acceso:** Privado — Solo `ADMIN`.  
* **Response (`200 OK`):**

```json
{
  "averageResolutionTimeHours": 4.5,
  "ticketsByTechnician": [
    {
      "technicianId": 2,
      "technicianName": "Carlos Méndez",
      "assignedCount": 8,
      "resolvedCount": 6
    }
  ]
}
```

* **Validaciones:** Verificar rol `ADMIN`; calcular promedio de resolución (`fecha_creacion` vs `fecha_resolucion`) de forma segura cuando no haya tickets resueltos (retornar `0.0`).  
* **Posibles errores:** `401 Unauthorized`, `403 Forbidden`.

#### 18\. `GET /api/audit` — Consultar bitácora de auditoría administrativa

* **Acceso:** Privado — Solo `ADMIN`.  
* **Query Params (opcionales):** `page`, `size`, `entityType`, `entityId`.  
* **Response (`200 OK`):** Listado paginado de registros de `bitacora_auditoria` ordenados del más reciente al más antiguo (`fechaRegistro DESC`).  
* **Validaciones:** Verificar rol `ADMIN`; validar parámetros de paginación si se envían.  
* **Posibles errores:** `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`.

## 8\. Arquitectura del Frontend (*SPA Modular en Vanilla JS*)

### 8.1. Principios y Restricciones Técnicas

El repositorio Frontend se desarrollará en la **Fase 2** (una vez finalizado y verificado el Backend) como una **Single Page Application (SPA) modular** bajo los siguientes lineamientos:

* **Tecnologías permitidas:** Exclusivamente **HTML5, CSS3 y JavaScript Vanilla (ES Modules)**.  
* **Prohibición de frameworks/librerías:** No se permite React, Angular, Vue, Bootstrap, Tailwind CSS, jQuery ni herramientas equivalentes (`RNF-07.10`–`RNF-07.13`).  
* **Comunicación con la API:** Todas las peticiones hacia el backend se realizan mediante `fetch()` y `async/await` utilizando un cliente HTTP centralizado que inyecta el token JWT y gestiona respuestas de error.  
* **Sin datos estáticos:** Ninguna pantalla debe simular datos; toda la información proviene en tiempo real de MySQL a través de la API REST.

### 8.2. Estructura de Carpetas del Repositorio Frontend

```
flusso-frontend/
├── index.html      # Punto de entrada único de la SPA (contenedor raíz y carga de app.js como module)
├── app.js          # Inicialización de la app, verificación de sesión y arranque del enrutador
├── router.js       # Enrutador en el cliente con protección de rutas por autenticación y rol
├── components/     # Piezas de interfaz reutilizables (navbar, badges, tablas, paginador, toasts, loader)
├── views/          # Vistas principales conectadas al router (auth, dashboard, tickets, detalle, admin, perfil)
├── styles/         # Hojas de estilo separadas (variables/base, layout, componentes y vistas)
└── utils/          # Cliente API (fetch), manejo de token/sesión, validadores y formateadores
```

### 8.3. Especificación de Pantallas y Flujo de Navegación

#### 1\. Pantalla de Autenticación

* **Funcionalidades:** Pestañas o formularios para **Inicio de Sesión** y **Registro** (`USER`).  
* **Comportamiento:** Validaciones previas en cliente (campos vacíos, formato de correo, longitud y complejidad mínima de contraseña), consumo de `/api/auth/login` y `/api/auth/register`, almacenamiento del JWT/datos de sesión y redirección al Dashboard. Incluye el botón global de **Cerrar sesión** en la barra de navegación cuando el usuario está autenticado.

#### 2\. Pantalla de Dashboard y Perfil

* **Funcionalidades:** Tarjetas con indicadores reales obtenidos de `/api/reports/summary` (total, abiertas, asignadas, en proceso, resueltas, cerradas) y sección de perfil propio (`/api/users/me`).  
* **Vista extendida para `ADMIN`:** Sección de estadísticas avanzadas consumida desde `/api/reports/advanced` (tiempo promedio de resolución y tabla de tickets atendidos por técnico).  
* **Navegación:** Menú adaptado dinámicamente al rol del usuario autenticado (ocultando enlaces administrativos a `USER` y `TECHNICIAN`).

#### 3\. Pantalla de Gestión de Tickets

* **Funcionalidades:**  
  * Listado de tickets autorizados con **paginación y ordenamiento** (`page`, `size`, `sort`).  
  * Barra de **búsqueda (ID o título)** y **filtros combinados** por estado, prioridad y categoría procesados en el backend.  
  * Formulario/modal para **crear un nuevo ticket** (`POST /api/tickets`).  
  * Acceso directo al detalle de cada incidencia.

#### 4\. Pantalla de Detalle del Ticket

* **Funcionalidades:**  
  * Visualización completa del ticket (título, descripción, categoría, prioridad, estado, solicitante, técnico asignado, fechas).  
  * **Línea de tiempo del historial** de cambios de estado (`/api/tickets/{id}/history`).  
  * **Sección de comentarios cronológicos** (`/api/tickets/{id}/comments`) y formulario para publicar nuevos comentarios mientras el ticket no esté `CERRADA`.  
* **Acciones dinámicas según rol y estado:**  
  * `USER` (solicitante dueño): Botón de **Editar** solo si está `ABIERTA` y sin asignar; botón de **Cerrar Ticket** solo si está `RESUELTA`.  
  * `TECHNICIAN` (asignado): Botón de **Iniciar Atención** (`ASIGNADA → EN_PROCESO`) y **Marcar Resuelta** (`EN_PROCESO → RESUELTA`).  
  * `ADMIN`: Acceso de visualización y comentarios en tickets activos.

#### 5\. Pantalla de Administración *(Exclusiva `ADMIN`)*

* **Funcionalidades:**  
  * Listado global de solicitudes con búsqueda, filtros y paginación.  
  * Consulta de técnicos disponibles (`/api/users/technicians`) y usuarios registrados (`/api/users`), con acción controlada para modificar el rol de otros usuarios (`PATCH /api/users/{id}/role`).  
  * Controles para **asignar** (en `ABIERTA`) y **reasignar** (en `ASIGNADA`) técnicos mediante `PATCH /api/tickets/{id}/assign`.  
  * Consulta de la **bitácora de auditoría** (`/api/audit`) para revisar el registro histórico de asignaciones, roles y operaciones administrativas.

### 8.4. Validación de Sesión y Token en el Frontend

Para evitar estados inconsistentes o errores silenciosos cuando no exista sesión activa:

1. **Al iniciar la aplicación y en cada cambio de ruta (`router.js`):**  
   * Se verifica la existencia del token JWT en el almacenamiento local y su validez/expiración.  
   * Si el usuario intenta acceder a una ruta privada sin token o con un token inválido/expirado, se bloquea el acceso, se limpia la sesión local, se muestra un aviso claro indicando que **debe iniciar sesión** y se redirige automáticamente a la pantalla de autenticación.  
2. **Ante respuestas `401 Unauthorized` de la API:**  
   * El cliente HTTP centralizado intercepta cualquier respuesta `401` (token expirado o rechazado por el backend), limpia los datos de sesión, notifica al usuario que su sesión ha expirado y redirige al login.

### 8.5. Experiencia de Usuario, Notificaciones y Accesibilidad

* **Indicadores de carga y estados vacíos:** Mostrar *spinners*/mensajes de carga durante las peticiones `fetch` (deshabilitando botones de envío para evitar envíos duplicados, `RNF-07.09`) y mensajes claros cuando una tabla, filtro o lista de comentarios no tenga resultados.  
* **Notificaciones visuales (*Toasts* / Alertas):** Mostrar mensajes diferenciados para operaciones exitosas (ej. ticket creado, técnico asignado, estado actualizado) y errores de red o de validación devueltos por el backend.  
* **Accesibilidad sin frameworks:**  
  * Uso de etiquetas HTML5 semánticas (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`).  
  * Asociación explícita de `<label for="...">` en todos los campos de formulario.  
  * Soporte de navegación por teclado (`Tab`, foco visible en botones, enlaces e inputs).  
  * Atributos ARIA esenciales (ej. `aria-live="polite"` en el contenedor de notificaciones y `aria-label` en botones de paginación o iconos).

## 9\. Calidad, Trazabilidad, Plan de Pruebas y Entrega

### 9.1. Matriz de Trazabilidad y Desglose por Fase (Backend → Frontend)

Esta matriz conecta los requerimientos funcionales (`RF`) e historias de usuario (`HU`) con su implementación secuencial en **Fase 1 (Backend)** y **Fase 2 (Frontend)**:

| RF | HU | Fase 1: Backend (API / Reglas) | Fase 2: Frontend (Vista / Flujo) | Casos de Prueba |
| :---- | :---- | :---- | :---- | :---- |
| `RF-01.17`, `RF-01.29`, `RF-01.34`, `RF-09.01`–`RF-09.08` | `HU-01` | `POST /api/auth/register` (BCrypt, rol `USER` forzado, validar correo único) | Vista Auth: Formulario de registro y validaciones | `CP-01`, `CP-02` |
| `RF-01.18`, `RF-02.01`–`RF-02.05`, `RF-09.09`–`RF-09.13` | `HU-02` | `POST /api/auth/login` (validar hash BCrypt y cuenta activa, emitir JWT con expiración) | Vista Auth: Formulario de login, guardado de sesión/token | `CP-03`, `CP-04`, `CP-16` |
| `RF-02.09`–`RF-02.13`, `RNF-07.05` | `HU-15` | Validación JWT en filtro de seguridad (`401` si falta o expiró) | `router.js` \+ cliente API: Validar token, avisar inicio de sesión, redirigir y cerrar sesión | `CP-04`, `CP-16` |
| `RF-01.20`, `RF-03.01`, `RF-04.01` | `HU-03` | `POST /api/tickets` (estado inicial `ABIERTA`, validar campos/enums) | Vista Tickets: Formulario/modal de creación y feedback | `CP-05` |
| `RF-01.16`, `RF-01.19`, `RF-01.28`, `RF-02.07`, `RF-03.02`–`RF-03.03` | `HU-04` | `GET /api/tickets`, `GET /api/tickets/{id}`, `GET /api/users/me` | Vista Tickets, Detalle y Perfil: Listado autorizado y perfil propio | `CP-06`, `CP-15` |
| `RF-01.21`, `RF-03.04`–`RF-03.07`, `RF-09.20` | `HU-05` | `PUT /api/tickets/{id}` (solo dueño mientras esté `ABIERTA` y sin asignar) | Vista Detalle: Botón y formulario de edición condicional | `CP-06` |
| `RF-01.27`, `RF-04.05`, `RF-04.10`, `RF-06` | `HU-06` | `PATCH /api/tickets/{id}/status` (`RESUELTA → CERRADA` solo solicitante \+ `historial_cambios`) | Vista Detalle: Botón de confirmar cierre cuando esté `RESUELTA` | `CP-11`, `CP-12` |
| `RF-01.01`–`RF-01.04`, `RF-01.07`, `RF-01.32`–`RF-01.33` | `HU-07` | `GET /api/tickets`, `GET /api/users/technicians`, `GET /api/users`, `PATCH /api/users/{id}/role` | Vista Admin: Listado global, técnicos, usuarios y gestión de roles | `CP-07`, `CP-20` |
| `RF-01.05`–`RF-01.06`, `RF-04.02`, `RF-04.06`, `RF-10` | `HU-08` | `PATCH /api/tickets/{id}/assign` (asignar/reasignar `TECHNICIAN`, `historial_cambios` y `bitacora_auditoria`) | Vista Admin: Selector de técnico y acción de asignar/reasignar | `CP-07`, `CP-08`, `CP-19` |
| `RF-01.11`–`RF-01.12`, `RF-02.08` | `HU-09` | `GET /api/tickets` y `GET /api/tickets/{id}` (solo asignados para `TECHNICIAN`) | Vista Tickets: Bandeja de tickets asignados al técnico | `CP-09` |
| `RF-01.13`, `RF-04.03`–`RF-04.04`, `RF-04.11`–`RF-04.12` | `HU-10` | `PATCH /api/tickets/{id}/status` (`ASIGNADA → EN_PROCESO → RESUELTA` \+ `fecha_resolucion` \+ `historial_cambios`) | Vista Detalle: Botones dinámicos de atención y resolución | `CP-09`, `CP-10`, `CP-11` |
| `RF-05` | `HU-11` | `GET/POST /api/tickets/{id}/comments` (orden cronológico, bloquear en `CERRADA`) | Vista Detalle: Lista cronológica y formulario de comentario | `CP-13` |
| `RF-06` | `HU-12` | `GET /api/tickets/{id}/history` (solo lectura, orden cronológico) | Vista Detalle: Línea de tiempo de cambios de estado | `CP-11` |
| `RF-01.08`, `RF-07.01`–`RF-07.10` | `HU-13` | `GET /api/reports/summary` (conteos reales desde MySQL según rol) | Vista Dashboard: Tarjetas de indicadores en tiempo real | `CP-14`, `CP-15` |
| `RF-08.01`–`RF-08.08`, `RNF-07` | `HU-14` | `GET /api/tickets` con búsqueda (`id`, `search`) y filtros combinados (`status`, `priority`, `category`) | Vista Tickets: Barra de búsqueda y filtros combinados \+ *toasts* \+ accesibilidad | `CP-15`, `CP-17` |
| `RF-08.09`–`RF-08.10`, `RNF-04.06` | `HU-16` | `GET /api/tickets` con paginación y ordenamiento (`page`, `size`, `sort`) | Vista Tickets / Admin: Controles de paginación y orden | `CP-17` |
| `RF-07.11`–`RF-07.12` | `HU-17` | `GET /api/reports/advanced` (promedio de resolución y tickets por técnico) | Vista Dashboard (`ADMIN`): Métricas avanzadas y tabla por técnico | `CP-18` |
| `RF-10` | `HU-18` | `GET /api/audit` \+ registro transaccional en `bitacora_auditoria` | Vista Admin: Consulta de bitácora de auditoría | `CP-19`, `CP-20` |

---

### 9.2. Plan y Casos de Prueba (`CP-01` a `CP-20`)

| Código | Escenario | Resultado Esperado |
| :---- | :---- | :---- |
| **CP-01** | Registrar un usuario válido | Cuenta creada (`201 Created`) en `usuarios` con rol `USER` y contraseña BCrypt. |
| **CP-02** | Registrar un correo duplicado | Operación rechazada (`409 Conflict`). |
| **CP-03** | Iniciar sesión correctamente | Respuesta `200 OK` con token JWT válido. |
| **CP-04** | Acceder a un endpoint protegido sin token | `401 Unauthorized`. |
| **CP-05** | Crear un ticket válido | Ticket persistido en `tickets` (MySQL) en estado `ABIERTA` (`201 Created`). |
| **CP-06** | Consultar o editar un ticket ajeno (o ya asignado) como `USER` | `403 Forbidden` (ajeno) o `409 Conflict` (ya asignado / no `ABIERTA`). |
| **CP-07** | Asignar un técnico válido como `ADMIN` | Ticket pasa a `ASIGNADA`, crea registro en `historial_cambios` y `bitacora_auditoria` (`200 OK`). |
| **CP-08** | Intentar asignar un técnico como `USER` | `403 Forbidden`. |
| **CP-09** | Modificar un ticket ajeno como `TECHNICIAN` | Operación rechazada (`403 Forbidden`). |
| **CP-10** | Marcar un ticket como `RESUELTA` sin pasar por `EN_PROCESO` | `409 Conflict`. |
| **CP-11** | Registrar un cambio de estado válido | Se crea automáticamente el registro en `historial_cambios`. |
| **CP-12** | Cerrar un ticket `RESUELTA` como solicitante dueño | Estado cambia a `CERRADA` (`200 OK`). |
| **CP-13** | Intentar comentar un ticket en estado `CERRADA` | Operación rechazada (`409 Conflict`). |
| **CP-14** | Consultar estadísticas del dashboard | Los resultados coinciden exactamente con los registros en **MySQL**. |
| **CP-15** | Consumir la API desde el Frontend autorizado | Comunicación exitosa vía `fetch` y CORS sin errores. |
| **CP-16** | Utilizar un JWT inválido o expirado | Backend retorna `401 Unauthorized` y Frontend solicita iniciar sesión. |
| **CP-17** | Consultar listado de tickets con búsqueda (`id`/`search`), paginación, orden y filtros combinados | Respuesta paginada coherente con los criterios y permisos del rol. |
| **CP-18** | Consultar estadísticas avanzadas como `ADMIN` | Retorna tiempo promedio de resolución y conteo por técnico desde MySQL. |
| **CP-19** | Reasignar técnico y consultar bitácora de auditoría como `ADMIN` | Se actualiza técnico en `ASIGNADA` y queda registro en `bitacora_auditoria`. |
| **CP-20** | Modificar el rol de otro usuario como `ADMIN` (y bloquear auto-modificación) | Rol actualizado con registro en `bitacora_auditoria` (`200 OK`); intento propio o sin permisos rechazado (`409`/`403`). |

---

### 9.3. Guías Operativas (`README.md` por Repositorio)

Al ser dos repositorios independientes, cada uno debe contar con su propio `README.md` completo:

#### 1\. `README.md` — Repositorio Backend

* Nombre y descripción de **Flusso (Backend API)** e integrantes del equipo.  
* Stack tecnológico (Java, Spring Boot, Spring Data JPA, Spring Security, JWT, MySQL, Swagger/OpenAPI, JUnit/Mockito).  
* Requisitos previos (versión de JDK, Maven/Gradle, servidor MySQL).  
* Preparación de base de datos MySQL y ejecución del script SQL de estructura (`usuarios`, `tickets`, `comentarios`, `historial_cambios`, `bitacora_auditoria`) y datos de prueba.  
* Configuración mediante variables de entorno (incluyendo archivo `.env.example` con `DB_URL`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET`, `JWT_EXPIRATION`, `CORS_ALLOWED_ORIGINS` y credenciales iniciales).  
* Comandos de compilación, ejecución de pruebas automatizadas y arranque local.  
* Descripción de roles (`ADMIN`, `TECHNICIAN`, `USER`) y cuentas iniciales de prueba.  
* Enlace local de **Swagger UI** (`http://localhost:8080/swagger-ui/index.html`).

#### 2\. `README.md` — Repositorio Frontend

* Nombre y descripción de **Flusso (Frontend SPA)** e integrantes del equipo.  
* Tecnologías utilizadas (HTML5, CSS3, JavaScript Vanilla con ES Modules).  
* Requisitos previos (navegador moderno y servidor estático local como Live Server, `npx serve` o `python3 -m http.server`, indispensable para cargar ES Modules sin errores CORS de archivos locales).  
* Configuración de la URL base de la API (`API_BASE_URL` apuntando al Backend).  
* Procedimiento de ejecución local y descripción de la estructura de carpetas.  
* Evidencias de funcionamiento (capturas de pantalla).
