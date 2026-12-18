---
repo: TemplateNetCore8
nombre: "Plantilla base de los servicios de Colher"
categoria: Back office
tipo_medicion: backoffice
estado: Estable / finalizado
avance: null
criticidad: Media
fecha_creacion_repo: 2025-09-01
fecha_inicio: 2026-05-20
fecha_inicio_ingreso: 2026-05-20
fecha_fin: 2026-05-20
ultimo_commit: 2026-05-20
commits_significativos: 1
commits_menores: 0
endpoints: 2
pantallas: null
integra_con: [Inicio de sesión central, Microsoft 365 (correo)]
una_frase: "El molde común del que nacen casi todos los servicios de Colher, para que cada proyecto nuevo arranque con la seguridad, el correo y la estructura ya resueltos."
analizado_hasta_sha: a49f6e5
analizado_el: 2026-12-18
---

## Qué es

Es el punto de partida que se copia cada vez que se crea un servicio nuevo en Colher. Trae resuelto lo que todos los servicios necesitan por igual: inicio de sesión, forma estándar de responder, envío de correo, conexión con otros sistemas y la estructura de carpetas.

No es un producto ni lo usa ningún usuario final. Es trabajo de back office: no se mide en porcentaje de avance, pero de él dependen la velocidad y la uniformidad de todo lo demás.

## Para qué le sirve a la empresa

- **Los proyectos nuevos arrancan más rápido.** No se vuelve a construir en cada servicio lo que ya está resuelto una vez.
- **Todos los servicios se parecen.** Al menos 12 servicios nacieron de esta plantilla (SecurityAPI, AccessAPI, GalleryAPI, PortalColherAPI, los puentes de datos de TR4, DualBiz e Impuestos, los servicios de BI y de datos, ScrappingAPI, ColmenaAPI y JobAppAPI). Como comparten estructura, quien conoce uno puede mantener cualquiera, lo que reduce la dependencia de una sola persona y facilita la continuidad del área.
- **Las buenas prácticas se heredan.** Lo que se corrige en la plantilla beneficia a todos los proyectos que nazcan después.

Una consecuencia a tener en cuenta al leer este portafolio: como cada servicio se crea copiando la plantilla, la fecha de creación y los primeros cambios registrados (alrededor de 30) de esos repositorios pertenecen a la plantilla y no al proyecto. Por eso las fichas usan la fecha del primer trabajo real.

No hay una medición de horas ahorradas; el beneficio se describe de forma cualitativa.

## Funcionalidades

La plantilla no entrega funcionalidad de negocio. Lo que aporta a cada servicio que nace de ella es:

### Inicio de sesión (2 funciones)

- Iniciar sesión, delegando en el servicio central de acceso.
- Renovar la sesión, también a través del servicio central de acceso.

### Piezas reutilizables que hereda cada servicio

- **Seguridad:** reconocimiento del pase de acceso emitido por el servicio central y tres formas de identificarse ante otros sistemas.
- **Comunicación con otros sistemas:** un componente único para llamar a otros servicios, que se identifica ante ellos de forma automática.
- **Respuestas uniformes:** todos los servicios contestan con el mismo formato, lo que simplifica las pantallas y las apps.
- **Correo:** envío por el método clásico y por Microsoft 365.
- **Utilidades:** protección de datos, lectura de sistemas externos, compresión de archivos y tratamiento de texto.
- **Tareas programadas:** soporte para procesos que se ejecutan solos a una hora o cada cierto tiempo.
- **Modelo de datos del portal:** la descripción de la información de la base del Portal Colher, lista para usar.
- **Comandos de apoyo** para regenerar el modelo de datos y publicar.

## Con qué sistemas se conecta

- **Servicio central de acceso (AccessAPI):** para el inicio y la renovación de sesión.
- **Base de datos del Portal Colher:** trae su modelo de datos como punto de partida.
- **Microsoft 365:** para el envío de correo. La regla vigente es que los servicios no envíen correo por su cuenta, sino a través del servicio central del portal.

Por sí misma la plantilla no está desplegada ni atiende usuarios.

## Estado y avance

**Estable / finalizado. No se mide en porcentaje** (trabajo de back office).

El trabajo propio fue una reestructuración el 2026-05-20: se reorganizaron las piezas de comunicación y de respuesta, se agregó el correo por Microsoft 365 y nuevas formas de identificación, se actualizó el modelo de datos del portal y se retiró una función experimental de lectura de documentos PDF. Desde entonces no tuvo cambios (212 días).

Lo que hay que saber: **la plantilla quedó atrasada respecto de los servicios que nacieron de ella.** Entre octubre y noviembre de 2026 se agregaron en cada servicio el despliegue automático, la verificación de salud, las respuestas comprimidas, la documentación configurable y la conexión con colher-devkit, y esas mejoras no se llevaron de vuelta a la plantilla. Un proyecto que naciera hoy arrancaría sin ellas.

## Línea de tiempo

### Antes del ingreso (equipo externo)

| Periodo | Hito |
|---|---|
| 2024-12 | Creación del proyecto base: conexión a base de datos, tareas programadas y lectura de sistemas externos. |
| 2025-01 | Inicio de sesión, identificación ante otros sistemas y envío de correo. |
| 2025-02 a 2025-06 | Utilidades de configuración, respuestas y texto; la aplicación de origen se incluye en el inicio de sesión. |
| 2025-08 | Se consolida como "plantilla inicial de Colher". |
| 2025-09 | Prueba de lectura de órdenes de compra en PDF con inteligencia artificial (retirada después). |

Este historial (30 cambios) es heredado y anterior al proyecto; no cuenta como trabajo del periodo actual.

### Desde el ingreso (2026-04-06)

| Mes | Hito |
|---|---|
| 2026-05 | Reestructuración de la plantilla (2026-05-20): único cambio propio y fecha de cierre. |

## Cambios menores después del cierre

Ninguno.

## Pendientes y riesgos

| Prioridad | Pendiente o riesgo | Qué implica |
|---|---|---|
| Alta | Mejoras de seguridad pendientes (detalle en documento interno del área de TI). | Se atienden dentro del plan de endurecimiento de seguridad del área. |
| Media | La plantilla está atrasada respecto de sus derivados. | Recomendación: volcar a la plantilla el despliegue automático, la verificación de salud, la compresión, la documentación configurable y la conexión con colher-devkit. |
| Baja | Contiene piezas que no corresponden a un molde genérico (formatos de reportes de BI y el modelo completo del portal). | Limpieza. |
| Baja | Incluye componentes que ningún servicio usa (PDF, Excel y otros). | Hacen más pesado cada servicio nuevo. |
| Baja | Una errata en el nombre de una sección de configuración, corregida solo en algunos derivados. | Unificar. |
