---
slug: portal-pedidos-ia
nombre: Registro de pedidos con inteligencia artificial
sistema: portal
tipo: proyecto
estado: En uso (mejora continua)
avance: 85
criticidad: Media
areas: [Ventas, TI]
usuarios: "El personal de Ventas que carga los pedidos de clientes que envían su orden de compra como documento."
horas_estimadas: 150
una_frase: "Lee con inteligencia artificial la orden de compra que envía el cliente y arma el pedido en el Portal, listo para revisar y registrar en el ERP, sin transcribir producto por producto."
analizado_hasta: 2026-12-18
---

## Qué es

Es el asistente de carga de pedidos del Portal. Muchos clientes (cadenas y mayoristas) envían su pedido como una orden de compra en PDF, cada uno con su propio formato y sus propios códigos de producto. Antes había que transcribir cada línea a mano en el ERP.

Con este proyecto, la persona de Ventas sube el documento, la inteligencia artificial lo lee, el sistema reconoce a qué producto de Colher corresponde cada línea, muestra stock y precio, y deja el pedido armado para que la persona lo revise y lo confirme. Lo que no se pudo atender queda registrado para medir la demanda no satisfecha.

## Quién lo usa y para qué

- **Ventas (quienes cargan pedidos):** dejan de digitar línea por línea. Su trabajo pasa a ser revisar y corregir lo que el sistema propone, con menos errores de códigos, cantidades y precios.
- **Jefatura de Ventas:** dispone del registro de productos pedidos que no se pudieron vender (sin equivalencia, sin stock o sin precio), útil para detectar faltantes y oportunidades.
- **TI:** mantiene el servicio de lectura de documentos y las equivalencias.

No hay mediciones de tiempo ahorrado ni de porcentaje de aciertos de la lectura. El beneficio es cualitativo: menos digitación, menos errores de transcripción y capacidad de atender formatos distintos sin preparar una plantilla por cliente. La lectura automática siempre requiere revisión humana antes de confirmar.

## Qué permite hacer

### Pantalla "Registro de pedidos"

**1. Leer la orden de compra**
- Elegir el cliente y subir su orden de compra en PDF para que la inteligencia artificial la lea: datos del cliente, número de orden y cada producto con cantidad y precio. Los documentos largos se procesan por partes y se unen al final.
- También acepta una orden ya leída previamente, lo que agiliza el proceso y evita depender del servicio de lectura.
- Ver el documento original al lado de los datos leídos, para comparar.

**2. Reconocer los productos**
- Emparejamiento automático de cada línea con el catálogo de Colher, por código del cliente, código de barras o código de proveedor. Solo considera productos habilitados.
- Para lo que no se reconoce, el sistema sugiere productos parecidos.
- **Registrar una equivalencia manual** entre el código del cliente y el producto de Colher: la próxima orden de ese cliente lo reconocerá sola.
- **Modificar una equivalencia** ya registrada, y consultar las equivalencias de un cliente.

**3. Verificar stock y precio**
- Stock de cada producto por almacén, con validación del almacén central de la ciudad.
- Precio de lista de cada producto, editable por línea. Los precios de oferta ya vienen incluidos en la lista, porque los carga el motor de promociones.

**4. Datos de entrega y pago**
- Dirección de entrega del cliente.
- Forma de pago, condiciones de crédito y plan de pago del cliente.
- Cuenta contable del cliente a la que se imputa el pedido, limitada a las permitidas.

**5. Confirmar**
- Iniciar el proceso y registrar el pedido definitivo en el ERP.

**6. Pedidos no atendidos**
- Guardar y consultar las líneas que no se pudieron registrar (sin equivalencia, sin stock o sin precio), como medida de la demanda no satisfecha.

## Estado y avance

**En uso (mejora continua), 85 %.** El circuito completo funciona en producción: lectura del documento, reconocimiento de productos, stock, precio, entrega, pago, registro en el ERP y lista de no atendidos.

Lo que falta:
- **Pedidos agrupados de clientes:** está diseñada la forma de guardar un pedido que agrupa varias órdenes, pero todavía no hay funciones construidas.
- **Control de calidad de la lectura:** no hay medición automática de aciertos; depende de la revisión de la persona.
- El servicio de lectura con inteligencia artificial se heredó del equipo externo y no ha tenido cambios desde marzo de 2026; tiene funciones secundarias sin terminar que no se usan.

## Línea de tiempo

Inicio: 6 de septiembre de 2025. Sin fecha de fin.

### Antes del ingreso (equipo externo, sep 2025 a mar 2026)

| Mes | Hitos |
|---|---|
| 2025-09 | Arranque: lectura de órdenes de compra con inteligencia artificial. |
| 2025-10 | Asistente completo: lectura, reconocimiento de productos, equivalencias manuales, precios, stock y confirmación. Mes de mayor trabajo. |
| 2025-11 | Registro del pedido en el ERP; lectura de varios códigos de barras por producto. |
| 2025-12 | Precio promocional dentro del pedido. |
| 2026-01 | Ajustes por el nuevo control de acceso por usuario. |
| 2026-02 | Lista de pedidos no atendidos y forma de pago. |
| 2026-03 | Últimos ajustes del servicio de lectura. |

### Desde el ingreso (abr 2026 a dic 2026)

| Mes | Hitos |
|---|---|
| 2026-05 | Validación del almacén central en Santa Cruz. |
| 2026-06 | Cuenta contable del cliente en los datos adicionales, precios editables y mejoras en los datos del cliente. |
| 2026-10 | El pedido se arma a precio de lista (las ofertas ya llegan incluidas desde el nuevo motor de promociones); límite de cuentas contables permitidas. |
| 2026-11 | Sugerencias de productos parecidos, visor propio del documento, opción de usar una orden ya leída, catálogo solo con productos habilitados; diseño de los pedidos agrupados. |
| 2026-12 | Orden interno de la conexión con el ERP, sin cambios para el usuario. |

## Horas estimadas

- **Base registrada:** 114,4 horas en 63 días con actividad. De ellas, 108,3 horas son anteriores al ingreso (equipo externo, concentradas en septiembre y octubre de 2025 y en febrero y marzo de 2026) y 6,1 horas son posteriores, en 11 días.
- **Ajuste:** la base es coherente con el tamaño funcional (una pantalla con un asistente de seis pasos, más el servicio de lectura y la conexión con el ERP). Se suma cerca de un 30 % por análisis, pruebas con órdenes reales de clientes, puesta en producción y coordinación con Ventas, que no quedan en el historial.
- **Estimación: 150 horas**, aproximadamente 140 antes del ingreso y 10 desde el ingreso (mantenimiento y mejoras puntuales).

## Pendientes

- Construir los pedidos agrupados de clientes (hoy solo está el diseño).
- Medir la calidad de la lectura automática (aciertos y errores por cliente) para saber dónde conviene mejorar.
- Revisar y poner al día el servicio de lectura de documentos, heredado y sin cambios desde marzo de 2026.
- Aprovechar la lista de pedidos no atendidos en un reporte para Ventas y Compras.
- Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
