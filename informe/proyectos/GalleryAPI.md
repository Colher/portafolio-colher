---
repo: GalleryAPI
nombre: "Almacén central de archivos e imágenes"
categoria: Plataforma
tipo_medicion: medible
estado: En producción (mejora continua)
avance: 90
criticidad: Media
fecha_creacion_repo: 2026-09-17
fecha_inicio: 2026-09-23
fecha_inicio_ingreso: 2026-09-23
fecha_fin: null
ultimo_commit: 2026-11-19
commits_significativos: 5
commits_menores: 1
endpoints: 12
pantallas: null
integra_con: [Portal Colher, COLMENA, Inicio de sesión central]
una_frase: "El lugar único donde todas las aplicaciones de Colher guardan y recuperan sus imágenes y documentos, con registro de quién subió cada archivo y cuándo."
analizado_hasta_sha: e260106
analizado_el: 2026-12-18
---

## Qué es

Es el servicio que guarda los archivos de todas las aplicaciones de Colher: fotos de artículos, PDF, hojas de cálculo y otros documentos. Cada aplicación le entrega sus archivos y él los ordena por aplicación y carpeta, los revisa antes de aceptarlos y lleva un registro de cada uno.

No tiene pantallas propias: las pantallas donde se suben o se ven archivos están en el Portal Colher y en Colmena. Es un proyecto desarrollado íntegramente después del ingreso.

## Para qué le sirve a la empresa

- **Los archivos dejan de estar dispersos.** Las imágenes de artículos, los adjuntos de actividades, los expedientes de marketing y las imágenes del catálogo de promociones viven en un solo lugar, con una sola política de respaldo.
- **No hay que resolver el mismo problema en cada sistema.** Cualquier aplicación nueva que necesite adjuntos usa este servicio en lugar de construir el suyo.
- **Menos riesgo al recibir archivos.** Se rechazan los archivos ejecutables, los que superan el tamaño permitido y las imágenes que no son realmente imágenes.
- **Pantallas más rápidas.** Para cada imagen se genera una versión pequeña, que es la que se muestra en listados y catálogos.
- **Ahorro de espacio y trazabilidad.** Detecta cuando un archivo ya fue subido antes, registra quién lo subió y cuándo, y los archivos borrados se pueden recuperar durante un plazo antes de eliminarse del disco.

No hay cifras medidas de ahorro; el beneficio es de orden, de seguridad y de reutilización.

## Funcionalidades

El servicio tiene 12 funciones en 3 módulos.

### Subir archivos (2 funciones)

- **Subir un archivo** indicando a qué aplicación y carpeta pertenece. Antes de aceptarlo comprueba el tamaño (50 MB por defecto, configurable), bloquea los tipos ejecutables y verifica que las imágenes sean auténticas. Luego lo guarda, genera la miniatura si es una imagen, lo registra y avisa si ya existía un archivo idéntico.
- **Subir un archivo enviado como texto codificado**, la forma que usan las apps móviles y algunos formularios. Aplica las mismas comprobaciones.

### Ver y descargar (4 funciones)

- **Descargar un archivo por su ubicación**, para mostrarlo en las pantallas o abrirlo.
- **Descargar un archivo por su número de registro**, con su nombre original.
- **Obtener la miniatura** de una imagen.
- **Consultar la ficha de un archivo:** aplicación, tipo, nombre original, tamaño, dimensiones, quién lo subió y en qué fecha.

### Eliminar y liberar espacio (3 funciones)

- **Marcar un archivo como eliminado** sin borrarlo todavía del disco, de modo que deja de estar disponible pero se puede recuperar.
- **Eliminar un archivo de inmediato por su ubicación** (se mantiene por compatibilidad con las aplicaciones que ya lo usaban así).
- **Purgar:** borrar definitivamente del disco lo que fue eliminado hace más de un número de días (30 por defecto), conservando el registro como historial.

### Inicio de sesión (2 funciones)

- Iniciar sesión y renovar la sesión, ambas a través del servicio central de acceso.

### Operación (1 función)

- Verificación de salud: confirma que el servicio está arriba; la usa el despliegue automático.

### Tipos de archivo que clasifica

Imágenes, PDF, hojas de cálculo y CSV, archivos de datos (JSON y XML) y otros.

## Con qué sistemas se conecta

- **PortalColherAPI y Portal Colher:** imágenes de artículos, adjuntos de actividades y comentarios, expedientes y adjuntos del módulo de marketing (PPP) e imágenes del catálogo de promociones.
- **Colmena (servicio y app):** sus archivos e imágenes.
- **Servicio central de acceso (AccessAPI):** valida la sesión de quien sube o descarga.
- **Base de datos Gallery:** guarda el registro de cada archivo; el contenido se guarda en el disco del servidor.
- **Despliegue automático y kit de desarrollo (colher-devkit).** El despliegue está preparado para no tocar los archivos ya guardados.

No se conecta con el ERP TR4, DualBiz, Impuestos ni SAP.

## Estado y avance

**En producción (mejora continua), 90 %.** Publicado como versión 1.0.0 el 2026-11-19 y ya en uso por el Portal Colher y por Colmena.

Qué está listo:

- Subida de archivos por las dos vías, con todas las comprobaciones.
- Registro de cada archivo, detección de duplicados y miniaturas.
- Descarga por ubicación y por número de registro, y ficha del archivo.
- Eliminación recuperable, eliminación inmediata y purga.
- Despliegue automático con verificación de salud.

Qué falta (el 10 % restante):

- Que la purga se ejecute sola de forma periódica (hoy hay que lanzarla a mano).
- Miniaturas para imágenes en formato WebP.
- Limpieza de restos de la plantilla y pruebas automáticas.

## Línea de tiempo

### Antes del ingreso (equipo externo)

No aplica: el proyecto empezó el 2026-09-23. Los 31 cambios anteriores provienen de la plantilla y no cuentan como trabajo de este proyecto.

### Desde el ingreso (2026-04-06)

| Mes | Hito |
|---|---|
| 2026-09 | Arranque: respuestas con el formato estándar de Colher y conexión con colher-devkit. |
| 2026-09 | Limpieza del código heredado de la plantilla que no se usa. |
| 2026-11 | Base de datos propia para el registro de archivos. |
| 2026-11 | Registro de cada archivo con número, huella para detectar duplicados y miniaturas; nuevas funciones por número de registro (descarga, miniatura, ficha, eliminación recuperable y purga). |
| 2026-11 | Despliegue automático a producción, verificación de salud y publicación de la versión 1.0.0 (2026-11-19). |

## Cambios menores después del cierre

Ninguno. El proyecto no está cerrado: su último cambio significativo es del 2026-11-19.

## Pendientes y riesgos

| Prioridad | Pendiente o riesgo | Qué implica |
|---|---|---|
| Alta | Mejoras de seguridad pendientes (detalle en documento interno del área de TI). | Se atienden dentro del plan de endurecimiento de seguridad del área. |
| Media | La purga es manual. | Si nadie la ejecuta, el disco crece con archivos ya eliminados; conviene programarla. |
| Media | Sin pruebas automáticas. | Cada cambio se valida a mano. |
| Baja | No se generan miniaturas para imágenes WebP. | Esas imágenes se muestran a tamaño completo. |
| Baja | El manejo de imágenes depende del tipo de servidor que se usa hoy. | Sin efecto mientras se siga desplegando en el servidor actual. |
| Baja | Los archivos subidos antes de noviembre de 2026 no tienen registro y solo se alcanzan por su ubicación. | Evaluar un registro retroactivo. |
| Baja | Restos de la plantilla sin uso. | Limpieza. |
