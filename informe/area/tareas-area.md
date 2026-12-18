---
titulo: "Tareas del área de TI que no se miden en porcentaje"
actualizado: 2026-12-18
horas_estimadas_frentes: 0
---

# Tareas del área de TI

Además de construir sistemas, el área de TI sostiene tareas que **no se pueden medir con un porcentaje de avance** porque no terminan nunca: mantener los servidores, publicar mejoras, documentar, capacitar, atender a los usuarios, administrar cuentas y tratar con proveedores. No aparecen como proyectos, pero consumen tiempo todas las semanas y, si se dejan de hacer, los proyectos se detienen. Hoy todas las lleva una sola persona, el Encargado de Sistemas & BI.

Cómo leer las horas de cada frente:

- **Ya contadas**: el trabajo deja registro en los sistemas y sus horas ya están en una ficha de back office. No se suman otra vez.
- **Por registrar**: el trabajo es real, pero no deja rastro medible (soporte, cuentas, redes, compras, videos). No se inventa una cifra: para medirlo hace falta llevar un registro simple de solicitudes y de tiempo.

Por eso este documento no agrega horas al total del portafolio: las que tienen evidencia ya figuran en las fichas (515 horas de back office) y el resto está por registrar. El análisis de roles del área identifica 12 funciones que en una empresa mediana se reparten entre 5 y 8 especialistas.

## Arquitectura y estándares

> Decidir cómo se organizan los sistemas y mantener las reglas comunes con las que se construyen todos · Frecuencia: continua, con decisiones grandes en cada proyecto nuevo · Horas estimadas: ya contadas en «Base común para construir nuevos servicios»

**Qué se hace**

- Decidir qué va en un sistema aparte, qué se conecta con qué y qué reglas siguen todos.
- Mantener las responsabilidades separadas: el ingreso de usuarios por un lado, los datos por otro y un puente por cada sistema externo (ERP TR4, DualBiz).
- Mantener el molde del que nace cada sistema nuevo, para que arranque con el ingreso, el correo y la estructura ya resueltos.
- Sostener los cimientos compartidos del Portal (sus horas están en «Plataforma del Portal (base común)»).

**Evidencia**

- Al menos doce sistemas de Colher nacieron del mismo molde.
- El molde se reorganizó el 20 de mayo de 2026.
- 9 de los 17 proyectos de negocio se iniciaron después del ingreso, cada uno con sus decisiones de diseño.
- Diez documentos de reglas comunes y un procedimiento que compara cada sistema contra el molde.

**Riesgo si no se hace**

- Cada sistema se construye a su manera: mantenerlos se encarece y una persona nueva tarda mucho más en entender el conjunto.
- Pendiente conocido: el molde quedó atrasado respecto de las mejoras de octubre y noviembre; un sistema nuevo nacería sin ellas.

## Publicación automática y servidores

> Llevar cada mejora aprobada a producción de forma automática, comprobar que quedó funcionando y avisar por correo · Frecuencia: varias veces por semana · Horas estimadas: ya contadas en «Publicación automática y servidores (despliegues)»

**Qué se hace**

- Mantener el mecanismo que prepara cada entrega, la instala en el servidor de la empresa, verifica que el sistema responde y avisa el resultado.
- Numerar las entregas con una regla única y publicar solo lo que fue aprobado.
- Atender la publicación cuando falla y vigilar que el equipo que publica esté disponible.

**Evidencia**

- En el último mes el Portal recibió quince entregas de mejoras.
- El esquema quedó definido el 26 de octubre de 2026; desde entonces tuvo cuatro ajustes menores para hacerlo más simple y más rápido.
- El mismo esquema se replicó en el ingreso de usuarios, el almacén de archivos, los reportes y la conexión con el ERP.

**Riesgo si no se hace**

- Las publicaciones vuelven a ser manuales: más lentas, sin registro de qué se instaló y con más errores humanos. Con el ritmo actual no sería sostenible para una sola persona.
- Pendientes conocidos: un único equipo realiza las publicaciones, no hay un entorno de pruebas previo ni comprobaciones automáticas, y las tareas automáticas todavía se publican a mano.

## DevKit e ingeniería asistida por IA

> El manual vivo del área, que explica cómo funciona cada sistema y fija la forma estándar de construirlo con ayuda de inteligencia artificial · Frecuencia: se actualiza con casi cada cambio de los sistemas · Horas estimadas: ya contadas en «Kit de desarrollo asistido por IA (DevKit)»

**Qué se hace**

- Escribir y mantener al día la explicación de cada módulo: qué hace, qué reglas de negocio aplica y qué permisos exige.
- Mantener los procedimientos que el asistente de inteligencia artificial sigue siempre igual: registrar un cambio, comprobar que funciona y publicarlo.
- Usar la inteligencia artificial como acelerador para construir. La herramienta escribe más rápido; el diseño, la seguridad, la validación con el negocio y la operación siguen siendo decisión y responsabilidad humanas, como un ingeniero civil que usa un programa de cálculo.

**Evidencia**

- Unos 86 documentos y 10 procedimientos automatizados.
- Más de 110 cambios registrados entre septiembre y diciembre de 2026, con actividad todos los meses.
- Cubre el Portal (37 documentos), los reportes de gestión (22), las reglas comunes (10), la app de ventas en campo y los demás sistemas.

**Riesgo si no se hace**

- El conocimiento vuelve a estar solo en la cabeza de una persona. Es hoy el principal resguardo de continuidad del área.
- Sin reglas escritas, la inteligencia artificial produce resultados distintos en cada sistema.
- Pendientes conocidos: la conexión con el ERP es lo menos documentado para lo mucho que mueve, y los cambios los hace y aprueba la misma persona.

## Tutoriales y videos de capacitación con IA

> Tutoriales en video del Portal producidos dentro del área con herramientas de inteligencia artificial, sin contratar locución ni edición externas · Frecuencia: cuando se publica un módulo nuevo o cambia uno existente · Horas estimadas: por registrar

**Qué se hace**

- Producir los videos que enseñan a usar las pantallas del Portal.
- La narración se genera con una herramienta de voz por inteligencia artificial (VoiceStudio) y los videos para la web se arman con otra que los genera a partir de un guion (Remotion).
- Es trabajo de back office: no agrega funciones a ningún sistema, pero reduce las consultas de uso y acorta la adopción de cada módulo.
- Plan del área: armar un kit que automatice esta producción, para que el tutorial de un módulo nuevo salga con poco esfuerzo y se pueda rehacer cuando la pantalla cambie.

**Evidencia**

- Tutoriales del Portal ya producidos por el Encargado del área.
- Este trabajo no queda en el historial de cambios de ningún sistema, por lo que hoy no se puede contar desde ahí ni estimar sus horas.
- Algunos módulos aún esperan su video; por ejemplo, el del presupuesto de marketing figura como pendiente en su ficha.

**Riesgo si no se hace**

- Cada módulo nuevo se explica persona por persona, lo que suma carga al soporte y vuelve más lenta la adopción.
- Los videos quedan desactualizados cuando cambia una pantalla; sin el kit, rehacerlos depende del tiempo libre de una sola persona.

## Bases de datos

> Cuidar que la información de los sistemas esté bien organizada, responda rápido y coincida con el ERP · Frecuencia: con cada módulo nuevo, casi todas las semanas en el último trimestre · Horas estimadas: ya contadas en «Plataforma del Portal (base común)»

**Qué se hace**

- Crear y ajustar la organización de los datos que necesita cada módulo nuevo y aplicarla en producción.
- Mejorar las consultas lentas para que los reportes respondan rápido.
- Entender cómo guardan su información los sistemas externos (el ERP y la app de preventa) para leerlos y escribir en ellos sin dañarlos.
- Vigilar la calidad de los datos: duplicados, anulaciones y registros incompletos. La regla del área es que un dato dudoso no se inventa: se marca como "sin clasificar" y se informa.

**Evidencia**

- En noviembre y diciembre de 2026 la organización de la información del Portal se ajustó casi todas las semanas.
- La conexión con el ERP incorporó mejoras de velocidad y el tratamiento de ventas duplicadas y anuladas (horas en su propia ficha).
- La administración diaria (respaldos, vigilancia del espacio, revisión de rendimiento) no deja registro: esa parte está por registrar.

**Riesgo si no se hace**

- Los reportes se vuelven lentos y las cifras del Portal dejan de coincidir con las del ERP.
- Un cambio mal aplicado puede dañar información; sin respaldos probados, una falla puede significar pérdida de datos.
- Pendiente conocido: documentar y probar el procedimiento de respaldo y restauración.

## Infraestructura, servidores y redes

> Mantener encendidos, actualizados y protegidos los servidores y la red de los que dependen todos los sistemas · Frecuencia: continua, con intervenciones cuando algo falla · Horas estimadas: por registrar

**Qué se hace**

- Mantener los servidores donde funcionan los sistemas y el servicio que los publica.
- Mantener la red de la empresa: protección de la entrada desde internet, publicación controlada de servicios hacia afuera y accesos restringidos.
- Respaldos, monitoreo y diagnóstico cuando algo deja de responder.
- Antes de comprar equipos, un análisis técnico y financiero: riesgo, costo total y alternativas (por ejemplo, servidor propio frente a nube).

**Evidencia**

- Trabajo declarado en el análisis de roles del área; no deja rastro en el historial de los sistemas.
- De forma indirecta: los sistemas internos funcionan en el servidor de la empresa y cada publicación comprueba que quedaron respondiendo.

**Riesgo si no se hace**

- Es la base de todo lo demás: sin servidores ni red no hay sistemas, internet ni correo.
- Pendientes conocidos: no hay aviso automático cuando un servicio se cae, todos los sistemas internos dependen de un único servidor y falta documentar el diagrama de red y la restauración probada.

## Microsoft 365 y cuentas de usuario

> Administrar el correo corporativo, las licencias y las altas, bajas y cambios de usuarios en Microsoft 365 y en los sistemas propios · Frecuencia: por cada ingreso, salida o cambio de puesto · Horas estimadas: por registrar

**Qué se hace**

- Administrar el correo, el almacenamiento en la nube y las licencias.
- Dar de alta, de baja y modificar usuarios y permisos, tanto en Microsoft 365 como en el Portal y la app de ventas.
- Mantener la cuenta de correo con la que los sistemas envían avisos y reportes automáticos.

**Evidencia**

- Trabajo declarado en el análisis de roles; no hay un registro de solicitudes que permita contarlo.
- De forma indirecta: los reportes diarios, las aprobaciones del presupuesto de marketing y los avisos de publicación salen por el correo corporativo.
- Las pantallas para administrar usuarios y permisos de los sistemas propios tienen su ficha («Usuarios y permisos»); el tiempo dedicado a atender cada alta o baja no está medido.

**Riesgo si no se hace**

- Quedan cuentas activas de personas que ya no están en la empresa y se pagan licencias que nadie usa.
- Los sistemas dejan de enviar sus avisos y reportes.
- Pendiente conocido: un calendario documentado de licencias y fechas de renovación.

## Soporte a usuarios

> Resolver los problemas del día a día del personal con equipos, programas, impresoras y accesos · Frecuencia: diaria · Horas estimadas: por registrar

**Qué se hace**

- Atención remota y presencial: equipos, programas, impresoras, accesos y cambios de equipo.
- Acompañar a las áreas cuando se publica un módulo nuevo y resolver dudas de uso.

**Evidencia**

- Trabajo declarado en el análisis de roles. Hoy no existe un registro de solicitudes, por lo que no se puede decir cuántas son ni cuánto tiempo consumen.

**Riesgo si no se hace**

- Cada problema pequeño detiene a una persona durante horas o días.
- Observación para gerencia: es el frente más visible, el que más interrumpe y el más fácil de transferir. Mientras lo atienda la misma persona que construye los sistemas, cada hora de soporte es una hora menos de desarrollo.

## Compras y proveedores de TI

> Cotizar, comparar y negociar equipos, licencias y planes de telefonía, y dar seguimiento a los proveedores de tecnología · Frecuencia: por necesidad, en renovaciones y compras puntuales · Horas estimadas: por registrar

**Qué se hace**

- Pedir cotizaciones, compararlas y recomendar.
- Gestionar los planes corporativos de telefonía móvil y evaluar las licencias antes de renovarlas.
- Reutilizar equipos cuando es posible.
- Mantener la relación con los proveedores de forma formal y por escrito, incluidos los de los sistemas con los que Colher se integra (el ERP, la app de preventa y el servicio de inteligencia artificial).

**Evidencia**

- Trabajo declarado en el análisis de roles; no deja rastro en los sistemas.
- Regla de trabajo documentada: antes de comprar, análisis técnico y financiero de riesgo, costo total y alternativas.

**Riesgo si no se hace**

- Se paga de más por licencias, planes y equipos, y se compra sin evaluar alternativas.

## Documentación y continuidad

> Dejar por escrito cómo funciona y cómo se opera todo, para que el área no dependa de la memoria de una sola persona · Frecuencia: continua · Horas estimadas: ya contadas en «Kit de desarrollo asistido por IA (DevKit)»

**Qué se hace**

- Documentar cada sistema para que otra persona pueda entenderlo y operarlo (es el contenido del DevKit, donde están sus horas).
- Mantener este portafolio para gerencia: una ficha por proyecto, el resumen del ecosistema y este documento. Ese tiempo está por registrar.
- Dejar por escrito las reglas de trabajo del área y preparar la transferencia de conocimiento para una futura incorporación.

**Evidencia**

- Unos 86 documentos sobre los sistemas.
- 26 fichas para gerencia (17 proyectos y 9 frentes de back office), cada una con la fecha hasta la que fue analizada.
- Un análisis de roles del área con guía de continuidad para una futura incorporación.

**Riesgo si no se hace**

- Es el riesgo principal del área: si la persona a cargo no está disponible por vacaciones, enfermedad o salida, la empresa no tiene quien opere ni repare lo construido.
- Falta documentar, en un lugar protegido y no en este sitio: el inventario de accesos (prioridad), los diagramas de red y de flujo de datos, el respaldo y la restauración probados, una guía de incidentes comunes y las licencias con sus fechas de renovación.
- Recomendación: reservar tiempo en horario laboral para esa documentación y evaluar un perfil de apoyo para los frentes operativos (soporte, cuentas, compras).
