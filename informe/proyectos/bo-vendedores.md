---
slug: bo-vendedores
nombre: Gestión de vendedores
sistema: plataforma
tipo: backoffice
estado: Operativo (mejora continua)
avance: null
criticidad: Alta
areas: [Ventas, Gerencia, TI]
usuarios: "Jefes y supervisores de ventas para controlar a su equipo, vendedores para ver su propio avance, y TI para mantener la estructura comercial."
horas_estimadas: 120
una_frase: "Las pantallas del Portal para supervisar a la fuerza de ventas: quién reporta a quién, asistencia, avance diario de ventas, historial de cada cliente y cobertura de visitas con mapa."
analizado_hasta: 2026-12-18
---

## Qué es

Es el módulo "Vendedores" del Portal: cinco pantallas que reúnen lo que un jefe o supervisor necesita para seguir el trabajo de campo día a día. Combina tres fuentes que antes se consultaban por separado: las ventas y la cartera del ERP, las rutas y marcaciones de la herramienta de preventa, y la estructura comercial (jefe, supervisores y vendedores).

Se clasifica como back office porque además sostiene a otros módulos: la estructura comercial que aquí se mantiene es la que usan comisiones, reportes, cuentas por cobrar y el correo diario de ventas para decidir qué ve cada persona.

## Quién lo usa y para qué

- **Jefatura y supervisores de ventas.** Ven cada mañana cómo va cada vendedor frente a su meta, quién marcó asistencia, qué clientes se visitaron y cuáles quedaron sin visitar. El beneficio es supervisar con datos del día en lugar de esperar un reporte armado a mano.
- **Vendedores.** Consultan su propio avance diario, su asistencia y el historial de compras y deuda de sus clientes antes de visitarlos.
- **Gerencia.** Tiene una vista del ritmo de ventas del mes por equipo y ciudad, y de la disciplina de visitas.
- **TI.** Mantiene el organigrama comercial y el vínculo de cada vendedor con su usuario del Portal, que es lo que hace que cada uno vea solo lo suyo.

No hay cifras medidas de ahorro; el beneficio es de control comercial y de menos reportes manuales.

## Qué permite hacer

### Organigrama vendedor

- Ver la estructura comercial como un árbol: jefe, supervisores y vendedores, con ramas que se abren y cierran.
- Buscar a una persona y ver su código de vendedor.
- Filtrar las posiciones vacantes.
- Cambiar a qué supervisor reporta un vendedor.
- Vincular cada vendedor del ERP con su usuario del Portal.

### Reporte de asistencia

- Reporte mensual de marcaciones del personal de campo (vendedores y reponedores), tomado de la herramienta de preventa, considerando solo días ya cerrados.
- Vista de calendario por persona y detalle día por día.
- Búsqueda por fecha.
- Observaciones y justificaciones: lista de motivos, registrar una justificación y corregirla.
- Descargar el historial de asistencia en Excel por rango de fechas.
- Cada persona puede ver sus propias marcaciones del mes en su pantalla de inicio.

### Avance diario de ventas

- Tarjeta por vendedor con lo vendido hoy (en vivo), el cierre de ayer y su meta del mes.
- Etiquetas de ritmo (va adelantado, en línea o atrasado), tendencia y variación de hoy frente a ayer.
- Agrupación por equipo y por ciudad.
- Facturas del día de cada vendedor, sin salir de la pantalla.
- Gráfica del mes por vendedor contra el ritmo ideal.
- Cada persona ve solo su alcance: el vendedor lo propio, el supervisor a su equipo, la jefatura a todos.

### Histórico de clientes

- Todas las ventas de un cliente, separadas en crédito y contado.
- Cruce de cada venta con su cuenta por cobrar, para ver qué está pagado y qué sigue pendiente.

### Cobertura de visitas de clientes

- Vendedores de preventa activos en el día y hora de su primera marcación.
- Clientes asignados en la ruta frente a clientes realmente visitados y pedidos tomados.
- Mapa del recorrido de cada vendedor con su rastro por hora y vista satélite.
- Ruta sugerida para los clientes que quedaron sin visitar.
- Dos niveles de acceso: ver solo la cobertura propia o la de todos.

## Estado y avance

**Operativo (mejora continua).** Como back office no se mide en porcentaje. Las cinco pantallas están publicadas y en uso.

Qué se mantiene y con qué frecuencia:

- **Estructura comercial:** cada vez que entra, sale o cambia de supervisor un vendedor.
- **Asistencia:** justificaciones a lo largo del mes y revisión al cierre.
- **Pantallas:** ajustes casi todos los meses desde julio de 2026, a pedido del área comercial; la más reciente, cobertura de visitas, es de diciembre de 2026 y sigue afinándose con el uso.

## Línea de tiempo

### Antes del ingreso (equipo externo)

- **Nov 2025 a mar 2026.** Solo tres cambios preparatorios, sin pantallas para el usuario.

### Desde el ingreso (6 de abril de 2026)

- **Jul 2026.** Nace el módulo: organigrama de vendedores y reporte mensual de asistencia.
- **Oct 2026.** Justificaciones de asistencia, reponedores incluidos en el reporte e historial en Excel por rango de fechas.
- **Nov 2026.** Avance diario de ventas con tarjetas, ritmo y gráficas; histórico de clientes con crédito, contado y cartera; organigrama rediseñado como árbol con búsqueda y vacantes; marcaciones propias en la pantalla de inicio.
- **Dic 2026.** Cobertura de visitas por vendedor y día, con mapa del recorrido, primera marcación y ruta sugerida (último cambio: 7 de diciembre).

## Horas estimadas

**120 horas.** La base registrada es de solo 13 horas en 24 días con actividad, casi todo desde el ingreso (21 días).

La base subestima claramente: el trabajo se registró en lotes grandes junto con otros módulos, y el reparto por tamaño le asignó muy poco. El tamaño real es de cinco pantallas completas, una de ellas con mapas y recorridos, que cruzan datos del ERP, de la herramienta de preventa y de la estructura comercial, con reglas de alcance por persona. A unas 15 a 25 horas por pantalla de construcción, más análisis con el área comercial, pruebas con datos reales y puesta en producción, se llega a 120 horas. Prácticamente todo corresponde al periodo desde el ingreso.

## Pendientes

- Afinar la cobertura de visitas con el uso real de los supervisores (es la pantalla más nueva).
- Retirar una pantalla interna de prueba de mapas que quedó de la etapa de construcción.
- Construir los tableros de ruta diaria ya especificados, que esperan datos de rutas más completos.
- Pruebas automáticas: hoy cada cambio se valida a mano.
- Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
