---
slug: portal-datos-maestros
nombre: "Datos maestros: clientes, precios, stock, almacenes y cobranza"
sistema: portal
tipo: proyecto
estado: En uso
avance: 90
criticidad: Media
areas: [Ventas, Almacén, Finanzas, TI]
usuarios: "Personal administrativo de Ventas, Almacén y Finanzas que mantiene al día clientes, precios, stock y almacenes; TI como apoyo."
horas_estimadas: 115
una_frase: "Las pantallas del Portal donde se mantienen los datos de base del negocio (clientes, precios, stock y almacenes), con carga en bloque desde Excel en lugar de registrar uno por uno."
analizado_hasta: 2026-12-18
---

## Qué es

Es el conjunto de pantallas del Portal Colher que mantiene la información de base sobre la que trabajan los demás módulos: quiénes son los clientes, qué precios rigen, cuánto stock hay y en qué almacenes. Su característica principal es la carga masiva: se prepara un archivo Excel y el sistema registra todo de una vez, validando los datos.

Fue lo primero que se construyó en el Portal, junto con el registro de pedidos, porque sin estos datos no se puede cruzar una orden de compra con el catálogo, el precio y el stock.

## Quién lo usa y para qué

- **Administración de Ventas:** da de alta y corrige clientes, sus direcciones, canal de venta y correos de contacto. Beneficio: los pedidos, las ventas y la cartera se apoyan en un padrón de clientes ordenado.
- **Almacén:** mantiene la lista de almacenes y el stock mínimo, y recibe el reporte de stock por almacén y lote. Beneficio: reporte periódico sin armarlo a mano.
- **Responsables de precios (Ventas y Finanzas):** cargan listas de precios en bloque.
- **Finanzas y Cobranzas:** consultan la lista de cobranza.
- **TI:** usa estas cargas para corregir datos en volumen y mantiene la conexión con el ERP.

No hay mediciones de horas ahorradas; el beneficio es cualitativo: una carga en bloque validada reemplaza el registro manual uno por uno.

## Qué permite hacer

### Clientes

- Ver el listado de clientes y el detalle de cada uno.
- Crear clientes, uno o muchos a la vez desde Excel.
- Modificar los datos de un cliente y sus direcciones de entrega.
- Habilitar o deshabilitar un cliente.
- Asignar el canal de venta.
- Registrar los correos de contacto del cliente para notificaciones.
- Enviar a los clientes la política de devoluciones.
- Ver si un cliente compra a crédito y la fecha de su primera compra.

### Precios

- Ver el listado de precios y el detalle de cada uno.
- Crear o importar precios, uno o en bloque desde Excel, con una plantilla de ejemplo.
- Modificar un precio.

### Stock

- Ver el listado de stock y el detalle por producto.
- Crear o importar stock en bloque desde Excel, con la opción de poner en cero lo que el archivo no informa.
- Modificar el stock y definir el stock mínimo por almacén.
- Consultar el stock de una lista de productos, de un producto en todos los almacenes o de todos los productos de un almacén.

### Almacenes

- Ver el listado general y por departamento, y el detalle de cada almacén.
- Crear almacenes, uno o en bloque desde Excel.
- Modificar un almacén y habilitarlo o deshabilitarlo.
- Mantener los catálogos de ciudades y departamentos.
- Reporte de stock por almacén y lote en Excel: se envía de forma automática por correo a la lista de destinatarios o se descarga al momento.

### Órdenes de compra

- Ver el listado de órdenes de compra registradas.

### Cobranza

- Ver la lista de cobranza. La carga de cobranza desde Excel se trasladó en septiembre de 2026 al módulo de Comisiones, que es donde se usa.

## Estado y avance

**Estado: En uso. Avance: 90 %.**

Las pantallas están completas y en uso desde antes del ingreso. Desde entonces solo recibe ajustes puntuales: el reporte de stock por almacén y lote, direcciones de clientes, la marca de cliente a crédito y adaptaciones cuando otros módulos cambian la información de base. El último cambio importante, del 14 de diciembre de 2026, fue una adaptación de ese tipo.

Falta: enviar el reporte de stock de forma individual a cada encargado de almacén, revisar si las pantallas antiguas de precios y de cobranza siguen siendo necesarias ahora que el Catálogo y Comisiones cubren esas funciones, y pruebas automáticas de las cargas.

## Línea de tiempo

### Antes del ingreso (equipo externo), sep 2025 a abr 2026

- **Sep 2025:** primer listado de clientes.
- **Oct 2025:** el mes de mayor trabajo. Cargas masivas de clientes, precios, stock y almacenes; alta, edición y activación de clientes y almacenes.
- **Nov y dic 2025:** ajustes de las cargas y de las pantallas.
- **Ene a mar 2026:** permisos por persona en todas las pantallas; inventario por tipo de almacén.
- **Abr 2026 (día 1):** carga de cobranza desde Excel.

### Desde el ingreso, abr a dic 2026

- **Abr 2026:** reporte de stock de almacenes por correo; direcciones de clientes y envío de la política de devoluciones.
- **Jun y jul 2026:** ajustes de las cargas masivas.
- **Ago 2026:** reporte de stock por almacén y lote; el sistema acepta también el archivo de notas de crédito exportado del ERP.
- **Sep 2026:** hoja por lote en el reporte de stock y corrección del agrupado por almacén; la carga de cobranza pasa al módulo de Comisiones.
- **Oct 2026:** consulta del stock de todos los productos de un almacén; se retira el módulo antiguo de precios promocionales.
- **Nov 2026:** el padrón de clientes indica quién compra a crédito y la fecha de primera compra; se dejan de excluir clientes sin número de documento.
- **Dic 2026:** adaptaciones de la información de base para nuevos módulos (ficha de marketing del producto y presupuestos de marketing).

## Horas estimadas

**115 horas.**

- Base registrada: 87 horas en 59 días con actividad. De ellas, 73,1 horas son anteriores al ingreso (52,1 solo en octubre de 2025) y 13,9 posteriores (27 días con actividad).
- La parte anterior al ingreso es coherente con lo construido entonces (cuatro cargas masivas con validación y sus pantallas); se toma cerca de la base, unas 85 horas con análisis y pruebas.
- La parte posterior se ajusta poco, a unas 30 horas: buena parte de los 27 días corresponde a adaptaciones de la información de base que comparten varios módulos, no a funciones nuevas de estas pantallas. Lo propio fue el reporte de stock por almacén y lote, direcciones de clientes y la marca de cliente a crédito.
- Las líneas cambiadas no se usan como medida.

## Pendientes

1. Enviar el reporte de stock de forma individual a cada encargado de almacén.
2. Decidir si se retiran las pantallas antiguas de precios y de cobranza, ya cubiertas por el Catálogo y por Comisiones.
3. Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
4. Pruebas automáticas de las cargas masivas.
5. Dar contenido a la pantalla de órdenes de compra, que hoy solo muestra un listado.
