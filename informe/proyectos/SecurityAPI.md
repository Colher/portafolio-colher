---
repo: SecurityAPI
nombre: "Administración de usuarios y permisos del Portal Colher"
categoria: Plataforma
tipo_medicion: medible
estado: En producción (mejora continua)
avance: 85
criticidad: Alta
fecha_creacion_repo: 2025-09-13
fecha_inicio: 2025-09-13
fecha_inicio_ingreso: 2026-11-05
fecha_fin: null
ultimo_commit: 2026-11-09
commits_significativos: 2
commits_menores: 4
endpoints: 39
pantallas: null
integra_con: [Portal Colher, Inicio de sesión central, Correo del portal]
una_frase: "El servicio con el que TI da de alta a los usuarios del Portal Colher y decide qué puede ver y hacer cada persona en cada aplicación."
analizado_hasta_sha: c7b3a75
analizado_el: 2026-12-18
---

## Qué es

Es el servicio que está detrás del módulo "Seguridad" del Portal Colher. Desde ahí se crean los usuarios, se les envían sus datos de acceso y se define, acción por acción, qué puede hacer cada persona o cada rol en las aplicaciones de la empresa.

No tiene pantallas propias: las pantallas están en el Portal Colher y este servicio es quien guarda y aplica lo que se configura en ellas. El inicio de sesión no lo resuelve él, sino el servicio central de acceso (AccessAPI).

## Para qué le sirve a la empresa

- **Altas y bajas de usuarios sin intervención técnica en la base de datos.** Crear un usuario, cambiarle el área o el rol, desactivarlo cuando deja la empresa y enviarle sus datos de acceso por correo se hace desde una pantalla.
- **Control fino de quién ve qué.** Los permisos se organizan en cuatro niveles (aplicación, módulo, pantalla y acción), de modo que se puede dar acceso a una pantalla sin dar acceso a sus acciones sensibles, por usuario o por rol.
- **Un solo catálogo para todas las aplicaciones.** El Portal, Colmena y las apps de BI comparten el mismo registro de usuarios y permisos, lo que evita mantener listas de acceso separadas.
- **Menos errores al configurar.** El servicio impide borrar o desactivar un elemento que todavía tiene otros colgando de él (por ejemplo, una aplicación con módulos o una acción ya asignada a alguien).

No hay una medición de horas ahorradas; el beneficio es cualitativo: tareas que antes requerían a un técnico hoy son un trámite administrativo desde el portal.

## Funcionalidades

El servicio tiene 39 funciones (36 de uso real y 3 de prueba heredadas), agrupadas en estos módulos.

### Inicio de sesión (2 funciones)

- Iniciar sesión: recibe usuario y contraseña y los pasa al servicio central de acceso, que es quien valida.
- Renovar la sesión sin volver a escribir la contraseña, también a través del servicio central de acceso.

### Menú y permisos del usuario conectado (1 función)

- Devolver el árbol de permisos del usuario (aplicación, módulos, pantallas y acciones) para que el portal muestre solo lo que le corresponde.

### Catálogo de aplicaciones (5 funciones)

- Listar las aplicaciones con sus módulos y pantallas.
- Crear una aplicación.
- Editar sus datos (nombre, descripción, enlace, versión, guía, documentación y duración de la sesión).
- Activarla o desactivarla (no se permite si tiene módulos).
- Eliminarla (no se permite si tiene módulos).

### Catálogo de módulos (5 funciones)

- Listar, crear y editar módulos, indicando a qué aplicación pertenecen y, si corresponde, de qué módulo dependen.
- Activar o desactivar un módulo (no se permite si tiene pantallas).
- Eliminar un módulo (no se permite si tiene pantallas).

### Catálogo de pantallas (5 funciones)

- Listar, crear y editar las pantallas de cada módulo.
- Activar o desactivar una pantalla (no se permite si tiene acciones).
- Eliminar una pantalla (no se permite si tiene acciones).

### Catálogo de acciones o "tareas" (5 funciones)

- Listar, crear y editar las acciones que se pueden permitir en cada pantalla (crear, consultar, modificar, eliminar u otras).
- Activar o desactivar una acción.
- Eliminar una acción (no se permite si ya está asignada a usuarios o roles).

### Asignación de permisos (2 funciones)

- Asignar a un usuario o a un rol la lista de acciones que puede realizar: agrega las nuevas y quita las que ya no figuran.
- Consultar qué acciones tiene asignadas un usuario o un rol.

### Usuarios (7 funciones)

- Lista corta de usuarios activos, para los desplegables del portal.
- Lista completa de usuarios con su rol y su área.
- Ver el detalle de un usuario.
- Dar de alta un usuario, verificando que su documento de identidad y sus correos no estén repetidos; si no se indica contraseña, se genera una inicial.
- Editar los datos, el rol, el área y, opcionalmente, la contraseña.
- Enviar al usuario sus datos de acceso por correo, con un botón que lleva al portal.
- Activar o desactivar un usuario.

### Roles y áreas (3 funciones)

- Listar los roles con su detalle.
- Lista corta de roles, para desplegables.
- Listar las áreas activas de la empresa.

### Operación (1 función)

- Verificación de salud: confirma que el servicio está arriba; la usa el despliegue automático para comprobar que una nueva versión quedó funcionando.

### Funciones de prueba heredadas (3 funciones)

- Tres funciones de prueba que vienen de la plantilla original. No son parte del producto y están marcadas para retiro.

### Pantallas del portal que dependen de este servicio

Aplicaciones, módulos, pantallas, acciones, usuarios, roles y asignación de permisos. De las 29 funciones que usa el módulo Seguridad del portal existen 28; la que falta es el historial de cambios de usuarios.

## Con qué sistemas se conecta

- **Portal Colher (módulo Seguridad):** es su único consumidor directo.
- **Servicio central de acceso (AccessAPI):** le delega el inicio y la renovación de sesión.
- **Servicio central de correo del portal (PortalColherAPI):** por ahí sale el correo de datos de acceso.
- **Base de datos del Portal Colher:** donde se guardan usuarios, roles, áreas y el catálogo de permisos.
- **Despliegue automático y kit de desarrollo (colher-devkit):** publicación de versiones y reglas de desarrollo compartidas.

No se conecta con el ERP TR4, DualBiz, Impuestos ni SAP.

## Estado y avance

**En producción (mejora continua), 85 %.** Publicado como versión 1.0.0 el 2026-11-09.

Qué está listo:

- El catálogo completo de aplicaciones, módulos, pantallas y acciones, con sus reglas de integridad.
- La gestión de usuarios: alta, edición, activación y envío de datos de acceso por correo.
- La asignación de permisos a usuarios y a roles, y el árbol de permisos para armar el menú.
- El despliegue automático con verificación de salud.

Qué falta (el 15 % restante):

- Poder crear, editar y eliminar roles desde el portal (la lógica está escrita pero no publicada; hoy solo se pueden listar).
- El historial de cambios de usuarios (la pantalla existe en el portal pero todavía muestra datos de ejemplo).
- Pruebas automáticas.

## Línea de tiempo

### Antes del ingreso (equipo externo)

| Mes | Hito |
|---|---|
| 2025-09 | Arranque del proyecto sobre la plantilla: conexión a la base del portal y primeras funciones de usuarios, inicio de sesión y roles. |
| 2025-11 | Alta, edición y consulta de usuarios. |
| 2026-01 | Árbol de permisos por usuario, exigencia de sesión iniciada en todas las funciones, restablecimiento de contraseña con aviso por correo, mejoras de integridad en el alta y edición de usuarios, corrección del listado de áreas. |
| 2026-04 | Ajustes de configuración (víspera del ingreso). |

La plantilla aportó además 40 cambios previos (dic-2024 a jun-2025) que no cuentan como trabajo de este proyecto; de ahí viene la base del catálogo de aplicaciones, módulos, pantallas y acciones.

### Desde el ingreso (2026-04-06)

| Mes | Hito |
|---|---|
| 2026-11 | Envío de datos de acceso por correo a través del servicio central del portal. |
| 2026-11 | Respuestas comprimidas (más rápidas) y documentación configurable. |
| 2026-11 | Despliegue automático a producción por versión y verificación de salud. |
| 2026-11 | Conexión con colher-devkit (reglas y herramientas de desarrollo compartidas). |
| 2026-11 | Publicación de la versión 1.0.0 (2026-11-09). |

Entre abril y octubre de 2026 el servicio funcionó sin cambios.

## Cambios menores después del cierre

El proyecto no está cerrado (sigue activo). Cambios menores posteriores al último cambio significativo (2026-11-05):

- 2026-11-09: la dirección del portal que aparece como botón en el correo de datos de acceso pasó a ser configurable.
- 2026-11-09: integración del trabajo en curso en la versión principal, previa a la publicación de la versión 1.0.0.

## Pendientes y riesgos

| Prioridad | Pendiente o riesgo | Qué implica |
|---|---|---|
| Alta | Mejoras de seguridad pendientes (detalle en documento interno del área de TI). | Se atienden dentro del plan de endurecimiento de seguridad del área. |
| Media | No se pueden administrar roles desde el portal. | Los roles nuevos requieren intervención técnica. |
| Media | El historial de cambios de usuarios no existe todavía. | No hay trazabilidad visible de quién modificó a un usuario. |
| Media | Sin pruebas automáticas. | Cada cambio se valida a mano. |
| Baja | Limpieza de código y funciones de prueba heredados de la plantilla que no se usan. | Mantenimiento. |
