---
titulo: "Portafolio de sistemas de Colher - Resumen ejecutivo para gerencia"
actualizado: 2026-12-18
ingreso_encargado: 2026-04-06
proyectos: 19
proyectos_medibles: 16
proyectos_backoffice: 3
avance_promedio_simple: 74
cambios_desde_ingreso: 763
cambios_significativos_desde_ingreso: 538
cambios_menores_desde_ingreso: 225
versiones_publicadas_total: 110
versiones_publicadas_desde_ingreso: 63
fuentes: [informe/proyectos/*.md, historial de cambios de los repositorios]
---

# Portafolio de sistemas de Colher

Resumen ejecutivo del ecosistema de sistemas propios de Colher al 18 de diciembre de 2026. Cada proyecto tiene su ficha detallada en `informe/proyectos/`; este documento las resume y las pone en contexto.

## 1. Lo esencial en un minuto

- Colher tiene **19 proyectos de software propios**. **12 están en uso diario**, 3 en desarrollo, 2 son prototipos, 1 está pausado y 1 es la plantilla base de la que nacen los demás.
- El centro es el **Portal Colher**: un sitio interno de 45 pantallas donde ventas, finanzas, marketing, almacén y jefaturas trabajan con un solo usuario. Detrás tiene un servidor con 283 funciones.
- Alrededor del portal hay servicios que le traen datos (del ERP TR4, de la app de preventa DualBiz, de las tiendas en línea de la competencia), que calculan reportes y que controlan quién puede entrar y qué puede ver.
- La apuesta en curso es **COLMENA**, la aplicación propia de fuerza de ventas que reemplazará a DualPoint: servidor al 65 % y app móvil al 55 %.
- Desde el ingreso del Encargado de Sistemas & BI (6 de abril de 2026) se registraron **763 cambios** en los repositorios (538 significativos y 225 menores) y se publicaron **63 versiones** en producción.
- El avance promedio de los 16 proyectos medibles es de **74 %** (promedio simple, sin ponderar por tamaño). Los 5 sistemas más críticos están entre 82 % y 95 %.
- **El riesgo principal no es técnico: es de concentración.** Todo el ecosistema lo mantiene una sola persona. Le siguen dos pendientes que se repiten en casi todas las fichas: refuerzo de seguridad y ausencia de pruebas automáticas.

## 2. Cómo leer estados y fechas

Casi todos los servicios nacen de una plantilla común. Por eso la fecha en que se creó un repositorio no dice cuándo empezó el trabajo: el historial heredado de la plantilla es anterior al proyecto. Las fechas de este informe siguen tres reglas.

| Concepto | Qué significa |
|---|---|
| **Fecha de inicio** | El primer trabajo real sobre el proyecto. No cuenta el historial heredado de la plantilla. |
| **Inicio desde el ingreso** | El primer cambio hecho después del 6 de abril de 2026. Sirve para separar lo heredado del equipo externo de lo hecho en la gestión actual. |
| **Fecha de fin** | El último cambio significativo de un proyecto **estable**. Si el proyecto sigue recibiendo cambios, no tiene fecha de fin. |
| **Cambios menores** | Correcciones pequeñas, documentación y ajustes de publicación. Se anotan en la ficha, pero **no reabren el proyecto ni mueven su fecha de fin**. |

Dos aclaraciones importantes:

- **Fecha de fin no siempre significa "terminado".** Significa "sin cambios significativos desde esa fecha". Un proyecto pausado también tiene fecha de fin. Por eso hay que leerla siempre junto con el estado y el porcentaje.
- **Hay proyectos que no se miden en porcentaje.** La plantilla base, el kit de conocimiento y un prototipo técnico son trabajo de back office: no tienen un alcance cerrado que medir. Su esfuerzo se muestra con otros indicadores (ver `informe/area/tareas-area.md`).

Los estados que usa este informe:

| Estado | Significado |
|---|---|
| En producción (mejora continua) | En uso diario y recibiendo funciones nuevas. Sin fecha de fin. |
| En producción | En uso diario, sin cambios recientes. |
| Estable / finalizado | Alcance cumplido y sin cambios significativos. |
| En desarrollo | En construcción; todavía no lo usan sus destinatarios finales. |
| Prototipo | Demostración o prueba técnica; no opera con datos ni usuarios reales. |
| Pausado | Trabajo iniciado y detenido, a la espera de una decisión. |
| Heredado sin cambios | Construido por el equipo externo y en uso, sin modificaciones desde el ingreso. |

## 3. Qué existe y cómo se conecta

La forma más simple de entenderlo es pensar en una empresa de distribución, que es justamente lo que es Colher.

| En la analogía | Sistema | Qué hace |
|---|---|---|
| **La tienda y sus mostradores** | Portal Colher (sitio web) | Lo que el personal ve y usa: pedidos, ventas, stock, comisiones, precios, ofertas, presupuestos de marketing. |
| **La trastienda** | Portal Colher (servidor central) | Calcula, guarda y envía todo lo que se ve en los mostradores. |
| **La portería** | Servicio central de acceso | Revisa el pase de cada persona en la entrada de todos los sistemas. |
| **La oficina de pases** | Administración de usuarios y permisos | Donde TI da de alta a las personas y define qué puede hacer cada una. |
| **El camión que va cada día al depósito** | Puente de datos TR4 | Trae la información del ERP TR4 (ventas, cobranzas, stock, clientes, precios) y lleva de vuelta pedidos, clientes y precios, sin digitación. |
| **El mensajero de la calle** | Integración DualBiz | Trae lo que ocurre con los vendedores en ruta: visitas, asistencia y recorridos. |
| **El lector de documentos** | Servicio de inteligencia artificial | Lee las órdenes de compra que envían los clientes y las convierte en pedidos listos para revisar. |
| **El área de análisis** | Inteligencia comercial (BI) | Convierte los datos en reportes: ventas contra objetivo, márgenes, cobertura, inventario. |
| **El observador de la competencia** | Precios de la competencia | Anota los precios públicos de una cadena de farmacias y una cadena de supermercados, y los compara con los de Colher. |
| **El archivo** | Almacén central de archivos | Guarda las imágenes y documentos de todos los sistemas, con registro de quién subió qué. |
| **El reloj** | Programador de tareas automáticas | Dispara a su hora las sincronizaciones y los correos, y avisa si algo falla. |
| **El molde y el manual de la casa** | Plantilla base y kit de conocimiento | Hacen que cada sistema nuevo se construya, se documente y se publique de la misma manera. |

### El recorrido de la información

1. **Entrada.** Una persona abre el Portal. La portería valida su usuario y le entrega un pase con sus permisos. Ese mismo pase sirve en todos los sistemas.
2. **Datos.** Cada día, el reloj le pide al camión que traiga del ERP TR4 las ventas, cobranzas, stock y clientes, y al mensajero que traiga de DualBiz las visitas y recorridos. Todo queda en la base de datos del portal.
3. **Trabajo.** El personal registra pedidos (a mano o a partir del PDF que leyó la inteligencia artificial), gestiona precios, ofertas, comisiones y presupuestos de marketing. Lo que debe quedar en el ERP, el camión lo lleva de vuelta.
4. **Reportes.** El área de análisis calcula los reportes y el portal los muestra. Algunos llegan solos por correo cada mañana.
5. **Respaldo documental.** Fotos de artículos, adjuntos y respaldos van al archivo central.

### Qué depende de qué

| Si se detiene... | Efecto |
|---|---|
| El servicio central de acceso | Nadie puede iniciar sesión en ningún sistema. |
| El puente de datos TR4 | El portal y los reportes se quedan con datos viejos, y los pedidos dejan de llegar solos al ERP. |
| El programador de tareas | Las sincronizaciones dejan de correr. Hoy esa caída no genera ningún aviso. |
| El servidor del Portal | El portal entero deja de funcionar. |
| El servidor donde se publican los sistemas | Todos los servicios internos a la vez. |

## 4. Tabla general de proyectos

Ordenada por criticidad y avance. Las fechas siguen las reglas de la sección 2.

| Proyecto | Categoría | Estado | Avance | Inicio | Inicio desde ingreso | Fin | Último cambio | Criticidad |
|---|---|---|---|---|---|---|---|---|
| Servicio central de acceso (AccessAPI) | Plataforma | Estable / finalizado | 95 % | 2025-09-13 | 2026-04-19 | 2026-10-26 | 2026-10-26 | Alta |
| Portal Colher, sitio web (PortalColherSPA) | Producto | En producción (mejora continua) | 85 % | 2025-09-06 | 2026-04-24 | - | 2026-12-16 | Alta |
| Puente de datos TR4 (MiddlewareTr4API) | Integración | En producción (mejora continua) | 85 % | 2025-09-10 | 2026-04-09 | - | 2026-12-11 | Alta |
| Inteligencia comercial (BussinessInteligenceAPI) | Datos y BI | En producción (mejora continua) | 85 % | 2026-04-19 | 2026-04-19 | - | 2026-12-07 | Alta |
| Usuarios y permisos (SecurityAPI) | Plataforma | En producción (mejora continua) | 85 % | 2025-09-13 | 2026-11-05 | - | 2026-11-09 | Alta |
| Programador de tareas (JobAppAPI) | Automatización | En producción | 85 % | 2025-12-14 | sin cambios | - | 2025-12-29 | Alta |
| Portal Colher, servidor central (PortalColherAPI) | Producto | En producción (mejora continua) | 82 % | 2025-09-09 | 2026-04-09 | - | 2026-12-17 | Alta |
| COLMENA, servidor (ColmenaAPI) | Producto | En desarrollo | 65 % | 2026-09-12 | 2026-09-12 | - | 2026-11-20 | Alta |
| COLMENA Móvil (ColmenaAPP) | App móvil | En desarrollo | 55 % | 2026-09-13 | 2026-09-13 | - | 2026-11-29 | Alta |
| Almacén central de archivos (GalleryAPI) | Plataforma | En producción (mejora continua) | 90 % | 2026-09-23 | 2026-09-23 | - | 2026-11-19 | Media |
| Integración DualBiz (MIddlewareDualBizAPI) | Integración | En producción (mejora continua) | 80 % | 2026-07-03 | 2026-07-03 | - | 2026-12-07 | Media |
| Precios de la competencia (ScrappingAPI) | Datos y BI | En producción | 70 % | 2026-04-19 | 2026-04-19 | 2026-09-29 | 2026-09-29 | Media |
| Inteligencia artificial, lectura de documentos (MiddlewareIAAPI) | Integración | Heredado sin cambios | 70 % | 2025-09-08 | sin cambios | - | 2026-03-11 | Media |
| Kit de conocimiento y estándares (colher-devkit) | Back office | En producción (mejora continua) | no medible | 2026-09-11 | 2026-09-11 | - | 2026-12-16 | Media |
| Plantilla base de servicios (TemplateNetCore8) | Back office | Estable / finalizado | no medible | 2026-05-20 | 2026-05-20 | 2026-05-20 | 2026-05-20 | Media |
| Sitio web corporativo (colher-corporativo) | Sitio web | En desarrollo | 80 % | 2026-11-27 | 2026-11-27 | - | 2026-11-27 | Baja |
| Tienda Colher Online (colher-market) | Producto | Prototipo | 40 % | 2026-11-27 | 2026-11-27 | - | 2026-11-27 | Baja |
| Descarga del Registro de Ventas del SIAT (MIddlewareSiatAPI) | Automatización | Pausado | 30 % | 2026-07-10 | 2026-07-10 | 2026-07-10 | 2026-07-10 | Baja |
| Servicio de datos en memoria (DataIntelligenceAPI) | Datos y BI | Prototipo | no medible | 2026-05-20 | 2026-05-20 | 2026-05-20 | 2026-05-20 | Baja |

Notas de lectura:

- **Precios de la competencia** y **SIAT** tienen fecha de fin porque dejaron de recibir cambios, no porque estén terminados (70 % y 30 %).
- **Programador de tareas** e **Inteligencia artificial** no tienen fecha de inicio desde el ingreso ni fecha de fin: funcionan con la versión que dejó el equipo externo y no fue necesario tocarlos.
- **Usuarios y permisos** tuvo 2 cambios menores el 2026-11-09, posteriores a su último cambio significativo (2026-11-05). Están anotados en su ficha y no cambian sus fechas.
- En ningún proyecto estable se registraron cambios menores posteriores a la fecha de fin.

### Resumen por estado

| Estado | Cantidad | Proyectos |
|---|---|---|
| En producción (mejora continua) | 8 | Portal (sitio y servidor), Puente TR4, BI, Usuarios y permisos, Almacén de archivos, Integración DualBiz, Kit de conocimiento |
| En producción | 2 | Precios de la competencia, Programador de tareas |
| Estable / finalizado | 2 | Servicio central de acceso, Plantilla base |
| Heredado sin cambios | 1 | Inteligencia artificial |
| En desarrollo | 3 | COLMENA servidor, COLMENA Móvil, Sitio corporativo |
| Prototipo | 2 | Tienda Colher Online, Servicio de datos en memoria |
| Pausado | 1 | SIAT |

## 5. Proyectos por categoría

### Producto: lo que usa el personal y el cliente

- **Portal Colher, sitio web (85 %).** 45 pantallas, unas 40 en uso. Versión 3.16.0 del 14 de diciembre. Pedidos desde PDF, ventas, stock, precios, ofertas, comisiones, cuentas por cobrar, reportes, fuerza de ventas con mapa GPS y presupuestos de marketing (PPP).
- **Portal Colher, servidor central (82 %).** 283 funciones. 39 versiones publicadas desde febrero de 2026, 24 de ellas en las últimas ocho semanas. El módulo más nuevo, el gestor de actividades, se publicó entre el 15 y el 17 de diciembre y aún no pasó por un periodo de uso real.
- **COLMENA, servidor (65 %).** 46 funciones. La primera fase está en producción desde el 27 de octubre. La segunda, que permite operar la app completa, está programada pero sin publicar: hay 11 cambios terminados que no están en producción.
- **Tienda Colher Online (40 %, prototipo).** Maqueta navegable de 15 pantallas con productos reales y compras, pagos y cuentas simulados. Existe para apoyar una decisión de negocio, no para vender.

### App móvil

- **COLMENA Móvil (55 %).** Aplicación Android para el vendedor, con trabajo sin internet. Están listas la jornada, la ruta y los clientes; falta lo que genera la venta (visitas y pedidos) y las pantallas de consulta. La desarrolla un colaborador distinto del encargado del área.

### Integración: los puentes con otros sistemas

- **Puente de datos TR4 (85 %).** 81 funciones y 16 versiones. Es el servicio del que dependen todos los datos del portal. Además de leer, escribe en el ERP pedidos, clientes, precios y tipo de cambio.
- **Integración DualBiz (80 %).** 19 funciones. Copia 8 tipos de datos de la app de preventa y entrega 7 reportes en vivo; 4 ya tienen pantalla en el portal.
- **Inteligencia artificial (70 %, heredado).** Lee órdenes de compra en PDF, Excel y CSV. En uso con la versión de marzo de 2026 que dejó el equipo externo.

### Datos y BI

- **Inteligencia comercial (85 %).** 26 funciones que alimentan 7 pantallas del portal y el correo diario de ventas. 6 versiones entre noviembre y diciembre.
- **Precios de la competencia (70 %).** 34 funciones. Cubre una cadena de farmacias completa y una cadena de supermercados por sucursal. Sin cambios desde el 29 de septiembre; los precios se actualizan a pedido, no de forma programada.
- **Servicio de datos en memoria (prototipo).** Prueba técnica de un día. Cumplió su objetivo: la técnica se aprovechó en BI y en competencia. Hoy no lo usa nadie.

### Plataforma: las piezas comunes a todos

- **Servicio central de acceso (95 %).** 7 funciones. Versión 1.0.0 del 27 de octubre. Lo que falta no es funcionalidad, sino consolidación.
- **Usuarios y permisos (85 %).** 39 funciones. Versión 1.0.0 del 9 de noviembre. Falta administrar roles desde el portal y el historial de cambios de usuarios.
- **Almacén central de archivos (90 %).** 12 funciones. Versión 1.0.0 del 19 de noviembre, ya en uso por el Portal y por COLMENA.

### Automatización

- **Programador de tareas (85 %).** Funciona a diario con la versión de diciembre de 2025. Las tareas nuevas se agregan desde el portal, sin tocar el código.
- **SIAT (30 %, pausado).** Robot para descargar el Registro de Ventas de Impuestos Nacionales. Todo el trabajo es de un solo día (10 de julio). No se ha probado contra el sitio real.

### Sitio web

- **Sitio web corporativo (80 %).** 10 pantallas en tres idiomas, con el portafolio de marcas generado desde el catálogo real. Visible en una dirección provisional. Los formularios todavía no envían nada a nadie.

### Back office: no se miden en porcentaje

- **Kit de conocimiento y estándares.** 11 paquetes, unos 86 documentos y 10 procedimientos automatizados. 100 cambios entre septiembre y diciembre.
- **Plantilla base de servicios.** El molde del que nacen los servicios. Una reestructuración el 20 de mayo de 2026.

El detalle del trabajo de back office está en `informe/area/tareas-area.md`.

## 6. Qué cambió desde el ingreso (6 de abril de 2026)

### En cifras

| Indicador | Valor |
|---|---|
| Cambios registrados en los repositorios | 763 (538 significativos, 225 menores) |
| Versiones publicadas en producción | 63 de las 110 que existen |
| Proyectos nuevos iniciados | 11 de 19 |
| Proyectos heredados que se siguieron ampliando | 6 (incluye la plantilla base) |
| Proyectos heredados sin tocar | 2 |
| Sistemas con publicación automática | 12 de 19 |

Ritmo mensual de cambios (significativos más menores):

| Abr | May | Jun | Jul | Ago | Sep | Oct | Nov | Dic (al 17) |
|---|---|---|---|---|---|---|---|---|
| 29 | 52 | 66 | 53 | 33 | 87 | 131 | 194 | 118 |

El ritmo se triplicó a partir de septiembre, cuando se incorporaron el kit de conocimiento y la publicación automática estandarizada.

### Heredado del equipo externo y ampliado

- **Portal Colher (sitio y servidor).** De un portal de pedidos pasó a ser el sistema de gestión comercial de la empresa. Se sumaron: reportes de gestión y competencia (mayo y junio), vendedores, asistencia y catálogo con precios (julio), módulo de ventas y SIAT (agosto), cuentas por cobrar con compromisos de pago y tablero de indicadores (septiembre), presupuestos de marketing con aprobación por correo (octubre), comisiones con cierre de mes y ofertas con motor de precios (noviembre), cobertura de visitas con GPS, ficha única del artículo y gestor de actividades (diciembre).
- **Puente de datos TR4.** 66 cambios significativos. Pasó de sincronizar datos a escribir en el ERP con auditoría: precios, alta de clientes, cambio de línea de artículos, tipo de cambio diario. Se sumaron cobranzas, cartera, inventario valorado y reportes por correo.
- **Servicio central de acceso.** Se agregó el control de acceso por aplicación y la estructura comercial (vendedor, supervisor, jefe). Cerrado en octubre con la versión 1.0.0.
- **Usuarios y permisos.** Publicado como versión 1.0.0 en noviembre con despliegue automático.

### Creado en esta gestión

| Mes | Proyecto |
|---|---|
| Abril | Inteligencia comercial (BI) y Precios de la competencia |
| Mayo | Reestructuración de la plantilla base; prototipo de datos en memoria |
| Julio | Integración DualBiz; prototipo del SIAT |
| Septiembre | COLMENA (servidor y app), Kit de conocimiento, Almacén central de archivos |
| Octubre a noviembre | Publicación automática estandarizada en los servicios; versiones 1.0.0 de Acceso, Seguridad, Archivos y BI |
| Noviembre | Sitio web corporativo y prototipo de la Tienda Colher Online |

### Heredado y sin cambios

- **Programador de tareas** e **Inteligencia artificial** siguen en uso tal como los dejó el equipo externo. No fue necesario modificarlos, pero tampoco se pusieron al estándar actual de documentación y publicación.

## 7. Riesgos principales

Ordenados por impacto para la empresa. Todos salen de las fichas de proyecto.

| # | Riesgo | Dónde aparece | Qué implica |
|---|---|---|---|
| 1 | **Concentración de conocimiento en una sola persona** | Todo el ecosistema; la app móvil depende de un único colaborador distinto | Si esa persona no está disponible, no hay quien opere ni repare los sistemas de los que dependen comercial, finanzas, marketing y jefaturas. |
| 2 | **Mejoras de seguridad pendientes** | Varios sistemas | Existe un plan de endurecimiento de seguridad; su detalle está en un documento interno del área de TI. Es trabajo acotado y debe priorizarse. |
| 3 | **Sin pruebas automáticas** | Señalado en 16 de las 19 fichas | Cada versión se valida a mano. Con 63 versiones en ocho meses, crece la probabilidad de que un cambio afecte algo que ya funcionaba. |
| 4 | **Caída silenciosa del programador de tareas** | Programador de tareas | Si el servicio se detiene, las sincronizaciones dejan de correr y no llega ningún aviso. Además se publica a mano y sin versiones. |
| 5 | **Dependencia de terceros** | ERP TR4, DualBiz, proveedor de inteligencia artificial, tiendas en línea de la competencia, sitio del SIAT | Un cambio o una caída del tercero afecta al sistema correspondiente, a veces sin aviso. |
| 6 | **Un único servidor de publicación y operación** | Todos los servicios internos | No hay un entorno de pruebas separado montado; los cambios van directo a producción. |
| 7 | **COLMENA sin prueba de punta a punta** | COLMENA servidor y app | Falta poner en marcha la segunda fase y probarla con un vendedor y un celular reales. |
| 8 | **Datos personales enviados a un proveedor externo** | Inteligencia artificial | Falta definir la política de retención y de consentimiento. |
| 9 | **Sitio corporativo con formularios simulados** | Sitio web corporativo | Un visitante creería haber contactado a Colher y nadie recibiría el mensaje. No debe difundirse hasta resolverlo. |
| 10 | **La plantilla quedó atrasada** | Plantilla base | Un servicio nuevo nacería sin la publicación automática ni las mejoras de los últimos meses. |

## 8. Recomendaciones

### Decisiones que corresponden a gerencia

1. **Continuidad del área.** Evaluar un perfil de apoyo para las tareas operativas (soporte, cuentas, equipos) y reservar tiempo en horario laboral para la documentación de continuidad que falta: inventario de accesos resguardado de forma segura, procedimientos de respaldo y restauración probados, y guía de incidentes comunes.
2. **COLMENA.** Fijar una fecha para la puesta en marcha de la segunda fase y una prueba piloto con un vendedor. Resolver las decisiones de negocio abiertas: de dónde sale la ruta en el ERP, si se permite iniciar el día sin señal y qué datos descarga un distribuidor.
3. **SIAT.** Retomarlo con un plazo o archivarlo. Hoy está al 30 % y sin tocar desde julio.
4. **Tienda Colher Online.** Decidir si Colher venderá directamente al consumidor final. El prototipo existe para apoyar esa decisión; seguir desarrollando antes de tomarla no tiene sentido.
5. **Sitio web corporativo.** Definir quién recibe cada tipo de solicitud y autorizar el paso al dominio de la empresa. Confirmar con Comercial las cifras que se muestran.
6. **Servicio de datos en memoria.** Archivarlo.

### Trabajo técnico, por orden de prioridad

1. **Plan de endurecimiento de seguridad.** Ejecutar las mejoras de seguridad pendientes (detalle en documento interno del área de TI). Es el pendiente que más se repite y el de mayor impacto.
2. **Vigilancia del programador de tareas.** Un aviso automático cuando el servicio se cae, y llevarlo a la publicación automática con versiones.
3. **Pruebas automáticas, empezando por lo crítico.** Servicio central de acceso, puente TR4 y los cálculos de comisiones y reportes.
4. **Poner al día la plantilla base** con lo que ya tienen los servicios que nacieron de ella.
5. **Ordenar lo que quedó a medias.** Integrar a la versión principal los cambios de septiembre de Precios de la competencia; publicar lo aprobado del portal (actividades e importación masiva de precios); programar la actualización de precios de la competencia y la copia de datos de DualBiz.
6. **Poner al estándar los dos sistemas heredados** (Programador de tareas e Inteligencia artificial): documentación en el kit, seguridad y publicación.

## 9. Cómo se mantiene este informe

- Cada ficha de `informe/proyectos/` guarda hasta qué cambio del repositorio fue analizada. En la siguiente actualización solo se leen los cambios posteriores; no se vuelve a recorrer lo ya revisado.
- El punto de control de la última sincronización se guarda junto con el sitio, de modo que cada actualización parte de donde quedó la anterior.
- Las tareas del área que no se miden con porcentaje están en `informe/area/tareas-area.md`.
- Este informe no contiene claves, direcciones internas ni datos de clientes.
