---
slug: portal-dashboard
nombre: Dashboard de ventas
sistema: portal
tipo: proyecto
estado: En uso (mejora continua)
avance: 85
criticidad: Media
areas: [Ventas, Gerencia, Finanzas]
usuarios: "Vendedores, supervisores, jefes comerciales y gerencia: es la primera pantalla que ve cada persona al entrar al Portal."
horas_estimadas: 40
una_frase: "La pantalla de inicio del Portal: un resumen del mes con ventas, cumplimiento de meta, cobranza, comisión y clientes, ajustado a lo que le corresponde ver a cada persona."
analizado_hasta: 2026-12-18
---

## Qué es

Es la pantalla de inicio del Portal Colher. Apenas una persona entra, ve en una sola vista cómo va el mes: cuánto se vendió, cuánto falta para la meta, cuánto se cobró, qué productos se mueven más y cuánto lleva ganado de comisión.

No hay que pedir un reporte ni armar una planilla: los números salen de las ventas y cobranzas que el sistema de gestión de la empresa registra cada día. Cada persona ve solo lo que le corresponde: un vendedor ve lo suyo, un supervisor lo de su equipo y gerencia el total de la empresa.

## Quién lo usa y para qué

- **Vendedores.** Saben cada día cuánto llevan vendido, cuánto les falta para la meta y cuánto llevan de comisión, sin esperar al cierre de mes ni preguntar a su supervisor.
- **Supervisores.** Ven el avance de su equipo completo y el detalle de cada vendedor a su cargo, para corregir el rumbo antes de que termine el mes.
- **Gerencia y jefatura comercial.** Tienen el pulso del mes en una pantalla: ventas, meta, cobranza y lo facturado en el año frente al año anterior.
- **Finanzas.** Consulta la cobranza del mes, la cartera pendiente y la mora, además de la mezcla entre ventas al contado y a crédito.

El beneficio es cualitativo: la información que antes se pedía o se armaba a mano hoy está a la vista al iniciar sesión, con un mismo número para todos.

## Qué permite hacer

**Elegir el mes a revisar**

- Cambiar de año y de mes para ver cualquier período, no solo el actual.

**Ventas del mes**

- Ver el total vendido en el mes, ya descontadas las devoluciones.
- Ver cómo se repartió esa venta semana por semana y día por día.

**Facturado del año**

- Comparar lo facturado desde el 1 de enero hasta hoy con el mismo tramo del año anterior.
- Ver esa comparación por línea de productos.

**Cumplimiento de meta**

- Ver en un anillo de avance cuánto de la meta del mes ya se cumplió.
- Compararlo con el mes anterior llevado a la misma cantidad de días, para saber si se va mejor o peor.

**Cobranza**

- Ver lo cobrado en el mes, la cartera pendiente y el monto en mora.

**Comisión**

- Ver el resumen de la comisión del mes: la propia para un vendedor, la del equipo para un supervisor y la global para gerencia.
- Abrir el detalle con la misma tabla que usa el módulo de comisiones: cada vendedor con su cumplimiento mínimo, y el supervisor con su equipo al costado.
- Ver el desglose de la comisión por línea de productos.

**Facturas y formas de pago**

- Ver cuántas facturas y devoluciones se emitieron en el mes y cuántas se anularon.
- Ver cuánto se vendió al contado y cuánto a crédito, en cantidad de documentos y en monto.
- Ver el ticket promedio, es decir, el monto promedio por factura.

**Clientes**

- Ver cuántos clientes compraron en el mes y cuántos de ellos son nuevos (su primera compra fue este mes).

**Productos**

- Ver cuántos productos distintos se vendieron en el mes y cuáles son nuevos.
- Ver el ranking de los productos más vendidos.
- Elegir un producto del ranking y ver a qué clientes se le vendió, con buscador de clientes.
- Ver las ventas y devoluciones por familia de productos, con el margen objetivo de cada categoría.

**Asistencia**

- Ver el resumen de las marcaciones de asistencia propias del mes.

**Tablas de detalle**

- Ordenar las tablas de los detalles por cualquier columna.

## Estado y avance

**En uso (mejora continua) - 85 %.**

Listo y en uso:

- Todos los indicadores de la pantalla muestran datos reales del mes: ventas, facturado del año, meta, cobranza, comisión, facturas, formas de pago, ticket promedio, clientes, productos y asistencia.
- Cada persona ve solo su alcance (propio, de su equipo o de toda la empresa).
- El detalle de comisión coincide con el módulo de comisiones, de modo que no hay dos cifras distintas para lo mismo.

Lo que falta (el 15 % restante):

- Validar con cada área que los indicadores actuales son los que necesita y sumar los que falten.
- Pruebas automáticas que validen los cálculos cada vez que cambia una regla.
- Ajustes que vayan pidiendo los usuarios; el último cambio es del 13 de diciembre de 2026, hace 5 días.

No tiene fecha de cierre porque se le siguen agregando indicadores.

## Línea de tiempo

**Antes del ingreso (equipo externo, sep 2025 - 5 abr 2026):** la pantalla de inicio existía solo como maqueta, sin datos reales. No hay trabajo registrado en este proyecto.

**Desde el ingreso (6 abr 2026):**

- **Sep 2026.** Inicio (3 de septiembre). La pantalla de inicio deja de ser una maqueta y muestra datos reales: ventas por semana y por día, productos más vendidos y ventas por categoría.
- **Nov 2026.** Rediseño completo (8 y 9 de noviembre) con los indicadores del resumen: facturas, clientes nuevos, asistencia, clientes y productos vendidos, ticket promedio, cobranza, cumplimiento de meta y comisión. El 13 de noviembre se agregan los anillos de meta y cobranza, el gráfico por forma de pago, la tarjeta unificada de clientes y el buscador de clientes por producto.
- **Dic 2026.** El 13 de diciembre la comisión pasa a mostrar su detalle completo (vendedor, supervisor y equipo, y desglose por línea), se agrega la tarjeta de facturado del año contra el año anterior y las tablas de detalle se pueden ordenar.

## Horas estimadas

**40 horas.**

- Horas base registradas: 4,9 h en 6 días con actividad, todas desde el ingreso (0,6 h en septiembre, 2,6 h en noviembre y 1,7 h en diciembre).
- La base subestima claramente el trabajo: el tablero se registró en pocos lotes grandes, y en esos 6 días se construyeron trece indicadores con sus reglas de cálculo, el alcance por persona, un rediseño completo de la pantalla y el detalle de comisiones.
- Ajuste aplicado: unas 30 horas de construcción (desarrollo asistido por inteligencia artificial) más cerca de un 30 % por análisis de las reglas con el área comercial, pruebas contra las cifras del sistema de gestión y puesta en producción.
- No se usa la cantidad de líneas como medida, porque incluye código generado automáticamente.

## Pendientes

- Revisar con las áreas usuarias qué indicadores adicionales conviene mostrar en la pantalla de inicio.
- Agregar pruebas automáticas de los cálculos; hoy un cambio de regla se valida a mano.
- Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
- Los indicadores dependen de que la copia diaria de datos desde el sistema de gestión esté al día; si esa copia se atrasa, el tablero muestra cifras del día anterior.
