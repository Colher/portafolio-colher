---
slug: bo-plantilla-servicios
nombre: Base común para construir nuevos servicios
sistema: plataforma
tipo: backoffice
estado: Estable
avance: null
criticidad: Media
areas: [TI]
usuarios: "Solo el área de TI, cada vez que nace un sistema nuevo."
horas_estimadas: 10
una_frase: "El molde estándar del que nacen los sistemas nuevos de Colher, para que cada uno arranque con la seguridad, el correo y la estructura ya resueltos."
analizado_hasta: 2026-12-18
---

## Qué es

Es el molde que se copia cada vez que se crea un sistema nuevo en Colher. Trae resuelto lo que todos necesitan por igual: reconocer al usuario que ya inició sesión, responder siempre con el mismo formato, enviar correo, conectarse con otros sistemas y una estructura ordenada.

La comparación es la de una constructora que no vuelve a diseñar los cimientos y las instalaciones en cada obra: usa un plano base probado y dedica el tiempo a lo que hace distinta a cada casa. No es un producto ni lo usa ningún usuario final, pero de él dependen la velocidad y la uniformidad de todo lo demás.

## Quién lo usa y para qué

- **TI.** Cada proyecto nuevo arranca con días de trabajo ya hechos. Al menos doce servicios de Colher nacieron de este molde: el Portal, el inicio de sesión, la administración de usuarios, el almacén de archivos, los puentes con el ERP, con la herramienta de preventa y con Impuestos, los reportes de gestión, los precios de la competencia, la app de ventas y el programador de tareas.
- **Gerencia, de forma indirecta.** Como todos los sistemas se parecen, quien conoce uno puede mantener cualquiera. Eso reduce la dependencia de una sola persona y abarata incorporar a alguien nuevo o a un proveedor.

No hay una medición de horas ahorradas; el beneficio se describe de forma cualitativa.

## Qué permite hacer

El molde no entrega funcionalidad de negocio. Lo que aporta a cada sistema que nace de él es:

- **Acceso.** Reconoce el inicio de sesión único de Colher desde el primer día, sin construirlo de nuevo.
- **Conexión con otros sistemas.** Una forma única y ya probada de hablar con el ERP y con los demás servicios, identificándose automáticamente.
- **Respuestas uniformes.** Todos los sistemas contestan con el mismo formato, lo que simplifica las pantallas y las apps.
- **Correo.** Envío de correo por el método clásico y por la cuenta corporativa de Microsoft 365.
- **Utilidades.** Protección de datos, lectura de sistemas externos, compresión de archivos y manejo de texto.
- **Procesos programados.** Soporte para tareas que se ejecutan solas a una hora o cada cierto tiempo.
- **Información del Portal lista para usar.** La descripción de los datos del Portal, para que un sistema nuevo pueda leerlos desde el arranque.
- **Comandos de apoyo** para actualizar esa descripción y para publicar.

## Estado y avance

**Estable.** Como back office no se mide en porcentaje. El trabajo propio fue una reorganización el 20 de mayo de 2026; desde entonces no tuvo cambios (212 días).

Qué se mantiene y con qué frecuencia: debería actualizarse cada vez que una mejora común se prueba en un sistema, pero hoy eso no ocurre. Entre octubre y noviembre de 2026 los sistemas derivados recibieron publicación automática, verificación de que el sistema responde, respuestas más livianas y la conexión con el kit de desarrollo, y esas mejoras no se llevaron de vuelta al molde. Un proyecto que naciera hoy arrancaría sin ellas.

## Línea de tiempo

### Antes del ingreso (equipo externo)

- **Dic 2024 a ago 2025.** El molde se construye fuera de Colher y se consolida como plantilla inicial de la empresa. Es trabajo heredado y no se cuenta en este portafolio.

### Desde el ingreso (6 de abril de 2026)

- **May 2026.** Reorganización del molde (día 20): se ordenan las piezas de conexión y de respuesta, se agrega el correo por Microsoft 365 y nuevas formas de identificarse ante otros sistemas, se actualiza la información del Portal y se retira una función experimental.
- **Sep a nov 2026.** Los sistemas nuevos y existentes se alinean con el molde mediante un procedimiento del kit de desarrollo que compara cada sistema con la base y señala diferencias.

## Horas estimadas

**10 horas.** La base registrada es de 3,4 horas en un único día con actividad, todo desde el ingreso.

Se ajusta al alza porque la reorganización tocó piezas que usan todos los servicios y exigió revisar qué conservar, qué retirar y comprobar que el molde seguía funcionando, trabajo de análisis y prueba que no queda en el historial. El historial anterior al ingreso pertenece al molde original y no se cuenta.

## Pendientes

- **Poner el molde al día** con las mejoras que ya tienen los sistemas derivados: publicación automática, verificación de que el sistema responde, respuestas más livianas y conexión con el kit de desarrollo. Es el pendiente principal.
- **Aligerarlo:** retirar piezas que no corresponden a un molde genérico o que ningún sistema usa.
- **Unificar** un nombre de configuración que quedó distinto entre sistemas.
- Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
