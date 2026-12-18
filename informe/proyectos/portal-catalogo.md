---
slug: portal-catalogo
nombre: Catálogo de productos y stock por almacén
sistema: portal
tipo: proyecto
estado: En uso (mejora continua)
avance: 85
criticidad: Alta
areas: [Ventas, Marketing, Almacén, Finanzas, Gerencia, TI]
usuarios: "Ventas y jefaturas consultan productos, precios y stock; Marketing mantiene fotos y fichas; los responsables de precios aplican los cambios; Almacén revisa stock, lotes y vencimientos."
horas_estimadas: 170
una_frase: "La ficha completa de cada producto de Colher en el Portal: fotos, datos comerciales, precios, stock por almacén y lote e historial, con cambios de precio controlados que llegan al ERP y se comunican por correo."
analizado_hasta: 2026-12-18
---

## Qué es

Es el catálogo de productos del Portal Colher y su consulta de stock. Cada producto tiene una ficha única con su resumen, fotos, precios en cada lista, stock por almacén y lote, evolución del stock e historial de cambios.

Desde aquí también se cambian los precios: el cambio se aplica en el ERP, queda registrado quién lo hizo y se comunica por correo a los responsables, con un PDF por lista de precios. La pantalla **Stock por almacén** permite recorrer el inventario por ciudad, almacén, producto y lote.

## Quién lo usa y para qué

- **Ventas (vendedores, supervisores y jefaturas):** consultan producto, precio y stock disponible antes de ofrecer. Beneficio: una sola fuente, sin pedir el dato a otra área.
- **Marketing:** sube y ordena las fotos y completa la ficha comercial de cada producto (características, modo de uso, sugerencias de venta). Beneficio: el material del producto queda en un solo lugar y sirve a otros sistemas de la empresa.
- **Responsables de precios (Gerencia comercial y Finanzas):** cambian precios uno a uno o en bloque desde Excel, con validación previa y aviso automático. Beneficio: menos riesgo de errores de precio y registro de cada cambio.
- **Almacén:** revisa stock por almacén, lotes y vencimientos, y actualiza el dato desde el ERP cuando lo necesita.
- **Gerencia:** ve la evolución del stock, el costo y el historial de cambios de cualquier producto.
- **TI:** mantiene la conexión con el ERP y el almacén de fotos.

No hay mediciones de horas ahorradas; el beneficio se describe de forma cualitativa.

## Qué permite hacer

### Catálogo

- Ver los productos en lista o en mosaico con fotos.
- Buscar sin preocuparse por tildes y filtrar por marca, categoría, familia, proveedor y estado.
- Filtrar pegando una lista de códigos.
- Filtrar los productos activos que todavía no tienen foto.

### Ficha del producto

- Resumen con los datos principales y su clasificación.
- Precios en cada lista de precios y precio de liquidación.
- Stock por almacén, con lotes, vencimientos, costo y el encargado de cada almacén.
- Evolución del stock, día a día y a fin de mes, por almacén o en total.
- Historial de cambios del producto.
- Edición por secciones: cada persona edita solo lo que su permiso le permite.

### Fotos

- Subir fotos, elegir la principal, reordenarlas y quitarlas.
- Carga inicial en bloque de las fotos existentes, emparejándolas por código de barras, código o nombre (herramienta temporal).
- Administrar los logos de las marcas (permiso ya definido).

### Ficha de marketing

- Consultar y guardar características, atributos, modo de uso y sugerencias de venta de cada producto.

### Cambios de precio

- Cambiar el precio en una lista y el precio de liquidación, de un producto o de varios; el cambio se aplica en el ERP.
- Ver los cambios pendientes de comunicar, agrupados por lista de precios y por producto.
- Enviar el aviso por correo a los responsables, con un PDF por lista que muestra qué subió, qué bajó y las fotos de los productos, y una sección de productos nuevos.
- Reintentar el aviso si el correo falló, sin mezclarlo con cambios nuevos.
- Generar un PDF de cambios solo de los productos elegidos, sin enviar correo.
- Importación masiva desde Excel: descargar una plantilla con los productos filtrados, validar antes de enviar (errores, variaciones llamativas, precio anterior), aplicar los cambios en el ERP y reintentar los que fallaron sin volver a subir el archivo.

### Lista de precios

- Ver el catálogo por lista de precios.
- Cargar los precios de venta al público desde un archivo Excel.

### Stock por almacén

- Ver el stock general recorriendo ciudad, almacén, producto y lote.
- Buscar un producto en todos los almacenes.
- Traer el stock actualizado desde el ERP con un botón.
- Descargar el reporte en Excel.

### Alta y edición de productos

- Crear y editar productos y su clasificación desde la ficha: el permiso ya está definido y la función está en construcción.

## Estado y avance

**Estado: En uso (mejora continua). Avance: 85 %.**

Están en uso el catálogo, la ficha única, las fotos, la ficha de marketing, los cambios de precio con aviso por correo, la lista de precios y el stock por almacén. Es el módulo más activo del grupo: el último cambio importante es del 17 de diciembre de 2026.

Terminada y pendiente de publicar: la importación masiva de precios desde Excel. Falta: el alta y edición de productos desde la ficha, retirar la herramienta temporal de carga de fotos una vez completada la carga y construir pruebas automáticas.

## Línea de tiempo

### Antes del ingreso (equipo externo), sep 2025 a mar 2026

- **Sep 2025:** primer catálogo de productos, como base para el registro de pedidos.
- **Oct 2025:** actualización masiva de precios y consulta de stock.
- **Nov 2025 a mar 2026:** ajustes menores y permisos por persona.

### Desde el ingreso, abr a dic 2026

- **Abr y may 2026:** primeros ajustes tras el ingreso (desde el 9 de abril).
- **Jun 2026:** lista de precios desde Excel y stock por almacén con actualización desde el ERP.
- **Jul 2026:** pantalla de catálogo de productos; cambios de precio aplicados en el ERP con registro de quién los hizo y aviso de cambios pendientes.
- **Ago 2026:** reporte de stock y ajustes del catálogo.
- **Sep y oct 2026:** ajustes menores.
- **Nov 2026:** galería de fotos, filtro pegando códigos, carga inicial de fotos en bloque.
- **Dic 2026:** PDF de cambios de precio adjunto al aviso; ficha única del producto con resumen, precios, fotos, stock e historial; ficha de marketing; evolución del stock; importación masiva de precios desde Excel; sección de productos nuevos en el reporte de cambios.

## Horas estimadas

**170 horas.**

- Base registrada: 46,8 horas en 57 días con actividad. De ellas, 15,1 horas son anteriores al ingreso y 31,7 posteriores (34 días con actividad).
- La base subestima: la ficha única, la galería, el circuito de cambios de precio con PDF y correo y la importación masiva se registraron en pocos lotes grandes, sobre todo en junio, julio y diciembre de 2026.
- Ajuste: la parte anterior al ingreso se estima en unas 30 horas. La posterior, en unas 110 horas de construcción por tamaño funcional, más cerca de 25 % de análisis, pruebas y coordinación con Ventas, Marketing y los responsables de precios; pesa más porque los cambios de precio escriben en el ERP y exigen validación cuidadosa.
- Las líneas cambiadas no se usan como medida.

## Pendientes

1. Publicar la importación masiva de precios desde Excel y acompañar su primer uso.
2. Terminar el alta y la edición de productos desde la ficha.
3. Completar la carga de fotos de los productos activos que aún no tienen y retirar la herramienta temporal.
4. Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
5. Pruebas automáticas del circuito de cambio de precios.
6. Completar con Marketing la ficha comercial de los productos principales.
