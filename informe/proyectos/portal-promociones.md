---
slug: portal-promociones
nombre: Promociones y motor de precios
sistema: portal
tipo: proyecto
estado: En uso (mejora continua)
avance: 80
criticidad: Alta
areas: [Ventas, Marketing, Gerencia, Finanzas, TI]
usuarios: "Quienes arman las ofertas comerciales (Ventas y Marketing), quienes las aprueban (jefaturas y Gerencia) y TI, que opera el motor de precios."
horas_estimadas: 110
una_frase: "El lugar donde se arman, aprueban y publican las promociones, liquidaciones y packs; un motor carga solo los precios de oferta en el ERP y los devuelve a su valor original cuando la oferta termina."
analizado_hasta: 2026-12-18
---

## Qué es

Es el módulo del Portal que ordena todo el ciclo de una oferta comercial. Una oferta puede ser de tres clases:

- **Promoción:** descuentos por producto, con escalas (a partir de cierta cantidad o monto, tal descuento) y bonificaciones (por cada tantas unidades, lleva otras sin cargo).
- **Liquidación:** un precio puntual para sacar stock, que puede durar hasta agotarlo.
- **Pack:** la solicitud de un producto combinado, que se vincula cuando ya existe en el ERP.

Cada oferta pasa por aprobación. Una vez aprobada, el **motor de precios** se encarga del resto: el día que empieza carga el precio de oferta en las listas de precios del ERP y el día que termina restaura el precio original. Todo queda registrado: qué precio había antes, cuál se cargó, cuándo y por qué oferta.

Es la segunda generación del módulo. La primera (pantalla "Gestión de promociones", de fines de 2025) manejaba promociones simples, combos y grupos de clientes, y fue reemplazada en octubre y noviembre de 2026 por la actual (pantalla "Promociones").

## Quién lo usa y para qué

- **Ventas y Marketing (quienes crean ofertas):** arman la oferta en una sola pantalla, ven el margen mientras la preparan y la envían a aprobación. Obtienen el catálogo de ofertas en PDF para compartir con vendedores y clientes.
- **Jefaturas y Gerencia (quienes aprueban):** aprueban o rechazan con motivo antes de que cualquier precio cambie. Nadie aprueba su propia oferta.
- **Finanzas:** tiene trazabilidad de cada cambio de precio por oferta y la tranquilidad de que el precio vuelve solo a su valor al terminar.
- **TI:** opera el motor, revisa sus corridas y resuelve los conflictos.

El beneficio es cualitativo: se evitan precios de oferta mal cargados, promociones que quedan activas por olvido y cambios de precio sin responsable. Por eso la criticidad es alta: el motor escribe precios reales en el ERP.

## Qué permite hacer

### Pantalla "Promociones" (actual, con motor de precios)

**Consultar**
- Listado de ofertas en tarjetas o en tabla, con su clase, vigencia y estado.
- Detalle de cada oferta: reglas, productos, escalas, bonificaciones, listas de precios donde aplica e historial de estados.
- Consulta de los productos que hoy están en alguna oferta.
- Ver solo las ofertas propias o las de todos, según el permiso.

**Crear y editar ofertas propias**
- Crear una promoción con sus reglas: productos, escalas por cantidad o por monto (porcentaje, monto fijo de descuento, precio fijo o "hasta tal porcentaje") y bonificaciones. Las reglas pueden sumar las cantidades de varios productos o contar cada producto por separado.
- Crear una liquidación con precio por producto, con fecha de fin o hasta agotar stock.
- Crear una solicitud de pack, con sus componentes, cantidades y precio propuesto.
- Elegir en qué listas de precios del ERP aplica la oferta.
- Buscador de productos con stock, costo y precio, y validación del margen mientras se arma la oferta.
- El borrador se guarda y se puede recuperar si se cierra la pantalla.
- Duplicar una oferta (por ejemplo, para repetirla otro mes o rehacer una rechazada).
- Enviar la oferta a aprobación.

**Aprobar**
- Aprobar, rechazar con motivo o anular una oferta.
- **Vincular packs creados en el ERP:** cuando el producto pack ya existe en el ERP, se vincula y la solicitud queda aprobada.

**Catálogos de ofertas**
- **Catálogo de ofertas en PDF** con formato de volante, con foto, código y precio de cada producto; omite los productos sin stock.
- **Catálogo mensual de promociones y liquidaciones:** agrupa automáticamente los productos que ya están marcados como promoción o liquidación en el ERP, sin modificar sus precios.

**Motor de precios (ver)**
- Resumen del estado del motor.
- Vista previa de lo que haría la próxima corrida, sin aplicar nada.
- Historial de corridas.
- Detalle de los precios de oferta cargados en el ERP y del precio original al que volverán.
- Lista de conflictos.

**Motor de precios (operar)**
- Corrida manual: inicia las ofertas que comienzan, carga sus precios en el ERP, finaliza las vencidas (o las liquidaciones que se quedaron sin stock) y restaura los precios originales.
- Si un producto está en varias ofertas vigentes, gana el precio más bajo; una oferta nunca se calcula sobre otra oferta.
- Si alguien cambió a mano un precio que el motor había cargado, el motor no lo pisa: lo marca como **conflicto** para que una persona decida.
- Si el ERP ya tiene exactamente el precio de la oferta, no lo vuelve a escribir, pero lo deja registrado.
- Los cambios aparecen en el historial de precios y en el correo de modificaciones de precio.

### Pantalla "Gestión de promociones" (primera versión, reemplazada)

Ofrecía: listado, crear, ver detalle, modificar, habilitar y deshabilitar promociones; grupos de clientes; promociones simples y combos; importación desde Excel con plantilla; agregar y quitar productos. Sus funciones quedaron cubiertas por la pantalla nueva, salvo los grupos de clientes, porque el ERP no maneja precio por cliente.

## Estado y avance

**En uso (mejora continua), 80 %.** Está listo y publicado: creación de las tres clases de oferta, circuito de aprobación, motor de precios con vista previa, corridas, historial y conflictos, y los catálogos en PDF.

Lo que falta para el 100 %:
- Confirmar que la corrida diaria del motor quede programada como proceso automático estable (hoy se puede ejecutar manualmente desde la pantalla).
- Reporte de cumplimiento de escalas: el ERP admite un solo precio por producto y lista, así que las escalas quedan como regla para el vendedor y falta comparar la venta real contra la escala.
- Poder anular una oferta que ya está en curso.
- Guardar el costo y el margen de cada oferta al momento de aprobarla.
- Retirar la carga de precios de oferta por Excel del flujo anterior, que todavía convive con el motor.

## Línea de tiempo

Inicio: 1 de noviembre de 2025. Sin fecha de fin.

### Antes del ingreso (equipo externo, nov 2025 a mar 2026)

| Mes | Hitos |
|---|---|
| 2025-11 | Primera versión: crear y listar promociones, descuentos, grupos de clientes y promoción visible en el stock por almacén. |
| 2025-12 | Precio promocional dentro del registro de pedidos. |
| 2026-01 | Ajustes por el nuevo control de acceso y mejoras de velocidad en las consultas. |

### Desde el ingreso (abr 2026 a dic 2026)

| Mes | Hitos |
|---|---|
| 2026-10 | Rediseño: nuevo módulo de promociones con aprobación, listado en tarjetas o tabla y alta con borrador recuperable. Se da de baja la primera versión. |
| 2026-11 | Segunda versión con las tres clases de oferta (promoción con reglas y escalas, liquidación y pack), circuito de aprobación completo y motor que carga y restaura precios en el ERP, con corridas y conflictos. |
| 2026-12 | Catálogo de ofertas en PDF con fotos (omite productos sin stock); catálogo mensual de promociones y liquidaciones; el motor deja de reescribir precios que ya coinciden; corrección de un error al editar ofertas. |

## Horas estimadas

- **Base registrada:** 27,5 horas en 19 días con actividad. De ellas, 20,3 horas son anteriores al ingreso (primera versión, casi todas en noviembre de 2025) y 7,2 horas son posteriores, en 8 días.
- **Ajuste:** la base posterior al ingreso subestima claramente. La segunda versión completa (tres clases de oferta, aprobación, motor de precios y catálogo) se registró en muy pocos lotes grandes. El motor escribe precios reales en el ERP, lo que exigió análisis de las reglas de cálculo con el área comercial y pruebas cuidadosas antes de publicarlo.
- **Estimación: 110 horas.** Unas 30 antes del ingreso (primera versión, hoy reemplazada) y unas 80 desde el ingreso: cerca de 60 de construcción asistida por IA y 20 de análisis, pruebas, puesta en producción y coordinación con los usuarios.

## Pendientes

- Dejar programada y vigilada la corrida diaria automática del motor.
- Reporte de cumplimiento de escalas (venta real contra la escala ofrecida).
- Permitir anular una oferta en curso, con restauración inmediata del precio.
- Registrar costo y margen de la oferta al aprobarla.
- Unificar la carga de precios de oferta por Excel con el motor, para que no haya dos caminos.
- Liquidación por lote: el ERP no maneja precio por lote, por lo que un lote a liquidar debe existir como producto propio.
- Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
