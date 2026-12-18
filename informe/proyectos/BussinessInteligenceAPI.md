---
repo: BussinessInteligenceAPI
nombre: "Inteligencia comercial (motor de reportes BI)"
categoria: Datos y BI
tipo_medicion: medible
estado: En producción (mejora continua)
avance: 85
criticidad: Alta
fecha_creacion_repo: 2026-04-20
fecha_inicio: 2026-04-19
fecha_inicio_ingreso: 2026-04-19
fecha_fin: null
ultimo_commit: 2026-12-07
commits_significativos: 57
commits_menores: 31
endpoints: 26
pantallas: 7
integra_con: [Portal Colher, ERP TR4, Inicio de sesión central, Correo diario de ventas, Precios de la competencia]
una_frase: "El motor que calcula los reportes comerciales del Portal Colher: ventas contra objetivo, clientes, cobertura, márgenes, inventario y precios de la competencia."
analizado_hasta_sha: fb7b62e
analizado_el: 2026-12-18
---

## Qué es

Es el servicio que calcula todos los reportes comerciales que gerencia, supervisores y vendedores ven en el módulo BI del Portal Colher. No tiene pantallas propias: toma las ventas, clientes, artículos, inventario y precios que llegan cada día desde el ERP TR4 y los convierte en indicadores listos para leer.

También prepara los números del correo diario de ventas que se envía cada mañana. Está en producción y lleva 6 versiones publicadas entre noviembre y diciembre de 2026.

## Para qué le sirve a la empresa

- **Decisiones comerciales con datos del día.** Ventas contra objetivo por vendedor, categoría y marca, sin esperar a que alguien arme un Excel a partir de TR4.
- **Un mismo número para todos.** Las reglas del negocio (qué cuenta como venta, devolución o anulación, qué vendedores cierran el mes el día 25, qué categorías de servicio se excluyen) se aplican una sola vez y de la misma forma en todos los reportes.
- **Seguimiento de cartera de clientes.** Identifica clientes nuevos, fieles, recuperados y perdidos, y muestra a qué clientes todavía no se les vende cada producto.
- **Control de rentabilidad e inventario.** Margen real contra el margen objetivo por categoría, y cuántos días de venta cubre el inventario por marca y almacén.
- **Vigilancia de precios.** Compara el precio de Colher con el de una cadena de supermercados y una cadena de farmacias, y avisa de ofertas y cambios de precio.
- **Cada quien ve lo que le corresponde.** Un vendedor ve sus propios datos, un supervisor los de su equipo y gerencia el total.

No hay una medición de horas ahorradas. El beneficio es cualitativo: reportes que antes se armaban a mano hoy se consultan en el portal o llegan por correo.

## Funcionalidades

### Ventas (7 funciones)

- **Reporte principal de ventas contra objetivo.** Por vendedor, categoría y marca: venta, objetivo, diferencia, porcentaje de cumplimiento, facturado a la fecha y acumulado del año. Permite filtrar por ciudad, supervisor y tipo de vendedor.
- **Detalle por producto de una categoría.** Desde el reporte principal se baja al nivel de producto, para toda la empresa o para un vendedor.
- **Vendedores por categoría.** Qué vendedores vendieron una categoría en el mes, a cuántos clientes y por cuánto.
- **Matriz anual de ventas.** Todas las ventas y devoluciones del año, cruzables por vendedor, cliente, artículo, categoría, marca, supervisor y almacén. Señala como "incidencias" las ventas con datos incompletos en el sistema de origen.
- **Reporte diario de ventas.** Lo vendido ayer, en la semana y en el mes contra el objetivo diario, semanal y mensual; anulaciones; días hábiles; y lo facturado en el año comparado con el año anterior. Es el contenido del correo que se envía cada mañana.
- **Crecimiento mensual.** Evolución de ventas y devoluciones mes a mes, comparación con los tres meses previos y con el mismo día del mes anterior, y días hábiles que faltan.
- **Reporte de ventas, primera versión.** Venta, devolución y neto por vendedor y categoría. Se mantiene por compatibilidad; fue reemplazado por el reporte principal.

### Clientes (2 funciones)

- **Segmentación de clientes.** Clasifica a cada cliente en nuevo, recuperado, fiel, activo o perdido según cuándo compró por última vez, con su compra promedio mensual.
- **Recuperación de clientes.** Lista de clientes activos y perdidos del año para planificar su recuperación.

### Análisis vendedor - cliente - producto (3 funciones)

- **Mapa de cobertura de la fuerza de ventas.** Por cada producto y vendedor del mes: cuánto vendió, a cuántos clientes y cuántos clientes "potenciales" quedan (compraron en los tres meses previos y este mes no).
- **Clientes de un vendedor para un producto o línea.** A quién le vendió una categoría, subcategoría, familia o producto en un rango de fechas, y quiénes son potenciales.
- **Qué compra un cliente.** Los productos que compró un cliente, ya sea una sucursal o todas las sucursales de un mismo cliente agrupadas, con su vendedor asignado.

### Cobertura (3 funciones)

- **Resumen de cobertura por vendedor.** Venta y clientes atendidos este mes frente al mes anterior.
- **Matriz cliente por producto de un vendedor.** Qué se le vendió a cada cliente, qué productos son nuevos este mes y qué productos habilitados todavía no se le venden.
- **Catálogo de artículos para filtrar.** Lista de artículos con categoría, marca, familia y estado, usada por los filtros de las pantallas de cobertura.

### Artículos (3 funciones)

- **Segmentación de artículos.** Productos nuevos, recuperados, fieles, activos y sin venta en el mes, con los vendedores que los mueven.
- **Clientes que compraron un artículo.** Detalle al seleccionar un producto de la segmentación.
- **Venta por artículo con stock.** Lo vendido en el mes junto al stock disponible hoy.

### Márgenes (2 funciones)

- **Margen del mes.** Por categoría, subcategoría y familia: venta bruta, descuentos, venta neta, costo, margen y comparación con el margen objetivo.
- **Histórico de margen.** Evolución del margen por mes y categoría a lo largo del año.

### Inventario (1 función)

- **Días de inventario.** Cuántos días y meses de venta cubre el inventario actual, por marca, almacén y producto. Para meses pasados usa la foto histórica del inventario.

### Competencia (2 funciones)

- **Comparación de precios.** Cada artículo de Colher con su precio, el precio sugerido al público y los productos equivalentes o competidores en una cadena de supermercados y en una cadena de farmacias.
- **Alertas de precio.** Ofertas y cambios de precio de la competencia, con la diferencia frente al precio de Colher y la fecha del cambio.

### Acceso y operación (3 funciones)

- **Inicio de sesión y renovación de sesión** (2), delegados en el servicio central de acceso del portal.
- **Verificación de salud del servicio.** Confirma que el servicio responde después de cada publicación.

## Con qué sistemas se conecta

- **Portal Colher (módulo BI).** Es quien muestra los reportes en 7 pantallas: ventas, matriz de ventas, clientes, artículos, márgenes, competencia y días de inventario.
- **Servidor del Portal Colher.** Usa el reporte diario para armar el correo de ventas de cada mañana.
- **Base de datos del Portal Colher.** De ahí lee toda la información; no escribe en TR4.
- **ERP TR4.** De forma indirecta: los datos llegan replicados por el puente de datos TR4.
- **Servicio central de acceso.** Define qué vendedores puede ver cada usuario.
- **Datos de competencia.** Lee los precios de mercado que recolecta el servicio de precios de la competencia (ScrappingAPI).

## Estado y avance

**En producción (mejora continua) - 85 %.**

Listo y en uso:

- Las 26 funciones están publicadas y alimentan 7 pantallas del portal y el correo diario de ventas.
- 6 versiones publicadas (de la 1.0.0 del 2 de noviembre a la 1.3.0 del 7 de diciembre de 2026), con publicación automatizada, verificación posterior y aviso por correo.
- Reglas de negocio asentadas: objetivos, cierre de mes el día 25, categorías excluidas, anulaciones, clientes con varias sucursales e incidencias de datos.

Lo que falta para darlo por cerrado (el 15 % restante):

- Definir el permiso definitivo de la pantalla de Cobertura (hoy usa uno provisional).
- Retirar las versiones antiguas de reportes que ya tienen reemplazo y corregir dos consultas del portal que apuntan a reportes que ya no existen.
- Agregar pruebas automáticas.

No tiene fecha de fin porque se le siguen agregando funciones cada una o dos semanas.

## Línea de tiempo

**Antes del ingreso (equipo externo, sep 2025 - 5 abr 2026):** sin trabajo en este proyecto. El historial anterior corresponde a la plantilla base y no cuenta.

**Desde el ingreso (6 abr 2026):**

- **Abr 2026.** Inicio del proyecto (19 de abril). Primeros reportes: ventas del año anterior, ventas por vendedor con devoluciones, clientes frecuentes.
- **May 2026.** Segmentación de clientes y de artículos, reporte anual, proyección de ventas, crecimiento mensual.
- **Jun 2026.** Competencia y alertas de precio, márgenes, días de inventario, venta por artículo con stock, recuperación de clientes, memoria de respuestas para acelerar los reportes.
- **Jul 2026.** Reporte diario para el correo de cada mañana: acumulado de la semana, anulaciones y devoluciones del mes.
- **Ago 2026.** Cobertura vendedor por cliente por producto, matriz de ventas con visibilidad por vendedor, margen objetivo por categoría.
- **Sep 2026.** Análisis vendedor - cliente - producto, detalle por producto de una categoría, exclusión de categorías de servicio, documentación llevada al kit de desarrollo.
- **Oct 2026.** Recarga de reportes a pedido, unidades de medida, respuestas comprimidas, publicación automatizada, marcas en el reporte principal, incidencias en la matriz.
- **Nov 2026.** Versión 1.0.0 (2 de noviembre). Versiones 1.0.1, 1.0.2 y 1.1.1 con ajustes y supervisores en la matriz. Versión 1.2.0 (24 de noviembre): agrupación de sucursales de un mismo cliente.
- **Dic 2026.** Versión 1.3.0 (7 de diciembre): el reporte diario compara lo facturado en el año con el año anterior.

## Cambios menores después del cierre

Ninguno. El proyecto sigue en curso y no tiene fecha de cierre.

## Pendientes y riesgos

- **Permiso provisional en Cobertura.** Falta definir qué permiso habilita ver a todos los vendedores en esa pantalla.
- **Seguridad.** Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
- **Portal desalineado en dos consultas.** La pantalla de clientes todavía pide dos reportes que fueron retirados o reemplazados.
- **Reportes antiguos conviviendo con los nuevos.** Conviene retirarlos para evitar cifras distintas según la pantalla.
- **Sin pruebas automáticas.** Un cambio en una regla de cálculo se valida hoy a mano.
- **Dependencia del servicio de acceso.** Si ese servicio no responde, los reportes con visibilidad por vendedor no se pueden consultar.
- **Memoria de respuestas local.** Se vacía al reiniciar el servicio; la primera consulta posterior tarda más.
