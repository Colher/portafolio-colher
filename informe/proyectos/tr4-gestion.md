---
slug: tr4-gestion
nombre: Gestión TR4 (conexión con el ERP)
sistema: integraciones
tipo: proyecto
estado: En uso (mejora continua)
avance: 85
criticidad: Alta
areas: [Ventas, Finanzas, Almacén, Compras, Marketing, Gerencia, TI]
usuarios: "No tiene pantallas propias: lo aprovechan todas las áreas que consultan el Portal y los tableros de reportes, y los responsables que reciben sus reportes por correo."
horas_estimadas: 310
una_frase: "El puente que cada día copia la información del ERP TR4 al Portal y a los reportes, y que registra en TR4 pedidos, clientes, precios y tipo de cambio sin digitación manual."
analizado_hasta: 2026-12-18
---

## Qué es

Es la conexión automática entre el ERP TR4 (el sistema contable y comercial de Colher) y el Portal Colher. No tiene pantallas: trabaja por detrás. Lleva a diario la información de TR4 al Portal y a los tableros de reportes y, en casos controlados, escribe en TR4 lo que se decide desde el Portal (pedidos, clientes nuevos, precios, líneas de producto y tipo de cambio).

Es el proyecto con más recorrido del área: comenzó en septiembre de 2025, está en uso desde febrero de 2026 y sigue recibiendo mejoras. Sin él, el Portal y los reportes se quedan sin datos.

## Quién lo usa y para qué

- **Ventas.** Ve en el Portal ventas, clientes, vendedores, precios y stock al día sin pedir exportaciones de TR4. Los pedidos y los clientes nuevos se registran en TR4 de forma automática, con menos digitación y menos errores.
- **Finanzas y cobranzas.** Dispone de la cartera de cuentas por cobrar día por día, de las cobranzas por vendedor y de la fecha real en que se canceló cada cuenta. El tipo de cambio y la UFV se cargan solos cada día.
- **Almacén.** Los encargados reciben por correo el stock por almacén y por lote con un Excel adjunto, y queda guardada una foto diaria del inventario valorado.
- **Compras.** Las órdenes de compra de TR4 quedan disponibles para consulta y seguimiento.
- **Marketing y precios.** Los cambios de precio y de línea de producto decididos en el Portal se aplican en TR4 dejando el mismo rastro de auditoría que deja el propio ERP.
- **Gerencia.** Cuenta con una sola fuente de datos, actualizada, para todos los tableros y reportes.
- **TI.** Opera y vigila la conexión, y atiende las correcciones cuando TR4 cambia.

No hay una medición de horas ahorradas. El beneficio es cualitativo: tareas que antes eran manuales y repetitivas (exportar, copiar, digitar, armar reportes) hoy se ejecutan solas.

## Qué permite hacer

### Artículos, marcas y proveedores

- Copiar de TR4 al Portal los artículos, sus marcas, su clasificación por línea, sus precios y sus categorías.
- Consultar la lista de artículos con su información de catálogo.
- Registrar proveedores, vincular cada marca con su proveedor y listar los proveedores.
- Cambiar la línea de uno o varios artículos directamente en TR4, dejando registro de auditoría.

### Precios y listas de precio

- Consultar las listas de precio de TR4 y copiar su catálogo al Portal.
- Copiar los precios vigentes (todas las listas, o solo algunas listas o productos).
- Traer el historial de cambios de precio (los del día anterior o el histórico completo).
- Agrupar los cambios de precio que aún no se informaron, para avisarlos juntos.
- Aplicar cambios de precio en TR4: actualiza el precio vigente y guarda el historial.

### Clientes y grupos

- Copiar los clientes de TR4 al Portal, con su grupo y su fecha de registro.
- Copiar los grupos de clientes con su tipo de relación.
- Calcular la fecha de la primera compra de cada cliente.
- Consultar un cliente en el registro de TR4.
- Registrar un cliente nuevo en TR4 e iniciar su incorporación al ERP.
- Agrupar las sucursales de las cadenas en un cliente consolidado, por regional.

### Vendedores y canales

- Copiar los vendedores y los canales de venta.
- Activar automáticamente a los vendedores que vendieron en el último año y desactivar al resto.

### Inventario

- Copiar los almacenes.
- Actualizar el stock por almacén y por lote.
- Guardar una foto diaria del inventario valorado por almacén (de un día o de un mes completo, con opción de corregir fotos anteriores).

### Compras

- Copiar las órdenes de compra de un rango de fechas (por defecto, los últimos 30 días).
- Registrar compras a partir de archivos Excel.

### Ventas

- Copiar las ventas de un rango de fechas, detectando y deshabilitando duplicados sin borrar nada.
- Cargar ventas históricas desde un Excel.
- Marcar como anuladas las ventas que TR4 reporta anuladas.
- Reprocesar todas las ventas de un año.
- Vincular cada devolución con su venta original.
- Consultar las ventas del mes por categoría de vendedor, vendedor y categoría de producto.

### Pedidos

- Registrar un pedido de venta en TR4 (cabecera y detalle, con numeración, descuentos, forma de pago y montos).
- Ejecutar en TR4 el proceso que incorpora el pedido registrado.

### Cobranzas y cartera

- Copiar las cobranzas del mes, acumuladas por vendedor, familia de producto y mes.
- Cargar cobranzas desde un Excel por período y reprocesar las de un mes.
- Copiar los catálogos financieros: planes de pago, libros mayores e inscripción de clientes.
- Copiar la cartera de cuentas por cobrar día por día: calcula los pagos del día y cierra los documentos ya pagados. Se puede repetir sin duplicar datos.
- Corregir la fecha real de cancelación de las cuentas cobradas, revisando los últimos 45 días por los pagos registrados con atraso.

### Tipo de cambio

- Leer cada día el tipo de cambio del dólar y la UFV publicados por el Banco Central de Bolivia y registrarlos en TR4 solo si cambiaron, con un correo que informa el resultado.
- Completar la bitácora histórica del tipo de cambio en TR4.

### Reportes que llegan por correo

- Stock por almacén y por encargado, con Excel adjunto (incluye lotes).
- Ventas por categoría y vendedor (por defecto, del mes anterior), con Excel adjunto.
- Historial de jornadas de los vendedores tomado de la app de preventa, en Excel.

### Fuerza de ventas (app de preventa)

- Extraer el historial diario de jornadas: inicio y cierre del día, clientes asignados, visitados y fuera de ruta, y puntos del recorrido.

### Consultas directas y datos para terceros

- Consultas directas a los reportes de TR4: stock por almacén a una fecha, existencias por lote, inventario valorado, ventas, órdenes de compra y cobranzas por rango de fechas, artículos, clientes, precios vigentes, almacenes y atributos de clientes.
- Entrega de datos a sistemas externos autorizados: catálogo de artículos, clientes, ventas por rango de fechas y órdenes de compra por estado.
- Cargas desde archivos Excel compartidos: datos maestros de almacenes y artículos, clientes, estado de artículos y stock.

### Operación

- Comprobación automática de que el servicio está funcionando.
- Publicación automática de cada mejora, con aviso por correo.
- Herramientas de diagnóstico para revisar datos (ventas de un mes en Excel, artículos con código repetido, cruces contra la base).

## Estado y avance

**Estado: En uso (mejora continua). Avance: 85 %.**

Listo y funcionando en producción desde febrero de 2026, con 16 publicaciones hasta el 11 de diciembre de 2026:

- Copia completa de los datos maestros: almacenes, clientes, grupos, vendedores, canales, marcas, artículos, categorías, precios y listas de precio.
- Inventario: stock, lotes y foto diaria valorada.
- Compras, ventas (con anulaciones, devoluciones y duplicados) y cobranzas.
- Cartera de cuentas por cobrar con pagos diarios y fechas de cancelación.
- Tipo de cambio diario.
- Escritura controlada en TR4: pedidos, precios, líneas de artículo y alta de clientes.
- Reportes por correo y publicación automática.

Lo que falta (alrededor del 15 %):

- Terminar la recepción de órdenes de compra enviadas por terceros, que hoy responde pero no guarda.
- Confirmar el proceso definitivo de incorporación de clientes en TR4.
- Volver configurables algunos datos del registro de pedidos que hoy son fijos.
- Enviar el reporte de almacenes a cada encargado por separado.
- Completar el canal de venta en las ventas copiadas.
- Agregar pruebas automáticas y retirar las herramientas de diagnóstico.

El proyecto sigue activo (último cambio importante: 11 de diciembre de 2026), por eso no tiene fecha de fin.

## Línea de tiempo

### Antes del ingreso (equipo externo, sep 2025 – inicios de abr 2026)

| Mes | Hitos |
|---|---|
| 2025-09 | Inicio del trabajo (10 de septiembre). Copia de artículos, marcas y stock; compras y cargas desde Excel. |
| 2025-10 | Registro y validación de compras; validación de productos y marcas en el Excel de ventas; migración de datos maestros. |
| 2025-11 | Registro de pedidos en TR4; lectura de los reportes de TR4; copia de ventas, precios, clientes y artículos (el mes más intenso). |
| 2025-12 | Copia de cobranzas, canales, clientes y marcas. |
| 2026-01 | Gestión de productos y categorías; ajustes de pedidos. |
| 2026-02 | Publicación automática y **primera puesta en producción (18 de febrero)**; forma de pago en pedidos. |
| 2026-03 | Ventas desde Excel, estado de pedidos, registro de proveedores. |
| 2026-04 (día 1) | Cobranzas desde Excel. |

### Desde el ingreso (2026-04-06)

| Mes | Hitos |
|---|---|
| 2026-04 | Primer cambio tras el ingreso (9 de abril). Historial de jornadas de la app de preventa; ventas separadas en cabecera y detalle; reporte de almacenes por correo; copia de vendedores. |
| 2026-05 | Reporte de cobranza; stock por lotes y correo con Excel de lotes. |
| 2026-06 | Ventas por categoría y vendedor con correo y Excel; foto diaria del inventario valorado; copia de stock más rápida; catálogos financieros. |
| 2026-07 | Precios con auditoría; tipo de cambio y UFV diarios; ventas anuladas; listas de precio e historial; cuentas por cobrar. |
| 2026-08 | Rediseño de cobranzas (vendedor, familia y mes); bitácora del tipo de cambio. |
| 2026-09 | Clasificación de artículos según las líneas de TR4. |
| 2026-10 | Alta de clientes en TR4; cambio de línea de artículos con auditoría; publicación estandarizada con aviso por correo. |
| 2026-11 | Cliente consolidado (sucursales de cadenas agrupadas); documentación de cobranzas. |
| 2026-12 | Depuración de ventas duplicadas; grupos de clientes desde TR4; corrección de fechas de cancelación de cartera; lecturas más rápidas (11 de diciembre). |

## Horas estimadas

**310 horas.**

- Base registrada: 249,6 horas reconstruidas del historial, en 88 días con actividad (129,6 h antes del ingreso y 120 h desde el ingreso, en 45 días).
- La base es coherente con el tamaño funcional (cerca de 80 funciones en 13 grupos de negocio, con escritura controlada en el ERP), así que la estimación se queda cerca de ella. Las líneas de código no se usan como medida: están infladas por un modelo de datos generado automáticamente.
- Ajuste: +25 % por lo que el historial no registra: análisis de la estructura interna de TR4, pruebas contra datos reales, puestas en producción y coordinación con los usuarios de Ventas, Finanzas y Almacén.
- Reparto aproximado: 160 h antes del ingreso (equipo externo) y 150 h desde el ingreso.

## Pendientes

1. Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
2. Terminar la recepción de órdenes de compra de terceros.
3. Confirmar el proceso definitivo de incorporación de clientes en TR4.
4. Hacer configurables los datos fijos del registro de pedidos.
5. Enviar el reporte de almacenes a cada encargado por separado.
6. Completar el canal de venta en las ventas copiadas.
7. Agregar pruebas automáticas y retirar las herramientas de diagnóstico.
8. Documentar y dejar bajo control del área la programación diaria de las copias, que hoy depende de un programador de tareas externo.
9. Continuidad: es un servicio crítico mantenido por una sola persona.
