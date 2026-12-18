---
slug: dualbiz-integracion
nombre: Integración con la app de preventa DualBiz
sistema: integraciones
tipo: proyecto
estado: En uso (mejora continua)
avance: 80
criticidad: Media
areas: [Ventas, Gerencia, TI]
usuarios: "Supervisores y jefes de Ventas, que ven en el Portal la cobertura, las visitas, la asistencia y el recorrido de la fuerza de ventas; no tiene pantallas propias."
horas_estimadas: 45
una_frase: "Trae al Portal la información de la app de preventa DualBiz (vendedores, rutas, clientes, asistencia y recorridos) y la cruza con los pedidos reales del ERP."
analizado_hasta: 2026-12-18
---

## Qué es

DualBiz es la aplicación móvil de un proveedor externo que usan los vendedores, distribuidores y reponedores de Colher para sus rutas, visitas y toma de pedidos. Sus datos no estaban disponibles dentro de los sistemas de Colher. Este proyecto es el puente: copia esos datos al Portal Colher y permite consultar la actividad de la fuerza de ventas en el momento.

No tiene pantallas propias. Alimenta las pantallas de vendedores del Portal: cobertura, visitas del día, usuarios con marcaciones y recorrido del día en el mapa.

## Quién lo usa y para qué

- **Supervisores y jefes de Ventas.** Ven en el Portal qué clientes tiene cada vendedor, qué visitó en el día y por dónde pasó, sin pedir reportes al proveedor. Pueden comparar cada visita con el pedido que realmente entró al ERP y detectar visitas que no generaron pedido.
- **Gerencia.** Dispone de datos objetivos de asistencia y recorrido (hora de ingreso, hora de salida, horas trabajadas, paradas), en lugar de planillas.
- **Administración de clientes.** Identifica clientes de la app que no están vinculados con el cliente del ERP y recibe una propuesta de emparejamiento.
- **TI.** Dispara y vigila las copias de datos.

No hay mediciones de horas ahorradas. El beneficio es cualitativo: información que antes no existía en el Portal y que ahora sirve para decidir sobre rutas y desempeño.

## Qué permite hacer

### Copia de datos de la app al Portal

Cada copia informa cuántos registros fueron nuevos, actualizados u omitidos.

- **Equipos móviles**: los teléfonos asignados a la fuerza de ventas.
- **Usuarios**: los usuarios de la app, enlazados con su vendedor del ERP y su equipo vigente.
- **Zonas y rutas**: nombre, días de ruta y días de distribución.
- **Asignación de equipos a zonas**: historial de qué equipo cubrió qué zona.
- **Clientes**: datos, dirección, teléfonos y ubicación, vinculados con el cliente del Portal cuando existe.
- **Asignación de clientes a zonas**: historial de a qué ruta pertenece cada cliente.
- **Fotos de clientes** tomadas en campo.
- **Marcaciones**: registros de ingreso y salida, de un día o de todo lo pendiente.

### Reportes de la fuerza de ventas

- **Usuarios del día**: usuarios de la app con su equipo y sus marcaciones de la fecha consultada. *En uso en el Portal.*
- **Asistencia**: por persona y día, primer ingreso, última salida y horas trabajadas; por día o por mes completo.
- **Vendedores**: cada vendedor con su equipo, sus rutas y la cantidad de clientes por ruta.
- **Cobertura**: clientes de un vendedor por ruta y por día, en el orden de visita. *En uso en el Portal.*
- **Recorrido por rango de fechas**: trayecto de un vendedor día por día (hasta 31 días).
- **Recorrido del día con paradas**: trayecto en el mapa, indicando dónde se detuvo, a qué hora llegó, a qué hora salió y cuánto tiempo estuvo. *En uso en el Portal.*
- **Visitas con pedidos**: visitas del vendedor con su motivo, cruzadas con los pedidos que entraron al ERP (hasta 31 días). *En uso en el Portal.*

### Pedidos en el ERP

- Listar los pedidos tomados en la app que quedaron registrados en TR4 entre dos fechas, con o sin el detalle de productos.

### Conciliación de clientes

- Buscar clientes de la app por código.
- Comparar los clientes de la app con los del Portal: no encontrados, sin código y propuesta de emparejamiento por nombre.

### Operación

- Comprobación automática de que el servicio está funcionando.
- Publicación automática de cada mejora.

## Estado y avance

**Estado: En uso (mejora continua). Avance: 80 %.**

Listo:

- Copia de los 8 tipos de datos de la app al Portal.
- Los 7 reportes; 4 ya se usan en pantallas del Portal.
- Consulta de pedidos en el ERP y conciliación de clientes.
- Dos publicaciones en producción: 2 y 7 de diciembre de 2026.

Falta:

- **Automatizar la copia de datos**: hoy se dispara a pedido; no hay un proceso único que copie todo en el orden correcto y a una hora fija.
- Llevar a pantallas los 3 reportes que aún no se muestran (asistencia, vendedores, recorrido por rango) y la consulta de pedidos.
- Pruebas automáticas.

El proyecto sigue activo (último cambio importante: 7 de diciembre de 2026), por eso no tiene fecha de fin.

## Línea de tiempo

Todo el proyecto es posterior al ingreso (2026-04-06).

| Mes | Hitos |
|---|---|
| 2026-07 | Inicio (3 de julio): conexión con la app, consulta de clientes y primeras copias al Portal (equipos y usuarios). Luego clientes, zonas, fotos y marcaciones. Corrección de un desfase de horas en las marcaciones. |
| 2026-08 a 2026-11 | Pausa. Solo un ajuste menor en octubre: el estado del usuario se copia una vez y después se gestiona en el Portal. |
| 2026-12 (día 2) | **Primera puesta en producción**: conexión con el ERP, pedidos de la app en TR4, reportes de usuarios, vendedores, cobertura, recorrido y visitas con pedidos, y publicación automática. |
| 2026-12 (día 7) | Reporte de asistencia leído directamente de la app y recorrido del día con detección de paradas. |

## Horas estimadas

**45 horas.**

- Base registrada: 16,3 horas reconstruidas del historial, en solo 6 días con actividad (9 h en julio, 2,5 h en octubre y 4,6 h en diciembre). Todo es posterior al ingreso.
- La base subestima con claridad: en pocos lotes de registro quedaron 8 copias de datos, 7 reportes (uno con detección de paradas del recorrido), el cruce con los pedidos del ERP y la conciliación de clientes.
- Ajuste: se estima en unas 35 horas la construcción real (desarrollo asistido por IA), incluido entender cómo guarda sus datos la app del proveedor, y se suma cerca de 30 % por pruebas con datos reales, puesta en producción y validación de los reportes con Ventas.

## Pendientes

1. Mejoras de seguridad pendientes (detalle en documento interno del área de TI), a resolver antes de ampliar su uso.
2. Automatizar la copia de datos: si nadie la dispara, el Portal queda desactualizado.
3. Volumen: cada copia trae los datos completos; funciona con el volumen actual, pero puede volverse lenta si crecen los clientes y las fotos.
4. Llevar a pantallas del Portal la asistencia, los vendedores, el recorrido por rango y los pedidos del ERP.
5. Agregar pruebas automáticas; hoy los cambios se validan a mano.
