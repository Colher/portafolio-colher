---
repo: JobAppAPI
nombre: "Programador de tareas automáticas"
categoria: Automatización
tipo_medicion: medible
estado: En producción
avance: 85
criticidad: Alta
fecha_creacion_repo: 2025-12-14
fecha_inicio: 2025-12-14
fecha_inicio_ingreso: null
fecha_fin: null
ultimo_commit: 2025-12-29
commits_significativos: 0
commits_menores: 0
endpoints: 2
pantallas: 3
integra_con: [Portal Colher, Puente TR4, Robot del SIAT, Reportes de BI, Inicio de sesión central, Correo electrónico]
una_frase: "Es el reloj de los sistemas de Colher: ejecuta en horario las sincronizaciones y procesos automáticos, guarda el resultado y avisa por correo si algo falla."
analizado_hasta_sha: d632200
analizado_el: 2026-12-18
---

## Qué es

Es el servicio que hace que los procesos automáticos de Colher corran solos y a su hora. Cada 5 minutos revisa una lista de tareas programadas guardada en el Portal y ejecuta las que corresponden, por ejemplo las sincronizaciones con el ERP o con impuestos. No tiene pantallas: trabaja en segundo plano y se administra desde el Portal Colher.

## Para qué le sirve a la empresa

- **Datos al día sin intervención manual**: nadie tiene que acordarse de lanzar las sincronizaciones; se ejecutan a la hora definida.
- **Aviso inmediato de fallas**: cada ejecución envía un correo de éxito o de error, de modo que un problema se detecta el mismo día y no cuando alguien nota un dato desactualizado.
- **Recuperación automática**: una tarea que falla se reintenta hasta 3 veces en el día.
- **Historial auditable**: queda registrado cuándo corrió cada tarea, cuánto duró y con qué resultado.
- **Nuevas tareas sin programar**: agregar un proceso automático es registrarlo desde el Portal, no un desarrollo.

Es una pieza crítica: si se detiene, las sincronizaciones dejan de ejecutarse. No hay mediciones de horas ahorradas.

## Funcionalidades

### 1. Programación de tareas (motor en segundo plano)

- **Una vez al día**: la tarea corre a partir de su hora programada si ese día aún no terminó con éxito.
- **Cada cierto número de minutos, dentro del día**: desde la hora programada se repite en el intervalo definido, sin arrastrar ejecuciones del día anterior.
- **Cada cierto número de minutos, de forma continua**: se repite siempre que haya pasado el intervalo desde la última ejecución.
- **Reintentos**: hasta 3 intentos fallidos por día en cualquiera de los tres modos.
- **Orden de ejecución**: las tareas se ejecutan en el orden definido en el catálogo.

### 2. Ejecución, registro y avisos

- **Llamada al proceso programado**: invoca la función configurada en el sistema destino, de forma autenticada, y espera hasta 4 minutos para procesos largos.
- **Historial de ejecuciones**: guarda inicio, fin, detalle y resultado de cada corrida, y actualiza la última ejecución de la tarea.
- **Correo de resultado**: avisa al equipo cada éxito o falla, y también si una tarea está mal configurada.

### 3. Acceso (2 funciones heredadas de la plantilla)

- **Iniciar sesión** y **renovar sesión**: reenvían la solicitud al servicio central de accesos. No forman parte de la función real del servicio.

### Administración desde el Portal

La lista de tareas se gestiona en el Portal Colher (fuera de este repositorio): ver tareas, crear, activar o desactivar, panel de estado, historial, detalle de una ejecución y reprocesar.

## Con qué sistemas se conecta

| Sistema | Relación |
|---|---|
| Portal Colher (base de datos) | Lee el catálogo de tareas y escribe el historial de ejecuciones |
| Portal Colher (servidor) | Desde ahí se administran las tareas |
| MiddlewareTr4API, MIddlewareSiatAPI, BussinessInteligenceAPI y otros | Servicios cuyas sincronizaciones dispara en horario |
| Correo electrónico | Envío de avisos de resultado |
| AccessAPI | Solo para el inicio de sesión heredado |

## Estado y avance

**En producción — 85 %.** Funcionalmente está completo y opera a diario con la versión de diciembre de 2025. No tuvo cambios desde el ingreso porque las nuevas tareas se agregan desde el Portal sin tocar el código.

Listo:
- Motor de programación con sus 3 modos y reintentos.
- Ejecución de las tareas, historial y avisos por correo.
- Administración desde el Portal.

Falta (parte operativa, no funcional):
- **Despliegue automático y versiones**: hoy se publica a mano.
- **Monitoreo**: no hay forma automática de saber si el servicio está caído.
- **Pruebas automatizadas.**

No tiene fecha de cierre porque no hubo actividad desde el ingreso que permita fijarla.

## Línea de tiempo

### Antes del ingreso (equipo externo)

| Mes | Hito |
|---|---|
| 2024-12 a 2025-06 | Base reutilizada (no cuenta como trabajo del proyecto): la plantilla y la lógica del programador de tareas, con registro, correos y reintentos, ya existían antes de Colher. |
| 2025-12 (día 14) | Creación del servicio para Colher y conexión a la base de datos del Portal Colher. |
| 2025-12 (día 29) | Ampliación del tiempo de espera a 4 minutos para soportar sincronizaciones largas. |

### Desde el ingreso (2026-04-06)

Sin cambios de código. El servicio sigue en operación y la evolución se hace agregando tareas al catálogo desde el Portal.

## Cambios menores después del cierre

Ninguno.

## Pendientes y riesgos

1. **Caída silenciosa (riesgo alto)**: si el servicio se detiene, las sincronizaciones dejan de correr y no llega ningún aviso, porque los correos solo salen cuando el servicio funciona.
2. **Tarea bloqueada**: si el servicio se interrumpe en plena ejecución, esa tarea queda marcada "en proceso" y no vuelve a ejecutarse hasta corregirla a mano.
3. **Seguridad**: mejoras de seguridad pendientes (detalle en documento interno del área de TI).
4. **Despliegue manual y sin versiones**: cualquier cambio depende de una publicación a mano, sin registro de qué versión está instalada.
5. **Tareas en fila**: se ejecutan una tras otra; una tarea lenta retrasa a las siguientes y dos rondas pueden solaparse.
6. **Sin pruebas automatizadas** y con restos de la plantilla y nombres internos poco claros.
