---
titulo: "Tareas del área de TI - Trabajo de back office que no se mide en porcentaje"
actualizado: 2026-12-18
ingreso_encargado: 2026-04-06
frentes: 9
repos_con_publicacion_automatica: 12
repos_total: 19
cambios_en_publicacion_automatica: 30
cambios_en_publicacion_automatica_desde_ingreso: 21
versiones_publicadas_total: 110
versiones_publicadas_desde_ingreso: 63
devkit_cambios: 100
devkit_documentos: 86
devkit_procedimientos: 10
fuentes: [portfolio/data.js (sección colher), Analisis_Roles_TI_Gerencia_y_Continuidad.md, informe/proyectos/colher-devkit.md, informe/proyectos/TemplateNetCore8.md, repositorios de la organización]
---

# Tareas del área de TI

Además de construir sistemas, el área de TI sostiene un conjunto de tareas que **no se pueden medir con un porcentaje de avance** porque no terminan nunca: mantener los servidores, publicar versiones, documentar, atender a los usuarios, administrar cuentas y negociar con proveedores. No aparecen como "proyectos", pero consumen tiempo todas las semanas y, si se dejan de hacer, los proyectos se detienen.

Hoy todas estas tareas las lleva una sola persona, el Encargado de Sistemas & BI.

## Cómo leer este documento

Cada frente indica cuatro cosas: qué se hace, con qué frecuencia, qué evidencia lo respalda y qué pasa si no se hace.

La evidencia tiene dos niveles, y se indica en cada caso:

| Nivel | Significado |
|---|---|
| **Verificable en repositorios** | Se puede contar: cambios, versiones, documentos. Las cifras salen del historial de los 19 repositorios de la organización. |
| **Declarada** | Sale del análisis de roles del área y del portafolio profesional. Es trabajo real, pero no deja rastro en los repositorios, así que no se puede contar desde aquí. |

Las frecuencias marcadas como "estimada" son una inferencia razonable, no una medición. Si gerencia necesita medir estos frentes, la forma es llevar un registro de solicitudes (ver recomendaciones).

## Resumen de los frentes

| # | Frente | Frecuencia | Evidencia | Nivel de rol |
|---|---|---|---|---|
| 1 | Arquitectura y estándares | Continua; decisiones en cada proyecto nuevo | Verificable | Core |
| 2 | CI/CD y despliegues | Unas 7 versiones por mes | Verificable | Core |
| 3 | DevKit e ingeniería asistida por IA | Unos 25 cambios por mes | Verificable | Core |
| 4 | Bases de datos (DBA) | Semanal (estimada) | Parcial | Operativo |
| 5 | Infraestructura, servidores y redes | Continua (estimada) | Declarada | Operativo |
| 6 | Microsoft 365 y cuentas | Por altas, bajas y cambios (estimada) | Declarada, con rastro en los sistemas | Operativo |
| 7 | Soporte a usuarios | Diaria (estimada) | Declarada | Operativo |
| 8 | Compras y proveedores TI | Por necesidad (estimada) | Declarada | Operativo |
| 9 | Documentación y continuidad | Continua | Verificable | Core |

El análisis de roles del área clasifica el trabajo en tres niveles: **core** (donde está el valor diferencial y el mayor riesgo de concentración), **alto** (capacidades productivas) y **operativo** (necesario, pero más fácil de transferir o tercerizar). En total identifica 12 roles que en una empresa mediana se reparten entre 5 y 8 especialistas.

---

## 1. Arquitectura y estándares

**Qué se hace**

- Decidir cómo se estructuran los sistemas: qué va en un servicio aparte, qué se conecta con qué y qué reglas siguen todos.
- Mantener la separación de responsabilidades: la seguridad en un servicio, el acceso en otro, los datos en otro, y un puente por cada sistema externo.
- Mantener la **plantilla base** de la que nace cada servicio nuevo, para que arranque con el inicio de sesión, el correo y la estructura ya resueltos.
- Definir reglas comunes de construcción: cómo se consultan los datos, cómo se responden los errores, cómo se guardan los archivos, cómo se crea un permiso nuevo.

**Frecuencia.** Continua. Las decisiones grandes aparecen con cada proyecto nuevo: 11 de los 19 proyectos se iniciaron después del ingreso.

**Evidencia (verificable en repositorios)**

- 19 repositorios con responsabilidades separadas; 12 de ellos son servicios que nacieron de la misma plantilla.
- Plantilla base reestructurada el 2026-05-20.
- 10 documentos de reglas comunes y un procedimiento que compara cada servicio contra la plantilla y señala qué está igual, ampliado, distinto o faltante.
- Regla de permisos validada en el servidor y no solo en el menú, adoptada como estándar en octubre de 2026.

**Riesgo si no se hace.** Cada sistema se construye a su manera. Mantenerlos se vuelve más caro, los errores de uno no se corrigen en los demás y una persona nueva tarda mucho más en entender el conjunto.

**Pendiente conocido.** La plantilla quedó atrasada: las mejoras de octubre y noviembre (publicación automática, verificación de salud, conexión con el kit de conocimiento) se aplicaron a cada servicio pero no se volcaron a la plantilla. Un servicio nuevo nacería sin ellas.

---

## 2. CI/CD y despliegues

En palabras simples: es el mecanismo que toma un cambio aprobado, lo compila, lo instala en el servidor, comprueba que el sistema responde y avisa por correo el resultado. Sin esto, cada publicación es un trabajo manual con riesgo de error.

**Qué se hace**

- Mantener el proceso de publicación automática de cada sistema.
- Numerar las versiones con una regla única (mayor, menor o correctiva según lo que cambió).
- Publicar cada versión en producción, verificar que quedó funcionando y atender la publicación cuando falla.
- Administrar de forma segura la configuración que usa el proceso de publicación.

**Frecuencia.** 63 versiones publicadas desde el ingreso, unas 7 por mes en promedio. El ritmo actual es mayor: el servidor del portal publicó 24 versiones en las últimas ocho semanas y el sitio del portal, 15 en el último mes.

**Evidencia (verificable en repositorios)**

| Indicador | Valor |
|---|---|
| Repositorios con publicación automática | 12 de 19 |
| De ellos, publican en el servidor de la empresa | 10 |
| De ellos, publican como sitio web estático | 2 |
| Cambios que tocaron el proceso de publicación | 30 |
| De ellos, desde el ingreso | 21 |
| Versiones publicadas en total | 110, en 10 repositorios |
| De ellas, desde el ingreso | 63 |

Versiones por sistema:

| Sistema | Versiones | Última |
|---|---|---|
| Portal Colher, servidor | 39 | v9.0.0 (2026-12-17) |
| Portal Colher, sitio web | 28 | v3.16.0 (2026-12-14) |
| Puente de datos TR4 | 16 | v1.12.0 (2026-12-11) |
| Inteligencia artificial (heredado) | 14 | v1.8.0 (2026-03-11) |
| Inteligencia comercial (BI) | 6 | v1.3.0 (2026-12-07) |
| COLMENA, servidor | 2 | v1.0.1 (2026-10-27) |
| Integración DualBiz | 2 | v1.1.0 (2026-12-07) |
| Servicio central de acceso | 1 | v1.0.0 (2026-10-27) |
| Usuarios y permisos | 1 | v1.0.0 (2026-11-09) |
| Almacén central de archivos | 1 | v1.0.0 (2026-11-19) |

Evolución del estándar, registrada en el kit de conocimiento: publicación en tres entornos (octubre) → solo producción (27 de octubre) → versión tomada de la configuración del sistema (1 de noviembre) → compilación solo al integrar un cambio a la versión principal (7 de diciembre).

**Riesgo si no se hace.** Las publicaciones vuelven a ser manuales: más lentas, sin registro de qué versión está instalada y con más probabilidad de error humano. Con el ritmo actual de versiones, no sería sostenible.

**Pendientes conocidos**

- Sin publicación automática: Programador de tareas, Precios de la competencia y COLMENA Móvil. El primero es crítico y se publica a mano.
- No hay un entorno de pruebas montado: los cambios van directo a producción.
- Todas las publicaciones dependen de un único servidor de despliegue.
- No hay pruebas automáticas que frenen una versión defectuosa antes de publicarla.

---

## 3. DevKit e ingeniería asistida por IA

El **kit de conocimiento** (colher-devkit) es el manual vivo del área: explica cómo funciona cada sistema y contiene procedimientos que un asistente de programación con inteligencia artificial ejecuta siempre de la misma forma.

**Qué se hace**

- Escribir y mantener al día la documentación funcional de cada sistema: qué hace cada función, qué reglas de negocio aplica y qué permisos exige.
- Mantener los procedimientos automatizados: registrar cambios con su número de versión, publicar en producción, crear y auditar la publicación automática, alinear un servicio con la plantilla, verificar que un sistema compila y arranca.
- Usar la inteligencia artificial como acelerador para escribir código, bajo reglas escritas.

Sobre el uso de inteligencia artificial, conviene que gerencia lo lea con precisión. La herramienta escribe código más rápido. Lo que sigue siendo decisión humana es la arquitectura, la seguridad, el diseño de las integraciones, la validación de que lo construido resuelve el problema del negocio y la operación en producción. Es comparable a un ingeniero civil que usa un programa de cálculo: la herramienta acelera, el criterio y la responsabilidad son del ingeniero. El kit existe precisamente para que la herramienta trabaje con las reglas de Colher y no con las suyas.

**Frecuencia.** 100 cambios entre el 11 de septiembre y el 16 de diciembre de 2026: 17 en septiembre, 27 en octubre, 37 en noviembre y 19 en diciembre. Unos 25 por mes. Se actualiza cada vez que cambia un sistema.

**Evidencia (verificable en repositorios)**

| Indicador | Valor |
|---|---|
| Paquetes | 11 (10 disponibles para los proyectos, 1 en borrador) |
| Documentos | unos 86 |
| Procedimientos automatizados | 10 |
| Cambios registrados | 100 (72 significativos, 28 menores) |
| Sistemas conectados al kit | 9 |

Cobertura de documentación por sistema: Portal Colher servidor, 37 documentos; Inteligencia comercial, 22; reglas comunes, 10; Precios de la competencia, 5; COLMENA, Acceso, Archivos, Seguridad y DualBiz, 2 cada uno; Puente TR4, 1.

**Riesgo si no se hace.** El conocimiento vuelve a estar solo en la cabeza de una persona. La inteligencia artificial, sin reglas escritas, produce código inconsistente entre sistemas. El kit es hoy la principal medida que reduce el riesgo de continuidad.

**Pendientes conocidos**

- El paquete de publicación está en borrador y ningún proyecto puede usarlo todavía.
- Cobertura desigual: el puente con el ERP TR4, que es crítico, tiene un solo documento.
- Los dos sistemas heredados (Programador de tareas e Inteligencia artificial) no están documentados en el kit.
- Hay documentos duplicados entre paquetes, con riesgo de que una copia quede desactualizada.
- Los cambios se guardan sin revisión de una segunda persona.

---

## 4. Bases de datos (DBA)

**Qué se hace**

- Cuidar que las bases de datos respondan rápido y bien: optimizar consultas lentas y mantener los procedimientos internos.
- Crear y modificar las estructuras de datos que necesita cada módulo nuevo, y aplicar esos cambios en producción.
- Entender la estructura de los sistemas externos (el ERP y la app de preventa) para poder leerlos y escribir en ellos sin dañarlos.
- Vigilar la calidad de los datos: duplicados, anulaciones, registros incompletos.

**Frecuencia.** Semanal (estimada). Cada módulo nuevo del portal trae cambios de base de datos, y el portal publica varias versiones por semana.

**Evidencia (parcial)**

- Verificable: el kit documenta unos 10 grupos de datos de negocio (seguridad, copia del ERP, marketing, ofertas, actividades, finanzas, tareas programadas, archivos, COLMENA y cliente consolidado).
- Verificable: cambios de rendimiento registrados en el puente TR4 (sincronización de stock más rápida en junio, lecturas más rápidas en diciembre) y depuración de ventas duplicadas (diciembre).
- Verificable: la segunda fase de COLMENA tiene pendiente ejecutar cambios de base de datos en prueba y en producción, lo que muestra que es una tarea manual y recurrente.
- Declarada: administración de dos motores de base de datos, optimización y análisis de estructuras de terceros.

**Riesgo si no se hace.** Los reportes se vuelven lentos, los datos del portal dejan de coincidir con los del ERP y un cambio mal aplicado puede dañar información. Sin respaldos probados, una falla puede significar pérdida de datos.

**Pendientes conocidos.** Los cambios de base de datos se aplican a mano y no forman parte de la publicación automática. Falta documentar y probar el procedimiento de respaldo y restauración.

---

## 5. Infraestructura, servidores y redes

**Qué se hace**

- Mantener encendidos y actualizados los servidores donde funcionan los sistemas.
- Administrar el servidor web que publica cada servicio interno.
- Mantener la red de la empresa: cortafuegos, publicación controlada de servicios hacia afuera y accesos restringidos.
- Respaldos y monitoreo.
- Diagnóstico cuando algo deja de responder.

**Frecuencia.** Continua (estimada). Hay una parte de vigilancia permanente y otra de intervenciones puntuales cuando algo falla o cuando se publica un servicio nuevo.

**Evidencia**

- Declarada: administración de servidores, servidor web, cortafuegos, respaldos y monitoreo.
- Verificable de forma indirecta: 10 servicios se publican en el servidor de la empresa y cada uno tiene una verificación de salud que confirma que quedó arriba tras cada publicación.

**Riesgo si no se hace.** Es la base de todo lo demás: sin servidores ni red no hay sistemas, internet ni correo. Nadie puede trabajar.

**Pendientes conocidos**

- No hay un aviso automático cuando un servicio se cae. El caso más delicado es el programador de tareas: si se detiene, las sincronizaciones dejan de correr y nadie se entera.
- Todos los servicios internos dependen de un único servidor.
- Antes de comprar servidores, el área aplica un análisis técnico y financiero (riesgo, costo total y alternativas, como servidor físico contra nube). Es un principio de trabajo declarado.
- Falta documentar el diagrama de red y el procedimiento de restauración probado.

---

## 6. Microsoft 365 y cuentas

**Qué se hace**

- Administrar el correo corporativo, el almacenamiento en la nube y las licencias.
- Altas, bajas y cambios de usuarios y permisos, tanto en Microsoft 365 como en los sistemas propios.
- Mantener el correo que usan los sistemas para enviar avisos y reportes automáticos.

**Frecuencia.** Por evento (estimada): cada ingreso, salida o cambio de puesto de una persona. Las licencias se revisan por periodo de renovación.

**Evidencia**

- Declarada: administración de correo, almacenamiento, licencias, usuarios y permisos.
- Verificable: los sistemas envían correo a través de Microsoft 365 (reportes diarios de ventas, stock por almacén, aprobaciones de presupuestos de marketing, avisos de publicación y de errores).
- Verificable: el servicio de usuarios y permisos permite dar de alta a una persona, enviarle sus datos de acceso y asignarle permisos por aplicación; al desactivar un usuario, pierde el acceso a todos los sistemas a la vez.

**Riesgo si no se hace.** La comunicación interna y externa se detiene. Quedan cuentas activas de personas que ya no están en la empresa, se pagan licencias que nadie usa y los sistemas dejan de enviar sus avisos.

**Pendientes conocidos.** Los roles nuevos de los sistemas propios todavía requieren intervención técnica: no se pueden crear desde el portal. Falta un calendario documentado de licencias y fechas de renovación.

---

## 7. Soporte a usuarios

**Qué se hace**

- Resolver los problemas del día a día: equipos, programas, impresoras, accesos, migraciones de equipo.
- Atención remota y presencial.
- Acompañar a las áreas cuando se publica un módulo nuevo y resolver dudas de uso.

**Frecuencia.** Diaria (estimada). Es el frente más visible y el más interrumpido: cada solicitud corta el trabajo de desarrollo en curso.

**Evidencia**

- Declarada: soporte remoto y presencial de hardware, software, migraciones e incidencias.
- Sin rastro en los repositorios: hoy no existe un registro de solicitudes, por lo que no se puede decir cuántas son ni cuánto tiempo consumen.

**Riesgo si no se hace.** Cada problema pequeño detiene a un empleado durante horas o días.

**Observación para gerencia.** Es el frente menos valioso en términos de lo que aporta al negocio y el más fácil de transferir o tercerizar. Mientras lo atienda la misma persona que construye los sistemas, cada hora de soporte es una hora menos de desarrollo.

---

## 8. Compras y proveedores TI

**Qué se hace**

- Negociar con proveedores de tecnología: planes corporativos de telefonía, licencias, equipos.
- Pedir cotizaciones, compararlas y recomendar.
- Evaluar licencias antes de renovarlas y reutilizar equipos cuando es posible.
- Mantener la correspondencia con proveedores de manera formal y por escrito.
- Seguimiento de los proveedores de los sistemas con los que Colher se integra: el ERP, la app de preventa y el servicio de inteligencia artificial.

**Frecuencia.** Por necesidad (estimada): renovaciones, compras puntuales y revisiones de planes.

**Evidencia**

- Declarada: gestión de planes corporativos, cotizaciones, evaluación de licencias y reutilización de equipos.
- Principio de trabajo documentado: "antes de comprar, análisis". Toda compra relevante pasa por un análisis técnico y financiero de riesgo, costo total y alternativas.
- Verificable de forma indirecta: el servicio de inteligencia artificial consume crédito pagado a un proveedor externo en cada uso, lo que lo convierte en un gasto a vigilar.

**Riesgo si no se hace.** Se paga de más por licencias, planes y equipos, y se compra sin evaluar alternativas.

---

## 9. Documentación y continuidad

**Qué se hace**

- Documentar cada sistema para que otra persona pueda entenderlo y operarlo.
- Mantener este portafolio: fichas de proyecto, informes técnicos internos y el resumen para gerencia.
- Dejar por escrito las reglas de trabajo del área.
- Preparar la transferencia de conocimiento para una futura incorporación.

**Frecuencia.** Continua. La documentación de los sistemas se actualiza con cada cambio; este portafolio se actualiza de forma incremental, leyendo solo los cambios nuevos.

**Evidencia (verificable en repositorios)**

- Unos 86 documentos en el kit de conocimiento.
- 9 repositorios con guía de trabajo propia para el asistente de programación y 12 con documento de presentación.
- 19 fichas de proyecto para gerencia y 19 informes técnicos internos, cada uno con la marca del último cambio analizado.
- Un análisis de roles del área con guía de continuidad para una futura incorporación.

**Reglas de trabajo del área (documentadas)**

1. Los datos ambiguos no se inventan: si un dato no se puede determinar con certeza, se marca como "sin clasificar" y se informa.
2. Antes de comprar, análisis técnico y financiero.
3. Los datos se entregan en tablas, sin adornos.
4. Los errores se reconocen y se corrigen limpio.
5. Todo servicio nuevo parte de la plantilla base.
6. La inteligencia artificial acelera; el criterio y la responsabilidad son humanos.

**Riesgo si no se hace.** Es el riesgo principal del área: todo el conocimiento del ecosistema reside en una sola persona. Si no está disponible por vacaciones, enfermedad o salida, la empresa no tiene a nadie que pueda operar ni reparar lo construido.

**Lo que falta documentar**

El análisis de roles lo señala como pendiente, y debe guardarse en un lugar protegido, no en este sitio:

- Inventario de accesos, resguardado de forma segura. Es la prioridad.
- Diagramas de red y de flujo de datos entre servicios.
- Procedimientos de respaldo y restauración probados.
- Guía de incidentes comunes: qué hacer cuando falla cada cosa.
- Licencias de las que depende la empresa y sus fechas de renovación.

---

## Lo que gerencia debería llevarse

1. **El trabajo invisible es el que sostiene lo visible.** Las 63 versiones publicadas desde el ingreso fueron posibles porque existen la plantilla, la publicación automática y el kit de conocimiento. Ese trabajo no aparece en ningún porcentaje de avance.
2. **Tres de los nueve frentes se pueden medir hoy** con datos de los repositorios (estándares, publicación y kit), y uno más en parte (bases de datos). Los otros cinco no dejan rastro: para medirlos haría falta un registro simple de solicitudes y de incidentes.
3. **Los frentes operativos compiten con el desarrollo por las mismas horas.** Soporte, cuentas, equipos y compras son necesarios, pero son los más fáciles de transferir. Un perfil de apoyo para esos frentes liberaría tiempo para el trabajo de mayor valor.
4. **La continuidad depende de terminar la documentación pendiente.** El kit cubre cómo funcionan los sistemas; falta cubrir cómo se opera la infraestructura y dónde están los accesos.

## Recomendaciones

| Prioridad | Acción | Frente |
|---|---|---|
| Alta | Ejecutar el plan de endurecimiento de seguridad de los sistemas (detalle en documento interno del área de TI). | Arquitectura, infraestructura |
| Alta | Completar el inventario de accesos y resguardarlo de forma segura. | Continuidad |
| Alta | Documentar y probar el procedimiento de respaldo y restauración. | Infraestructura, DBA |
| Alta | Aviso automático cuando un servicio se cae, empezando por el programador de tareas. | Infraestructura |
| Media | Llevar un registro simple de solicitudes de soporte para poder medir la carga. | Soporte |
| Media | Poner al día la plantilla base con las mejoras ya aplicadas a los servicios. | Arquitectura |
| Media | Llevar a la publicación automática los tres sistemas que aún se publican a mano. | CI/CD |
| Media | Ampliar la documentación del puente TR4 y sumar al kit los dos sistemas heredados. | DevKit |
| Media | Evaluar un perfil de apoyo para los frentes operativos. | Soporte, cuentas, compras |
| Baja | Montar un entorno de pruebas o retirar su previsión del proceso de publicación. | CI/CD |
| Baja | Calendario de licencias y renovaciones. | Microsoft 365, compras |

Este documento no contiene claves, direcciones internas, modelos de equipos ni nombres de proveedores más allá de los que ya figuran en las fichas de proyecto.
