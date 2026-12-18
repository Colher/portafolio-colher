---
slug: portal-ventas
nombre: Ventas y facturas de venta
sistema: portal
tipo: proyecto
estado: En uso (mejora continua)
avance: 85
criticidad: Alta
areas: [Ventas, Finanzas, Gerencia, TI]
usuarios: "Vendedores y supervisores consultan sus ventas; jefaturas, Finanzas y Gerencia ven todas y reciben el resumen diario por correo."
horas_estimadas: 85
una_frase: "La consulta de todas las facturas de venta de Colher en el Portal, con su detalle, exportación a Excel y un resumen diario que llega por correo a cada vendedor, supervisor y jefe."
analizado_hasta: 2026-12-18
---

## Qué es

Es el módulo del Portal Colher donde se consultan las ventas facturadas. Muestra las facturas, devoluciones y anulaciones que vienen del ERP, permite abrir el detalle de cada una y exportar la información a Excel.

Incluye el **correo diario de ventas**: cada mañana, cada vendedor, supervisor y jefe recibe el resumen que le corresponde según su rol, con ventas, anulaciones, cobranza y acumulado del año.

Cada persona ve solo las ventas que le corresponden: un vendedor ve las suyas, un supervisor las de su equipo y quien tiene el permiso las ve todas.

## Quién lo usa y para qué

- **Vendedores:** revisan sus facturas del período y lo que compró cada cliente. Beneficio: no necesitan pedir el dato a administración.
- **Supervisores y jefatura comercial (Ventas):** siguen las ventas de su equipo, comparan contado y crédito y reciben el resumen diario. Beneficio: seguimiento del mes sin armar reportes a mano.
- **Finanzas:** consulta facturas, devoluciones y anulaciones, y exporta rangos de fechas a Excel para sus conciliaciones.
- **Gerencia:** recibe el correo diario con el detalle por equipo y la comparación con el año anterior.
- **TI:** mantiene la actualización de ventas desde el ERP y las reglas de qué ve cada persona.

No hay mediciones de horas ahorradas; el beneficio es cualitativo: el reporte diario reemplaza reportes que antes se armaban a mano.

## Qué permite hacer

### Factura ventas (consulta)

- Ver el listado de ventas por rango de fechas, cliente o vendedor.
- Usar períodos rápidos (hoy, semana, mes) en lugar de escribir fechas.
- Comparar ventas al contado y a crédito.
- Ver anulaciones y devoluciones.
- Ver el código de cada vendedor junto a su nombre.
- Buscar por cliente, número de factura, año o período y obtener todo el historial de ese filtro.
- Ver todas las ventas o solo las propias, según el permiso; quien ve varias puede filtrar por un vendedor.
- Actualizar las ventas desde el ERP por rango de fechas, con aviso del resultado.

### Detalle de la venta

- Abrir una factura y ver sus productos línea por línea, en filas que se despliegan.
- Ver la composición de la venta por categoría, subcategoría y familia de producto.
- Abrir el documento oficial de la factura en el sitio de Impuestos Nacionales.

### Buscador y exportación

- Consultar las ventas a nivel de producto vendido, por páginas.
- Exportar a Excel de inmediato; si el rango de fechas es grande, el archivo llega por correo.
- Si el envío del archivo falla, el sistema avisa por correo en lugar de darlo por enviado.

### Ventas (carga de datos)

- Ver el listado de ventas cargadas.
- Cargar ventas desde un archivo Excel hacia el ERP.

### Correo diario de ventas

- Envío automático a cada persona según su rol: vendedor, supervisor o jefe.
- Contenido: ventas del día y del mes, anulaciones, acumulado del año por categoría y por vendedor o equipo, y sección de cobranza.
- Gerencia recibe además el detalle con el año anterior, la diferencia y el resumen por equipo.

### Reglas de alcance

- Cada persona ve las ventas de los vendedores que tiene a cargo.
- El alcance también se puede limitar por categoría de producto, para quienes manejan solo una parte del portafolio.

## Estado y avance

**Estado: En uso (mejora continua). Avance: 85 %.**

Están en uso la consulta de ventas, el detalle, la exportación a Excel, la actualización desde el ERP y el correo diario por rol. El último cambio importante es del 7 de diciembre de 2026.

Falta: mostrar el NIT del cliente y el código de la factura en el detalle de la venta, activar el buscador de la pantalla de carga de ventas (hoy aparece como "próximamente") y construir pruebas automáticas.

## Línea de tiempo

### Antes del ingreso (equipo externo), nov 2025 a mar 2026

- **Nov 2025:** primeros datos de ventas en el Portal, como base del cálculo de comisiones.
- **Ene 2026:** ajustes y permisos por persona.
- **Mar 2026:** carga de ventas desde Excel hacia el ERP.

### Desde el ingreso, jun a dic 2026

- **Jun 2026:** primeros ajustes tras el ingreso (desde el 16 de junio).
- **Jul 2026:** módulo de ventas con el correo diario por rol.
- **Ago 2026:** exportación a Excel; alcance de ventas por categoría de producto; pantalla de ventas unificada.
- **Sep 2026:** indicadores de ventas por semana y por día y productos más vendidos para la pantalla de inicio.
- **Oct 2026:** composición por categoría, subcategoría y familia; acceso al documento oficial de la factura; nuevo detalle de venta con filas desplegables.
- **Nov 2026:** aviso por correo cuando falla el envío del Excel; filtro opcional por vendedor; botón para actualizar ventas desde el ERP; períodos rápidos, comparación contado y crédito y código del vendedor.
- **Dic 2026:** el correo diario incorpora el acumulado del año y una sección de cobranza con compromisos y mora.

## Horas estimadas

**85 horas.**

- Base registrada: 15,2 horas en 26 días con actividad. De ellas, 4,3 horas son anteriores al ingreso y 10,9 posteriores (20 días con actividad).
- La base subestima: 23 cambios importantes, entre ellos el correo diario por rol y las reglas de alcance por vendedor y categoría, se registraron en lotes cortos.
- Ajuste: unas 10 horas para la parte anterior al ingreso y unas 60 horas de construcción para la posterior (consulta, detalle, exportación, actualización desde el ERP, tres versiones del correo diario y reglas de alcance), más cerca de 25 % de análisis, pruebas, puesta en producción y coordinación con Ventas.
- Las líneas cambiadas no se usan como medida.

## Pendientes

1. Mostrar el NIT del cliente y el código de la factura en el detalle de la venta.
2. Activar el buscador de la pantalla de carga de ventas.
3. Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
4. Pruebas automáticas de las reglas de alcance, para garantizar que cada persona vea solo lo que le corresponde.
5. Revisar con Ventas y Gerencia el contenido del correo diario después de los cambios de diciembre.
