---
repo: MIddlewareDualBizAPI
nombre: "Integración DualBiz (fuerza de ventas)"
categoria: Integración
tipo_medicion: medible
estado: En producción (mejora continua)
avance: 80
criticidad: Media
fecha_creacion_repo: 2026-07-03
fecha_inicio: 2026-07-03
fecha_inicio_ingreso: 2026-07-03
fecha_fin: null
ultimo_commit: 2026-12-07
commits_significativos: 16
commits_menores: 4
endpoints: 19
pantallas: null
integra_con: [DualBiz (preventa), Portal Colher, ERP TR4, Tareas automáticas]
una_frase: "Trae al Portal Colher la información de la app de preventa DualBiz (vendedores, rutas, clientes, asistencia y recorridos) y la cruza con los pedidos reales del ERP."
analizado_hasta_sha: 5d1f8d0
analizado_el: 2026-12-18
---

## Qué es

DualBiz es la aplicación móvil que usan los vendedores, distribuidores y reponedores de Colher para sus rutas, visitas y toma de pedidos. Es un sistema de un proveedor externo y sus datos no estaban disponibles dentro de los sistemas de Colher. Este servicio es el puente: copia esos datos al Portal Colher y permite consultar en vivo la actividad de la fuerza de ventas.

## Para qué le sirve a la empresa

- **Supervisión de ventas sin depender del proveedor**: los supervisores ven en el Portal qué clientes tiene cada vendedor, qué visitó en el día y por dónde pasó, sin pedir reportes a DualBiz.
- **Visitas contra pedidos reales**: cruza cada visita registrada en la app con el pedido que efectivamente entró al ERP TR4. Permite detectar visitas que no generaron pedido.
- **Control de asistencia y recorrido**: hora de ingreso, hora de salida, horas trabajadas y paradas del recorrido GPS, con datos objetivos en lugar de planillas.
- **Maestro de clientes ordenado**: identifica clientes de DualBiz que no están vinculados al cliente del ERP y propone el emparejamiento.

No hay mediciones de horas ahorradas. El beneficio es cualitativo: información que antes no existía en el Portal, ahora disponible para decidir sobre rutas y desempeño.

## Funcionalidades

### 1. Copia de datos de DualBiz al Portal (8 funciones)

Cada copia informa cuántos registros fueron nuevos, actualizados u omitidos.

- **Equipos móviles**: los teléfonos asignados a la fuerza de ventas.
- **Usuarios**: los usuarios de la app, enlazados con su vendedor del ERP y su equipo vigente.
- **Zonas y rutas**: nombre, días de ruta y días de distribución.
- **Asignación equipo–zona**: historial de qué equipo cubrió qué zona.
- **Clientes**: datos del cliente, dirección, teléfonos y ubicación, vinculados al cliente del Portal cuando existe.
- **Asignación cliente–zona**: historial de a qué ruta pertenece cada cliente.
- **Fotos de clientes**: referencia a las fotos tomadas en campo.
- **Marcaciones**: registros de ingreso y salida, de un día o de todo lo pendiente.

### 2. Reportes en vivo de la fuerza de ventas (7 reportes)

- **Usuarios del día**: usuarios de la app con su equipo y sus marcaciones de la fecha consultada. *En uso en el Portal.*
- **Asistencia**: por persona y día, primer ingreso, última salida y horas trabajadas; por día o por mes completo.
- **Vendedores**: cada vendedor con su equipo, sus rutas y la cantidad de clientes por ruta.
- **Cobertura**: clientes de un vendedor por ruta y por día, en el orden de visita. *En uso en el Portal.*
- **Recorrido por rango de fechas**: trayecto GPS de un vendedor día por día (hasta 31 días).
- **Recorrido del día con paradas**: trayecto de un día en el mapa, indicando dónde se detuvo, a qué hora llegó, a qué hora salió y cuánto tiempo estuvo. *En uso en el Portal.*
- **Visitas con pedidos**: visitas del vendedor con su motivo, cruzadas con los pedidos que entraron al ERP (hasta 31 días). *En uso en el Portal.*

### 3. Pedidos en el ERP (1 función)

- **Pedidos originados en DualBiz**: lista los pedidos de la app que quedaron registrados en TR4 entre dos fechas, con o sin el detalle de productos.

### 4. Conciliación de clientes (2 funciones)

- **Búsqueda de clientes de DualBiz** por código.
- **Comparación DualBiz vs. Portal**: clientes no encontrados, clientes sin código y propuesta de emparejamiento por nombre.

### 5. Verificación del servicio (1 función)

- **Chequeo de salud**: confirma que el servicio está en línea; lo usa el despliegue automático.

### Pantallas del Portal que lo usan

No tiene pantallas propias. Alimenta el módulo de vendedores del Portal Colher: cobertura, visitas del día, usuarios con marcaciones y recorrido del día en mapa.

## Con qué sistemas se conecta

| Sistema | Relación |
|---|---|
| DualBiz (app móvil de preventa) | Solo lectura: maestros, marcaciones, GPS y visitas |
| Portal Colher | Guarda allí la copia de los datos de DualBiz; lee vendedores y clientes |
| ERP TR4 | Solo lectura: pedidos originados en DualBiz |
| Portal Colher (pantallas) | Consume 4 de los 7 reportes |
| JobAppAPI (tareas programadas) | Puede disparar las copias en horario; hoy no hay automatización propia en este servicio |

## Estado y avance

**En producción (mejora continua) — 80 %.**

Listo:
- Copia de las 8 entidades de DualBiz al Portal.
- Los 7 reportes en vivo; 4 ya se usan en pantallas del Portal.
- Consulta de pedidos en TR4 y conciliación de clientes.
- Despliegue automático por versión y documentación en el devkit.
- Dos versiones publicadas: 1.0.0 (2026-12-02) y 1.1.0 (2026-12-07).

Falta:
- **Automatizar la copia de datos**: hoy se dispara a mano o desde un orquestador externo; no existe una función única que copie todo en el orden correcto.
- **Pruebas automatizadas.**
- Llevar a pantallas los 3 reportes que aún no se muestran (asistencia, vendedores, recorrido por rango) y la consulta de pedidos.

## Línea de tiempo

### Antes del ingreso (equipo externo)

No aplica. El proyecto comenzó después del ingreso.

### Desde el ingreso (2026-04-06)

| Mes | Hito |
|---|---|
| 2026-07 | Inicio del proyecto: conexión a DualBiz, consulta de clientes y primeras copias al Portal (equipos y usuarios). Luego clientes, zonas, fotos y marcaciones. Corrección de un desfase de horas en las marcaciones. |
| 2026-08 a 2026-11 | Pausa. Solo un ajuste menor en octubre: el estado del usuario se copia una vez y después se gestiona en el Portal. |
| 2026-12 (día 2) | **Versión 1.0.0, primera salida a producción**: conexión al ERP TR4, pedidos de DualBiz en TR4, módulo de reportes (usuarios, vendedores, cobertura, recorrido, visitas con pedidos) y despliegue automático. |
| 2026-12 (día 7) | **Versión 1.1.0**: reporte de asistencia y recorrido del día con detección de paradas. Incorporación al devkit. |

## Cambios menores después del cierre

Ninguno. El proyecto sigue activo y no tiene fecha de cierre.

## Pendientes y riesgos

1. **Seguridad (prioridad alta)**: mejoras de seguridad pendientes (detalle en documento interno del área de TI); deben resolverse antes de ampliar su uso.
2. **Copia de datos no automatizada**: si nadie la dispara, el Portal queda desactualizado.
3. **Volumen**: cada copia trae todos los datos completos; funciona con el volumen actual, pero puede volverse lenta si crecen clientes y fotos.
4. **Sin pruebas automatizadas**: los cambios se validan a mano.
5. **Reportes sin pantalla**: asistencia, vendedores, recorrido por rango y pedidos del ERP están listos pero aún no llegan al usuario final.
6. Limpieza de restos de la plantilla y de una diferencia de nombres entre la documentación y el servicio.
