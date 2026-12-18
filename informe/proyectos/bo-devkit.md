---
slug: bo-devkit
nombre: Kit de desarrollo asistido por IA (DevKit)
sistema: plataforma
tipo: backoffice
estado: Operativo (mejora continua)
avance: null
criticidad: Media
areas: [TI]
usuarios: "El área de TI y su asistente de programación con inteligencia artificial, cada vez que se trabaja sobre cualquier sistema."
horas_estimadas: 75
una_frase: "El manual vivo del área de TI: explica cómo funciona cada sistema de Colher y automatiza la forma estándar de construirlos y publicarlos."
analizado_hasta: 2026-12-18
---

## Qué es

Es el lugar único donde TI guarda dos cosas. Primero, la explicación de cómo funciona cada sistema de Colher: qué hace cada función, qué reglas de negocio aplica y qué permisos exige. Segundo, los procedimientos paso a paso para lo que se repite en todos los sistemas: registrar un cambio, comprobar que funciona y publicarlo.

Lo usan la persona que desarrolla y su asistente de inteligencia artificial. Antes de tocar un módulo, el asistente lee sus reglas; al terminar, sigue el procedimiento estándar. Es lo que permite que una sola persona mantenga y haga crecer un número grande de sistemas sin perder el orden. Se creó íntegramente después del ingreso.

## Quién lo usa y para qué

- **TI.** Trabaja más rápido y con menos errores: no hay que redescubrir cómo funciona un módulo cada vez, y publicar sigue siempre los mismos pasos.
- **Gerencia, de forma indirecta.** Es el principal resguardo de continuidad del área. El conocimiento de los sistemas deja de estar solo en la cabeza de una persona: quien se incorpore, o un proveedor externo, puede entender un módulo leyendo su documentación.
- **Todas las áreas usuarias, de forma indirecta.** Las reglas que cada área acordó (cómo se calcula una comisión, quién aprueba un presupuesto, qué ve cada vendedor) quedan escritas y se respetan en los cambios siguientes.

No hay cifras medidas de horas ahorradas. El beneficio es de orden, de menor riesgo operativo y de menor dependencia de una sola persona.

## Qué permite hacer

### Documentación de cada sistema (unos 86 documentos)

- **Portal, 37 documentos:** ingreso y perfil del vendedor, permisos, presupuesto publicitario (funcionamiento, datos y guía de usuario), motor de ofertas, plan del módulo de precios, Actividades, tablero de ventas, finanzas y cartera, consulta y exportación de ventas, avance diario y correo diario, comisiones, asistencia, catálogo y ficha del artículo, cambios de precio, jerarquía de vendedores, facturas de Impuestos, lectura de órdenes de compra, pedidos, trabajos programados, adjuntos y correo central.
- **Reportes de gestión, 22 documentos:** analítica de cliente, clientes por artículo, recuperación de clientes, cobertura por vendedor, alertas de precio, reportes de ventas, matriz de ventas, competencia, días de inventario y márgenes, más dos tableros especificados y aún no construidos.
- **App de ventas en campo:** especificación funcional, qué datos vienen del ERP y cuáles son propios, y las funciones del teléfono (jornada, trayecto, cierre del día y fotos).
- **Precios de la competencia, 5 documentos:** catálogo, emparejamiento de productos de una cadena de supermercados y clasificación por rubro.
- **Inicio de sesión, usuarios y permisos, almacén de archivos y puentes con el ERP y con la herramienta de preventa:** uno o dos documentos cada uno.

### Reglas comunes a todos los sistemas (10 documentos)

Cómo consultar datos de forma uniforme, cómo hacer que las pantallas carguen más rápido, cómo crear un permiso nuevo, cómo avisar por correo cuando falla un proceso automático, cómo guardar archivos en el almacén central, cómo calcular el acumulado del año frente al año anterior y cómo numerar y publicar cada entrega.

### Procedimientos automatizados (10)

- **Registro ordenado de cambios:** separa los cambios por módulo, les asigna numeración y los deja listos para revisión.
- **Publicación en producción:** solo procede si no quedan cambios sin revisar y pide confirmación antes de publicar.
- **Creación y revisión de la publicación automática** de cada sistema.
- **Comparación con la base común:** señala qué piezas de un sistema están iguales, ampliadas, distintas o faltantes respecto del molde.
- **Reglas de construcción** que se aplican solas al escribir una función nueva.
- **Verificación de que el sistema funciona** antes de dar un cambio por terminado.
- **Revisión de que no se filtre información sensible** al guardar la propia documentación.
- **Guías especializadas:** comisiones, app de ventas en campo y diseño de pantallas.

## Estado y avance

**Operativo (mejora continua).** Como back office no se mide en porcentaje: no tiene un alcance cerrado, crece con cada cambio de los sistemas.

Qué se mantiene y con qué frecuencia:

- **Documentación de módulos:** se actualiza prácticamente con cada cambio funcional; en diciembre de 2026 hubo actualizaciones casi a diario.
- **Reglas comunes y procedimientos:** se revisan cuando se detecta una mejora; la última revisión de reglas comunes fue el 11 de diciembre.
- **Ritmo:** más de 110 cambios registrados entre septiembre y diciembre de 2026, con actividad sostenida todos los meses.

## Línea de tiempo

### Antes del ingreso

Sin actividad. El frente no existía.

### Desde el ingreso (6 de abril de 2026)

- **Abr 2026.** Primeras instrucciones para el asistente de IA dentro del Portal.
- **Sep 2026.** Nace el kit (día 11) con la documentación del Portal; se suman la app de ventas, los reportes de gestión, las reglas comunes, el almacén de archivos y los precios de la competencia. Mes de mayor esfuerzo.
- **Oct 2026.** Presupuesto publicitario, cartera, asistencia y promociones; procedimientos de publicación; aviso central por correo; comparación con la base común.
- **Nov 2026.** Registro de cambios con numeración automática, usuarios y permisos, funciones del teléfono de la app de ventas, tableros, trabajos programados, lectura de órdenes de compra y nuevo motor de ofertas.
- **Dic 2026.** Plan de precios, puente con la herramienta de preventa, cobranza en el correo diario, catálogo de promociones, ficha del artículo, grupos del presupuesto publicitario y módulo de Actividades. Último cambio: 16 de diciembre.

## Horas estimadas

**75 horas.** La base registrada es de 55 horas en 41 días con actividad, todo desde el ingreso (18 en septiembre, 13 en octubre, 14 en noviembre y 9 en diciembre).

La base es coherente con el tamaño (unos 86 documentos y 10 procedimientos) porque la redacción se apoya en el asistente de IA; el volumen de texto no se usa como medida. Se suma cerca de un 35 % por lo que no queda registrado: decidir qué documentar y cómo, revisar que cada documento refleje lo que el sistema realmente hace y probar los procedimientos en proyectos reales.

## Pendientes

- **Terminar el paquete de publicación**, que hoy es un borrador y ningún proyecto puede usar todavía.
- **Emparejar la cobertura:** el puente con el ERP es el sistema menos documentado para lo mucho que mueve.
- **Eliminar documentos duplicados** entre paquetes, que pueden quedar desactualizados.
- **Segundo par de ojos:** los cambios los hace y los aprueba la misma persona; mantener el kit al día también depende de ella.
- **Mantenerlo de acceso restringido:** reúne documentación interna de los sistemas.
