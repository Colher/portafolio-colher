---
repo: ColmenaAPP
nombre: "COLMENA Móvil (app del vendedor)"
categoria: App móvil
tipo_medicion: medible
estado: En desarrollo
avance: 55
criticidad: Alta
fecha_creacion_repo: 2026-09-11
fecha_inicio: 2026-09-13
fecha_inicio_ingreso: 2026-09-13
fecha_fin: null
ultimo_commit: 2026-11-29
commits_significativos: 2
commits_menores: 0
endpoints: 20
pantallas: 15
integra_con: [Servidor de COLMENA, Inicio de sesión central, Almacén de archivos, Notificaciones al celular, GPS y cámara del teléfono]
una_frase: "La aplicación Android que el vendedor lleva en el celular para trabajar su ruta, registrar clientes y controlar su jornada, incluso sin internet."
analizado_hasta_sha: fd828ef
analizado_el: 2026-12-18
---

## Qué es

Es la aplicación para celulares Android de COLMENA, la herramienta propia de Colher para la fuerza de ventas en campo que reemplazará a DualPoint. El vendedor inicia su día con conexión, descarga sus datos al teléfono, trabaja en la calle aunque no tenga señal y al final del día envía todo y cierra su jornada.

La desarrolla un colaborador del equipo móvil; el área de TI coordina el proyecto y construye el servidor del que depende (ColmenaAPI).

## Para qué le sirve a la empresa

- **Trabajo sin señal.** El vendedor no depende de la cobertura: lo que registra queda guardado en el teléfono y no se borra hasta que el servidor confirma que lo recibió.
- **Jornada y recorrido verificables.** El inicio y el cierre del día se marcan con ubicación, y el recorrido se registra automáticamente cada cierto tiempo. Esto da a supervisión datos objetivos de asistencia y cobertura.
- **Clientes mejor registrados.** El alta guía al vendedor en cuatro pasos con fotos y ubicación, y avisa si el cliente ya existe, aun sin internet. Evita duplicados y fichas incompletas.
- **Ruta ordenada.** Muestra los clientes del día ordenados por cercanía, lo que facilita planificar el recorrido.
- **Información de crédito a mano.** La ficha del cliente muestra su cartera para decidir antes de ofrecerle una venta.
- **Respaldo ante fallas.** Si un envío falla, el vendedor ve el motivo y puede exportar un respaldo para que TI lo procese.

Todavía no hay cifras de ahorro: la app no ha sido entregada a los vendedores, por lo que estos beneficios son los esperados por diseño.

## Funcionalidades

La app tiene 15 pantallas. El menú inferior es: Inicio, Ruta, Clientes, Pedidos y Más. Cada usuario ve solo las opciones que sus permisos le habilitan.

### Ingreso y seguridad

- **Bienvenida y aviso de versión**: presenta la app y avisa cuando hay una versión nueva. *(Lista)*
- **Inicio de sesión** con usuario y clave corporativos; luego se usa un PIN personal guardado de forma segura en el teléfono. Cada ingreso vincula el celular con el usuario. *(Lista)*
- **Configuración protegida con PIN**: dirección del servidor, versión, código del dispositivo y cada cuántos minutos se registra la ubicación (10 por defecto). Tres intentos fallidos bloquean el acceso por 5 minutos. *(Lista)*

### Jornada laboral

- **Iniciar día**: marcación en línea con ubicación; después lleva a descargar todos los datos. *(Lista)*
- **Jornada**: inicio y cierre, con resumen del día y del recorrido. *(Lista)*
- **Mis marcaciones del mes**: días trabajados y horas de inicio y cierre. *(Lista)*
- **Cerrar día**: envía todo lo pendiente y cierra la jornada con un solo botón. *(Lista)*
- **Registro del recorrido**: guarda la ubicación en segundo plano mientras dura la jornada, con o sin internet, y se detiene al cerrar el día. *(Lista)*

### Inicio (tablero)

- **Tablero del vendedor**: visitas, pedidos, clientes nuevos y ruta de hoy. **Tablero del funcionario**: vendido, objetivo y cobranza. La jornada, la ruta y los clientes muestran datos reales; **los indicadores numéricos todavía son de ejemplo**. *(Parcial)*

### Ruta y clientes

- **Ruta**: clientes de la ruta de hoy ordenados por cercanía. *(Lista)*
- **Clientes**: cartera de las rutas del vendedor más los que registró y aún no envió, con búsqueda y filtros por estado de aprobación. *(Lista)*
- **Alta de cliente en 4 pasos**: identidad, contacto, ubicación y fotos. Detecta duplicados contra el padrón descargado, permite guardar incompleto para terminar después y, para vendedores autorizados, "crear y aprobar ahora". *(Lista)*
- **Ficha del cliente**: datos y cartera, en línea o según la última sincronización. *(Lista)*

### Sincronización y envío

- **Sincronización (descarga)**: descarga todo o paso a paso, en el orden que indica el servidor; los pasos obligatorios bloquean los siguientes si fallan. *(Lista)*
- **Migración (envío)**: sube lo trabajado por tipo o registro por registro, con el detalle de cada error. Hoy envía clientes, fotos y recorrido; **visitas y pedidos están deshabilitados**. *(Parcial)*
- **Modo sin internet estricto**: con el modo activo la app no intenta conectarse; las acciones que necesitan conexión ofrecen reactivarla. *(Lista)*
- **Respaldo**: exporta a un archivo todo lo pendiente de enviar, con su estado y error, para compartirlo con TI. *(Lista)*

### Pedidos

- **Pedidos**: hoy es solo un espacio reservado ("Pedidos del día"). La toma de pedidos y el registro de visitas son la fase siguiente. *(Pendiente)*

### Más y notificaciones

- **Más**: accesos a sincronización, migración, marcaciones, configuración, respaldo y cierre de sesión, además de las opciones que habiliten los permisos. *(Lista)*
- **Notificaciones**: lista y detalle de los avisos recibidos en el teléfono. *(Básica)*

### Datos que ya se descargan pero aún no tienen pantalla

Catálogo de productos, stock, listas de precio, cuentas por cobrar, cobranzas, ventas y facturas. El teléfono ya los recibe; faltan las pantallas para consultarlos.

### Funciones del servidor que utiliza

La app usa 20 funciones de ColmenaAPI: ingreso y renovación de sesión, vinculación del dispositivo, lista de pasos de sincronización y las descargas correspondientes, inicio y cierre de día, marcaciones del mes, envío de clientes y de recorrido, alta de cliente con fotos, alta directa y cartera en línea.

## Con qué sistemas se conecta

| Sistema | Para qué |
|---|---|
| ColmenaAPI | Único servidor con el que habla la app: ingreso, descargas, envíos y jornada |
| API de Accesos | Usuarios y permisos (a través de ColmenaAPI) |
| GalleryAPI | Almacenamiento de las fotos de clientes (a través de ColmenaAPI) |
| ERP TR4 | Origen de clientes, productos, precios, stock y cartera (a través de ColmenaAPI) |
| Servicio de notificaciones | Avisos al teléfono |
| Teléfono | GPS, cámara y almacenamiento local |

**Dependencia importante:** la app necesita la segunda fase de ColmenaAPI, que está programada pero aún no publicada. Con el servidor que hoy está en producción, la app no puede iniciar día ni sincronizar.

## Estado y avance

**Estado: En desarrollo. Avance estimado: 55 %.**

El plan de la app tiene siete etapas con un esfuerzo estimado de 24 días de trabajo:

| Etapa | Peso (días) | Situación | Aporta |
|---|---|---|---|
| 1. Base, PIN, configuración, ingreso, dispositivo | 3 | Lista | 3 |
| 2. Iniciar día, marcaciones, sincronización, menú por permisos | 3,5 | Lista | 3,5 |
| 3. Cierre de día, ubicación y cola de envío | 2,5 | Lista | 2,5 |
| 4. Rutas, clientes, alta con duplicados, alta directa, fotos, cartera | 5 | Lista | 5 |
| 5. Catálogo, stock, precios, visitas y pedidos | 5 | No iniciada (solo se descargan los datos) | 0,5 |
| 6. Consulta de cartera, cobranzas, ventas y facturas | 3 | Solo se descargan los datos | 0,5 |
| 7. Avisos en tiempo real y envío automático | 2 | No iniciada | 0 |
| **Total** | 24 | | 15 de 24 (62 %) |

Se ajusta a **55 %** porque todavía no hay una versión entregada a los vendedores, el servidor del que depende no está publicado, el tablero usa cifras de ejemplo y no se ha probado el recorrido completo de punta a punta.

En términos simples: está lista la parte de jornada, ruta y clientes; **falta lo que genera la venta (visitas y pedidos)** y las pantallas de consulta.

Sin cambios en el repositorio desde el 2026-11-29 (19 días). El proyecto sigue en curso: no tiene fecha de fin.

## Línea de tiempo

### Antes del ingreso (equipo externo)

Sin actividad. El repositorio se creó el 2026-09-11, después del ingreso.

### Desde el ingreso (2026-04-06)

- **Septiembre 2026.** 13-sep: creación del proyecto base de la app.
- **Octubre 2026.** Desarrollo fuera del repositorio; sin entregas registradas.
- **Noviembre 2026.** 29-nov: entrega inicial completa (ingreso con PIN, jornada en línea, sincronización, envío, clientes con alta en 4 pasos, ficha y cartera, ruta, recorrido, respaldo y tableros).
- **Diciembre 2026.** Sin cambios al corte (18-dic).

Nota: el historial tiene solo dos entregas, ambas del colaborador del equipo móvil. El avance entre septiembre y noviembre no quedó registrado paso a paso.

## Cambios menores después del cierre

Ninguno. El proyecto no tiene cierre: sigue en curso.

## Pendientes y riesgos

**Funcionalidad que falta**

- Visitas y pedidos: la pestaña está vacía y su envío deshabilitado, aunque el servidor ya tiene preparada la recepción.
- Pantallas de consulta: catálogo, stock, listas de precio, cartera, cobranzas, ventas y facturas.
- Indicadores reales en el tablero de inicio.
- Avisos en tiempo real y bandeja de notificaciones.

**Para poder entregarla a los vendedores**

- Publicar la segunda fase del servidor y coordinar la salida conjunta; sin eso la app no opera.
- Prueba completa con un vendedor y un celular reales.
- Definir cómo se distribuirá y versionará la app: hoy el instalador se arma a mano y no hay versiones publicadas.

**Riesgos**

- **Seguridad (prioridad alta).** Mejoras de seguridad pendientes (detalle en documento interno del área de TI); deben resolverse antes de distribuir la app.
- **Poca trazabilidad:** con solo dos entregas en el historial es difícil seguir el avance o revertir un cambio puntual. Conviene pedir entregas pequeñas y frecuentes.
- **Sin pruebas ni publicación automáticas.**
- **Código heredado sin uso** de una app anterior (pantallas de pedidos antiguas y componentes que no se utilizan); conviene limpiarlo para reducir el tamaño y el mantenimiento.
- **Dependencia de un solo colaborador** para el desarrollo móvil.
