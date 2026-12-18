---
titulo: "El ecosistema en una mirada - Sistemas de Colher para gerencia"
actualizado: 2026-12-18
---

# El ecosistema en una mirada

Resumen para gerencia de los sistemas propios de Colher al 18 de diciembre de 2026. Cada proyecto tiene su ficha con el detalle; este documento las reúne y explica cómo encajan entre sí.

## 1. Lo esencial en un minuto

- Colher tiene **17 proyectos de negocio** y **9 frentes de back office** (el trabajo de fondo que sostiene a los demás). En total, 26 fichas.
- **13 de los 17 proyectos están en uso a diario**: 11 módulos del Portal Colher y las dos integraciones (con el ERP TR4 y con la app de preventa DualBiz). Otros 3 están en desarrollo (Actividades entre áreas, COLMENA y el sitio web corporativo) y 1 es un prototipo (la tienda online).
- El **avance promedio es de 79 %** (promedio simple de los 17 proyectos). Los módulos del Portal promedian 84 %.
- El esfuerzo total se estima en **2.455 horas**: 1.940 en proyectos de negocio y 515 en back office. Cubre todo el historial, desde septiembre de 2025.
- El centro es el **Portal Colher**: un solo sitio interno, con más de 40 pantallas, donde Ventas, Finanzas, Marketing, Almacén y las jefaturas trabajan con un único usuario y con datos del ERP.
- Lo más nuevo es **Actividades entre áreas**: un tablero para que un área le pida trabajo a otra y quede registrado quién lo tiene y cuánto tarda. Está construido y a la espera de su puesta en marcha.
- **El riesgo principal no es técnico, es de concentración**: todo el ecosistema lo mantiene una sola persona.

### Horas estimadas por sistema

| Sistema | Qué incluye | Avance promedio | Horas estimadas |
|---|---|---|---|
| Portal Colher | 12 módulos de negocio | 84 % | 1.290 |
| Integraciones | Conexión con el ERP TR4 y con DualBiz | 83 % | 355 |
| COLMENA | App de ventas en campo y su servidor | 60 % | 230 |
| Sitio web corporativo | Página institucional | 80 % | 30 |
| Tienda online (demo) | Prototipo para evaluar la venta en línea | 40 % | 35 |
| Plataforma y soporte interno | 9 frentes de back office | no se mide en % | 515 |
| **Total** | **26 fichas** | **79 %** (17 proyectos) | **2.455** |

Cómo leer las horas: son una estimación. Parten del tiempo de trabajo que queda registrado en el historial de cambios de cada sistema (unas 1.090 horas en total, 575 de ellas desde el 6 de abril de 2026) y se ajustan al alza por lo que ese historial no muestra: análisis con las áreas, diseño, pruebas y puesta en marcha. Cada ficha explica su ajuste. Las tareas del área que no dejan registro (soporte a usuarios, cuentas, redes, compras) no están incluidas: figuran como "por registrar" en el documento de tareas del área.

## 2. Qué sistemas tiene Colher y cómo se conectan

La forma más simple de verlo es pensar en la propia Colher: una distribuidora con un depósito, una oficina y vendedores en la calle.

| En la analogía | Sistema | Qué hace |
|---|---|---|
| **El depósito y el libro contable** | ERP TR4 (sistema de un proveedor) | Guarda la verdad oficial: facturas, stock, clientes, precios y cobranzas. |
| **La oficina con sus mostradores** | Portal Colher | Donde el personal trabaja cada día: pedidos, ventas, catálogo, precios, promociones, comisiones, cuentas por cobrar, presupuesto de marketing y reportes. |
| **El camión que va y vuelve del depósito todos los días** | Gestión TR4 | Trae del ERP la información al Portal y lleva de vuelta pedidos, clientes nuevos, precios y tipo de cambio, sin que nadie los digite dos veces. |
| **El mensajero que trae noticias de la calle** | Integración con DualBiz | Trae lo que hacen los vendedores en ruta con la app de preventa actual: visitas, asistencia, clientes y recorridos. |
| **La mochila propia del vendedor** | COLMENA (en desarrollo) | La app de Colher para trabajar la ruta desde el celular, incluso sin internet. Está pensada para reemplazar a la app de preventa de un proveedor externo. |
| **La vitrina a la calle** | Sitio web corporativo y tienda online (demo) | Lo que ve el público: la presentación de la empresa para marcas y comercios, y una maqueta de cómo sería vender en línea. |
| **Los cimientos, la portería, el reloj y el archivo** | Plataforma y soporte interno | El ingreso único con permisos por persona, las tareas que corren solas a su hora, el almacén de fotos y documentos y el mecanismo que publica las mejoras. |

### El recorrido de la información

1. **Entrada.** Una persona entra al Portal con su usuario. La portería le reconoce y le muestra solo lo que le corresponde: un vendedor ve sus ventas y sus clientes; un jefe, las de su equipo; Gerencia, todo.
2. **Datos.** Cada día, el reloj hace que el camión traiga del ERP las ventas, las cobranzas, el stock y los clientes, y que el mensajero traiga de DualBiz las visitas y los recorridos.
3. **Trabajo.** El personal registra pedidos (a mano o a partir de la orden de compra que lee la inteligencia artificial), cambia precios, arma promociones, cierra comisiones y aprueba presupuestos de marketing. Lo que debe quedar en el ERP, el camión lo lleva de vuelta.
4. **Reportes.** El Portal muestra ventas contra objetivo, cobertura, márgenes, inventario y precios de la competencia. Algunos reportes llegan solos por correo cada mañana.
5. **Respaldo.** Fotos, adjuntos y documentos de respaldo quedan en el archivo central.

### Qué depende de qué

| Si se detiene... | Efecto |
|---|---|
| El ingreso único (usuarios y permisos) | Nadie puede entrar al Portal ni a la app de ventas. |
| La conexión con el ERP TR4 | El Portal y los reportes se quedan con datos viejos y los pedidos dejan de llegar solos al ERP. |
| El reloj de tareas automáticas | Las copias de datos y los correos diarios dejan de salir. Hoy esa caída no genera ningún aviso. |
| El servidor donde funcionan los sistemas | Todos los sistemas internos a la vez. |

## 3. Qué es nuevo

### Actividades entre áreas (diciembre de 2026)

**Qué resuelve.** Hoy los pedidos entre áreas viajan por mensajes, llamadas y correos sueltos: no dejan registro, se pierden y nadie sabe cuánto demora cada cosa. Actividades los convierte en tarjetas dentro del Portal: un área pide, el encargado del área que recibe reparte, y el pedido avanza por columnas (por hacer, en proceso, en espera, hecho) a la vista de todos los involucrados.

**Para quién.**

- **Quien pide** ve en qué estado está su pedido sin tener que preguntar y recibe un aviso cuando se termina.
- **Quien ejecuta** tiene en un solo lugar todo lo que le asignaron, con prioridad y fecha límite.
- **Los encargados de área** reparten el trabajo y ven la carga de su equipo.
- **Jefaturas y Gerencia** registran los acuerdos de las reuniones (cada acuerdo se convierte solo en una actividad con responsable) y consultan reportes de cumplimiento: qué se entrega a tiempo, dónde se atascan los pedidos y quién está sobrecargado.

Incluye además avisos por correo y dentro del Portal, tareas que se repiten cada día, semana o mes (por ejemplo, un cierre mensual) y plantillas por área.

**Estado: 85 %.** Está construido completo. Lo que falta no es construcción sino puesta en marcha: habilitar las pantallas, cargar los encargados de cada área, asignar permisos y acompañar las primeras semanas de uso. El beneficio es cualitativo: por primera vez se podrá medir cuánto tarda cada área en responder.

### Promociones y motor de precios (octubre a diciembre de 2026)

- El módulo se rehízo: ahora maneja tres clases de oferta (promoción con escalas y bonificaciones, liquidación y pack), cada una con su circuito de aprobación.
- Un **motor de precios** carga solo el precio de oferta en el ERP el día que empieza y lo devuelve a su valor original el día que termina, dejando registro de cada cambio. Antes ese cuidado dependía de que alguien se acordara.
- En diciembre se sumaron el catálogo de ofertas en PDF con fotos y el catálogo mensual de promociones y liquidaciones.
- Pendiente principal: dejar programada y vigilada la corrida diaria del motor.

### Presupuesto de marketing, PPP (octubre a diciembre de 2026)

- El Pedido de Presupuesto Publicitario dejó de ser una planilla que circulaba por correo. Ahora cada pedido tiene número, aprobador y estado, y el aprobador puede decidir desde el correo sin entrar al Portal.
- En diciembre se sumaron los grupos de pedidos (un solo correo al aprobador), devolver para corregir, anular, observar, el respaldo documental, el expediente completo en un solo PDF y un recordatorio diario.
- Es el módulo que más pedidos de mejora recibió de sus usuarios en el último trimestre.

### COLMENA (septiembre a noviembre de 2026)

- Es la app propia para el vendedor en la calle: jornada, ruta, clientes, visitas, pedidos, cobranzas y reportes, con trabajo sin señal.
- La primera etapa del servidor está en producción desde el 27 de octubre. La segunda, que permite operar la app completa, está construida y sin publicar. La app tuvo su primera entrega el 29 de noviembre, con jornada, ruta y clientes.
- **Avance: 60 %.** Todavía no está en manos de los vendedores: faltan las pantallas de visitas y pedidos y una prueba completa con un vendedor y un celular reales. No tuvo cambios en diciembre.

### Sitio web corporativo (noviembre de 2026)

- La nueva página institucional, en español, inglés y portugués, dirigida a marcas que buscan distribuidor en Bolivia y a comercios que quieren comprarle a Colher. El portafolio de marcas sale del catálogo real.
- **Avance: 80 %.** Está visible en una dirección provisional. Los formularios de contacto todavía no envían nada a nadie; no conviene difundirlo hasta resolverlo.

### Otras novedades de diciembre

- **Cobertura de visitas con mapa**, para que los supervisores vean qué clientes se visitaron.
- **Ficha única del producto** en el catálogo, con fotos, precios, stock e historial.
- **Cuentas por cobrar rediseñadas** (indicadores, calendario y vista para celular), terminadas y pendientes de publicar.

Además, fuera de los sistemas, el área produjo **tutoriales en video del Portal** con herramientas de inteligencia artificial (ver el documento de tareas del área).

## 4. Qué cambió desde el ingreso (6 de abril de 2026)

El Encargado de Sistemas & BI trabajó para Colher como parte de un equipo externo desde septiembre de 2025 y asumió el área el 6 de abril de 2026. Hoy la lleva solo.

**Lo que había al ingreso.** Un Portal centrado en el registro de pedidos con inteligencia artificial, los datos maestros, una primera versión de comisiones y de promociones, el ingreso de usuarios y la conexión con el ERP TR4, en uso desde febrero de 2026.

**Lo que hay hoy.** El Portal pasó de ser un sistema de pedidos a ser el sistema de gestión comercial de la empresa.

- **9 de los 17 proyectos nacieron después del ingreso**: inteligencia comercial, monitoreo de precios de la competencia, finanzas (cuentas por cobrar y facturas de impuestos), dashboard de ventas, Actividades entre áreas, integración con DualBiz, COLMENA, sitio web corporativo y tienda online (demo).
- **Los 8 heredados siguieron creciendo**: catálogo con cambios de precio controlados, ventas con correo diario, comisiones con cierre de mes, promociones con motor de precios, el PPP (que en la práctica se construyó entero desde octubre) y la conexión con el ERP, que pasó de solo copiar datos a registrar en TR4 pedidos, clientes, precios y tipo de cambio.
- **En back office** se crearon el kit de desarrollo asistido por IA y el almacén central de archivos, y quedó definido el esquema de publicación automática: en el último mes el Portal recibió quince entregas de mejoras sin cortes.
- **En el historial**, cerca de la mitad del tiempo de trabajo registrado en todos los sistemas (575 de 1.090 horas) corresponde al periodo posterior al ingreso.

| Cuándo | Qué se incorporó |
|---|---|
| Abril a junio | Inteligencia comercial (reportes de ventas, cobertura, márgenes e inventario) y monitoreo de precios de la competencia. |
| Julio a septiembre | Integración con DualBiz; vendedores, asistencia y catálogo con precios; ventas; cuentas por cobrar con compromisos de pago; dashboard de inicio; inicio de COLMENA; kit de desarrollo y almacén de archivos. |
| Octubre y noviembre | PPP con aprobación por correo; nuevo módulo de promociones y motor de precios; comisiones con cierre de mes; primera etapa de COLMENA en producción; publicación automática definitiva; sitio corporativo y demo de tienda online. |
| Diciembre | Actividades entre áreas; grupos y expediente del PPP; catálogo de ofertas en PDF; cobertura de visitas con mapa; ficha única del producto. |

## 5. Proyectos por sistema

### Portal Colher (12 módulos, 1.290 horas)

| Proyecto | Estado | Avance | Horas |
|---|---|---|---|
| Inteligencia comercial: reportes y análisis | En uso (mejora continua) | 85 % | 190 |
| Catálogo de productos y stock por almacén | En uso (mejora continua) | 85 % | 170 |
| Registro de pedidos con inteligencia artificial | En uso (mejora continua) | 85 % | 150 |
| Comisiones de vendedores | En uso (mejora continua) | 90 % | 115 |
| Datos maestros: clientes, precios, stock, almacenes y cobranza | En uso | 90 % | 115 |
| Promociones y motor de precios | En uso (mejora continua) | 80 % | 110 |
| Presupuesto de marketing (PPP) | En uso (mejora continua) | 90 % | 90 |
| Ventas y facturas de venta | En uso (mejora continua) | 85 % | 85 |
| Actividades entre áreas | En desarrollo | 85 % | 80 |
| Monitoreo de precios de la competencia | En uso | 70 % | 75 |
| Finanzas: cuentas por cobrar y facturas de impuestos | En uso (mejora continua) | 75 % | 70 |
| Dashboard de ventas | En uso (mejora continua) | 85 % | 40 |

### Integraciones con otros sistemas (355 horas)

| Proyecto | Estado | Avance | Horas |
|---|---|---|---|
| Gestión TR4 (conexión con el ERP) | En uso (mejora continua) | 85 % | 310 |
| Integración con la app de preventa DualBiz | En uso (mejora continua) | 80 % | 45 |

### COLMENA (230 horas)

| Proyecto | Estado | Avance | Horas |
|---|---|---|---|
| COLMENA: app de ventas en campo | En desarrollo | 60 % | 230 |

### Sitios web (65 horas)

| Proyecto | Estado | Avance | Horas |
|---|---|---|---|
| Sitio web corporativo | En desarrollo | 80 % | 30 |
| Tienda online (demo) | Prototipo | 40 % | 35 |

### Plataforma y soporte interno (back office, 515 horas)

No se miden en porcentaje porque no tienen un alcance cerrado: crecen con cada módulo nuevo.

| Frente | Estado | Avance | Horas |
|---|---|---|---|
| Plataforma del Portal (base común) | Operativo (mejora continua) | no se mide | 125 |
| Gestión de vendedores | Operativo (mejora continua) | no se mide | 120 |
| Usuarios y permisos | Operativo (mejora continua) | no se mide | 90 |
| Kit de desarrollo asistido por IA (DevKit) | Operativo (mejora continua) | no se mide | 75 |
| Tareas automáticas y sincronizaciones programadas | Operativo | no se mide | 35 |
| Almacén central de archivos e imágenes | Operativo (mejora continua) | no se mide | 30 |
| Publicación automática y servidores (despliegues) | Estable | no se mide | 25 |
| Base común para construir nuevos servicios | Estable | no se mide | 10 |
| Prototipos de análisis de datos | Estable | no se mide | 5 |

Notas de lectura:

- **"En uso (mejora continua)"** significa que el personal lo usa a diario y sigue recibiendo funciones nuevas. Por eso casi ningún proyecto llega al 100 %: se ajusta cada vez que cambia una regla del negocio.
- **Monitoreo de precios de la competencia** no recibe cambios desde fines de septiembre. Está en uso, pero al 70 %: la actualización de precios todavía se lanza a mano.
- **La tienda online** se mide contra una tienda en operación, no contra la demostración. Como maqueta está prácticamente terminada.

## 6. Riesgos principales

Ordenados por impacto para la empresa. Todos salen de las fichas de proyecto.

| # | Riesgo | Dónde aparece | Qué implica |
|---|---|---|---|
| 1 | **Concentración de conocimiento en una persona** | Todo el ecosistema; la app de COLMENA depende además de un único colaborador | Si esa persona no está disponible por vacaciones, enfermedad o salida, no hay quien opere ni repare los sistemas de los que dependen Ventas, Finanzas, Marketing y las jefaturas. |
| 2 | **Mejoras de seguridad pendientes** | Varios sistemas | El detalle está en un documento interno del área de TI. Es trabajo acotado y debe tener prioridad. |
| 3 | **Cada mejora se valida a mano** | Casi todas las fichas | No hay comprobaciones automáticas antes de publicar. Con varias entregas por semana, crece la probabilidad de que un cambio afecte algo que ya funcionaba, sobre todo en cálculos sensibles como comisiones. |
| 4 | **Caída silenciosa de las tareas automáticas** | Tareas automáticas y sincronizaciones | Si el reloj se detiene, las copias de datos y los correos dejan de salir y no llega ningún aviso. |
| 5 | **Trabajo terminado que aún no está en uso** | Actividades, segunda etapa de COLMENA, rediseño de cuentas por cobrar, importación masiva de precios | El esfuerzo ya se hizo, pero no rinde hasta que se publique y se acompañe su primer uso. |
| 6 | **Procesos que todavía dependen de que alguien los lance** | Precios de la competencia, copia de datos de DualBiz, corrida diaria del motor de precios | Si nadie los ejecuta, el Portal muestra información desactualizada sin advertirlo. |
| 7 | **Dependencia de terceros** | ERP TR4, DualBiz, proveedor de inteligencia artificial, tiendas en línea de una cadena de farmacias y una cadena de supermercados | Un cambio o una caída del tercero afecta al sistema correspondiente, a veces sin aviso. |
| 8 | **Un único servidor y sin entorno de pruebas** | Todos los sistemas internos | Las mejoras van directo a producción, y si el equipo que publica no está disponible no se puede publicar. |
| 9 | **COLMENA sin prueba de punta a punta** | COLMENA | La app no puede entregarse a los vendedores hasta probar el recorrido completo con un vendedor y un celular reales. |
| 10 | **Sitio corporativo con formularios simulados** | Sitio web corporativo | Un visitante creería haber contactado a Colher y nadie recibiría el mensaje. |

## 7. Recomendaciones

### Decisiones que corresponden a gerencia

1. **Continuidad del área.** Evaluar un perfil de apoyo para las tareas operativas (soporte a usuarios, cuentas, equipos, compras) y reservar tiempo en horario laboral para la documentación de continuidad que falta: inventario de accesos resguardado de forma segura, respaldo y restauración probados y guía de incidentes comunes.
2. **Puesta en marcha de Actividades.** Fijar una fecha de inicio, nombrar un encargado por área y empezar con dos o tres áreas antes de abrirlo a toda la empresa.
3. **COLMENA.** Fijar una fecha para una prueba piloto con un vendedor y resolver las decisiones de negocio abiertas: de dónde sale la ruta en el ERP, si se permite iniciar el día sin señal y qué datos descarga un distribuidor.
4. **Tienda online.** Decidir si Colher venderá directamente al consumidor final. El prototipo existe para apoyar esa decisión; seguir construyendo antes de tomarla no tiene sentido.
5. **Sitio web corporativo.** Definir quién recibe cada tipo de solicitud y autorizar el paso al dominio de la empresa. Confirmar con el área Comercial las cifras que se muestran.
6. **Descarga del Registro de Ventas de Impuestos Nacionales.** Está pausada y sin validar: retomarla con un plazo o archivarla.

### Trabajo del área, por orden de prioridad

1. **Mejoras de seguridad pendientes** (detalle en documento interno del área de TI).
2. **Aviso automático cuando las tareas automáticas se detienen**, y sumarlas a la publicación automática.
3. **Publicar lo que ya está terminado**: pantallas de Actividades, rediseño de cuentas por cobrar, importación masiva de precios y últimos ajustes del PPP.
4. **Comprobaciones automáticas, empezando por lo crítico**: ingreso de usuarios, conexión con el ERP y cálculos de comisiones y reportes.
5. **Programar lo que hoy se lanza a mano**: precios de la competencia, copia de datos de DualBiz y corrida diaria del motor de precios.
6. **Poner al día la base común** de la que nacen los sistemas nuevos, que quedó atrás respecto de las mejoras de los últimos meses.
7. **Llevar un registro simple de solicitudes de soporte**, para poder medir la carga del área que hoy no deja rastro.

## 8. Cómo se mantiene este informe

- Cada ficha guarda hasta qué fecha fue analizada. En la siguiente actualización solo se revisan los cambios posteriores.
- Las tareas del área que no se miden en porcentaje están en el documento de tareas del área.
- Este informe no contiene claves, direcciones internas ni datos de clientes.
