---
slug: portal-marketing-ppp
nombre: Presupuesto de marketing (PPP)
sistema: portal
tipo: proyecto
estado: En uso (mejora continua)
avance: 90
criticidad: Media
areas: [Marketing, Ventas, Gerencia, Almacén, Finanzas]
usuarios: "Marketing y el área comercial que solicitan presupuesto, las jefaturas que aprueban, Almacén que entrega el producto y quienes ejecutan los pagos."
horas_estimadas: 90
una_frase: "El circuito digital del Pedido de Presupuesto Publicitario: se solicita, se aprueba desde el Portal o desde el correo, Almacén lo ejecuta y queda el expediente completo con su respaldo."
analizado_hasta: 2026-12-18
---

## Qué es

El PPP (Pedido de Presupuesto Publicitario) es la solicitud para gastar presupuesto de marketing o comercial: qué se entrega (productos sin cargo o servicios), a quién se le paga, cuánto y para qué evento. Antes circulaba como una planilla de Excel por correo.

Este proyecto lo convierte en un circuito dentro del Portal: cada PPP tiene número único, un aprobador definido, estados claros (pendiente, aprobado, devuelto, rechazado, anulado, finalizado, respaldado), avisos automáticos por correo a quien corresponde y un expediente en PDF con todos sus documentos. El aprobador puede decidir desde el correo, sin entrar al Portal.

## Quién lo usa y para qué

- **Solicitantes (Marketing y área comercial):** crean sus PPP con ayuda del sistema (numeración, precios, stock e importes se completan solos), los agrupan por evento y saben en todo momento en qué estado están.
- **Aprobadores (jefaturas y Gerencia):** aprueban, devuelven para corregir o rechazan con un clic desde el correo o desde el Portal, y reciben cada mañana un recordatorio con sus pendientes.
- **Almacén:** recibe copia de los PPP aprobados que sacan producto, registra la salida al finalizarlos y puede observar una salida con problemas.
- **Quienes ejecutan pagos y servicios (Finanzas / Administración):** reciben copia de los PPP aprobados de las demás partidas para preparar el pago.
- **Consulta general:** Gerencia u otras áreas pueden ver todos los PPP, o solo los de producto o solo los de servicios, según el permiso.

El beneficio es cualitativo: el gasto de marketing queda ordenado y trazable (quién pidió, quién aprobó, cuándo salió y con qué respaldo), se elimina el ida y vuelta de planillas y ningún producto sale del almacén sin un PPP aprobado.

## Qué permite hacer

### Pantalla "PPP"

**Listado**
- Ver los PPP propios o todos, según el permiso; ver los de producto sin cargo y los de servicios por separado.
- Pestañas por estado, buscador por evento o número, filtros por tipo, partida, grupo y fechas (últimos 30 días por defecto) y "solo los míos".
- Dos vistas: PPP individuales y carpetas de grupos, con cantidad, importe y estados de cada grupo.
- Indicador del respaldo: pendiente, vencido, a tiempo o atrasado.

**Crear y editar (solicitante)**
- Nuevo PPP con número, fecha, trimestre, importes y totales calculados por el sistema.
- Elegir tipo (marketing o comercial), partida presupuestaria, glosa, evento, ciudad y aprobador (nunca uno mismo).
- En la partida de producto sin cargo: almacén de salida con el stock de cada producto y aviso si se pide más de lo que hay.
- En las demás partidas: proveedor, forma de pago, número de cuenta y fecha de pago.
- Cargar las líneas del pedido desde el catálogo de productos, pegando códigos desde Excel, como línea libre (por ejemplo, material promocional) o como servicio (impulsadoras, publicidad móvil); edición de muchas líneas a la vez y deshacer.
- Adjuntar cotizaciones, facturas, fotos y documentos (hasta 20 archivos).
- Elegir quiénes reciben copia al finalizar, incluso correos externos.
- **Clonar** un PPP anterior para no empezar de cero.
- Editar mientras está pendiente o devuelto; anular un PPP propio; devolver uno propio ya aprobado si detecta un error.

**Aprobar**
- Aprobar, devolver para corregir (con motivo) o rechazar (con motivo, definitivo) desde tres lugares: el correo, el listado o el detalle.
- Desde el correo no hace falta iniciar sesión; el enlace vale 24 horas y sirve una sola vez.
- "Aprobar y abrir el siguiente" para recorrer los pendientes.
- Anular un PPP aprobado.
- Recordatorio diario por correo, a las 8:30, a cada aprobador con pendientes.

**Grupos de PPP**
- Crear y editar grupos para juntar los PPP de un mismo evento.
- Enviar todo el grupo al aprobador en un solo correo; reenviar solo los pendientes cuando se agregan o corrigen PPP.
- El aprobador revisa el grupo en una página con las líneas, el PDF y los adjuntos de cada PPP y decide uno por uno; también puede resolverlo desde el Portal.
- El solicitante recibe un solo correo con el resultado de cada PPP.
- Cerrar el grupo cuando ya no tendrá PPP nuevos.

**Ejecutar y cerrar**
- **Finalizar** un PPP aprobado cuando ya salió el producto o se entregó el pago, con referencia y documentos de la salida (obligatorios cuando sale producto).
- **Observar** un PPP finalizado si hubo un problema en la salida, con motivo.
- Quien prepara la salida o el pago puede devolver un PPP aprobado si algo está mal.
- **Respaldo** (cuando sale producto): subir las fotos o actas que prueban la entrega, con fecha comprometida y control de cumplimiento; corregir el respaldo con motivo.

**Documentos y comunicación**
- PDF del PPP con el formato oficial y la firma del aprobador; si está anulado, lleva la marca "ANULADO".
- **Expediente** en un solo PDF: la hoja del PPP y todos sus adjuntos, listo para imprimir.
- Línea de tiempo de estados: quién hizo cada cambio, cuándo y con qué motivo.
- Historial de correos: qué se envió, a quién y por qué.
- Copias automáticas por correo según la partida: salida de producto, ejecución de pagos, finalización con producto y sin producto, y encargado del almacén.
- Reenviar el correo del estado actual.

**Catálogos administrables**
- Partidas presupuestarias, glosas, formas de pago, proveedores (crear, editar, dar de baja y reactivar) y servicios.
- Altas rápidas de glosa, proveedor y forma de pago desde el propio formulario.

## Estado y avance

**En uso (mejora continua), 90 %.** El circuito completo está construido: solicitud, aprobación por correo y por Portal, grupos, devoluciones, finalización, observaciones, respaldo, expediente, historial y recordatorios. Es el módulo más activo del último trimestre, con cambios hasta el 17 de diciembre de 2026 que responden a pedidos de los usuarios.

Lo que falta:
- Publicar en el Portal los últimos ajustes de pantalla, ya aprobados (respaldo, cierre manual de grupos).
- Recordatorio automático de respaldos vencidos (hoy solo se ve la etiqueta en el listado).
- Reportes de gestión del gasto: por partida, tipo, marca, evento y trimestre.
- Capacitación formal: existe una guía de uso escrita; el video está pendiente.

## Línea de tiempo

Inicio: 24 de septiembre de 2025 (primeros preparativos del equipo externo, menos de 1 hora registrada). El módulo en sí se construyó desde octubre de 2026. Sin fecha de fin.

### Antes del ingreso

| Mes | Hitos |
|---|---|
| 2025-09 a 2025-10 | Preparativos mínimos de catálogos de apoyo (proveedores). Sin funcionalidad para el usuario. |

### Desde el ingreso (abr 2026 a dic 2026)

| Mes | Hitos |
|---|---|
| 2026-04 | Ajuste menor de preparación. |
| 2026-10 | Nace el módulo: registro del PPP, catálogos, PDF oficial, aprobación por correo (aprobar o rechazar) y almacén de salida. |
| 2026-11 | Estado finalizado con aviso al solicitante; formas de pago editables; tipo marketing o comercial; reenvío de correos; adjuntos; servicios en las líneas; administración de proveedores; copias de finalización según la partida; quién puede ver qué según la partida. |
| 2026-12 | Fecha de elaboración editable al crear; grupos de PPP con un solo correo al aprobador y página de revisión; devolver para corregir, anular, observar y respaldo; línea de tiempo de estados; expediente en un solo PDF; historial de correos y recordatorio diario; permisos de consulta separados para producto y servicios; cierre manual de grupos; marca de anulado y firma del aprobador en el PDF. |

## Horas estimadas

- **Base registrada:** 17,6 horas en 19 días con actividad; 17 de ellas desde el ingreso (octubre 2,5; noviembre 8,5; diciembre 5,2) y 0,6 antes.
- **Ajuste:** la base subestima claramente. En esos 19 días se construyeron unas 50 funciones, un circuito con nueve estados, cinco tipos de correo con sus copias automáticas, aprobación sin iniciar sesión, grupos, expediente en PDF y una guía de uso completa. Hubo 31 cambios importantes, muchos originados en reuniones y pedidos de los usuarios, y ese tiempo de análisis y coordinación no queda en el historial.
- **Estimación: 90 horas**, prácticamente todas desde el ingreso: unas 70 de construcción asistida por IA y unas 20 de análisis con Marketing y Almacén, pruebas, puesta en producción y documentación para el usuario.

## Pendientes

- Publicar los últimos ajustes de pantalla ya aprobados.
- Recordatorio automático por correo de respaldos vencidos.
- Reportes del gasto de marketing por partida, tipo, marca, evento y trimestre, y control contra el presupuesto asignado.
- Video de capacitación y difusión de la guía de uso.
- Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
