---
repo: PortalColherSPA
nombre: "Portal Colher (sitio web)"
categoria: Producto
tipo_medicion: medible
estado: En producción (mejora continua)
avance: 85
criticidad: Alta
fecha_creacion_repo: 2025-09-06
fecha_inicio: 2025-09-06
fecha_inicio_ingreso: 2026-04-24
fecha_fin: null
ultimo_commit: 2026-12-16
commits_significativos: 132
commits_menores: 51
endpoints: null
pantallas: 45
integra_con: [Portal Colher (servidor), Reportes de BI, Usuarios y permisos, ERP TR4, DualBiz (preventa), Precios de la competencia, SIAT, Almacén de archivos, Correo]
una_frase: "El sitio web interno donde el personal de Colher registra pedidos, consulta ventas, stock y reportes, calcula comisiones, gestiona precios, ofertas y presupuestos de marketing, todo con un solo usuario y permisos por persona."
analizado_hasta_sha: 966ce63
analizado_el: 2026-12-18
---

## Qué es

Es la cara visible del Portal Colher: el sitio web interno al que entra el personal con su usuario y contraseña. Reúne en un solo lugar unas 45 pantallas de trabajo (ventas, pedidos, catálogo, precios, stock, comisiones, cobranza, marketing, reportes de gestión y administración de usuarios). No guarda información por sí mismo: muestra y envía datos a los demás sistemas de Colher (el servidor del portal, el ERP TR4, DualBiz, etc.).

Cada persona ve solo el menú y los botones que su rol le permite; esos permisos se administran desde el propio portal.

## Para qué le sirve a la empresa

- **Un solo punto de entrada.** Lo que antes se resolvía con planillas, consultas directas al ERP y correos, hoy se hace en un sitio con permisos por persona y registro de quién hizo qué.
- **Menos digitación y menos errores en pedidos.** El pedido se arma a partir del PDF de la orden de compra del cliente: el sistema lee el documento, empareja los productos con el catálogo, revisa stock y precio, y deja registrado lo que no se pudo atender.
- **Decisiones con datos al día.** Gerencia y jefaturas tienen ventas contra objetivo, proyección de cierre de mes, márgenes, días de inventario, clientes perdidos y precios de la competencia sin pedir reportes a TI.
- **Control comercial diario.** Avance de ventas por vendedor, asistencia, y cobertura de visitas con recorrido GPS, para supervisar el trabajo de campo.
- **Comisiones y cobranza trazables.** El cálculo de comisiones queda documentado mes a mes (quién configuró, cuándo se pagó, qué se cambió), y la cartera por cobrar muestra compromisos de pago y mora.
- **Precios y ofertas con circuito de aprobación.** Los cambios de precio y las ofertas pasan por validaciones de margen y aprobación antes de llegar al ERP, lo que reduce el riesgo de errores de precio.
- **Presupuestos de marketing ordenados.** Las solicitudes de presupuesto publicitario (PPP) se aprueban desde el portal o directamente desde el correo, con expediente y respaldo.

No hay mediciones formales de horas ahorradas; el beneficio se describe de forma cualitativa. Como indicador de uso y ritmo: 32 versiones publicadas, 15 de ellas en el último mes.

## Funcionalidades

### 1. Acceso y pantalla de inicio

- **Ingreso al portal**: inicio de sesión con usuario y contraseña, renovación de sesión, opción de recordar los datos de ingreso.
- **Menú y permisos personalizados**: al entrar, el portal consulta qué módulos, pantallas y acciones tiene permitidas la persona y arma el menú; también verifica permiso por permiso para mostrar u ocultar botones.
- **Tablero de inicio** (9 indicadores del período elegido): ventas del período, acumulado del año, artículos más vendidos y qué clientes los compraron, ventas por catálogo, resumen de facturas, ticket promedio, distribución por tipo de pago, clientes del período, productos distintos vendidos, cobranza, cumplimiento de meta, comisión propia o del equipo, y las marcaciones de asistencia propias del mes.

### 2. Pedidos

- **Registro de pedidos desde la orden de compra en PDF**: se sube el PDF y el sistema extrae cabecera y líneas.
- **Emparejamiento de productos**: empareja automáticamente los códigos del cliente con los artículos de Colher, sugiere coincidencias por similitud y permite guardar un emparejamiento manual para que la próxima vez sea automático.
- **Verificación de stock y precio**: muestra el stock por almacén de cada artículo del pedido y el precio de lista (editable).
- **Datos de entrega y pago**: dirección de entrega, forma de pago e inscripciones contables del cliente.
- **Confirmación del pedido**: registra el pedido definitivo.
- **Pedidos no atendidos**: lo que no se pudo vender (sin coincidencia, sin stock o sin precio) queda registrado y se puede consultar, para medir la demanda no satisfecha.

### 3. Cargas masivas de información (por Excel)

- **Clientes**: listado, alta masiva, edición, consulta de detalle, activar/desactivar, canales de venta.
- **Stock**: carga masiva (con opción de poner en cero lo no informado) y definición de stock mínimo por almacén.
- **Almacenes**: listado general y por departamento, alta masiva, edición, activar/desactivar, reporte en Excel; catálogos de ciudades y departamentos.
- **Ventas y cobranza**: carga de ventas y de cobranza desde Excel hacia el ERP.

### 4. Catálogo, precios y stock

- **Catálogo de artículos**: vista en lista o mosaico con fotos, búsqueda tolerante a tildes, filtro pegando una lista de códigos, filtro de artículos sin foto; consulta por marca, categoría, familia, proveedor y estado.
- **Ficha única del artículo**: resumen, precios, fotos, stock por almacén y lote, evolución del stock (diaria y a fin de mes) e historial de cambios.
- **Ficha de marketing**: consultar y guardar los atributos comerciales del producto.
- **Galería de fotos**: subir, elegir la foto principal, reordenar y quitar fotos.
- **Cambio de precios**: aplicar un cambio de precio en el ERP (uno a uno o varios), ver los cambios pendientes y avisar por correo a los responsables.
- **Importación masiva de precios por Excel**: descarga una plantilla con los artículos filtrados, valida antes de enviar (errores, variaciones llamativas, precio anterior), envía al ERP y permite reintentar los que fallaron. *(Hecho, aún no publicado.)*
- **Lista de precios**: catálogo por listas de precio y carga de precios de venta al público desde Excel.
- **Stock por almacén**: navegación ciudad → almacén → producto → lote, búsqueda global, botón para traer el stock actualizado del ERP y reporte en Excel.

### 5. Ventas

- **Listado de ventas**: por fechas, cliente o vendedor, con períodos rápidos, comparación contado/crédito, anuladas y devoluciones.
- **Detalle de la venta**: líneas de cada factura.
- **Buscador de ventas**: consulta por páginas a nivel de producto vendido.
- **Exportación a Excel**: inmediata, o enviada por correo cuando el rango de fechas es grande.
- **Actualizar ventas desde el ERP**: sincronización por rango de fechas.

### 6. Ofertas y promociones (con motor de precios)

- **Listado y detalle de ofertas**, con sus catálogos de apoyo (listas de precio, clases, estados) y buscador de productos.
- **Creación, edición y duplicado** de promociones con reglas y escalas, liquidaciones y packs; consulta de precios y costos de los productos durante la vigencia, con validación de margen.
- **Circuito de aprobación**: enviar, aprobar, rechazar o cancelar una oferta.
- **Packs**: vincular un pack con su código en el ERP.
- **Catálogo de ofertas en PDF** para compartir.
- **Motor de precios**: estado general, vista previa de lo que va a cambiar, ejecución inmediata (carga los precios de oferta en las listas del ERP), historial de ejecuciones y de precios aplicados, y resolución de conflictos cuando alguien cambió un precio a mano.

### 7. Trabajos programados

- **Panel de procesos automáticos** con su último resultado, tipos de proceso, alta de un nuevo proceso, habilitar/deshabilitar, historial y detalle de cada ejecución, y ejecución manual cuando se necesita.

### 8. Fuerza de ventas

- **Jerarquía de vendedores**: organigrama jefe → supervisor → vendedor, con búsqueda, vacantes, mover personas y vincular cada vendedor con su usuario del portal.
- **Avance diario de ventas**: tarjetas por vendedor con ritmo y tendencia, por equipo y ciudad, facturas del día y gráfica del mes contra el ritmo ideal.
- **Historial de clientes**: todas las ventas de un cliente, separadas en crédito y contado, cruzadas con su deuda pendiente.
- **Asistencia**: calendario mensual por vendedor, tipos de justificación, registrar y editar justificaciones, historial en Excel.
- **Cobertura de visitas**: vendedores de preventa activos en el día, clientes asignados, visitas realizadas contra pedidos, primera marcación, mapa del recorrido con rastro GPS por hora, vista satélite y ruta sugerida para los clientes sin visitar.

### 9. Comisiones

- **Configuración de comisiones**: crear, editar, activar/eliminar, consultar por año y duplicar un período; catálogos de vendedores (con su historial) y líneas de producto.
- **Plantilla mensual**: matriz vendedor/supervisor por categoría.
- **Libro de comisiones**: objetivo, porcentaje y exigencia por vendedor y categoría; borrador, copia entre períodos, importación/exportación en Excel, estado del período, marcar como pagado, reabrir e historial de cambios.
- **Resultado de comisiones**: cálculo para vendedores y supervisores con totales y exportación a Excel.
- **Cobranzas**: listado, importación por Excel y actualización de la cobranza desde el ERP por mes.

### 10. Finanzas

- **Cuentas por cobrar**: cartera consolidada vendedor → cliente → documento, porcentaje en mora, cobrado por mes, calendario; cartera de un cliente puntual.
- **Compromisos de pago**: registrar un compromiso y reprogramarlo.
- **Facturas por artículo**: elegir un producto (o cliente) y ver todas sus ventas.
- **Facturas SIAT**: subir el archivo de notas de crédito/débito y verificar los documentos contra Impuestos.

### 11. Marketing: Pedido de Presupuesto Publicitario (PPP)

- **Listado y detalle** de solicitudes con filtros y numeración automática.
- **Creación y edición** con muchas líneas (carga por lote, pegar códigos, deshacer), productos con su stock por almacén y servicios.
- **Catálogos del formulario**: partidas, glosas, formas de pago, canales; altas rápidas de glosa, forma de pago y proveedor; administración de proveedores y servicios; lista de aprobadores y buscador de usuarios para enviar copias.
- **Circuito de aprobación**: aprobar, rechazar, devolver, observar y cancelar.
- **Respaldo y cierre**: presentar el respaldo, corregirlo y finalizar la solicitud con su referencia de salida.
- **Documentos**: adjuntos, PDF de la solicitud, expediente completo, historial de correos enviados y reenvío de correo.
- **Grupos de PPP**: crear y editar grupos, enviarlos a aprobación, resolverlos en bloque y cerrarlos.
- **Aprobación desde el correo, sin entrar al portal**: el aprobador resuelve una solicitud o un grupo desde el enlace del correo, y puede ver el grupo y el PDF antes de decidir. El enlace es de un solo uso.

### 12. Reportes de gestión (BI)

- **Reporte de ventas**: ventas contra objetivo, acumulado del año, promedio móvil y proyección de cierre; por ciudad, vendedor y marca; cumplimiento de cada vendedor dentro de cada categoría y detalle de productos por categoría; versión para celular.
- **Matriz de ventas anual**: categoría → subcategoría → familia → artículo, por cliente, almacén o ciudad, en bolivianos o unidades, con devoluciones, gráfica diaria y semáforo.
- **Segmentación de clientes**: segmentos, ranking por cantidad de compras, crecimiento de clientes nuevos y **recuperación de clientes** (perdidos y recuperables, con orden de prioridad).
- **Analítica por cliente y vendedor**: matriz artículo por vendedor, clientes que compran o podrían comprar según su clasificación, artículos comprados por un cliente.
- **Segmentación de artículos**: por categoría, clientes de cada artículo y venta por artículo (vendidos, sin venta, nunca vendidos) con su stock.
- **Cobertura de artículos**: qué productos llega a colocar cada vendedor en cada cliente (resumen, detalle y matriz).
- **Márgenes**: por categoría y gestión, contra el porcentaje objetivo, con tendencia entre años.
- **Competencia**: comparación de precios con dos cadenas de la competencia y alertas cuando el precio queda desalineado.
- **Inventario**: días de inventario por marca y almacén, con semáforo.

### 13. Precios de la competencia (captura de datos)

- **Cadena de farmacias**: consultar su catálogo, actualizarlo por marca y guardar la equivalencia entre sus productos y los de Colher.
- **Cadena de supermercados**: productos con precios, precios por sucursal, guardar equivalencias, actualizar catálogo y productos, y configurar qué rubros/categorías se siguen.
- **Artículos activos del ERP** como base para hacer las equivalencias.

### 14. Actividades del área *(hecho, aún no publicado)*

- **Tablero tipo Kanban**, vista de lista, "Mi trabajo" y "Seguimiento", con datos del usuario, áreas, integrantes, estados, tipos y plantillas.
- **Gestión de la actividad**: crear, editar, mover de estado (indicando motivo), reabrir, cambiar visibilidad y responsables; detalle e historial.
- **Pasos (lista de verificación)**: agregar, marcar y eliminar.
- **Conversación**: comentarios con menciones e hilos (crear, editar, borrar) y reacciones.
- **Adjuntos**: subir, ver y eliminar archivos.
- **Configuración**: tipos de actividad (crear, editar, activar, fusionar), plantillas, estados por área (crear, editar, ordenar, definir el inicial, activar) y encargados de área.

### 15. Seguridad y usuarios

- **Estructura de permisos**: alta, edición, activación y eliminación de aplicaciones, módulos del menú, pantallas y permisos puntuales.
- **Roles y asignación**: consultar roles, ver los permisos de un rol o de un usuario y asignarlos.
- **Usuarios**: listado, detalle, alta, edición, activar/desactivar, envío de datos de acceso por correo, restablecer contraseña, historial de modificaciones y áreas de la empresa.

## Con qué sistemas se conecta

| Sistema | Para qué |
|---|---|
| **Servidor del Portal Colher (PortalColherAPI)** | Es su principal proveedor de datos (unas 215 de las 289 operaciones): ingreso, catálogo, ventas, stock, comisiones, finanzas, PPP, ofertas, trabajos programados, actividades, tablero de inicio. |
| **API de BI** | Los 23 reportes de gestión. |
| **API de Seguridad** | Usuarios, roles y permisos (30 operaciones). |
| **ERP TR4 (vía MiddlewareTr4)** | Traer stock, ventas y cobranzas; cargar ventas y cobranza por Excel; aplicar precios y ofertas en el ERP. |
| **DualBiz (preventa)** | Vendedores en ruta, visitas, cobertura y rastro GPS. |
| **Servicio de precios de la competencia (ScrappingAPI)** | Catálogos y precios de la competencia. |
| **SIAT (Impuestos)** | Verificación de notas de crédito/débito, a través del servidor del portal. |
| **Correo** | Avisos de precios pendientes, exportaciones grandes, circuito del PPP y envío de datos de acceso (los envía el servidor). |
| **Galería de archivos (GalleryAPI)** | Fotos de artículos y adjuntos, de forma indirecta. |

La publicación de cada versión es automática: al aprobar una versión, se instala en el servidor web de la empresa, se verifica que responda y se avisa por correo.

## Estado y avance

**Estado: En producción (mejora continua). Avance estimado: 85 %.**

- **Listo y en uso** (versión 3.16.0, del 14 de diciembre de 2026): unas 40 de las 45 pantallas. Incluye seguridad y usuarios, tablero de inicio, pedidos desde PDF, cargas masivas, catálogo con ficha única, precios, stock, ventas, ofertas con motor de precios, trabajos programados, fuerza de ventas completa (jerarquía, avance diario, historial, asistencia, cobertura con GPS), comisiones completas, 8 pantallas de reportes, precios de competencia, cuentas por cobrar, SIAT y PPP.
- **Hecho pero todavía no publicado**: el módulo de Actividades y la importación masiva de precios (aprobados, a la espera de la siguiente versión); avisos en tiempo real y un rediseño de cuentas por cobrar (aún en desarrollo).
- **Falta**: crear y editar artículos desde la ficha (espera una pieza del servidor), mostrar NIT y código de factura en el detalle de venta, el buscador de la pantalla de carga de ventas, pruebas automáticas y limpieza de restos de la plantilla original.

Por qué 85 % y no más: lo pendiente es acotado frente a lo construido, pero el portal sigue creciendo (aparecen módulos nuevos casi cada semana), así que el 100 % es una meta que se va moviendo. No tiene fecha de fin porque sigue en desarrollo activo: el último cambio importante es del 16 de diciembre de 2026.

## Línea de tiempo

### Antes del ingreso (equipo externo) — sep 2025 a abr 2026, 92 cambios

- **Sep 2025**: arranque del portal. Lectura de órdenes de compra en PDF, módulo de seguridad, roles y permisos, lista de clientes.
- **Oct 2025**: asistente de registro de pedidos completo (lectura, emparejamiento, precios, stock, confirmación) y cargas masivas de precio, stock, clientes y almacenes.
- **Nov 2025**: comisiones (configuración, resultado, cobranzas), primera versión de promociones, datos de entrega, usuarios.
- **Dic 2025**: precio promocional en el pedido; primera configuración de publicación automática.
- **Ene 2026**: permisos aplicados en todos los módulos, gestión de contraseñas, duplicar período de comisiones, historial de usuarios, exportación a Excel.
- **Feb 2026**: publicación automática al servidor de la empresa (versión 1.0.0), pedidos no atendidos, forma de pago (versión 2.0.0).
- **Mar 2026**: importación de ventas por Excel hacia el ERP, totales y porcentajes en resultados (versiones 2.1 a 2.4).
- **Abr 2026 (día 1)**: importación de cobranza (versión 2.5.0).

### Desde el ingreso — abr a dic 2026, 183 cambios (132 significativos, 51 menores)

- **Abr 2026**: primer ajuste tras el ingreso (24 de abril).
- **May 2026**: nacen los reportes de gestión (clientes, artículos, ventas con proyección) y la captura de precios de la competencia.
- **Jun 2026**: lista de precios desde Excel, stock por almacén con actualización desde el ERP (versión 3.0.0), márgenes, competencia, días de inventario, venta por artículo, alertas de precio, recuperación de clientes (versión 3.1.0).
- **Jul 2026**: jerarquía de vendedores, asistencia mensual, catálogo de artículos, edición de precios con aviso de pendientes, comisiones por supervisor.
- **Ago 2026**: módulo de ventas unificado, SIAT, matriz de ventas, cobertura de artículos, reporte de almacenes.
- **Sep 2026**: cuentas por cobrar con compromisos de pago, tablero de inicio con datos reales, plantilla mensual de comisiones, matriz artículo por vendedor.
- **Oct 2026**: PPP con aprobación por correo, justificaciones de asistencia, nuevo detalle de venta, nuevas promociones.
- **Nov 2026**: rediseño del tablero de inicio, libro de comisiones, trabajos programados, avance diario de ventas, historial de clientes, catálogo con galería, ofertas con motor de precios, publicación simplificada (versiones 3.2 a 3.9).
- **Dic 2026**: cobertura de visitas con mapa GPS, ficha única del artículo, comisión en el tablero, PPP con grupos y respaldo, módulo de Actividades e importación masiva de precios (versiones 3.10 a 3.16, más lo pendiente de publicar).

## Cambios menores después del cierre

Ninguno. El proyecto sigue activo y no tiene fecha de cierre.

## Pendientes y riesgos

**Pendientes**

1. Publicar Actividades, la importación masiva de precios y los últimos ajustes de PPP (ya aprobados, sin versión).
2. Terminar e integrar los avisos en tiempo real y el rediseño de cuentas por cobrar.
3. Habilitar el alta y la edición de artículos desde la ficha (depende del servidor del portal).
4. Mostrar NIT y código de factura en el detalle de venta.
5. Activar el buscador de la pantalla de carga de ventas (hoy dice "próximamente").
6. Retirar la pantalla de prueba de mapas, los restos de la plantilla original y archivos de publicación que ya no se usan.

**Riesgos**

- **Sin pruebas automáticas.** Cada versión se valida a mano; con 15 versiones en un mes, aumenta la posibilidad de que un cambio rompa algo que ya funcionaba.
- **Seguridad.** Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
- **Dependencia de una sola persona.** El portal es el sistema que más crece y lo mantiene una única persona; la documentación de apoyo aún no está totalmente centralizada.
- **Dependencia de otros sistemas.** Si el ERP, DualBiz o los servidores de datos no responden, las pantallas correspondientes quedan sin información.
