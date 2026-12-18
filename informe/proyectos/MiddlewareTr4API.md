---
repo: MiddlewareTr4API
nombre: "Puente de datos TR4 - Portal Colher"
categoria: Integración
tipo_medicion: medible
estado: En producción (mejora continua)
avance: 85
criticidad: Alta
fecha_creacion_repo: 2025-09-11
fecha_inicio: 2025-09-10
fecha_inicio_ingreso: 2026-04-09
fecha_fin: null
ultimo_commit: 2026-12-11
commits_significativos: 66
commits_menores: 27
endpoints: 81
pantallas: null
integra_con: [ERP TR4, Portal Colher, Banco Central de Bolivia, DualBiz (preventa), Microsoft 365 (correo), Power Automate / SharePoint, Inicio de sesión central]
una_frase: "El puente que copia cada día la información del sistema contable y comercial TR4 al Portal Colher y a los reportes, y que registra en TR4 pedidos, clientes, precios y tipo de cambio sin digitación manual."
analizado_hasta_sha: f170347
analizado_el: 2026-12-18
---

## Qué es

Es el servicio que conecta el ERP TR4 (el sistema contable y comercial de Colher) con el Portal Colher y con los reportes de BI. No tiene pantallas: trabaja por detrás, llevando la información de TR4 a la base de datos del portal y, en casos controlados, escribiendo en TR4 lo que se decide desde el portal.

Es el proyecto con más recorrido de la organización: está en producción desde febrero de 2026 y lleva 16 versiones publicadas.

## Para qué le sirve a la empresa

- **Una sola fuente de datos al día.** Ventas, cobranzas, inventario, compras, clientes y precios llegan al portal y a los tableros sin que nadie exporte ni copie archivos de TR4. Sin este puente, el portal y los reportes de BI se quedan sin datos.
- **Menos digitación y menos errores en TR4.** Los pedidos, el alta de clientes, los cambios de precio, los cambios de línea de producto y el tipo de cambio diario se registran en TR4 de forma automática y dejando el mismo rastro de auditoría que deja TR4.
- **Información que llega sola.** Los responsables reciben por correo, con Excel adjunto, el stock por almacén y por lote, las ventas del mes por categoría y vendedor y el resultado del tipo de cambio del día.
- **Seguimiento de cartera y de la fuerza de ventas.** Permite ver qué se debe, qué se cobró cada día y cuándo se canceló cada cuenta, y trae el historial de jornadas de los vendedores desde DualBiz.

No hay una medición de horas ahorradas. El beneficio se describe de forma cualitativa: tareas que antes eran manuales y repetitivas (exportar, copiar, digitar, armar reportes) hoy se ejecutan solas.

## Funcionalidades

El servicio tiene 81 funciones agrupadas en 13 módulos de negocio.

### Catálogo de artículos y proveedores

- Consultar la lista de artículos del portal con su información de catálogo.
- Copiar de TR4 al portal los artículos y su clasificación por línea.
- Copiar de TR4 al portal las marcas.
- Copiar los precios y categorías de los artículos.
- Registrar proveedores, vincular marcas con sus proveedores y listar los proveedores.
- **Cambiar la línea de uno o varios artículos directamente en TR4**, dejando el registro en la bitácora de auditoría de TR4, igual que si se hiciera desde su pantalla.

### Precios y listas de precio

- Consultar las listas de precio de TR4.
- Copiar al portal el catálogo de listas de precio.
- Copiar al portal los precios vigentes (todas las listas, o solo algunas listas o productos).
- Traer el historial de cambios de precio de TR4 (por defecto los de ayer, o el histórico completo).
- Agrupar los cambios de precio que aún no se informaron, para notificarlos juntos.
- **Aplicar cambios de precio en TR4**: actualiza el precio vigente y guarda el historial.

### Clientes y grupos

- Copiar los clientes de TR4 al portal (incluye sus grupos y la fecha de primera compra).
- Copiar los grupos de clientes con su tipo de relación.
- Calcular la fecha de la primera compra de cada cliente.
- Consultar un cliente en el registro de clientes de TR4.
- **Registrar un cliente nuevo en TR4** e iniciar su importación al sistema.

### Vendedores y canales

- Copiar los vendedores y los canales de venta de TR4 al portal.
- Activar automáticamente los vendedores que vendieron en el último año y desactivar al resto.

### Inventario

- Copiar los almacenes de TR4 al portal.
- Actualizar el stock por almacén y por lote al momento.
- Guardar una foto diaria del inventario valorado por almacén (de un día o de un mes completo, con opción de corregir fotos anteriores).

### Compras

- Copiar las órdenes de compra de un rango de fechas (por defecto los últimos 30 días).

### Ventas

- Copiar las ventas de un rango de fechas, con opción de detectar y deshabilitar duplicados.
- Cargar ventas históricas desde un Excel.
- Marcar como anuladas las ventas que TR4 reporta anuladas.
- Reprocesar todas las ventas de un año.
- Vincular cada devolución con su venta original.
- Consultar las ventas del mes agrupadas por categoría de vendedor, vendedor y categoría de producto.

### Pedidos

- **Registrar un pedido de venta en TR4** (cabecera y detalle, con numeración, descuentos y montos).
- Ejecutar en TR4 el proceso que importa el pedido registrado.

### Cobranzas y cartera (finanzas)

- Copiar las cobranzas del mes (acumulado por vendedor, familia y mes).
- Cargar cobranzas desde un Excel por período.
- Reprocesar las cobranzas de un mes.
- Copiar los catálogos financieros: planes de pago, libros mayores e inscripción de clientes en libros mayores (3 funciones).
- Copiar la cartera de cuentas por cobrar día por día: calcula los pagos del día y cierra los documentos ya pagados. Se puede repetir sin duplicar datos.
- Corregir la fecha real de cancelación de las cuentas cobradas, revisando los últimos 45 días.

### Tipo de cambio

- Leer cada día el tipo de cambio del dólar y la UFV publicados por el Banco Central de Bolivia y registrarlos en TR4 solo si cambiaron; envía un correo con el resultado.
- Completar la bitácora histórica del tipo de cambio en TR4.

### Reportes por correo

- Enviar el reporte de stock por almacén y encargado, con Excel adjunto.
- Consultar los datos de stock que usa ese reporte.
- Enviar el reporte de ventas por categoría y vendedor (por defecto del mes anterior), con Excel adjunto.

### DualBiz (fuerza de ventas)

- Iniciar sesión en el portal de DualBiz.
- Extraer el historial diario de jornadas de los vendedores: inicio y cierre del día, clientes asignados, visitados y fuera de ruta, y puntos de recorrido (2 variantes: con una sesión ya abierta o iniciando sesión en la misma llamada).
- Generar un Excel con ese historial y enviarlo por correo.

### Consultas directas a TR4 y datos para terceros

- **Consultas directas a los reportes de TR4 (11):** stock por almacén a una fecha, existencias por lote, inventario valorado por almacén, ventas por rango, órdenes de compra por rango, cobranzas por rango, artículos, clientes, precios vigentes, almacenes y tipos de atributo de clientes.
- **Acceso para sistemas externos autorizados (5):** catálogo de artículos, clientes, ventas por rango de fechas (por páginas), órdenes de compra por estado y recepción de órdenes de compra (esta última todavía no guarda lo que recibe).
- **Cargas desde Power Automate / SharePoint (6, origen 2025):** data maestra de almacenes y artículos desde Excel, clientes desde Excel, resincronización de artículos, actualización de estado de artículos, actualización de stock desde Excel y registro de compras.

### Funciones de soporte

- Inicio de sesión y renovación de sesión (2), heredadas de la plantilla.
- Chequeo de que el servicio está vivo, usado por el monitoreo y por el despliegue automático.
- Herramientas de diagnóstico (4): prueba de vida, Excel de ventas de un mes, detección de artículos con código repetido y cruce de una columna de Excel contra la base.

## Con qué sistemas se conecta

- **ERP TR4**: lee maestros y transacciones; escribe pedidos, clientes, precios, líneas de artículo y tipo de cambio.
- **Base de datos PortalColher**: destino de toda la información; la usan el portal web, los reportes de BI y los demás servicios.
- **Banco Central de Bolivia**: lectura del tipo de cambio y la UFV publicados.
- **DualBiz**: extracción del historial de jornadas de vendedores.
- **Microsoft 365**: envío de los correos con reportes.
- **Power Automate / SharePoint**: carga de archivos Excel de data maestra, clientes, stock y compras.
- **Servicio central de acceso del portal**: inicio de sesión.
- **Tareas programadas externas**: un orquestador llama cada día a las sincronizaciones y a los reportes.

## Estado y avance

**Estado: En producción (mejora continua). Avance: 85 %.**

Qué está listo y funcionando en producción (16 versiones, de la v1.0.0 del 18 de febrero de 2026 a la v1.12.0 del 11 de diciembre de 2026):

- Sincronización completa de maestros: almacenes, clientes, grupos, vendedores, canales, marcas, artículos, categorías, precios y listas de precio.
- Inventario: stock, lotes y foto diaria valorada.
- Compras, ventas (con anulaciones, devoluciones y duplicados) y cobranzas.
- Cartera de cuentas por cobrar con pagos diarios y fechas de cancelación, y catálogos financieros.
- Tipo de cambio diario.
- Escritura controlada en TR4: pedidos, precios, líneas de artículo y alta de clientes.
- Reportes por correo y extracción de DualBiz.
- Despliegue automático por versiones.

Qué falta para darlo por cerrado (alrededor del 15 %):

- Terminar la recepción de órdenes de compra de terceros, que hoy no guarda nada.
- Confirmar con TR4 el proceso definitivo de importación de clientes.
- Reemplazar valores fijos en el registro de pedidos por datos configurables.
- Enviar el reporte de almacenes a cada encargado por separado.
- Completar el canal de venta en las ventas sincronizadas.
- Agregar pruebas automáticas y retirar las herramientas de diagnóstico.

El proyecto sigue activo (66 cambios significativos desde el ingreso), por eso no tiene fecha de fin.

## Línea de tiempo

### Antes del ingreso (equipo externo, sep 2025 - 1 abr 2026)

| Mes | Hitos |
|---|---|
| 2025-09 | Inicio real del trabajo (10 de septiembre). Sincronización de artículos, marcas y stock; compras y conexión con SharePoint. |
| 2025-10 | Registro y validación de compras; validación de productos y marcas en el Excel de ventas; migración de data maestra. |
| 2025-11 | Registro de pedidos en TR4; lectura de los reportes de TR4; sincronización de ventas, precios, clientes y artículos (mes más intenso). |
| 2025-12 | Sincronización de cobranzas, canales, clientes y marcas. |
| 2026-01 | Gestión de productos y categorías; ajustes de pedidos. |
| 2026-02 | Despliegue automático y **primera versión en producción (v1.0.0, 18 de febrero)**; forma de pago en pedidos. |
| 2026-03 | Ventas desde Excel, estado de pedidos, registro de proveedores; versiones v1.2.0 a v1.8.0. |
| 2026-04 (día 1) | Cobranzas por Excel (v1.9.0). |

### Desde el ingreso (Encargado de Sistemas & BI, desde 2026-04-06)

| Mes | Hitos |
|---|---|
| 2026-04 | Primer cambio propio tras el ingreso (9 de abril). Extracción de DualBiz; registro de ventas separado en cabecera y detalle; reporte de almacenes por correo; sincronización de vendedores. |
| 2026-05 | Reporte de cobranza; stock por lotes y correo con Excel de lotes. |
| 2026-06 | Ventas por categoría y vendedor con correo y Excel; foto diaria del inventario valorado; sincronización de stock más rápida; catálogos financieros; documentación de TR4. |
| 2026-07 | Precios con auditoría; tipo de cambio y UFV diarios; ventas anuladas; gestión de listas de precio e historial; cuentas por cobrar. |
| 2026-08 | Rediseño de cobranzas (vendedor, familia y mes); bitácora del tipo de cambio. |
| 2026-09 | Clasificación de artículos según las líneas de TR4. |
| 2026-10 | Alta de clientes en TR4; cambio de línea de artículos con auditoría; compromisos de cobranza; despliegue estandarizado con aviso por correo; v1.10.0. |
| 2026-11 | Cliente consolidado; documentación de cobranzas; v1.10.1. |
| 2026-12 | Depuración de ventas duplicadas (v1.11.0); grupos de clientes desde TR4; corrección de fechas de cancelación de cartera; lecturas más rápidas (v1.12.0, 11 de diciembre). |

## Cambios menores después del cierre

Ninguno. El proyecto está activo y no tiene fecha de cierre. Los 27 cambios menores registrados desde el ingreso (documentación, ajustes de despliegue y correcciones pequeñas) forman parte del trabajo en curso.

## Pendientes y riesgos

1. **Seguridad (tarea prioritaria).** Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
2. La recepción de órdenes de compra de terceros está sin terminar: responde, pero no guarda.
3. El proceso de importación de clientes a TR4 usa un nombre provisional que falta confirmar.
4. El registro de pedidos tiene un dato contable fijo que debería ser configurable.
5. Conviene reforzar la trazabilidad de quién solicita cada cambio de precio o de línea que se registra en TR4.
6. El reporte de almacenes aún no se envía a cada encargado por separado.
7. El canal de venta no se completa en las ventas sincronizadas.
8. No hay pruebas automáticas y las herramientas de diagnóstico están pendientes de retiro.
9. La programación diaria depende de un orquestador externo que no está versionado en este proyecto.
10. Quedan funciones antiguas desactivadas en el código y documentación duplicada que conviene ordenar.
11. **Continuidad:** es un servicio crítico mantenido por una sola persona.
