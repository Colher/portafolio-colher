---
slug: bo-plataforma-portal
nombre: Plataforma del Portal (base común)
sistema: plataforma
tipo: backoffice
estado: Operativo (mejora continua)
avance: null
criticidad: Alta
areas: [TI, Ventas, Marketing, Finanzas, Gerencia, Almacén]
usuarios: "Todo el personal que entra al Portal la usa sin saberlo; la mantiene el área de TI."
horas_estimadas: 125
una_frase: "Los cimientos del Portal: el ingreso, el menú, los avisos, el correo y todo lo que los módulos comparten para funcionar."
analizado_hasta: 2026-12-18
---

## Qué es

Es todo lo que el Portal necesita para existir y que no pertenece a ningún módulo en particular: la pantalla de ingreso, el marco con el menú y la barra superior, los avisos, el envío de correos, la organización de la información y la configuración general.

Si los módulos (ventas, comisiones, marketing, actividades) son los departamentos de un edificio, esto es la estructura, la instalación eléctrica y el ascensor. No se luce en ninguna demostración, pero cada módulo nuevo se apoya en ella y por eso se construye más rápido. Es también el frente que absorbe el mantenimiento general: todo ajuste que no corresponde a un módulo específico se registra aquí.

## Quién lo usa y para qué

- **Todo el personal (Ventas, Marketing, Finanzas, Almacén, Gerencia).** Entra una sola vez, ve un menú hecho a su medida, recibe avisos y correos con el mismo diseño y encuentra todas las pantallas con el mismo comportamiento.
- **TI.** Cada módulo nuevo reutiliza piezas ya probadas (carga de archivos, ventanas de resultado, alertas, correo, avisos), lo que acorta su construcción y mantiene el Portal uniforme.
- **Gerencia, de forma indirecta.** Un Portal que se comporta igual en todas sus pantallas reduce la capacitación y los errores de uso.

## Qué permite hacer

### Ingreso y sesión

- Entrar con usuario y contraseña, con opción de recordar los datos de ingreso.
- Mantener la sesión activa mientras se trabaja y cerrarla al vencer.
- Volver a la pantalla de ingreso cuando la sesión ya no es válida.
- Páginas claras de "acceso denegado" y "página no encontrada".

### Marco del Portal

- Menú lateral armado según los permisos de cada persona.
- Barra superior con los datos del usuario y la campana de avisos.
- Diseño que se adapta a pantallas de escritorio y de celular.
- Enlaces directos desde los correos a la pantalla exacta (por ejemplo, a una actividad o a la revisión de un presupuesto), incluidas páginas que un aprobador puede abrir sin iniciar sesión.

### Avisos

- Campana con el contador de novedades que se actualiza en el momento, sin recargar la página.
- Lista de avisos y marcado como vistos.
- Indicador de conexión, con reconexión automática si se corta.
- Preparado para sumar los avisos de la app de ventas en campo.

### Correo central

- Envío de correos con el diseño del Portal, usado por todos los módulos y por los demás sistemas de Colher para sus avisos.
- Cola de correos con reintentos automáticos cuando un envío falla.
- Registro de qué aviso se envió y a quién.

### Piezas compartidas por los módulos

- Zona para arrastrar y soltar archivos.
- Alertas rápidas y ventanas de resultado de una sincronización.
- Manejo uniforme de errores y mensajes.
- Lectura de los datos de la persona conectada (quién es, su área, su equipo) para que cada módulo filtre lo que corresponde.

### Organización de la información

- Actualización de la descripción de los datos del Portal cada vez que nace un módulo (ofertas, presupuesto publicitario, ficha del artículo, actividades), paso previo obligado para construir cualquier pantalla nueva.
- Configuración por ambiente (trabajo y producción) y verificación de que el sistema está en línea, usada en cada publicación.

## Estado y avance

**Operativo (mejora continua).** Como back office no se mide en porcentaje: no tiene un alcance cerrado y crece con el Portal.

Qué se mantiene y con qué frecuencia:

- **Organización de la información:** cada vez que un módulo necesita datos nuevos; en noviembre y diciembre de 2026, casi todas las semanas.
- **Piezas compartidas y marco:** cuando un módulo necesita algo que servirá a otros; la última incorporación son los avisos en el momento (16 de diciembre).
- **Mantenimiento general:** continuo. Es el frente con más días de actividad de todo el portafolio (110 días, 66 de ellos desde el ingreso).

## Línea de tiempo

### Antes del ingreso (equipo externo, sep 2025 a mar 2026)

- **Sep 2025.** Arranque del Portal: marco, menú y pantalla de ingreso. Mes de mayor esfuerzo inicial.
- **Nov 2025.** Ajustes visuales y de navegación al sumarse los primeros módulos.
- **Ene 2026.** Ingreso y permisos por usuario integrados al marco.
- **Feb a mar 2026.** Restablecimiento de contraseña y ajustes de configuración.

### Desde el ingreso (6 de abril de 2026)

- **Abr 2026.** Toma de control del Portal: orden de la configuración y primeros correos automáticos.
- **Jun 2026.** Reorganización para recibir los módulos de catálogo y precios.
- **Jul a sep 2026.** Soporte a los módulos de vendedores, ventas, finanzas y tablero de inicio.
- **Oct 2026.** Servicio de correo común para todos los sistemas; respuestas más livianas para que las pantallas carguen rápido.
- **Nov 2026.** Base para adjuntos, ofertas y ficha del artículo; versión del sistema visible.
- **Dic 2026.** Avisos en el momento con campana y contador, cola de correos con reintentos, páginas de revisión por enlace y base del módulo de Actividades. Último cambio: 17 de diciembre.

## Horas estimadas

**125 horas.** La base registrada es de 80 horas en 110 días con actividad: unas 41 antes del ingreso y 38,5 desde el ingreso (66 días con actividad).

Se ajusta al alza porque este frente se compone de muchos cambios pequeños repartidos en muchos días, y el método de cálculo les asigna poco tiempo a cada uno; además, piezas grandes como los avisos en el momento y la cola de correos se registraron junto con el módulo que las estrenó. El volumen de líneas no se usa como medida, porque incluye la descripción de datos generada automáticamente. Reparto aproximado: 50 horas antes del ingreso y 75 desde el ingreso.

## Pendientes

- **Terminar de publicar los avisos en el momento** y extenderlos a más módulos.
- **Pruebas automáticas** de las piezas comunes: un error aquí afecta a todas las pantallas.
- **Limpieza** de restos de la plantilla original del Portal y de pantallas de ejemplo.
- **Centralizar** la documentación de apoyo que todavía está repartida.
- **Dependencia de una sola persona** para el frente del que depende todo el Portal.
- Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
