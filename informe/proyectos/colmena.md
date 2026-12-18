---
slug: colmena
nombre: "COLMENA: app de ventas en campo"
sistema: colmena
tipo: proyecto
estado: En desarrollo
avance: 60
criticidad: Alta
areas: [Ventas, Finanzas, Gerencia, TI]
usuarios: "Vendedores, distribuidores y supervisores de Ventas en la calle (aún en etapa de pruebas, no entregada a los vendedores); administración de accesos desde el Portal a cargo de TI."
horas_estimadas: 230
una_frase: "La aplicación propia de Colher para que el vendedor trabaje su ruta desde el celular, incluso sin internet: jornada, clientes, visitas, pedidos, cobranzas y reportes."
analizado_hasta: 2026-12-18
---

## Qué es

COLMENA es la aplicación propia de Colher para la fuerza de ventas en campo, pensada para reemplazar a la app de preventa de un proveedor externo que se usa hoy. Tiene dos partes que se construyen juntas:

- **La app para celulares Android**, que el vendedor lleva en la calle. Inicia su día con conexión, descarga sus datos, trabaja aunque no tenga señal y al final del día envía todo y cierra su jornada.
- **El servidor central**, que entrega a cada celular los datos que necesita (clientes, rutas, productos, precios, stock, deudas) tomados del ERP TR4, y recibe lo que el vendedor hace (clientes nuevos, visitas, pedidos y recorrido).

La app la desarrolla un colaborador del equipo móvil; el área de TI coordina el proyecto y construye el servidor. Sus módulos son: Inicio (resumen de ventas), Pedidos, Clientes, Sincronizar, Configuración, Cobranzas y Reportes.

## Quién lo usa y para qué

- **Vendedores y distribuidores.** Trabajan su ruta sin depender de la señal: lo que registran queda guardado en el teléfono hasta que el servidor confirma que lo recibió. Ven sus clientes del día ordenados por cercanía y la situación de crédito de cada cliente antes de ofrecerle una venta.
- **Supervisores y jefes de Ventas.** Obtienen jornada y recorrido verificables (inicio y cierre del día con ubicación, trayecto registrado automáticamente) y pueden consultar las marcaciones y ventas de su equipo.
- **Finanzas y cobranzas.** El vendedor consulta en la calle el límite, el saldo y los documentos vencidos del cliente, lo que apoya la decisión de crédito y la cobranza.
- **Administración de clientes.** Los clientes nuevos se comparan contra los existentes para evitar duplicados y pasan por un flujo de aprobación antes de llegar al ERP.
- **Gerencia.** Colher pasa a tener una herramienta de ventas propia, adaptada a su forma de trabajar y conectada a su ERP, sin depender de un proveedor externo.
- **TI.** Administra desde el Portal los celulares habilitados y a qué almacenes y categorías accede cada usuario.

Todavía no hay cifras de ahorro: la app no ha sido entregada a los vendedores, por lo que estos beneficios son los esperados por diseño, no resultados medidos.

## Qué permite hacer

Se indica el estado de cada función: **Lista**, **Parcial** o **Pendiente**.

### Ingreso y Configuración

- Bienvenida y aviso cuando hay una actualización de la app. *(Lista)*
- Ingreso con el usuario y la clave corporativos; después se usa un PIN personal. Cada ingreso vincula el celular con el usuario; sin un celular habilitado no se puede descargar ni enviar datos. *(Lista)*
- Configuración protegida con PIN, con bloqueo temporal tras varios intentos fallidos: conexión, código del dispositivo y cada cuántos minutos se registra la ubicación. *(Lista)*
- Cada persona ve solo las opciones y los datos que le corresponden (sus rutas, su equipo, sus almacenes). *(Lista)*

### Jornada laboral

- Iniciar el día con ubicación; es requisito para descargar o enviar datos, y avisa si quedaron días anteriores sin cerrar. *(Lista)*
- Ver la jornada: inicio, cierre y resumen del día y del recorrido. *(Lista)*
- Consultar las marcaciones del mes: días trabajados, horas de inicio y cierre; el supervisor puede ver las de su equipo. *(Lista)*
- Cerrar el día: envía todo lo pendiente y cierra la jornada con un solo botón. *(Lista)*
- Registro automático del recorrido durante la jornada, con o sin internet. *(Lista)*

### Inicio (resumen de ventas)

- Tablero del vendedor: visitas, pedidos, clientes nuevos y ruta de hoy. Tablero del funcionario: vendido, objetivo y cobranza. La jornada, la ruta y los clientes muestran datos reales; los indicadores numéricos todavía son de ejemplo. *(Parcial)*

### Ruta y Clientes

- Ruta de hoy con los clientes ordenados por cercanía. *(Lista)*
- Cartera de clientes de las rutas del vendedor más los que registró, con búsqueda y filtros por estado de aprobación. *(Lista)*
- Alta de cliente en 4 pasos (identidad, contacto, ubicación y fotos), con aviso de posible duplicado aun sin internet y opción de guardar incompleto para terminar después. *(Lista)*
- Edición de un cliente registrado en campo, mientras su estado lo permita. *(Lista)*
- "Crear y aprobar ahora" para vendedores autorizados: el cliente nace aprobado y queda en cola para pasar al ERP. *(Lista)*
- Ficha del cliente con su situación de crédito: límite, saldo, disponible, documentos pendientes con días de mora y plan de pago. *(Lista)*
- Estados de aprobación del cliente: faltan datos, pendiente, aprobado, rechazado y pasado al ERP. *(Lista en el servidor; la pantalla web de aprobación está pendiente)*

### Sincronizar (descarga y envío)

- Descargar todo o paso a paso, en el orden que define el servidor según el tipo de usuario: tipo de cambio del día, perfil, permisos, catálogos de apoyo, rutas, clientes, padrón general de clientes, productos, listas de precio, stock y lotes, condiciones de crédito, cuentas por cobrar, cobranzas, ventas y facturas. *(Lista)*
- Enviar lo trabajado por tipo o registro por registro, viendo el motivo de cada error para corregir y reintentar. Un envío repetido no duplica información. Hoy se envían clientes, fotos y recorrido. *(Parcial: visitas y pedidos aún deshabilitados en la app)*
- Modo sin internet estricto: la app no intenta conectarse hasta que el vendedor lo reactiva. *(Lista)*
- Respaldo: exporta a un archivo todo lo pendiente de enviar para compartirlo con TI. *(Lista)*

### Pedidos y visitas

- Registrar las visitas del día, con o sin venta; si no hubo venta se exige el motivo. *(Servidor listo; pantalla pendiente)*
- Tomar pedidos de preventa con fechas de entrega: se recalculan los totales, se validan precios y descuentos contra la lista vigente y se avisa si falta stock. *(Servidor listo; pantalla pendiente)*

### Cobranzas

- Consultar las cuentas por cobrar de los clientes del vendedor y las cobranzas realizadas. *(El celular ya recibe los datos; pantallas pendientes)*

### Reportes

- Consultar ventas del vendedor o de su equipo, facturas con detalle, catálogo de productos, stock y listas de precio. *(El celular ya recibe los datos; pantallas pendientes)*

### Avisos

- Lista y detalle de los avisos recibidos en el teléfono. *(Básica)*
- Avisos al momento por cambio de estado de un cliente o de un pedido, orden de sincronizar y nueva actualización. *(Base montada; todavía no se envían avisos)*

### Administración desde el Portal

- Ver el listado de clientes registrados en campo, con sus fotos, y los pendientes de aprobación. *(Lista)*
- Ver, dar y quitar acceso de un usuario a almacenes y a categorías de productos. *(Lista)*
- Habilitar un celular para un usuario. *(Lista, sin publicar)*
- Aprobar o rechazar clientes y administrar rutas por usuario. *(Pendiente)*

## Estado y avance

**Estado: En desarrollo. Avance: 60 %.**

El avance combina las dos partes del proyecto:

- **Servidor (alrededor de 65 %).** La primera etapa (ingreso, clientes, descarga básica, productos, crédito, tipo de cambio y accesos) está en producción desde el 27 de octubre de 2026. La segunda etapa, la que permite operar la app completa (jornada, descargas nuevas, envíos por lote, dispositivos, cartera al momento, alta directa), está construida pero sin publicar.
- **App del celular (alrededor de 55 %).** Están listas la jornada, la ruta, los clientes, la descarga y el envío. Falta lo que genera la venta (visitas y pedidos), las pantallas de consulta (cobranzas y reportes) y los indicadores reales del tablero.

Lo que falta no es solo construir: buena parte es **poner en marcha lo ya construido** (publicar la segunda etapa del servidor, cargar los datos de base, y probar el recorrido completo con un vendedor y un celular reales). Hasta entonces la app no puede entregarse a los vendedores.

Último cambio importante: 29 de noviembre de 2026. El proyecto sigue en curso y no tiene fecha de fin.

## Línea de tiempo

Todo el proyecto es posterior al ingreso (2026-04-06).

| Mes | Hitos |
|---|---|
| 2026-09 | Inicio (12 de septiembre): especificación funcional y diseño de los datos de COLMENA; ampliación con cartera, crédito, rutas y zonas. Creación del proyecto base de la app. |
| 2026-10 | Pedidos, visitas, jornadas y recorridos; fotos de clientes; clientes para web y celular; descarga de datos, tipo de cambio del ERP, catálogo de productos, condiciones de crédito y accesos por usuario. **Primera etapa del servidor en producción (27 de octubre).** |
| 2026-11 | Permisos, recorrido, envío de ubicaciones y habilitación de celulares (día 10). Segunda etapa completa del servidor: alcance de datos por usuario, descargas nuevas, envíos por lote de clientes, visitas y pedidos, alta directa, cartera al momento, marcaciones del mes y base de avisos (día 20). **Entrega inicial de la app** con ingreso por PIN, jornada, descarga, envío, clientes, ruta, recorrido, respaldo y tableros (día 29). |
| 2026-12 | Sin cambios al corte (18 de diciembre). |

## Horas estimadas

**230 horas** (unas 115 del servidor, a cargo de TI, y unas 115 de la app, a cargo del colaborador del equipo móvil).

- Base registrada: 21,1 horas reconstruidas del historial (16,1 propias), en 10 días con actividad, todas posteriores al ingreso (7,6 h en septiembre, 7 h en octubre y 6,5 h en noviembre).
- La base subestima con claridad. La app completa llegó al historial en una sola entrega, aunque su propio plan de trabajo suma 24 días y 15 ya están hechos; el servidor concentró en pocos lotes cerca de 46 funciones, la especificación funcional y el diseño de los datos.
- Ajuste: servidor, unas 90 horas de construcción (desarrollo asistido por IA) más 25 % de análisis, pruebas y puesta en producción; app, las 15 jornadas terminadas de su plan, sin recargo porque aún no pasó por pruebas con vendedores.
- Las líneas de código no se usan como medida: la app incluye código generado automáticamente.

## Pendientes

**Para poner en marcha lo construido**

1. Publicar la segunda etapa del servidor y cargar los datos de base que hoy están vacíos (estados de aprobación, motivos de no visita, permisos y asignación de rutas a vendedores).
2. Probar el recorrido completo con un vendedor y un celular reales.
3. Definir cómo se distribuirá y actualizará la app en los celulares.

**Funcionalidad que falta**

4. Pantallas de visitas y pedidos en la app.
5. Pantallas de consulta: cobranzas, cuentas por cobrar, ventas, facturas, productos, stock y listas de precio.
6. Indicadores reales en el tablero de inicio.
7. Pantallas del Portal para aprobar o rechazar clientes y administrar rutas.
8. Avisos al momento en el celular.
9. Conectar el paso automático de clientes aprobados y pedidos al ERP TR4; mientras no exista, lo registrado en campo no llega solo al ERP.
10. Decisiones de negocio abiertas: de dónde sale la ruta en el ERP, si se permite iniciar el día sin señal y qué datos descarga un distribuidor.

**Riesgos**

11. Mejoras de seguridad pendientes (detalle en documento interno del área de TI), a resolver antes de distribuir la app.
12. Sin pruebas automáticas: cada cambio se valida a mano.
13. Dependencia de una sola persona en el servidor y de un solo colaborador en la app; conviene pedir entregas pequeñas y frecuentes para seguir mejor el avance.
