---
slug: bo-tareas-automaticas
nombre: Tareas automáticas y sincronizaciones programadas
sistema: plataforma
tipo: backoffice
estado: Operativo
avance: null
criticidad: Alta
areas: [TI, Ventas, Finanzas, Marketing, Gerencia]
usuarios: "Lo opera el área de TI; se benefician todas las áreas que reciben reportes por correo o consultan datos que se actualizan solos."
horas_estimadas: 35
una_frase: "El reloj de los sistemas de Colher: ejecuta a su hora las sincronizaciones y los envíos automáticos, guarda el resultado y avisa por correo si algo falla."
analizado_hasta: 2026-12-18
---

## Qué es

Es el mecanismo que hace que los procesos de Colher corran solos y a su hora, sin que nadie tenga que acordarse de lanzarlos. Cada pocos minutos revisa una lista de tareas programadas y ejecuta las que corresponden: traer datos del ERP, enviar los reportes diarios, recordar aprobaciones pendientes.

Tiene una parte invisible (el programador que trabaja en segundo plano) y una parte visible en el Portal: un panel desde donde TI ve qué corrió, con qué resultado, y puede volver a ejecutar una tarea en el momento.

## Quién lo usa y para qué

- **TI.** Administra la lista de tareas, revisa el panel y recibe el correo de resultado de cada ejecución. Un problema se detecta el mismo día y no cuando alguien nota un dato viejo.
- **Ventas y Gerencia.** Reciben sin pedirlo el correo diario de ventas y el de comisiones a inicio de mes, y consultan ventas, cobranza y stock ya actualizados desde el ERP.
- **Finanzas.** Trabaja con la cartera y la cobranza sincronizadas, y con las facturas descargadas del sistema de Impuestos.
- **Marketing.** Los aprobadores reciben cada mañana el recordatorio de sus pedidos de presupuesto pendientes, y el motor de ofertas aplica los precios promocionales en fecha.
- **Almacén.** Recibe por correo el reporte de stock.

## Qué permite hacer

### Programador de tareas (en segundo plano)

- Ejecutar una tarea una vez al día a partir de una hora definida.
- Ejecutarla cada cierto número de minutos, solo dentro del día o de forma continua.
- Reintentar hasta tres veces en el día cuando una ejecución falla.
- Respetar un orden entre tareas.
- Guardar de cada ejecución la hora de inicio, la de fin, el detalle y el resultado.
- Enviar un correo con el resultado (éxito o falla), y avisar si una tarea está mal configurada.

### Pantalla "Job migración" (trabajos programados)

- Panel con todas las tareas y el resultado de su última ejecución.
- Dar de alta una tarea nueva indicando qué se ejecuta, con qué frecuencia y a qué hora.
- Habilitar o pausar una tarea.
- Ejecutar una tarea a mano en el momento, sin esperar su horario.
- Ver el historial y el detalle de cada ejecución.

### Pantalla "Registro de migraciones"

- Listado histórico de las sincronizaciones ejecutadas. Es la pantalla original; el panel anterior la reemplaza.

### Sincronizaciones a pedido desde otras pantallas

- Botones para actualizar en el momento el stock, las ventas y la cobranza desde el ERP, con una ventana que informa si la actualización salió bien o falló.

### Tareas que hoy corren solas

Correo diario de ventas, correo de comisiones a inicio de mes, reporte de stock, recordatorio de pedidos de presupuesto pendientes, motor de ofertas, generación de actividades recurrentes, avisos de cambios de precio y las sincronizaciones con el ERP y con el sistema de Impuestos.

## Estado y avance

**Operativo.** Como back office no se mide en porcentaje. Funciona a diario y casi no requiere cambios de construcción: agregar un proceso automático nuevo es registrarlo desde el Portal.

Qué se mantiene y con qué frecuencia:

- **Revisión de resultados:** diaria, a través de los correos y del panel.
- **Alta de tareas nuevas:** cada vez que un módulo necesita un proceso programado (varias en el último trimestre).
- **Cambios al programador:** ninguno desde diciembre de 2025; el panel del Portal se renovó en noviembre de 2026.

## Línea de tiempo

### Antes del ingreso (equipo externo)

- **Nov 2025.** Primera pantalla de registro de migraciones en el Portal.
- **Dic 2025.** Puesta en marcha del programador de tareas para Colher y ampliación del tiempo de espera para sincronizaciones largas.

### Desde el ingreso (6 de abril de 2026)

- **Jun 2026.** Sincronización de stock a pedido, protegida por permiso.
- **Jul 2026.** Se suman las tareas ligadas a asistencia y al correo diario de ventas.
- **Nov 2026.** Sincronización de cobranza y de ventas a pedido con ventana de resultado; nuevo panel de trabajos programados con alta, ejecución manual e historial, que reemplaza al registro de migraciones.

## Horas estimadas

**35 horas.** La base registrada es de 10 horas en 9 días con actividad: unas 9 antes del ingreso y poco más de 1 desde el ingreso (5 días).

Se ajusta al alza porque la base no refleja dos cosas: el panel de noviembre de 2026 (alta, ejecución manual, historial y detalle) se registró en un solo lote junto con otros módulos, y la operación diaria del frente (revisar resultados, corregir tareas trabadas, registrar tareas nuevas) no deja rastro en el historial. Reparto aproximado: 15 horas antes del ingreso y 20 desde el ingreso. La lógica del programador ya existía antes de Colher y no se cuenta.

## Pendientes

- **Vigilancia del propio programador.** Si se detiene, las tareas dejan de correr y no llega ningún aviso, porque los correos solo salen cuando está funcionando. Es el riesgo principal.
- **Tareas trabadas.** Si una ejecución se interrumpe a la mitad, la tarea queda marcada "en proceso" y hay que liberarla a mano.
- **Publicación manual del programador.** Es la única pieza que todavía no usa la publicación automática.
- **Tareas en fila.** Se ejecutan una tras otra; una lenta retrasa a las siguientes.
- **Limpieza programada del almacén de archivos.** Todavía se lanza a mano; conviene sumarla a esta lista de tareas.
- Mejoras de seguridad pendientes (detalle en documento interno del área de TI) y pruebas automáticas.
