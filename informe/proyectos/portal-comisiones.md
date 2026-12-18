---
slug: portal-comisiones
nombre: Comisiones de vendedores
sistema: portal
tipo: proyecto
estado: En uso (mejora continua)
avance: 90
criticidad: Alta
areas: [Ventas, Finanzas, Gerencia, TI]
usuarios: "Jefatura comercial y Finanzas configuran y cierran cada mes; vendedores y supervisores consultan su propia comisión."
horas_estimadas: 115
una_frase: "El módulo del Portal donde se definen los objetivos y porcentajes de comisión de cada mes, se calcula cuánto le corresponde a cada vendedor y supervisor y se cierra el mes para que nadie lo modifique después."
analizado_hasta: 2026-12-18
---

## Qué es

Es la parte del Portal Colher que lleva el cálculo de las comisiones de la fuerza de ventas. Cada mes se cargan los objetivos de venta y los porcentajes de comisión por vendedor y por categoría de producto; el sistema cruza esos objetivos con las ventas y la cobranza reales y calcula la comisión de cada vendedor y de cada supervisor.

El mes se puede marcar como pagado, lo que lo deja bloqueado. Si hace falta corregir algo, se reabre dejando un comentario, y todo cambio de objetivo o porcentaje queda guardado con su valor anterior y el nuevo.

## Quién lo usa y para qué

- **Jefatura comercial (Ventas):** define cada mes los objetivos y porcentajes de su equipo, copia la configuración del mes anterior en lugar de volver a escribirla y revisa el resultado antes del pago. Beneficio: una sola regla de cálculo para todos, sin planillas paralelas.
- **Finanzas:** revisa el resultado, marca el mes como pagado y exporta el respaldo a Excel. Beneficio: el monto a pagar queda documentado y no cambia después del cierre.
- **Vendedores y supervisores:** ven su propia comisión, su objetivo y cuánto llevan cumplido, y reciben el detalle por correo. Beneficio: saben de dónde sale su comisión, lo que reduce reclamos y consultas.
- **Gerencia:** tiene a la vista el cumplimiento de objetivos y el costo de comisiones del mes, con historial de quién cambió qué.
- **TI:** mantiene las reglas de cálculo y la conexión con los datos de ventas y cobranza.

No hay mediciones de horas ahorradas; el beneficio es cualitativo: menos errores de cálculo, menos discusiones y un cierre de mes que queda trazado.

## Qué permite hacer

### Configuraciones de comisión

- Ver el listado de comisiones configuradas, filtrado por año, y el detalle de cada una.
- Crear una comisión para un vendedor, una categoría y un período, o crear varias a la vez; el sistema detecta las duplicadas.
- Cargar la configuración en bloque desde un archivo Excel.
- Modificar una comisión y activarla o desactivarla mientras el mes está en edición.
- Ver las comisiones vigentes de cada vendedor y su historial.
- Duplicar la configuración de un mes, o de un año completo, a otro período.
- Usar la plantilla mensual: una grilla de vendedores y supervisores por categoría que se llena y se guarda de una sola vez.

### Libro de comisiones

- Navegar por año y mes, viendo qué meses están sin configurar, configurados, en borrador o pagados.
- Editar por vendedor y categoría el objetivo de venta, el porcentaje de comisión y la exigencia de cumplimiento; cada supervisor tiene además su comisión propia.
- El objetivo de un supervisor no se escribe: el sistema lo calcula como la suma de su equipo.
- Trabajar en borrador sin perder lo escrito y guardar cuando está completo.
- Copiar los valores desde otro período, con opción de deshacer la copia.
- Importar y exportar el libro en Excel, incluido el historial de cambios.
- Marcar el período como pagado, lo que bloquea toda edición de ese mes.
- Reabrir un período pagado, con comentario obligatorio y registro en la bitácora.
- Consultar el historial de cambios: qué valor había, cuál se puso, quién y cuándo.
- Según el permiso, cada persona ve solo lo propio o el libro completo.

### Resultado de comisiones

- Ver el cálculo del mes para vendedores y supervisores: ventas y cobranza reales frente al objetivo, barra de cumplimiento y monto de comisión.
- Ver el objetivo de venta sumado por vendedor y los totales generales.
- Exportar el resultado a Excel, con los supervisores en una hoja aparte.
- Enviar el resultado por correo a todos o a una sola persona; a inicio de mes el envío sale de forma automática.
- Actualizar la cobranza desde el ERP antes de calcular, con aviso de éxito o error.

### Lista de cobranzas

- Ver el listado de cobranzas que entran en el cálculo.
- Cargar cobranzas desde un archivo Excel, una o en bloque.
- Traer la cobranza de un mes directamente desde el ERP.

### En la pantalla de inicio del Portal

- Cada vendedor o supervisor ve la comisión de su mes con su detalle; quien tiene permiso de ver todo la ve desglosada por categoría.

## Estado y avance

**Estado: En uso (mejora continua). Avance: 90 %.**

Está listo y en uso todo el circuito: configuración, plantilla mensual, libro de comisiones, cálculo de vendedores y supervisores, envío por correo, cierre y reapertura del mes e historial de cambios. Los últimos cambios importantes son del 13 y 14 de diciembre de 2026 y son ajustes de precisión, no funciones nuevas.

No se le pone 100 % porque quedan pruebas automáticas por construir, mejoras de seguridad pendientes y porque el módulo se ajusta cada vez que cambia la estructura del equipo de ventas o las reglas comerciales.

## Línea de tiempo

### Antes del ingreso (equipo externo), nov 2025 a mar 2026

- **Nov 2025:** nace el módulo. Configuración de comisiones, resultado, historial y lista de cobranzas. Es el mes de mayor trabajo del proyecto.
- **Dic 2025:** ajustes menores.
- **Ene 2026:** creación de comisiones en bloque, copia entre períodos y permisos por persona.
- **Feb y mar 2026:** ajustes del cálculo, supervisores, totales y porcentajes en el resultado.

### Desde el ingreso, jun a dic 2026

- **Jun 2026:** primeros ajustes tras el ingreso (desde el 3 de junio).
- **Jul 2026:** comisiones por supervisor.
- **Ago 2026:** mejoras varias de la pantalla de resultado.
- **Sep 2026:** la carga de cobranza pasa a este módulo; envío del resultado por correo; exportación de supervisores en hoja aparte; plantilla mensual editable; objetivo de venta y barra de cumplimiento en el resultado.
- **Oct 2026:** objetivo de venta sumado por vendedor.
- **Nov 2026:** libro de comisiones completo (copia entre períodos, borrador, Excel, historial), cierre del mes con pago y reapertura, y actualización de la cobranza desde el ERP.
- **Dic 2026:** el libro acepta el valor cero en objetivo y porcentaje; la comisión de la pantalla de inicio se calcula solo con lo propio de cada persona; corrección para que cada cambio quede registrado a nombre de quien lo hizo.

## Horas estimadas

**115 horas.**

- Base registrada: 66,9 horas en 33 días con actividad. De ellas, 56,1 horas son anteriores al ingreso (34,8 solo en noviembre de 2025) y 10,8 posteriores.
- La parte anterior al ingreso es coherente con lo que se construyó entonces (configuración, resultado y cobranzas); se toma cerca de la base, unas 65 horas con análisis y pruebas.
- La parte posterior está subestimada: en 14 días con actividad se hicieron la plantilla mensual, el libro de comisiones, el cierre y reapertura del mes, el historial, el correo y la hoja de supervisores, registrados en pocos lotes grandes. Se estima en unas 50 horas, incluidas pruebas, puesta en producción y coordinación con Ventas y Finanzas.
- Las líneas cambiadas no se usan como medida.

## Pendientes

1. Construir pruebas automáticas del cálculo, para que un cambio no altere montos ya validados.
2. Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
3. Unificar en un solo lugar la regla que define quién es supervisor de quién, que hoy se repite en varias partes del sistema.
4. Retirar restos de la primera versión de la carga de cobranzas que ya no se usan.
5. Documentar para los usuarios el procedimiento de cierre y reapertura del mes.
