---
repo: colher-devkit
nombre: "Kit de conocimiento y estándares del área de TI"
categoria: Back office
tipo_medicion: backoffice
estado: En producción (mejora continua)
avance: null
criticidad: Media
fecha_creacion_repo: 2026-09-11
fecha_inicio: 2026-09-11
fecha_inicio_ingreso: 2026-09-11
fecha_fin: null
ultimo_commit: 2026-12-16
commits_significativos: 72
commits_menores: 28
endpoints: null
pantallas: null
integra_con: [Todos los sistemas del área de TI]
una_frase: "El manual vivo del área de TI: explica cómo funciona cada sistema de Colher y automatiza la forma estándar de versionarlos y publicarlos."
analizado_hasta_sha: 9f187d0
analizado_el: 2026-12-18
---

## Qué es

Es el lugar único donde el área de TI guarda dos cosas: la explicación de cómo funciona cada sistema de Colher (qué hace cada función, qué reglas de negocio aplica, qué permisos exige) y los procedimientos paso a paso para las tareas que se repiten en todos los sistemas, como registrar cambios, numerar versiones y publicar en producción.

No es un sistema que use el personal de la empresa ni tiene pantallas. Lo usan el desarrollador y el asistente de programación con inteligencia artificial cada vez que se trabaja sobre cualquiera de los sistemas. Es un proyecto creado íntegramente después del ingreso.

## Para qué le sirve a la empresa

- **Continuidad del área.** El conocimiento de los sistemas deja de estar solo en la cabeza de una persona. Quien se incorpore al área (o un proveedor externo) puede entender un módulo leyendo su documentación en lugar de reconstruirlo desde el código.
- **Menos errores al publicar.** La publicación en producción sigue siempre los mismos pasos: se verifica que el sistema compila, se numera la versión, se publica solo con confirmación, se comprueba que el sistema responde y se envía un correo con el resultado.
- **Cambios más rápidos y consistentes.** Antes de tocar un módulo, el asistente de IA lee sus reglas de negocio, lo que reduce el tiempo de análisis y evita romper reglas ya acordadas.
- **Todos los sistemas se construyen igual.** Las mismas reglas de código, de seguridad y de permisos se aplican en todos los servicios, lo que facilita mantenerlos.

No hay cifras medidas de horas ahorradas. El beneficio es de orden, de reducción de riesgo operativo y de menor dependencia de una sola persona.

## Funcionalidades

El kit está organizado en 11 paquetes: uno por sistema, más uno de reglas comunes y uno de publicación en construcción. En total reúne unos 86 documentos y 10 procedimientos automatizados.

### Documentación de cada sistema

- **Portal Colher, servidor (37 documentos).** Ingreso y perfil del vendedor; permisos por tarea; Pedido de Presupuesto Publicitario (funcionamiento, base de datos, guía de usuario y pendientes de pantalla); motor de ofertas (promociones, liquidaciones y packs); plan del módulo de precios; Actividades (panel, configuración, tareas recurrentes, eventos y reportes); tablero de ventas (ventas, artículos más vendidos, clientes y acumulado del año); finanzas (cuentas por cobrar, compromisos de cobranza y actualización de cartera); consulta y exportación de ventas; alcance de ventas por vendedor o administrador; avance diario de ventas y reporte diario por correo; comisiones; asistencia; catálogo de artículos con imágenes y ficha; cambios de precio; jerarquía de vendedores; descarga de facturas del sistema de Impuestos; lectura automática de órdenes de compra; emparejamiento manual de artículos; pedidos; trabajos programados; adjuntos y envío central de correos.
- **Inteligencia de negocio (22 documentos).** Analítica de cliente (qué artículo compra cada cliente y con qué vendedor), clientes por artículo, ventas por artículo, detalle por categoría, recuperación de clientes, cobertura por vendedor, alertas de precio, segmentación de artículos, reportes de ventas y venta diaria, matriz de ventas, vendedores por categoría, competencia, días de inventario, márgenes, reportes de inventario del presupuesto publicitario y el método para que las consultas pesadas respondan rápido. Incluye dos especificaciones aún no construidas: tablero de ruta diaria y semáforo de cartera.
- **COLMENA, fuerza de ventas (2 documentos, 2 guías y una colección de pruebas).** Especificación funcional de la aplicación que reemplaza a la herramienta actual de ventas en ruta, qué datos vienen del ERP y cuáles son propios, y las funciones del teléfono: registro del equipo, descarga de datos, jornada, trayecto, cierre del día y fotos.
- **Precios de la competencia (5 documentos).** Catálogo y emparejamiento de productos de una cadena de supermercados, clasificación por rubro y categoría, estructura de los datos y referencia para las pantallas.
- **Servicio de acceso (2 documentos).** Inicio de sesión, renovación de sesión y armado del perfil del vendedor con su jerarquía.
- **Almacén de archivos (2 documentos).** Subida, descarga y borrado de archivos, y el registro central de cada archivo.
- **Seguridad (2 documentos).** Usuarios, roles, áreas, árbol de permisos y envío de datos de acceso por correo.
- **Puente con DualBiz (2 documentos).** Copia de datos maestros y reportes de cobertura, recorridos, marcaciones y visitas cruzados con los pedidos.
- **Puente con el ERP TR4 (1 documento).** Cliente consolidado: agrupar las sucursales de una cadena bajo un mismo cliente.

### Reglas comunes a todos los sistemas (10 documentos)

Cómo consultar datos de forma uniforme, cómo comprimir las respuestas para que las pantallas carguen más rápido, cómo crear un permiso nuevo, cómo avisar por correo cuando falla un proceso automático, cómo guardar archivos en el almacén central, cómo mostrar la versión de cada sistema, cómo calcular el acumulado del año frente al año anterior, y tres guías de publicación: versiones, configuración del despliegue y avisos por correo.

### Procedimientos automatizados (10)

- **Registro ordenado de cambios con número de versión.** Separa los cambios por módulo, calcula si la versión es mayor, menor o correctiva según lo que cambió y deja el cambio listo para revisión.
- **Registro de cambios del propio kit.** Lo mismo, aplicado a esta documentación, revisando antes que no se incluya información sensible.
- **Publicación de una versión en producción.** Solo se ejecuta si no quedan cambios pendientes de revisión y pide confirmación antes de publicar.
- **Creación y auditoría de la publicación automática.** Genera para cada sistema el proceso que compila, prueba, despliega en el servidor, comprueba que el sistema responde y avisa por correo.
- **Alineación con la plantilla base.** Compara un sistema con la plantilla común y señala qué piezas están iguales, ampliadas, distintas o faltantes.
- **Reglas de código.** Se aplican solas cada vez que se escribe una función nueva.
- **Verificación de que el sistema compila y arranca** antes de dar un cambio por terminado.
- **Guía del módulo de comisiones** (vendedor frente a supervisor, jerarquía).
- **Guía funcional de COLMENA** y **guía de organización de su código.**

### Paquete de publicación (en construcción)

Define un perfil de publicación por proyecto, con su formato y dos ejemplos. Todavía no está disponible para los proyectos.

## Con qué sistemas se conecta

No se conecta a ningún sistema en funcionamiento ni maneja datos de la empresa. Su relación es documental:

- **Repositorios de código de la organización.** Cada sistema declara que usa este kit y carga solo la parte que le corresponde más las reglas comunes.
- **Asistente de programación con IA.** Lee la documentación y ejecuta los procedimientos.
- **Sistemas que documenta.** Portal Colher, inteligencia de negocio, COLMENA, precios de la competencia, acceso, seguridad, almacén de archivos y los puentes con el ERP TR4 y con DualBiz.

## Estado y avance

**Estado: en producción, en mejora continua.** Se usa a diario en el desarrollo de todos los sistemas y se actualiza cada vez que uno de ellos cambia.

**Avance: no se mide en porcentaje.** Es trabajo de back office: no tiene un alcance cerrado, crece con cada cambio de los sistemas. Lo que sí se puede mostrar es el esfuerzo y la cobertura:

- 11 paquetes (10 disponibles para los proyectos), unos 86 documentos y 10 procedimientos automatizados.
- 100 cambios registrados entre septiembre y diciembre de 2026, con actividad sostenida todos los meses (17, 27, 37 y 19).
- Quedó definida para toda la organización una sola forma de numerar versiones, publicar en producción, verificar el resultado y avisar por correo.

Qué falta: terminar el paquete de publicación (hoy es un borrador) y ampliar la documentación de los sistemas con menor cobertura, sobre todo el puente con el ERP TR4, que tiene un solo documento para un servicio que mueve ventas, cobranzas, cartera, inventario y artículos.

## Línea de tiempo

### Antes del ingreso (equipo externo)

Sin actividad. El proyecto no existía.

### Desde el ingreso

- **Septiembre 2026 (17 cambios).** El día 11 nace el kit con la documentación del Portal Colher. Se suman COLMENA, toda la documentación de inteligencia de negocio, las reglas comunes, el almacén de archivos, la verificación de compilación y el servicio de precios de la competencia.
- **Octubre 2026 (27 cambios).** Documentación del Pedido de Presupuesto Publicitario, cartera consolidada, asistencia y promociones. Se crean los procedimientos de publicación en producción y de publicación automática, el servicio central de avisos por correo, el paquete del servicio de acceso y la alineación con la plantilla base. Se decide publicar únicamente en producción.
- **Noviembre 2026 (37 cambios).** Registro de cambios con cálculo automático de versión, paquete de seguridad, borrador del paquete de publicación, funciones del teléfono de COLMENA, tableros de clientes y avance diario, trabajos programados, lectura de órdenes de compra, registro de archivos, base de datos del presupuesto publicitario, cliente consolidado y nuevo motor de ofertas.
- **Diciembre 2026 (19 cambios).** Plan del módulo de precios, paquete del puente con DualBiz, cálculo común del acumulado del año, cobranza en el correo diario, catálogo de promociones y liquidaciones, ficha del artículo, cierre manual de grupos del presupuesto publicitario y módulo de Actividades. Último cambio: 16 de diciembre.

## Cambios menores después del cierre

Ninguno. El proyecto sigue en curso y no tiene fecha de fin.

## Pendientes y riesgos

- **Paquete de publicación sin terminar.** Faltan sus plantillas, sus procedimientos y su auditor, y todavía no figura en el catálogo, por lo que ningún proyecto puede usarlo.
- **Número de versión desalineado** en el paquete de reglas comunes entre su ficha y el catálogo. Es un ajuste menor.
- **Cobertura desigual.** 7 de los 11 paquetes solo tienen documentos, sin procedimientos. El puente con el ERP TR4 es el menos documentado.
- **Documentos duplicados** entre paquetes (ventas, inicio de sesión y perfil del vendedor), con riesgo de que una copia quede desactualizada.
- **Pendientes de otros sistemas que el kit deja registrados.** Tareas de limpieza en el almacén de archivos, el módulo de precios aún no integrado, pantallas pendientes del presupuesto publicitario y dos tableros en espera de datos de rutas.
- **Dependencia de una sola persona.** Todos los cambios son del mismo autor. El kit reduce el riesgo de continuidad porque concentra el conocimiento, pero mantenerlo al día también depende de esa persona.
- **Sin revisión por un segundo par de ojos.** Los cambios se guardan directamente, lo que es razonable para documentación pero no deja control cruzado.
- **Es de uso interno.** Reúne la documentación interna de los sistemas, por lo que debe seguir siendo de acceso restringido a la organización.
