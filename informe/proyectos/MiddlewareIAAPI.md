---
repo: MiddlewareIAAPI
nombre: "Servicio de inteligencia artificial (lectura de documentos)"
categoria: Integración
tipo_medicion: medible
estado: Heredado sin cambios
avance: 70
criticidad: Media
fecha_creacion_repo: 2025-09-29
fecha_inicio: 2025-09-08
fecha_inicio_ingreso: null
fecha_fin: null
ultimo_commit: 2026-03-11
commits_significativos: 0
commits_menores: 0
endpoints: 11
pantallas: 5
integra_con: [Inteligencia artificial, Portal Colher]
una_frase: "Lee con inteligencia artificial las órdenes de compra que envían los clientes y las convierte en datos listos para cargar como pedido en el Portal."
analizado_hasta_sha: acc9a2a
analizado_el: 2026-12-18
---

## Qué es

Es el servicio de inteligencia artificial de Colher. Recibe un documento —la orden de compra de un cliente en PDF, Excel o CSV— y devuelve sus datos ordenados: NIT, razón social, número de orden y la lista de productos con cantidades y precios. Lo construyó el equipo externo antes del ingreso y sigue en producción sin cambios desde entonces.

## Para qué le sirve a la empresa

- **Menos digitación de pedidos**: la orden de compra del cliente se carga en el Portal sin transcribir cada producto a mano.
- **Menos errores de transcripción** en códigos, cantidades y precios, que son la causa habitual de pedidos mal cargados.
- **Atiende formatos distintos**: cada cliente envía su orden con un formato propio; el servicio los interpreta sin programar una plantilla por cliente.

No hay mediciones de tiempo ahorrado ni de tasa de aciertos. La calidad de la lectura depende del modelo de IA y no se verifica automáticamente, por lo que el pedido cargado requiere revisión humana.

## Funcionalidades

### 1. Lectura de órdenes de compra (1 función, en producción)

- **Extraer orden de compra**: recibe un PDF, Excel o CSV y devuelve NIT, razón social, número de orden y cada ítem con código interno, código del proveedor, códigos de barra, descripción, cantidad y precio unitario. Los PDF largos se dividen en bloques, se leen por separado y se unen al final. *Es la función que usa el Portal Colher.*

### 2. Lectura de carnet de identidad (1 función, sin uso)

- **Extraer datos del carnet**: recibe una o dos fotos (anverso y reverso) y devuelve nombre, número de documento y fechas de nacimiento, emisión y vencimiento. Funciona, pero su autor la dejó marcada como "en progreso" y ningún sistema la utiliza.

### 3. Inicio de sesión propio (3 funciones)

- **Iniciar sesión**, **renovar sesión** y **cerrar sesión**. Vienen de la versión inicial; su integración con el resto del servicio está pendiente.

### 4. Consulta de datos (5 funciones, incompletas)

- **Productos, proveedores, clientes y stock**: solo devuelven un texto fijo; nunca se terminaron.
- **Ventas por rango de fechas**: funciona, pero sobre datos de ejemplo, no sobre ventas reales.

### 5. Verificación del servicio (1 función)

- **Chequeo de salud**: confirma que el servicio está en línea; lo usa el despliegue.

### Módulos que lo usan

No tiene pantallas propias. Lo consume el servidor del Portal Colher en la carga de órdenes de compra de clientes.

## Con qué sistemas se conecta

| Sistema | Relación |
|---|---|
| Proveedor externo de IA | Recibe cada documento para su lectura |
| Portal Colher (servidor) | Único consumidor real: envía las órdenes de compra y recibe los datos |
| Registro de eventos | Bitácora centralizada de eventos y errores |
| Base de datos propia | Usuarios del servicio y datos de ejemplo; no toca el ERP ni la base del Portal |
| Colmena | Tiene la dirección configurada, pero no lo utiliza |

## Estado y avance

**Heredado sin cambios — 70 %.** En producción en la versión 1.8.0 (2026-03-11). El avance corresponde por completo al trabajo del equipo externo; desde el ingreso no se modificó.

Listo:
- Lectura de órdenes de compra en PDF, Excel y CSV, incluidos PDF largos. En uso.
- Infraestructura: despliegue automático, registro de eventos y control del volumen de solicitudes.
- Lectura de carnet de identidad, funcional.

Falta:
- **Decidir sobre la consulta de datos**: completar las 4 funciones vacías o eliminarlas.
- **Cerrar o retirar la lectura de carnet**, que no tiene uso.
- **Pruebas de calidad de la lectura**: las 5 pruebas existentes solo cubren el inicio de sesión.
- Alinear el despliegue y la documentación con el estándar actual de Colher.

No tiene fecha de cierre porque no hubo actividad desde el ingreso que permita fijarla.

## Línea de tiempo

### Antes del ingreso (equipo externo)

| Mes | Hito |
|---|---|
| 2025-08 | Base técnica reutilizada del equipo externo (no cuenta como trabajo del proyecto). |
| 2025-09 | Inicio real: conexión con el modelo de IA y primera lectura de órdenes de compra en PDF, con NIT, razón social y número de orden. |
| 2025-10 | Ajustes de lectura: varios códigos de barra, separador decimal, varias cantidades por ítem. Lectura de carnet de identidad, dejada "en progreso". |
| 2026-02 | **Puesta en producción** (versiones 1.0.0 a 1.2.0): despliegue automático, lectura de cantidades de despacho, división del PDF por páginas. |
| 2026-03 | Versiones 1.3.0 a 1.8.0: soporte de Excel y CSV, cambio de modelo, división de PDF grandes en bloques, lectura de todas las páginas e ítems. |

### Desde el ingreso (2026-04-06)

Sin cambios. El servicio se mantiene operativo en la versión 1.8.0.

## Cambios menores después del cierre

Ninguno.

## Pendientes y riesgos

1. **Seguridad (prioridad alta)**: mejoras de seguridad pendientes (detalle en documento interno del área de TI).
2. **Datos personales enviados a un tercero**: las órdenes de compra y los carnets se envían al proveedor de IA para su lectura. Falta definir la política de retención y de consentimiento.
3. **Calidad de lectura sin control automático**: en PDF largos el encabezado se toma solo del primer bloque y no se eliminan ítems repetidos entre bloques.
4. **Conocimiento heredado**: lo escribió el equipo externo, no está documentado en el devkit y su estructura difiere del resto de servicios de Colher, lo que encarece cualquier cambio.
5. **Dependencia de un proveedor externo**: cada lectura tiene un costo con el proveedor de IA, y un cambio de precio, de modelo o una caída del proveedor afecta directamente la carga de pedidos.
6. Funciones incompletas y nombres internos que no reflejan su función real, que confunden a quien lo mantenga.
