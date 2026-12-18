---
slug: bo-prototipos-datos
nombre: Prototipos de análisis de datos
sistema: plataforma
tipo: backoffice
estado: Estable
avance: null
criticidad: Baja
areas: [TI]
usuarios: "Solo el área de TI; no tiene usuarios en la operación."
horas_estimadas: 5
una_frase: "Una prueba técnica de un día para que los reportes pesados respondan más rápido; la idea funcionó y hoy está aplicada en los reportes de gestión y de precios de la competencia."
analizado_hasta: 2026-12-18
---

## Qué es

Es una prueba de concepto hecha el 20 de mayo de 2026 para comprobar una idea: que un reporte pesado se calcule una sola vez y que las consultas siguientes se respondan con ese resultado ya guardado, sin volver a calcularlo.

No es un producto ni tiene usuarios. Se hizo aparte, sin tocar los sistemas en uso, justamente para probar sin riesgo. Importa porque lo que aquí se validó es parte de la razón por la que hoy los reportes del Portal abren en segundos.

## Quién lo usa y para qué

- **TI.** Fue un banco de pruebas: sirvió para medir si la técnica valía la pena antes de aplicarla en los sistemas reales.
- **Ventas y Gerencia, de forma indirecta.** No usan este prototipo, pero sí sus resultados: los reportes de gestión y el análisis de precios de la competencia adoptaron la técnica al mes siguiente.

No hay cifras de ahorro atribuibles al prototipo.

## Qué permite hacer

### Resultados guardados

- Guardar por unos minutos el resultado de una consulta pesada y reutilizarlo.
- Ver qué resultados están guardados, cuáles siguen vigentes y cuáles ya vencieron.
- Vaciar uno o todos para forzar un cálculo nuevo.

### Consulta de prueba

- Ventas con detalle de un año completo o de un mes (documento, fecha, cliente, artículo, almacén, cantidad, precio, descuento, neto y costo), usada como caso pesado para medir la mejora.

## Estado y avance

**Estable.** Prueba concluida; como back office no se mide en porcentaje. Cumplió su objetivo en un día y no ha tenido cambios desde entonces (212 días al 18 de diciembre de 2026).

No requiere mantenimiento: no está en uso y no hay nada que operar. Lo único que queda es decidir su destino (ver Pendientes).

## Línea de tiempo

### Antes del ingreso

Sin trabajo en este frente.

### Desde el ingreso (6 de abril de 2026)

- **May 2026.** El día 20 se arma la prueba completa: guardado de resultados y consulta de ventas del año.
- **Jun 2026.** La técnica se lleva a los reportes de gestión y al servicio de precios de la competencia, donde hoy está en uso.
- **Jun a dic 2026.** Sin cambios.

## Horas estimadas

**5 horas.** La base registrada es de 1,2 horas en un único día con actividad, todo desde el ingreso.

Se redondea al alza porque una prueba de este tipo incluye, además de escribirla, plantear la idea, medir el antes y el después y dejar anotadas las conclusiones para aplicarla en otros sistemas. Sigue siendo un esfuerzo de medio día.

## Pendientes

- **Decidir su destino:** archivarlo, o retomarlo solo si se quiere un servicio central de resultados compartido por todos los sistemas.
- **No ponerlo en uso tal como está:** es un prototipo y no fue preparado para operar; si se reactiva, requiere las mejoras de seguridad pendientes (detalle en documento interno del área de TI).
