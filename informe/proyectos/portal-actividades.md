---
slug: portal-actividades
nombre: Actividades entre áreas
sistema: portal
tipo: proyecto
estado: En desarrollo
avance: 85
criticidad: Media
areas: [Gerencia, Ventas, Marketing, Finanzas, Almacén, TI]
usuarios: "Todo el personal con acceso al Portal: quien pide trabajo a otra área, quien lo ejecuta, los encargados de cada área y las jefaturas que hacen seguimiento."
horas_estimadas: 80
una_frase: "Un tablero dentro del Portal donde un área le pide trabajo a otra, el encargado lo reparte y queda registrado quién lo tiene, en qué estado está y cuánto tarda."
analizado_hasta: 2026-12-18
---

## Qué es

Es el gestor de pedidos de trabajo entre áreas de Colher. Cuando un área necesita algo de otra (un reporte, un despacho, una corrección, un material), lo registra como una **actividad**; el encargado del área que la recibe la asigna a una persona y la actividad avanza por columnas de estado (por hacer, en proceso, en espera, hecho) en un tablero de tarjetas que cualquiera puede usar sin capacitación larga.

Reemplaza los pedidos por mensajes, llamadas y correos sueltos, que no dejan registro ni permiten saber cuánto demora cada cosa. Incluye además el registro de reuniones (los acuerdos se convierten solos en actividades asignadas), tareas que se repiten cada día, semana o mes, avisos automáticos y reportes de cumplimiento por área y por persona.

## Quién lo usa y para qué

- **Cualquier persona de la empresa (solicitante):** pide trabajo a otra área y ve en qué estado está sin tener que preguntar. Recibe un aviso cuando se termina.
- **Quien ejecuta el trabajo:** tiene en "Mi trabajo" todo lo que le asignaron, con prioridad y fecha límite, y conversa sobre cada pedido en un solo lugar.
- **Encargados de área:** reciben lo que llega a su área, lo reparten y ven la carga de su equipo en el tablero. Definen las columnas de su tablero y los tipos de pedido que atiende su área.
- **Jefaturas y Gerencia:** siguen las actividades que les interesan, registran los acuerdos de las reuniones y consultan los reportes de efectividad (qué se cumple a tiempo, dónde se atascan los pedidos, quién está sobrecargado).
- **TI:** administra los permisos y la configuración general.

El beneficio es cualitativo: los pedidos entre áreas dejan de perderse, cada uno tiene un responsable visible y por primera vez se puede medir cuánto tarda cada área en responder.

## Qué permite hacer

### Pantalla "Actividades"

**Vistas de trabajo**
- **Tablero del área:** tarjetas ordenadas por columnas de estado, que se arrastran de una columna a otra; con buscador y filtro por persona.
- **Lista:** las mismas actividades en forma de tabla, con filtros por área, tipo, persona, fechas, abiertas o cerradas y "solo las mías".
- **Mi trabajo:** lo que me asignaron y lo que yo pedí.
- **Seguimiento:** actividades principales con el avance de sus sub-actividades, para quien supervisa.

**Crear y gestionar una actividad**
- Crear una actividad con lo mínimo (título y área destino) o con más detalle: tipo, descripción, prioridad, fecha límite, responsables y personas que solo la siguen.
- Usar una **plantilla** del área, que completa el título, la descripción, los pasos y hasta sub-actividades para otras áreas.
- Editar la actividad, cambiar responsables y cambiar quién puede verla (pública o restringida).
- Moverla de estado; devolverla o cancelarla exige indicar el motivo. Cuando todas las sub-actividades se terminan, la principal se cierra sola.
- Reabrir una actividad terminada, indicando el motivo.
- Si dos personas modifican la misma actividad a la vez, el sistema avisa en lugar de perder uno de los cambios.
- Historial completo: quién hizo qué y cuándo.

**Dentro de cada actividad**
- **Lista de pasos:** agregar, marcar como hechos y quitar.
- **Conversación:** mensajes con respuestas, menciones a otras personas, reacciones, edición y borrado de los mensajes propios.
- **Adjuntos:** subir, ver, descargar y quitar archivos.

**Avisos**
- Campana de avisos en la barra superior del Portal, con contador que se actualiza al instante.
- Aviso y correo en tres momentos: cuando me asignan una actividad, cuando se termina una que pedí o sigo, y cuando me mencionan. Si la actividad llega sin responsable, se avisa al encargado del área para que la reparta.
- El correo trae un enlace que abre directamente la actividad. En las actividades restringidas el correo no muestra el contenido.
- Marcar avisos como vistos, de a uno o todos.

**Reuniones y eventos**
- Definir tipos de reunión con sus participantes habituales.
- Crear una reunión y anotar los temas tratados: acuerdos (que serán actividades) y notas (comunicados, fechas clave, información), con adjuntos.
- Al **cerrar** la reunión, cada acuerdo se convierte en una actividad asignada a su responsable. El sistema indica qué falta para poder cerrarla.
- Reabrir una reunión con motivo, convertir una nota en actividad y arrastrar los pendientes de la reunión anterior.

**Reportes de efectividad**
- Resumen general del período.
- Por área, por persona (asignadas, hechas, abiertas, vencidas, canceladas, porcentaje a tiempo, días de ejecución) y por tipo de actividad.
- Tiempo promedio en cada estado, para ver dónde se atascan los pedidos. El tiempo "en espera" no se cuenta en contra de quien ejecuta.
- Detalle fila por fila para llevar a Excel o Power BI.
- Los encargados ven los reportes de sus áreas; quien tiene el permiso de reportes ve todas.

**Permisos disponibles**
- Ver el módulo; asignar actividades a otras áreas; ver las actividades públicas de otras personas y áreas; administrador global (asigna a cualquiera y ve las restringidas); gestionar reuniones; ver reportes.

### Pantalla "Configuración de actividades"

- **Tipos de actividad por área:** crear, renombrar, activar o desactivar, y fusionar dos tipos duplicados en uno.
- **Plantillas:** crear y editar plantillas con sus pasos predefinidos, plazo sugerido, prioridad y sub-actividades; activar o desactivar.
- **Estados (columnas del tablero) por área:** crear, editar nombre y color, ordenar, definir el estado inicial y activar o desactivar, con protecciones para no dejar actividades abiertas sin columna.
- **Encargados de área:** agregar y quitar encargados; el sistema no deja un área con actividades abiertas sin encargado.
- **Actividades recurrentes:** programar tareas diarias, semanales o mensuales (por ejemplo, un cierre mensual), con plazo y plantilla; ver las próximas fechas, pausarlas o reactivarlas y revisar qué ciclos se generaron, cuáles se omitieron y por qué.

## Estado y avance

**En desarrollo, 85 %.** El módulo está construido completo: tablero, lista, Mi trabajo, Seguimiento, conversación, adjuntos, avisos al instante, recurrentes, reuniones y reportes. La parte interna del sistema se publicó entre el 15 y el 17 de diciembre de 2026; las pantallas están terminadas y aprobadas, a la espera de la siguiente publicación del Portal.

Lo que falta para el 100 % no es construcción sino puesta en marcha: publicar las pantallas, cargar los encargados de cada área, asignar los permisos, activar los procesos automáticos (envío de correos y generación de recurrentes) y pasar por un período de uso real con las áreas, del que saldrán ajustes.

## Línea de tiempo

Proyecto íntegramente posterior al ingreso (inicio: 15 de diciembre de 2026). Sin fecha de fin.

| Mes | Hitos |
|---|---|
| 2026-12 (día 15) | Primera versión completa: tablero por área, lista, Mi trabajo, Seguimiento, detalle con pasos, sub-actividades, adjuntos y conversación; configuración de tipos, plantillas, estados y encargados. |
| 2026-12 (día 16) | Avisos por correo y campana con contador al instante; actividades recurrentes; reuniones cuyos acuerdos generan actividades; reportes de efectividad; enlace del correo que abre la actividad. |

## Horas estimadas

- **Base registrada:** 3,3 horas en 2 días con actividad, todas en diciembre de 2026.
- **Ajuste:** la base subestima claramente el trabajo. El módulo se registró en muy pocos lotes grandes, pero abarca 2 pantallas con unas 86 funciones: tablero, reglas de visibilidad, flujo de estados, conversación, avisos al instante, correos, recurrentes, reuniones y seis reportes. El análisis funcional y el diseño previos no quedan reflejados en el historial.
- **Estimación: 80 horas**, de las cuales unas 60 son de construcción (acelerada por el desarrollo asistido por IA) y unas 20 de análisis funcional, pruebas y preparación de la puesta en marcha.
- Todo el trabajo es posterior al ingreso.

## Pendientes

- Publicar las pantallas en el Portal y habilitar el módulo a todo el personal.
- Cargar al menos un encargado por área y asignar los permisos según el rol.
- Activar los procesos automáticos de envío de correos y de generación de actividades recurrentes.
- Completar el registro de productos asociados a los temas de una reunión (está diseñado, falta construirlo).
- Capacitación breve a las áreas y acompañamiento en las primeras semanas; es esperable que aparezcan ajustes con el uso real.
- No hay recordatorios automáticos de actividades vencidas; evaluar si se necesitan tras el período de prueba.
