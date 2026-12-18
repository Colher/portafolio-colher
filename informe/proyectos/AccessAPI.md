---
repo: AccessAPI
nombre: "Servicio central de acceso (inicio de sesión y permisos)"
categoria: Plataforma
tipo_medicion: medible
estado: Estable / finalizado
avance: 95
criticidad: Alta
fecha_creacion_repo: 2025-09-01
fecha_inicio: 2025-09-13
fecha_inicio_ingreso: 2026-04-19
fecha_fin: 2026-10-26
ultimo_commit: 2026-10-26
commits_significativos: 7
commits_menores: 2
endpoints: 7
pantallas: null
integra_con: [Portal Colher, COLMENA, Reportes de BI, Usuarios y permisos, Almacén de archivos, Puentes de datos, ERP TR4]
una_frase: "La puerta de entrada única de todos los sistemas de Colher: valida quién es cada usuario, a qué aplicación puede entrar y qué equipo de ventas tiene a su cargo."
analizado_hasta_sha: da7350f
analizado_el: 2026-12-18
---

## Qué es

Es el servicio que atiende el inicio de sesión de todas las aplicaciones de Colher. Comprueba usuario y contraseña, verifica que la persona tenga permiso sobre la aplicación a la que quiere entrar y le entrega un pase digital temporal que el resto de los sistemas reconoce.

También responde a las demás aplicaciones preguntas como "¿esta persona puede hacer tal acción?" y, para el área comercial, "¿es vendedor, supervisor o jefe, y a quiénes tiene a su cargo?". No tiene pantallas propias.

## Para qué le sirve a la empresa

- **Un solo usuario y contraseña para todo.** El Portal, Colmena y las apps de BI comparten el mismo inicio de sesión; no hay que mantener cuentas por sistema.
- **Nadie entra a una aplicación que no le corresponde.** Desde octubre de 2026 el acceso se niega en el momento de iniciar sesión si el usuario no tiene ningún permiso sobre esa aplicación.
- **Cada vendedor ve lo suyo y cada supervisor ve a su equipo.** El servicio identifica la posición de cada persona en la estructura comercial del ERP TR4, lo que permite que reportes y apps filtren la información por equipo sin configurarlo a mano en cada sistema.
- **Avisos dirigidos a quien corresponde.** Puede indicar qué usuarios tienen una determinada responsabilidad, para que los sistemas les envíen correos o notificaciones al celular.
- **Baja inmediata.** Al desactivar un usuario, pierde el acceso a todas las aplicaciones a la vez.

Es una pieza de la que dependen todas las demás: si este servicio se detiene, nadie puede iniciar sesión. No hay cifras de ahorro medidas; el beneficio es de control y de orden.

## Funcionalidades

El servicio tiene 7 funciones en 3 módulos.

### Inicio de sesión (2 funciones)

- **Iniciar sesión.** Verifica que la aplicación exista, que el usuario exista y esté activo, que la contraseña sea correcta y que tenga al menos un permiso vigente en esa aplicación (propio o por su rol). Devuelve el pase de acceso junto con los datos de la persona: rol, área, aplicación y, si es del área comercial, su vendedor en TR4, su supervisor, los vendedores a su cargo y si es jefe.
- **Renovar la sesión.** Extiende la sesión sin pedir la contraseña, volviendo a comprobar el permiso sobre la aplicación y recalculando la estructura comercial.

### Permisos (4 funciones)

- **Árbol de permisos del usuario.** Devuelve qué módulos, pantallas y acciones le corresponden en la aplicación en la que está, sumando lo asignado a la persona y lo asignado a su rol. Las aplicaciones lo usan para armar el menú.
- **Verificar una acción puntual.** Responde sí o no a "¿este usuario puede realizar esta acción?".
- **Usuarios responsables de una acción.** Lista a los usuarios activos que tienen una determinada acción asignada, con los datos necesarios para avisarles por correo o por notificación al celular.
- **Perfil comercial.** Indica si un usuario es vendedor, supervisor o jefe en TR4 y entrega el árbol de vendedores que tiene a su cargo, cada uno con su usuario del portal.

### Operación (1 función)

- Verificación de salud: confirma que el servicio está arriba; la usa el despliegue automático.

### Cómo se determina la estructura comercial

- Se considera personal comercial a quien tiene un rol del segmento de ventas.
- A cada usuario se le toma su vendedor vigente en TR4.
- Es jefe quien supervisa y no tiene a nadie por encima.
- El equipo a cargo se obtiene recorriendo la cadena "supervisor de" hasta el último nivel, sin límite de niveles.

## Con qué sistemas se conecta

- **Todas las aplicaciones de Colher** (Portal Colher, Colmena, apps de BI) inician sesión aquí, directamente o a través de su propio servicio.
- **Los demás servicios** (SecurityAPI, GalleryAPI, PortalColherAPI y los puentes de datos) aceptan el pase que este servicio emite.
- **ERP TR4:** no lo consulta en línea; lee la copia de vendedores y supervisores que el puente de datos TR4 mantiene en la base del portal.
- **Base de datos del Portal Colher:** usuarios, roles, áreas y catálogo de permisos.
- **Despliegue automático y kit de desarrollo (colher-devkit).**

Este servicio no depende de ningún otro para funcionar: es la raíz de confianza del ecosistema.

## Estado y avance

**Estable / finalizado, 95 %.** Está en producción como versión 1.0.0 (publicada el 2026-10-27) y no ha necesitado cambios desde el 2026-10-26.

Qué está listo: todo el alcance funcional. Inicio y renovación de sesión, control de acceso por aplicación, árbol de permisos, verificación por acción, usuarios responsables por acción, estructura y perfil comercial de TR4, verificación de salud y despliegue automático.

Qué falta (el 5 % restante) no es funcionalidad nueva, sino consolidación (ver Pendientes y riesgos):

- Agregar pruebas automáticas.

## Línea de tiempo

### Antes del ingreso (equipo externo)

| Mes | Hito |
|---|---|
| 2025-09 | Primer inicio de sesión y renovación de sesión. |
| 2026-01 | Mejoras en el inicio de sesión, consulta de permisos del usuario y ajustes de configuración. |
| 2026-04 | Ajustes de configuración (víspera del ingreso). |

La plantilla aportó 29 cambios previos (dic-2024 a ago-2025) que no cuentan como trabajo de este proyecto.

### Desde el ingreso (2026-04-06)

| Mes | Hito |
|---|---|
| 2026-04 | Corrección de la fecha de emisión del pase de acceso, que provocaba rechazos de sesión. |
| 2026-07 | Estructura de vendedores y supervisores de TR4 incorporada al inicio de sesión. |
| 2026-07 | Marca de "es vendedor" en el pase de acceso y consulta del perfil comercial (vendedor, supervisor o jefe). |
| 2026-10 | El acceso se niega si el usuario no tiene permisos sobre la aplicación, tanto al entrar como al renovar. |
| 2026-10 | Despliegue automático a producción y verificación de salud. |
| 2026-10 | Conexión con colher-devkit y limpieza de código de ejemplo. |
| 2026-10 | Cierre funcional (2026-10-26) y publicación de la versión 1.0.0 (2026-10-27). |

## Cambios menores después del cierre

Ninguno.

## Pendientes y riesgos

| Prioridad | Pendiente o riesgo | Qué implica |
|---|---|---|
| Alta | Mejoras de seguridad pendientes (detalle en documento interno del área de TI). | Se atienden dentro del plan de endurecimiento de seguridad del área. |
| Media | Sin pruebas automáticas en un servicio del que dependen todos los demás. | Un error aquí afecta a todas las aplicaciones; las pruebas reducirían ese riesgo. |
| Baja | Un dato de la persona viaja en el pase de acceso con un nombre inconsistente. | Corrección menor. |
| Baja | El despliegue prevé un entorno de pruebas previo que todavía no está montado. | Decidir si se habilita o se retira. |
| Baja | Documentación duplicada respecto de colher-devkit. | Limpieza. |
