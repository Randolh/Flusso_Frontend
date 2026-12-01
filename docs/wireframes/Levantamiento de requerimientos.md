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
| **Repositorio Backend** | [https\://github.com/Randolh/TechNova\_Solutions](https://github.com/Randolh/TechNova_Solutions) |
| **Repositorio Frontend** |  |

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

[image1]: <data:image/png;base64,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>