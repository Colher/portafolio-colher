---
slug: portal-finanzas
nombre: "Finanzas: cuentas por cobrar y facturas de impuestos"
sistema: portal
tipo: proyecto
estado: En uso (mejora continua)
avance: 75
criticidad: Alta
areas: [Finanzas, Ventas, Gerencia, TI]
usuarios: "Finanzas y Cobranzas siguen la cartera completa; vendedores y supervisores ven y gestionan la cartera de sus propios clientes."
horas_estimadas: 70
una_frase: "El módulo del Portal para seguir lo que los clientes deben, registrar sus promesas de pago, buscar facturas por producto y descargar en bloque documentos de Impuestos Nacionales."
analizado_hasta: 2026-12-18
---

## Qué es

Es la parte financiera del Portal Colher. Tiene tres pantallas: **Cuentas por cobrar**, que muestra la cartera ordenada por vendedor, cliente y documento, con la mora y las promesas de pago; **Búsqueda de factura por artículo**, que encuentra todas las facturas donde se vendió un producto; y **Facturas SIAT**, que descarga en bloque documentos del sitio de Impuestos Nacionales.

Los datos de cartera vienen del ERP y se actualizan de forma automática; las promesas de pago se registran en el propio Portal.

El proyecto incluye además un prototipo, hoy pausado, de un asistente automático que descargaría el Registro de Ventas del sitio de Impuestos Nacionales.

## Quién lo usa y para qué

- **Finanzas y Cobranzas:** ven la cartera completa, la mora y lo cobrado cada mes, y hacen seguimiento a las promesas de pago. Beneficio: la gestión de cobranza queda registrada y deja de depender de planillas y mensajes sueltos.
- **Vendedores y supervisores (Ventas):** ven solo la cartera de sus clientes, registran lo que el cliente se comprometió a pagar y lo reprograman si no cumple. Reciben además un resumen de cobranza en su correo diario. Beneficio: saben a quién cobrar hoy y qué compromisos vencen.
- **Gerencia:** tiene el porcentaje de cartera en mora y el resumen por equipo. Beneficio: seguimiento de la cobranza con datos del día.
- **Contabilidad e impuestos (Finanzas):** descargan en bloque notas de crédito y débito y facturas desde Impuestos Nacionales, en lugar de hacerlo una por una.
- **TI:** mantiene la actualización de la cartera desde el ERP y las reglas de quién puede ver qué.

No hay mediciones de horas ahorradas ni de reducción de mora; el beneficio se describe de forma cualitativa.

## Qué permite hacer

### Cuentas por cobrar

- Ver la cartera agrupada por vendedor, cliente y documento, con los pagos recibidos de cada documento.
- Ver solo la cartera propia o la de todos, según el permiso de cada persona.
- Indicadores en la parte superior (por cobrar, en mora, comprometido) que al tocarlos filtran la lista.
- Filtros rápidos con el número de casos de cada uno, filtro por vendedor y columnas que se pueden ordenar.
- Porcentaje de cartera en mora y días de mora por documento.
- Ver lo cobrado por mes, eligiendo mes y año, para revisar gestiones pasadas.
- Calendario con los montos y estados de cada día, y agenda de vencidos, de hoy y de los próximos siete días.
- Vista adaptada al celular.
- Ver la cartera completa de un cliente puntual, incluido lo ya pagado y lo anulado.

### Compromisos de pago

- Registrar la promesa de pago de un cliente sobre un documento: monto, fecha y comentario.
- Ver los compromisos de cada documento y su estado: pendiente, cumplido, incumplido o reprogramado.
- Actualizar un compromiso o marcar su resultado.
- Reprogramar con un botón directo cuando el compromiso venció o el documento está en mora.
- Controles automáticos: un compromiso cumplido ya no se puede cambiar, y cuando el documento está totalmente cobrado solo se acepta marcarlo como cumplido.

### Búsqueda de factura por artículo

- Elegir un producto y ver todas las facturas donde se vendió.
- Cambiar al modo clientes: elegir un cliente y ver sus facturas.
- Incluir productos deshabilitados y filtrar por estado del producto.
- Ver solo las ventas propias o todas, según el permiso.

### Facturas SIAT

- Subir el archivo de notas de crédito y débito exportado del sitio de Impuestos Nacionales, o el reporte equivalente del ERP.
- El sistema descarga la representación oficial de cada documento y envía todo junto por correo, en un archivo comprimido con un resumen de lo encontrado y lo que falló.
- Hacer lo mismo con una lista de facturas.
- Abrir el documento oficial de una venta desde su detalle.

### Cobranza en el correo diario

- Cada vendedor recibe en su correo diario de ventas una sección de cobranza: compromisos incumplidos y pendientes, y clientes en mora sin compromiso. Gerencia recibe además el resumen por equipo.

### Asistente de descarga del Registro de Ventas (prototipo pausado)

- Pensado para entrar al sitio de Impuestos Nacionales, descargar el Registro de Ventas de un período y guardar un historial de descargas. Está escrito pero no se probó contra el sitio real ni está instalado.

## Estado y avance

**Estado: En uso (mejora continua). Avance: 75 %.**

Están en uso las cuentas por cobrar con compromisos de pago, la búsqueda de facturas por artículo, la descarga en bloque de documentos de Impuestos Nacionales y la cobranza en el correo diario. El último cambio importante es del 16 de diciembre de 2026: una versión más clara y rápida de cuentas por cobrar (indicadores, calendario, vista para celular), que está en su etapa final y pendiente de publicarse.

Falta: publicar ese rediseño, decidir el futuro del asistente de descarga del Registro de Ventas (hoy pausado y sin validar) y construir la comparación entre lo facturado en el ERP y lo registrado en Impuestos Nacionales, que era el objetivo de ese asistente.

## Línea de tiempo

Todo el proyecto es posterior al ingreso; empezó el 30 de junio de 2026.

- **Jun 2026:** arranque; la cartera por cobrar empieza a traerse del ERP.
- **Jul 2026:** la cartera se incorpora al reporte diario de ventas. Prototipo del asistente de descarga del Registro de Ventas (10 de julio; sin actividad desde entonces).
- **Ago 2026:** descarga en bloque de facturas y de notas de crédito y débito de Impuestos Nacionales, aceptando también el reporte del ERP.
- **Sep 2026:** pantalla de cuentas por cobrar con cartera consolidada y compromisos de pago.
- **Oct 2026:** porcentaje en mora y vista agrupada; buscador de facturas por artículo; controles sobre el cambio de estado de los compromisos; corrección de un filtro de la cartera.
- **Nov 2026:** lo cobrado por mes con selector de mes y año; cartera completa de un cliente, que se cruza con su historial de compras; modo artículos o clientes en el buscador de facturas.
- **Dic 2026:** botón para reprogramar compromisos vencidos; sección de cobranza en el correo diario; rediseño de cuentas por cobrar con indicadores, filtros rápidos, calendario y vista para celular.

## Horas estimadas

**70 horas.**

- Base registrada: 10,6 horas en 18 días con actividad, todas posteriores al ingreso.
- La base subestima con claridad: 24 cambios importantes repartidos en siete meses se registraron en lotes cortos, y el método solo cuenta el tiempo cercano a cada registro.
- Ajuste: por tamaño funcional (tres pantallas, compromisos con reglas propias, calendario, cartera por cliente, descarga en bloque con envío por correo, sección de cobranza del correo diario y el prototipo de julio) se estiman unas 55 horas de construcción, más alrededor de 25 % de análisis, pruebas, puesta en producción y coordinación con Finanzas y Ventas.
- Las líneas cambiadas no se usan como medida.

## Pendientes

1. Publicar el rediseño de cuentas por cobrar y recoger la opinión de los usuarios de Finanzas y Ventas.
2. Decisión de gerencia sobre el asistente de descarga del Registro de Ventas: retomarlo con un plazo o archivarlo.
3. Si se retoma: validarlo contra el sitio real, instalarlo y construir la comparación con lo facturado en el ERP.
4. Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
5. Pruebas automáticas de las reglas de mora y de los compromisos de pago.
6. Evaluar con Finanzas reportes de efectividad de cobranza (compromisos cumplidos frente a incumplidos por vendedor).
