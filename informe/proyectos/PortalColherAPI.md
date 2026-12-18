---
repo: PortalColherAPI
nombre: "Portal Colher (servidor central)"
categoria: Producto
tipo_medicion: medible
estado: En producción (mejora continua)
avance: 82
criticidad: Alta
fecha_creacion_repo: 2025-09-06
fecha_inicio: 2025-09-09
fecha_inicio_ingreso: 2026-04-09
fecha_fin: null
ultimo_commit: 2026-12-17
commits_significativos: 118
commits_menores: 70
endpoints: 283
pantallas: 17
integra_con: [ERP TR4, Portal Colher (sitio web), Almacén de archivos, Lectura de documentos con IA, Reportes de BI, Inicio de sesión central, Tareas automáticas, SIAT, Microsoft 365 (correo), DualBiz (preventa), Power BI / Excel]
una_frase: "Es el motor que hace funcionar el Portal Colher: calcula, guarda y envía todo lo que ventas, finanzas, marketing, almacén y jefaturas ven y hacen en el portal."
analizado_hasta_sha: a76eedc
analizado_el: 2026-12-18
---

## Qué es

Es el servidor central del Portal Colher. El portal que usa el personal en el navegador es solo la "cara"; este sistema es el que está detrás: consulta los datos del ERP, aplica las reglas del negocio (quién puede ver qué, quién aprueba qué), guarda la información y envía los correos y reportes automáticos.

Hoy concentra 283 funciones agrupadas en 17 módulos de negocio, desde el reporte diario de ventas hasta la aprobación de pedidos de marketing y el gestor de actividades por área. Está en producción y se actualiza con frecuencia (versión 9.0.0 publicada el 17 de diciembre de 2026).

## Para qué le sirve a la empresa

- **Información comercial sin pedirla a Sistemas.** Cada vendedor, supervisor y jefe recibe por correo su reporte diario de ventas, cobranza y acumulado del año, y puede consultar lo mismo en el portal. Esto reemplaza reportes que antes se armaban a mano.
- **Comisiones calculadas con una sola regla.** Los objetivos y porcentajes se configuran una vez al mes, el sistema calcula la comisión de cada vendedor y supervisor, les envía el detalle y permite cerrar el mes para que nadie lo modifique después. Reduce discusiones y errores de cálculo.
- **Cartera a la vista.** Cuentas por cobrar por vendedor y por cliente, con registro de promesas de pago. Permite hacer seguimiento a la cobranza con datos del día.
- **Precios y ofertas controlados.** Los cambios de precio y las ofertas pasan por aprobación, se aplican automáticamente en el ERP y quedan registrados (quién, cuándo y cuánto). Al terminar una oferta, el precio original se restaura solo. Evita precios mal cargados o promociones que quedan activas por olvido.
- **Aprobaciones de marketing ordenadas.** Los Pedidos de Promoción y Publicidad (PPP) dejan de circular en Excel y correo: tienen flujo de aprobación, expediente en PDF, historial y recordatorios diarios. El aprobador puede decidir desde el enlace del correo.
- **Seguimiento del trabajo por área.** El gestor de actividades permite ver qué está pendiente, quién lo tiene y cuánto demora, con reportes de efectividad.
- **Menos trabajo manual repetitivo.** Carga de pedidos a partir de la orden de compra del cliente (leída con inteligencia artificial), descarga masiva de facturas del SIAT, reporte de stock por almacén y control de asistencia.

No hay mediciones formales de horas ahorradas. El beneficio se describe de forma cualitativa: procesos que antes dependían de planillas, correos y pedidos puntuales a Sistemas ahora son automáticos o de autoservicio.

## Funcionalidades

### 1. Acceso y permisos (6 funciones)
- Inicio de sesión con usuario y contraseña, y renovación automática de la sesión.
- Consulta de los permisos del usuario: qué módulos, pantallas y acciones puede usar.
- Perfil comercial del usuario: si es vendedor, supervisor o jefe, y qué vendedores le corresponde ver.
- Verificación puntual de si un usuario tiene permiso para una acción.
- Buscador de usuarios activos, usado al elegir aprobadores o responsables.

### 2. Tablero de indicadores (14 funciones)
- Ventas del mes, con desglose por semana y por día.
- Ranking de artículos más vendidos y a qué clientes se vendió cada uno.
- Venta neta por categoría.
- Cantidad de facturas del mes frente al mes anterior, y facturas por forma de pago (crédito, contado, etc.).
- Clientes atendidos y clientes nuevos del mes frente al anterior.
- Productos distintos vendidos, comparados con el mismo mes del año pasado, y productos nuevos.
- Ticket promedio por factura.
- Cobranza del mes, cartera por cobrar y mora.
- Facturado en el año frente al mismo tramo del año anterior.
- Venta real frente a la meta del mes.
- Comisión del mes del propio vendedor o supervisor, con su detalle.
- Asistencia propia del mes: días trabajados, ausencias, atrasos y horas.

### 3. Ventas (5 funciones)
- Correo diario de ventas para cada persona según su rol, con anulaciones, cobranza y acumulado del año.
- Consulta de ventas con filtros (lista de facturas).
- Consulta del detalle de una o varias ventas, línea por línea.
- Consulta avanzada que combina filtros de factura y de producto, con resultados por páginas.
- Exportación a Excel de todo lo filtrado; el archivo se prepara en segundo plano y llega por correo.

### 4. Vendedores y jerarquía comercial (4 funciones)
- Árbol comercial: jefe, supervisores y vendedores.
- Avance diario de ventas por vendedor (lo mismo que el correo diario, en pantalla).
- Cambio de a qué supervisor reporta cada vendedor.
- Vinculación de un usuario del portal con su código de vendedor del ERP.

### 5. Comisiones (20 funciones)
- Configuración de comisiones por vendedor, categoría y mes: crear una, crear varias a la vez (con detección de duplicados), editar, activar o desactivar, listar.
- Copia de la configuración de un mes o de un año completo a otro periodo.
- Plantilla editable tipo grilla (vendedor por categoría, agrupada por supervisor) que se guarda de una sola vez.
- Reporte de comisiones de vendedores y supervisores.
- Envío del reporte por correo a todos, o a una sola persona.
- Cierre del mes: marcarlo como pagado bloquea toda edición; se puede consultar su estado y reabrirlo con un comentario obligatorio.
- Historial de cambios de objetivos y porcentajes.
- Catálogos de apoyo: lista de vendedores, ficha de un vendedor, historial de comisiones por vendedor y global, y líneas o categorías de productos.

### 6. Cartera y cobranza (4 funciones)
- Cartera consolidada: vendedor, cliente, documento y pagos, por rango de fechas.
- Cartera completa de un cliente (pendiente, cancelada y anulada).
- Registro de una promesa de pago sobre un documento.
- Actualización de la promesa: monto, fecha, comentario o estado.

### 7. Clientes (9 funciones)
- Catálogo de clientes, indicando si compran a crédito; consulta de un cliente y de varios a la vez.
- Alta masiva de clientes, edición de datos y direcciones, activación o desactivación.
- Canales de venta.
- Asignación de los correos de contacto del cliente para notificaciones.
- Envío a clientes de la política de devoluciones.

### 8. Artículos, catálogo y precios (22 funciones)
- Lista de artículos, con stock total, con precios (catálogo), con dimensiones y peso, y con imágenes.
- Stock actual por almacén y lote, e histórico de stock (por mes o por día).
- Historial de cambios de un artículo.
- Ficha de marketing: consulta y edición de los atributos descriptivos del producto.
- Fotos de producto: ver, subir, marcar la principal, reordenar y eliminar.
- Migración inicial de fotos desde una carpeta (herramienta temporal, por retirar).
- Carga de precios de venta al público desde un archivo Excel.
- Cambios de precio: aplicarlos en el ERP dejando registro de auditoría, ver los pendientes de comunicar, enviar el aviso por correo con un PDF por lista de precios, reintentar avisos fallidos y generar un PDF de cambios solo para los productos elegidos.

### 9. Almacenes y stock (15 funciones)
- Almacenes: listar, crear, alta masiva, editar, activar o desactivar, filtrar por departamento y ver su información de stock.
- Stock: de una lista de artículos, de un artículo en todos los almacenes, de todos los artículos de un almacén, y carga masiva.
- Catálogos geográficos: departamentos y ciudades.
- Reporte de stock por almacén y lote en Excel: envío automático por correo a la lista de difusión, o descarga directa.

### 10. Asistencia (6 funciones)
- Reporte mensual de marcaciones del personal de campo.
- Mis marcaciones: detalle día por día del propio usuario.
- Historial de asistencia en Excel por rango de fechas.
- Justificaciones: lista de motivos, registrar una justificación y corregirla.

### 11. Pedidos desde la orden de compra del cliente (7 funciones)
- Lectura de la orden de compra en PDF con inteligencia artificial y cruce automático con el catálogo: códigos, precios y stock.
- Consulta de las condiciones de crédito y plan de pago del cliente.
- Equivalencias manuales entre el código del cliente y el artículo de Colher: consultar y crear.
- Registro del pedido en el ERP.
- Lista de pendientes: guardar y consultar los productos que no se pudieron registrar (sin equivalencia, sin precio o sin stock).

### 12. Facturas SIAT (3 funciones)
- Descarga masiva de facturas desde Impuestos Nacionales a partir de una lista; llegan en un archivo comprimido por correo.
- Lo mismo para notas de débito y crédito, a partir del archivo exportado del SIAT o del reporte del ERP.

### 13. Ofertas y motor de precios (21 funciones)
- Listado y detalle de ofertas: promociones, liquidaciones y packs, con sus reglas, escalas y bonificaciones.
- Productos que hoy están en alguna oferta.
- Ciclo de una oferta: crear borrador, editar, duplicar, enviar a aprobación, aprobar, rechazar con motivo y anular.
- Packs: vincular el código creado en el ERP para dejar el pack aprobado.
- Catálogo de ofertas en PDF con formato de volante (omite productos sin stock).
- Catálogo mensual de promociones y liquidaciones generado automáticamente.
- Apoyo al formulario: catálogos de opciones y buscador de artículos con stock, costo y precio.
- Motor de precios: resumen de su estado, simulación de lo que haría sin aplicar nada, ejecución (carga y restaura precios en el ERP según las fechas de cada oferta), historial de ejecuciones, detalle de precios cargados y resolución de conflictos cuando alguien cambió un precio a mano.

### 14. Pedidos de Promoción y Publicidad, PPP (50 funciones)
- Registro: crear un PPP, corregirlo mientras está pendiente, obtener el número siguiente y adjuntar fotos o documentos.
- Consulta: listado por fechas, detalle completo, PDF con el formato oficial (marcado como anulado si corresponde), expediente en un solo PDF con sus adjuntos e historial de correos enviados.
- Aprobación desde el portal: aprobar, rechazar con motivo, devolver para corrección y anular.
- Aprobación desde el correo, sin entrar al portal: decidir un PPP por enlace, o revisar un grupo completo en una página con sus PDF y decidir uno por uno.
- Ejecución y respaldo: subir el respaldo, corregirlo si fue observado, observación por parte de almacén y marcar como finalizado.
- Grupos de PPP: crear, editar, listar, ver, cerrar, enviar todo el grupo al aprobador en un solo correo y resolver el grupo desde el portal.
- Comunicación: reenviar el correo del estado actual y recordatorio diario automático a cada aprobador con sus pendientes.
- Catálogos administrables: partidas presupuestarias, glosas, proveedores, formas de pago y servicios (consultar, crear y editar cada uno), además de aprobadores, estados y tipos de PPP.

### 15. Gestor de actividades por área (86 funciones)
- Trabajo diario: tablero de tarjetas por área, "mi trabajo" (lo asignado y lo solicitado), búsqueda e historial, seguimiento de actividades con sus sub-actividades y detalle de cada una.
- Gestión de una actividad: crear, editar, mover de estado, reabrir con motivo, cambiar la visibilidad y cambiar responsables. Si dos personas modifican lo mismo a la vez, el sistema avisa en lugar de pisar el cambio.
- Lista de pasos: agregar, marcar y quitar.
- Conversación: mensajes con respuestas y menciones, edición y borrado de mensajes propios, reacciones, y adjuntos (subir, descargar y quitar).
- Avisos: contador de novedades en tiempo real, lista de avisos y marcarlos como vistos.
- Configuración por área: tipos de actividad (crear, renombrar, activar, fusionar), plantillas con pasos predefinidos, columnas del tablero (crear, editar, ordenar, definir la inicial, activar) y encargados de área.
- Reuniones y eventos: tipos de evento con sus participantes habituales; crear, editar, borrar, cerrar y reabrir eventos; temas tratados (agregar, editar, ordenar, quitar, con adjuntos); convertir una nota en actividad; y verificación de qué falta para cerrar la reunión.
- Actividades recurrentes: programar tareas diarias, semanales o mensuales, ver próximas fechas, pausarlas y revisar los ciclos generados.
- Reportes de efectividad: resumen general, por área, por persona (asignadas, hechas, vencidas, porcentaje a tiempo), por tipo, tiempo promedio en cada estado y datos para Excel o Power BI.

### 16. Procesos automáticos y panel de control (8 funciones)
- Registro de los procesos programados (qué se ejecuta, con qué frecuencia y a qué hora) y habilitación o pausa de cada uno.
- Panel con el resultado de la última ejecución, historial, detalle de una ejecución y opción de volver a ejecutar en el momento.
- Procesos que hoy corren solos: correo diario de ventas, correo de comisiones a inicio de mes, reporte de stock, recordatorio de PPP pendientes (8:30), motor de ofertas, actividades recurrentes y avisos de cambios de precio.

### 17. Servicios comunes de la plataforma (3 funciones)
- Envío de notificaciones por correo con el diseño del portal; lo usan también los demás sistemas de Colher para avisar sus publicaciones.
- Cola de correos con reintentos automáticos cuando un envío falla.
- Verificación de que el sistema está en línea, usada en cada publicación.

## Con qué sistemas se conecta

| Sistema | Para qué |
|---|---|
| ERP TR4 (a través de MiddlewareTr4) | Leer ventas, cartera, artículos, stock y clientes; aplicar cambios de precio y registrar pedidos |
| Portal Colher (aplicación web) | Es su único servidor: todo lo que se ve en el portal sale de aquí |
| GalleryAPI | Guardar fotos de productos y adjuntos de PPP y actividades |
| MiddlewareIA | Leer con inteligencia artificial las órdenes de compra en PDF |
| BusinessIntelligenceAPI | Base del reporte diario de ventas |
| API de accesos | Usuarios y permisos del portal |
| API Job (programador de tareas) | Dispara los procesos automáticos a su hora |
| SIAT (Impuestos Nacionales) | Descarga de facturas y notas de débito y crédito |
| Microsoft 365 | Envío de todos los correos |
| DualBiz | Marcaciones de asistencia del personal de campo |
| Power BI y Excel | Exportaciones de ventas, asistencia y actividades |
| Publicación automática de los demás sistemas | Usan este servidor para enviar sus avisos por correo |

## Estado y avance

**Estado: En producción (mejora continua). Avance: 82 %.**

El sistema crece por módulos. El porcentaje mide cuánto del alcance identificado está terminado y en uso, y cuánto falta para considerarlo cerrado y estable.

**Listo y en uso:**
- Acceso, permisos, procesos automáticos, correos y publicación automática.
- Ventas, vendedores y tablero de indicadores.
- Comisiones con cierre de mes.
- Cartera y promesas de pago.
- Artículos, fotos, catálogo y cambios de precio aplicados al ERP.
- Almacenes, stock, asistencia, SIAT y clientes.
- PPP de Marketing, con grupos y aprobación por correo.
- Ofertas con motor de precios (segunda versión).

**Lo que falta para llegar al 100 %:**
- **Gestor de actividades:** se publicó entre el 15 y el 17 de diciembre. Funciona, pero todavía no pasó por un periodo de uso real que permita darlo por estable.
- **Pedidos agrupados de clientes:** está diseñada la estructura de datos, pero aún no hay funciones construidas.
- **Pruebas automáticas:** no existen. Cada cambio se verifica a mano.
- **Limpieza técnica:** hay mejoras internas identificadas, pendientes de aplicar.
- **Detalles menores:** envío del reporte de stock individual por encargado, retiro de una herramienta temporal de migración de fotos y una mejora interna de la conexión con el ERP que está lista pero sin publicar.

Evidencia del ritmo: 39 versiones publicadas desde febrero de 2026, 24 de ellas en las últimas ocho semanas.

## Línea de tiempo

Inicio real del trabajo: 9 de septiembre de 2025. El repositorio se creó desde una plantilla, por lo que su fecha de creación no refleja el inicio. Proyecto en curso, sin fecha de fin.

### Antes del ingreso (equipo externo, sep 2025 a mar 2026)

| Mes | Hitos |
|---|---|
| 2025-09 | Arranque del proyecto. Lectura de facturas y órdenes de compra con inteligencia artificial. Catálogo de clientes |
| 2025-10 | Cruce de la orden de compra con el catálogo y equivalencias manuales. Stock, almacenes y clientes. Actualización masiva de precios |
| 2025-11 | Primera versión de promociones. Comisiones: configuración, reporte e historial. Registro del pedido en el ERP. Primer registro de procesos automáticos |
| 2025-12 | Ajustes de entornos y orden interno |
| 2026-01 | Inicio de sesión y permisos por usuario. Comisiones en lote y copia entre periodos |
| 2026-02 | Publicación automática (versión 1.0.0). Lista de pedidos no registrados |
| 2026-03 | Ajustes en comisiones, inventario por tipo de almacén y supervisores |

### Desde el ingreso (abr 2026 a dic 2026)

| Mes | Cambios significativos / menores | Hitos |
|---|---|---|
| 2026-04 | 6 / 3 | Reporte de stock de almacenes por correo. Direcciones de clientes y envío de la política de devoluciones |
| 2026-05 | 0 / 0 | Sin cambios |
| 2026-06 | 5 / 0 | Catálogo de artículos con precios. Carga de precios al público desde Excel |
| 2026-07 | 13 / 1 | Módulo de Vendedores. Módulo de Ventas con correo diario por rol. Asistencia mensual. Cambios de precio aplicados al ERP con auditoría. Cartera integrada al reporte diario |
| 2026-08 | 8 / 4 | Exportación de ventas a Excel. Descarga de facturas y notas del SIAT. Reporte de stock por almacén y lote |
| 2026-09 | 11 / 3 | Cartera consolidada y promesas de pago. Reporte y correo de comisiones unificados. Primer tablero de indicadores. Plantilla editable de comisiones |
| 2026-10 | 18 / 16 | Módulo PPP con aprobación por correo. Primera versión del nuevo módulo de ofertas. Notificaciones comunes para todos los sistemas. Versiones 2.0.x |
| 2026-11 | 32 / 28 | PPP ampliado (finalización, servicios, adjuntos, proveedores). Tablero completo. Cierre de mes de comisiones. Panel de procesos automáticos. Fotos de artículos. Ofertas versión 2 con motor de precios. Cartera por cliente. Versiones 3.0.0 a 5.4.1 |
| 2026-12 | 25 / 15 | Catálogo de ofertas en PDF. Ficha de marketing del artículo. Grupos de PPP. Gestor de actividades completo (tablero, recurrentes, reuniones, reportes, avisos en tiempo real). Cola de correos. Versiones 6.0.0 a 9.0.0 |

## Cambios menores después del cierre

Ninguno. El proyecto sigue activo, por lo que no tiene fecha de cierre.

## Pendientes y riesgos

**Pendientes funcionales**
- Estabilizar el gestor de actividades con el uso real de las áreas.
- Construir el módulo de pedidos agrupados de clientes (hoy solo está el diseño).
- Envío del reporte de stock individual a cada encargado de almacén.
- Retirar la herramienta temporal de migración de fotos.
- Publicar la mejora interna de la conexión con el ERP, que está terminada pero sin incorporar.

**Riesgos**
- **Continuidad:** una sola persona mantiene un sistema del que dependen comercial, finanzas, marketing y las jefaturas. Si esa persona no está disponible, no hay reemplazo inmediato.
- **Sin pruebas automáticas:** cada publicación depende de la revisión manual. Con el ritmo actual de versiones, aumenta la probabilidad de que un cambio afecte algo que ya funcionaba.
- **Seguridad:** mejoras de seguridad pendientes (detalle en documento interno del área de TI). Es trabajo acotado y debe priorizarse.
- **Dependencias de operación:** los procesos automáticos dependen de un programador de tareas externo y las publicaciones dependen de un único servidor de despliegue.
- **Módulo recién lanzado:** el gestor de actividades se construyó y publicó en pocos días; es esperable que aparezcan ajustes en las primeras semanas.
