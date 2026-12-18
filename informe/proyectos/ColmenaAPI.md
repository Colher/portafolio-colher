---
repo: ColmenaAPI
nombre: "COLMENA - Fuerza de ventas en campo (servidor)"
categoria: Producto
tipo_medicion: medible
estado: En desarrollo
avance: 65
criticidad: Alta
fecha_creacion_repo: 2026-09-02
fecha_inicio: 2026-09-12
fecha_inicio_ingreso: 2026-09-12
fecha_fin: null
ultimo_commit: 2026-11-20
commits_significativos: 28
commits_menores: 6
endpoints: 46
pantallas: null
integra_con: [ERP TR4, Inicio de sesión central, Almacén de archivos, COLMENA Móvil, Portal Colher, Notificaciones al celular (previsto)]
una_frase: "El servidor de COLMENA, la aplicación propia con la que los vendedores en la calle registran clientes, visitas y pedidos, y que reemplazará a DualPoint."
analizado_hasta_sha: 0d091aa
analizado_el: 2026-12-18
---

## Qué es

COLMENA es la aplicación propia de Colher para la fuerza de ventas en campo, pensada para reemplazar a DualPoint. Este proyecto es su "servidor": la parte central que entrega a cada celular los datos que el vendedor necesita (clientes, rutas, productos, precios, stock, deudas) y que recibe lo que el vendedor hace en la calle (clientes nuevos, visitas, pedidos y recorrido).

No tiene pantallas propias. La usan la app móvil (ColmenaAPP) y, para tareas de administración, el Portal Colher.

## Para qué le sirve a la empresa

- **Independencia de un proveedor externo.** Colher pasa a tener una herramienta de ventas propia, adaptada a su forma de trabajar y conectada directamente a su ERP (TR4), en lugar de depender de DualPoint.
- **Venta sin señal.** El vendedor descarga sus datos al iniciar el día y puede trabajar sin internet; al final envía todo de una vez. El servidor está diseñado para que un envío repetido no duplique información y para que un registro con error no bloquee a los demás.
- **Control de la jornada y del recorrido.** Cada vendedor debe iniciar y cerrar su día, y el sistema guarda su trayecto por GPS. Esto habilita supervisar asistencia y cobertura de rutas con datos, no con reportes manuales.
- **Menos clientes duplicados y menos errores de carga.** Antes de registrar un cliente nuevo se compara contra los clientes existentes en COLMENA y en el ERP. Los clientes nuevos pasan por un flujo de aprobación antes de llegar al ERP.
- **Decisiones de crédito en la calle.** El vendedor puede consultar en el momento el límite, el saldo y los documentos vencidos de un cliente antes de tomarle un pedido.
- **Cada quien ve solo lo suyo.** Los datos se filtran por vendedor, equipo, rutas y almacenes asignados.

No hay todavía mediciones de horas ahorradas ni de errores evitados: la segunda fase aún no está en uso por los vendedores, por lo que los beneficios son los esperados por diseño, no resultados medidos.

## Funcionalidades

En total son 46 funciones de servidor más un canal de avisos en tiempo real. Se indica cuáles están **en producción** (Fase 1, 21 funciones) y cuáles están **construidas pero aún no publicadas** (Fase 2, 25 funciones).

### Ingreso y sesión

- **Iniciar sesión** con el usuario y la clave corporativos; devuelve el rol, la versión vigente de la app, los vendedores asociados y si la persona es jefe. *(En producción)*
- **Renovar la sesión** sin volver a escribir la clave. *(En producción)*
- **Chequeo de salud del servicio**, usado automáticamente después de cada publicación para confirmar que quedó funcionando. *(En producción)*

### Jornada laboral del vendedor

- **Iniciar y cerrar el día** en línea, guardando la ubicación; avisa si quedaron días anteriores sin cerrar. Es requisito para poder descargar o enviar datos. *(Construido, sin publicar)*
- **Marcaciones del mes**: días trabajados, hora de inicio, hora de cierre y horas, propias o de alguien del equipo para quien supervisa. *(Construido, sin publicar)*
- **Marcación de jornada (versión anterior)**, mantenida por compatibilidad mientras se migra a la nueva. *(En producción)*

### Descarga de datos al celular (sincronización)

El servidor decide qué descarga cada tipo de usuario y en qué orden.

- **Lista de pasos de sincronización** según el tipo de usuario, junto con el estado de la jornada de hoy. *(Construido, sin publicar)*
- **Versión de la app**: compara la instalada con la vigente para avisar si hay que actualizar. *(Construido, sin publicar)*
- **Tipo de cambio del día** tomado del ERP; es obligatorio para continuar. *(En producción)*
- **Perfil del usuario**: tipo, vendedor, supervisor o jefe, equipo, dispositivo y alcance de datos. *(Construido, sin publicar)*
- **Permisos**: qué módulos, pantallas y acciones puede usar cada persona. *(Construido, sin publicar)*
- **Catálogos de apoyo**: motivos de no visita, tipos de acción, estados de cliente, tipos de documento, métodos de pago, ciudades y canales. *(Construido, sin publicar)*
- **Rutas** del vendedor (y de su equipo, si tiene permiso) con días de visita y de entrega. *(Construido, sin publicar)*
- **Clientes** de sus rutas y los que él mismo registró, con fotos, estado de aprobación y si se pueden editar. *(En producción; alcance ampliado en la Fase 2)*
- **Padrón general de clientes** en versión liviana, para detectar duplicados aun sin internet. *(Construido, sin publicar)*
- **Catálogo de productos** con medidas, precios y stock total y por almacén permitido. *(En producción; reglas ajustadas en la Fase 2)*
- **Listas de precio** activas con precios vigentes. *(Construido, sin publicar)*
- **Stock y lotes** por almacén permitido. *(Construido, sin publicar)*
- **Condiciones de crédito** de cada cliente (línea de crédito y plan de pago). *(En producción; alcance ampliado en la Fase 2)*
- **Cuentas por cobrar**: documentos pendientes, cancelados o anulados de los clientes del vendedor. *(Construido, sin publicar)*
- **Cobranzas** realizadas sobre esa cartera (por defecto, mes en curso). *(Construido, sin publicar)*
- **Ventas** del vendedor o de su equipo (por defecto, mes en curso). *(Construido, sin publicar)*
- **Facturas con detalle** (por defecto, últimos 30 días). *(Construido, sin publicar)*
- **Recorrido ya enviado del día**, para continuar el registro sin perder el orden. *(Construido, sin publicar)*
- **Registros que fallaron al enviarse**, con el motivo, para corregir y reintentar. *(En producción)*

### Envío de lo trabajado en la calle

Todos los envíos van por lote y devuelven, registro por registro, qué se guardó y qué falló y por qué.

- **Clientes**: altas, ediciones y bajas; el servidor asigna el estado y controla duplicados contra COLMENA y el ERP. *(Construido, sin publicar)*
- **Visitas** del día, con o sin venta; si no hubo venta se exige el motivo. *(Construido, sin publicar)*
- **Pedidos de preventa** con detalle y fechas de entrega: recalcula totales, valida precios y descuentos contra la lista vigente y avisa si falta stock. Solo para clientes ya creados en el ERP. *(Construido, sin publicar)*
- **Recorrido GPS** del vendedor (hasta 1.000 puntos por envío). *(Construido, sin publicar)*

### Clientes registrados en campo

- **Listado completo de clientes** de COLMENA con sus fotos, para la administración web. *(En producción)*
- **Clientes pendientes de aprobación**. *(En producción)*
- **Catálogo de estados de aprobación** (faltan datos, pendiente, aprobado, rechazado, migrado al ERP). *(En producción)*
- **Listado liviano de clientes** para el celular. *(En producción)*
- **Alta de cliente desde el campo**, protegida contra envíos repetidos. *(En producción)*
- **Edición de un cliente** registrado en campo, solo mientras su estado lo permite. *(En producción)*
- **Foto del cliente**: se guarda en el servicio de archivos de la empresa y se vuelve a evaluar si el registro ya está completo. *(En producción; mejorado en la Fase 2)*
- **Alta directa sin aprobación**, solo para vendedores autorizados y solo con conexión; el cliente nace aprobado y queda en cola para pasar al ERP. *(Construido, sin publicar)*
- **Cartera del cliente en línea**: límite, saldo, disponible, documentos pendientes con días de mora y plan de pago. *(Construido, sin publicar)*

### Dispositivos

- **Alta de un celular para un usuario** desde la web, con permiso de administración. *(Construido, sin publicar)*
- **Vinculación del celular** con el usuario en cada inicio de sesión; sin un dispositivo activo no se puede descargar ni enviar. *(Construido, sin publicar)*

### Administración de accesos (web)

- **Ver los almacenes y categorías** a los que tiene acceso un usuario. *(En producción)*
- **Dar y quitar acceso a un almacén** (2 funciones). *(En producción)*
- **Dar y quitar acceso a una categoría de productos** (2 funciones). *(En producción)*

### Avisos en tiempo real

- **Canal de notificaciones** hacia el celular y la web, con prueba de conexión y marca de "leído". Están definidos los avisos de cambio de estado de cliente, cambio de estado de pedido, orden de sincronizar, nueva versión y mensaje libre. La base está montada, pero **ningún proceso envía avisos todavía**. *(Construido, sin publicar)*

## Con qué sistemas se conecta

| Sistema | Para qué |
|---|---|
| ERP TR4 | Lee tipo de cambio, clientes, vendedores, ventas, cuentas por cobrar, cobranzas, productos, lotes y listas de precio (solo lectura) |
| API de Accesos | Inicio de sesión, permisos y perfil de vendedor, compartidos con el resto de los sistemas de Colher |
| GalleryAPI | Guarda las fotos de los clientes |
| ColmenaAPP | La app móvil que usan los vendedores |
| Portal Colher | Administración web de dispositivos y accesos |
| Proceso de traspaso al ERP | Crea en TR4 los clientes aprobados y los pedidos; es un proceso aparte, aún no conectado |
| Servicio de notificaciones al celular | Notificaciones con la app cerrada; previsto, aún no implementado |

No tiene tareas programadas automáticas.

## Estado y avance

**Estado: En desarrollo. Avance estimado: 65 %.**

La primera fase está publicada y funcionando; la segunda, que es la que permite operar la app completa, está programada pero sin publicar.

| Bloque | Peso | Situación | Aporta |
|---|---|---|---|
| Fase 1: ingreso, clientes, sincronización básica, productos, crédito, tipo de cambio, accesos y publicación automática | 30 % | Terminada y en producción (versión 1.0.1, 27-oct-2026) | 30 % |
| Fase 2 móvil: jornada, descargas nuevas, envíos por lote, dispositivos, cartera en línea, alta directa | 35 % | Programada; falta preparar la base de datos, publicarla y probarla de punta a punta | 25 % |
| Avisos en tiempo real | 10 % | Solo la base | 3 % |
| Funciones web (aprobar clientes, administrar rutas y otros accesos) | 15 % | Solo dispositivos y almacenes/categorías | 5 % |
| Estabilización (datos maestros, pruebas, seguridad) | 10 % | Pendiente | 2 % |
| **Total** | 100 % | | **65 %** |

En términos simples: lo que falta no es tanto programar como **poner en marcha** lo ya programado (base de datos, datos maestros, publicación y prueba con un vendedor y un celular reales), más las pantallas web de aprobación de clientes y rutas, y los avisos.

Sin cambios desde el 2026-11-20 (28 días). Por la regla de fechas el proyecto sigue en curso: no tiene fecha de fin.

## Línea de tiempo

### Antes del ingreso (equipo externo)

Sin actividad. El repositorio se creó el 2026-09-02 a partir de la plantilla base de Colher; los 31 cambios heredados de esa plantilla (dic-2024 a may-2026) no son trabajo de este proyecto.

### Desde el ingreso (2026-04-06)

- **Septiembre 2026** (6 cambios). Inicio real el 12-sep: diseño de la base de datos de COLMENA y especificación funcional. Ampliación del modelo con cartera, crédito, rutas y zonas. Organización de la documentación.
- **Octubre 2026** (17 cambios). Modelo de pedidos, visitas, jornadas y recorridos; conexión con el servicio de fotos; módulo de clientes para web y celular. Servicio de sincronización, tipo de cambio del ERP, perfil de vendedor en el ingreso, catálogo de productos, condiciones de crédito y administración de accesos por usuario. El 27-oct se incorporó la publicación automática y se pusieron en producción las versiones 1.0.0 y 1.0.1.
- **Noviembre 2026** (11 cambios, sin publicar). El 10-nov: fotos de cliente, permisos, recorrido, envío de ubicaciones y alta y vinculación de dispositivos. El 20-nov: Fase 2 móvil completa (alcance de datos por usuario, 14 descargas nuevas, envíos por lote de clientes, visitas y pedidos, alta directa, cartera en línea, marcaciones del mes, canal de avisos) y documento de pendientes.
- **Diciembre 2026.** Sin cambios al corte (18-dic).

## Cambios menores después del cierre

Ninguno. El proyecto no tiene cierre: sigue en curso.

## Pendientes y riesgos

**Para poner en marcha la Fase 2**

- Publicar la Fase 2: hay 11 cambios terminados que no están en producción.
- Ejecutar los cambios de base de datos en los ambientes de prueba y de producción.
- Cargar datos maestros que hoy están vacíos y sin los cuales el flujo se detiene: estados de aprobación, tipos de acción del recorrido, motivos de no visita, permisos nuevos y asignación de rutas a vendedores.
- Coordinar la publicación con el equipo móvil: la Fase 2 cambia reglas que afectan a la app (todas las descargas exigen día iniciado, cambia qué clientes y qué stock ve cada vendedor).
- Probar el flujo completo con un usuario y un celular reales. No se ha hecho.

**Funcionalidad que falta**

- Pantallas web para aprobar o rechazar clientes y para administrar rutas y otros accesos por usuario.
- Avisos en tiempo real: falta guardar las notificaciones y que algún proceso las envíe; las notificaciones con la app cerrada quedan para una fase posterior.
- Conectar el proceso que crea clientes y pedidos en el ERP TR4. Mientras no esté conectado, lo registrado en campo no llega solo al ERP.
- Varias soluciones provisorias a la espera de definiciones finales (por ejemplo, la lista de pasos de sincronización y el tipo de usuario "distribuidor", que hoy no se distingue).
- Decisiones de negocio abiertas: de dónde sale la ruta en el ERP, si se permite iniciar el día sin señal y qué datos descarga un distribuidor.

**Riesgos**

- **Sin pruebas automáticas.** Cualquier cambio se valida a mano.
- **Seguridad.** Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
- **Dependencia de una sola persona** en el servidor, y de un colaborador distinto en la app.
