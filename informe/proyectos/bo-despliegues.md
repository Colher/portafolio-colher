---
slug: bo-despliegues
nombre: Publicación automática y servidores (despliegues)
sistema: plataforma
tipo: backoffice
estado: Estable
avance: null
criticidad: Alta
areas: [TI]
usuarios: "El área de TI; el resto de la empresa lo nota en que las mejoras llegan al Portal con frecuencia y sin cortes."
horas_estimadas: 25
una_frase: "El mecanismo que lleva cada mejora aprobada del Portal a los servidores de la empresa de forma automática, comprueba que quedó funcionando y avisa por correo."
analizado_hasta: 2026-12-18
---

## Qué es

Es la "línea de entrega" del Portal. Cuando una mejora está terminada y aprobada, este mecanismo la prepara, la instala en el servidor de la empresa, comprueba que el sistema responde y envía un correo con el resultado. Nadie copia archivos a mano.

Es trabajo que no se ve, pero es lo que hace posible publicar mejoras varias veces por semana con una sola persona en el área: en el último mes el Portal recibió quince entregas. Sin esto, cada publicación sería una tarea manual, lenta y propensa a errores.

## Quién lo usa y para qué

- **TI.** Publica con un solo paso y recibe la confirmación por correo. Si algo falla, se entera en el momento y no por el reclamo de un usuario.
- **Todas las áreas, de forma indirecta.** Los pedidos de mejora llegan antes a producción, y el Portal no queda a medio actualizar.
- **Gerencia, de forma indirecta.** Queda un registro de qué entrega se publicó y cuándo, y solo se publica lo que fue aprobado.

No hay cifras medidas de ahorro; el beneficio es de rapidez y de menor riesgo al publicar.

## Qué permite hacer

- **Preparar la entrega** automáticamente cuando un cambio queda aprobado, verificando que el sistema se arma sin errores.
- **Publicar en producción con una orden explícita.** La publicación solo ocurre cuando se marca una entrega numerada, y solo si corresponde a trabajo ya aprobado; cualquier otro intento se ignora.
- **Instalar en el servidor de la empresa** sin intervención manual, reutilizando exactamente lo que se preparó y verificó.
- **Comprobar que el sistema responde** después de instalar.
- **Avisar por correo** si la publicación salió bien o falló, a través del servicio central de correo del Portal, comprobando antes que ese servicio esté disponible.
- **Configuración del servidor:** límites para la carga de archivos grandes (por ejemplo, planillas de precios) y parámetros de arranque del Portal.

El mismo esquema se replicó en los demás servicios (inicio de sesión, usuarios y permisos, almacén de archivos); ese trabajo figura en sus propias fichas.

## Estado y avance

**Estable.** Como back office no se mide en porcentaje. El esquema quedó definido el 26 de octubre de 2026 y desde entonces solo recibe ajustes menores.

Qué se mantiene y con qué frecuencia:

- **Uso:** en cada publicación, varias veces por semana.
- **Ajustes al mecanismo:** ocasionales, cuando se detecta una forma de hacerlo más simple o más rápido (cuatro ajustes menores entre noviembre y diciembre de 2026).
- **Servidor:** vigilancia de que el equipo que realiza las publicaciones esté disponible.

## Línea de tiempo

### Antes del ingreso (equipo externo)

- **Sep 2025.** Primera configuración de publicación.
- **Dic 2025.** Preparación inicial de la publicación automática, con un esquema de alojamiento que luego se descartó.
- **Feb 2026.** Publicación automática al servidor de la empresa: primera entrega numerada del Portal.

### Desde el ingreso (6 de abril de 2026)

- **Jun 2026.** Aumento del límite de carga de archivos en el servidor.
- **Oct 2026.** Reglas definitivas: solo se publica en producción y solo lo aprobado; aviso por correo del resultado; comprobación previa del servicio de correo; corrección de textos que llegaban con caracteres rotos. Cierre del esquema el día 26.

## Horas estimadas

**25 horas.** La base registrada es de 9 horas en 11 días con actividad: unas 6,5 antes del ingreso y unas 3 desde el ingreso (7 días).

Se ajusta al alza porque este tipo de trabajo es de pocas líneas y mucha prueba: cada ajuste se valida publicando de verdad y esperando el resultado, y la preparación del servidor no queda en el historial. Reparto aproximado: 10 horas antes del ingreso y 15 desde el ingreso.

## Ajustes menores después del cierre

- **17 nov 2026.** La publicación del sitio del Portal pasa a hacerse solo en producción, por entrega numerada y con aviso por correo.
- **19 nov 2026.** Se valida la dirección del sitio antes de comprobar que responde, para evitar falsos errores.
- **20 nov 2026.** Se simplifican los pasos: la entrega se prepara y se publica en un solo paso.
- **4 dic 2026.** La entrega se prepara una sola vez y la publicación reutiliza esa misma preparación, con un respaldo si no existe. Publicar es más rápido.

## Pendientes

- **Un único equipo realiza las publicaciones.** Si no está disponible, no se puede publicar; conviene tener un respaldo.
- **Sin pruebas automáticas antes de publicar.** Cada entrega se valida a mano; con el ritmo actual, es el punto que más reduciría el riesgo.
- **Sin entorno de pruebas previo.** Hoy se publica directo a producción; decidir si se habilita un paso intermedio.
- **Sumar el programador de tareas** a este esquema; es la única pieza que aún se publica a mano.
- **Retirar archivos** de esquemas de publicación anteriores que ya no se usan.
- Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
