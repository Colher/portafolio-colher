---
repo: ScrappingAPI
nombre: "Precios de la competencia"
categoria: Datos y BI
tipo_medicion: medible
estado: En producción
avance: 70
criticidad: Media
fecha_creacion_repo: 2026-04-20
fecha_inicio: 2026-04-19
fecha_inicio_ingreso: 2026-04-19
fecha_fin: 2026-09-29
ultimo_commit: 2026-09-29
commits_significativos: 27
commits_menores: 1
endpoints: 34
pantallas: 3
integra_con: [Portal Colher, Tienda en línea de una cadena de farmacias, Tienda en línea de una cadena de supermercados, DualBiz (preventa), Microsoft 365 (correo), Reportes de BI, Inicio de sesión central]
una_frase: "Recolecta los catálogos y precios públicos de una cadena de farmacias y una cadena de supermercados, y los empareja con los productos de Colher para comparar precios."
analizado_hasta_sha: c60a729
analizado_el: 2026-12-18
---

## Qué es

Es el servicio que lee los catálogos y precios publicados en las tiendas en línea de una cadena de farmacias y una cadena de supermercados, los guarda en la base de datos del portal y permite indicar qué producto de la competencia equivale a cada producto de Colher, o cuál compite con él.

Con esa información el módulo BI arma la comparación de precios y las alertas de ofertas. Incluye además una herramienta que descarga de DualBiz el historial diario de los vendedores en ruta y lo envía por correo en Excel.

## Para qué le sirve a la empresa

- **Comparar precios sin recorrer tiendas ni páginas web.** El relevamiento de precios de dos cadenas grandes deja de hacerse producto por producto.
- **Precios por sucursal.** En la cadena de supermercados se guarda el precio de cada producto en cada sucursal, no un único precio de referencia.
- **Base para decisiones de precio.** Alimenta la comparación de precios y las alertas de ofertas que ve el área comercial en el portal.
- **Emparejamiento que se hace una vez.** Vincular un producto de la competencia con el de Colher se registra una sola vez (a mano, o automáticamente por código de barras en la cadena de farmacias) y sirve para todas las consultas posteriores.

No hay una medición de horas ahorradas. Hoy la actualización de precios se lanza a mano desde el portal; todavía no corre sola.

## Funcionalidades

El proyecto tiene 34 funciones: 29 en la versión principal y 5 más en la versión de trabajo de septiembre de 2026, todavía sin integrar.

### Cadena de farmacias (13 funciones)

- **Consultar la tienda en vivo** (5): ver las categorías y subcategorías, una página o la lista completa de productos de una categoría, y una página o el catálogo completo de una marca, sin guardar nada.
- **Guardar categorías.** Registra o actualiza las categorías y subcategorías de la cadena de farmacias.
- **Guardar productos.** Recorre todas las subcategorías y registra marcas y productos con su precio.
- **Agregar productos por código de barras.** A partir de una lista de códigos; si la marca no estaba registrada, la descarga completa.
- **Actualizar precios por marca.** De una marca o de todas las registradas.
- **Ver un producto por código de barras.** Detalle al momento, con precio, imágenes y descripción.
- **Emparejar a mano.** Indica qué producto de la cadena de farmacias es el equivalente de un artículo de Colher y cuáles son competidores.
- **Emparejar automáticamente.** Vincula por código de barras los productos que coinciden con los de Colher.
- **Listado para la pantalla.** Productos de la cadena de farmacias por subcategoría con sus emparejamientos.

### Cadena de supermercados (12 funciones; 5 en la versión de trabajo)

- **Consultar la tienda en vivo** (2): lista de supermercados y farmacias, y productos de una sucursal.
- **Guardar supermercados y sucursales** de una ciudad.
- **Guardar productos y precios por sucursal.**
- **Ver productos con precio de referencia.**
- **Ver todos los precios de un producto**, sucursal por sucursal.
- **Emparejar con artículos de Colher**, como equivalente o como competidor.
- En la versión de trabajo: **consultar las categorías de una sucursal**, **guardar rubros, categorías y subcategorías**, **actualizar supermercados y categorías en un solo paso**, **ver el árbol de categorías** y **habilitar o deshabilitar categorías** para decidir qué partes del catálogo se siguen.

### Artículos de Colher (1 función)

- **Artículos activos con su comparación.** Los productos de Colher con precio de lista pública, agrupados por categoría, junto a sus equivalentes y competidores en una cadena, en la otra o en ambas.

### DualBiz - vendedores en ruta (4 funciones)

- **Iniciar sesión en DualBiz.**
- **Descargar el historial diario** de un rango de fechas: inicio y cierre de jornada de cada vendedor, clientes asignados, visitados y fuera de ruta.
- **Descargar el historial iniciando sesión en el mismo paso.**
- **Enviar el historial por correo** en un archivo Excel.

### Operación y acceso (4 funciones)

- **Ver y vaciar la memoria de resultados** (2), para forzar que un listado se vuelva a calcular.
- **Inicio de sesión y renovación de sesión** (2), heredados de la plantilla base.

## Con qué sistemas se conecta

- **Portal Colher (módulo de precios de la competencia).** Tres pantallas: menú del módulo y una pantalla por cada cadena (la de supermercados, con su pantalla de configuración de categorías).
- **Tienda en línea de la cadena de farmacias.** Lee información pública.
- **Tienda en línea de la cadena de supermercados.** Necesita una sesión de navegador que hoy se renueva a mano.
- **Base de datos del Portal Colher.** Guarda los catálogos, precios y emparejamientos, y lee los artículos de Colher.
- **Inteligencia comercial (BI).** Usa estos datos para la comparación de precios y las alertas.
- **DualBiz.** Para el historial de vendedores en ruta.
- **Microsoft 365.** Para enviar el Excel por correo.

## Estado y avance

**En producción - 70 %.** Sin cambios significativos desde el 29 de septiembre de 2026.

Listo y en uso:

- Cadena de farmacias, completa: catálogo, marcas, productos por código de barras, emparejamiento manual y automático.
- Cadena de supermercados: sucursales, productos, precios por sucursal y emparejamiento; la gestión de categorías está terminada en la versión de trabajo.
- Alimenta las pantallas del módulo de precios de la competencia y los reportes de competencia de BI.

Lo que falta (el 30 % restante):

- Integrar a la versión principal los 7 cambios de septiembre; el portal ya usa funciones que solo están en la versión de trabajo.
- Publicación automatizada, versiones numeradas y pruebas automáticas.
- Que las actualizaciones de precios corran solas, de forma programada.
- Renovación automática de la sesión de la cadena de supermercados.
- Definir qué se hace con la herramienta de DualBiz, que hoy nadie usa y no guarda lo que descarga.

La fecha de fin (29 de septiembre de 2026) indica que el proyecto dejó de recibir cambios, no que esté terminado.

## Línea de tiempo

**Antes del ingreso (equipo externo, sep 2025 - 5 abr 2026):** sin trabajo en este proyecto. El historial anterior es de la plantilla base.

**Desde el ingreso (6 abr 2026):**

- **Abr 2026.** Inicio (19 de abril) con la descarga del historial de DualBiz; primera lectura de la cadena de supermercados (27 de abril).
- **May 2026.** Lectura y registro de la cadena de farmacias; sucursales y productos de la cadena de supermercados; listado de artículos de Colher para el portal; búsqueda por código de barras, actualización por marca y emparejamiento automático.
- **Jun 2026.** Listados más rápidos; envío del historial de DualBiz por correo en Excel; precio público de Colher en la comparación; mejoras de actualización.
- **Jul 2026.** Emparejamiento de la cadena de supermercados con "equivalente" y "competidor" como estados separados (último cambio en la versión principal, 9 de julio).
- **Sep 2026.** En la versión de trabajo: categorías de la cadena de supermercados, selección de qué categorías seguir, actualización por partes y conexión con el kit de desarrollo (28 y 29 de septiembre).
- **Oct - dic 2026.** Sin cambios (80 días al 18 de diciembre de 2026).

## Cambios menores después del cierre

Ninguno.

## Pendientes y riesgos

- **Versión principal desactualizada.** Los cambios de septiembre no están integrados; la versión oficial no coincide con lo que usa el portal.
- **Seguridad.** Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
- **Depende de sitios de terceros.** Si alguna de las dos cadenas cambia su tienda en línea, la recolección puede dejar de funcionar sin aviso.
- **Sesión manual con la cadena de supermercados.** Cuando vence, la actualización de precios falla hasta que alguien la renueva.
- **Actualización a demanda.** Los precios solo se refrescan cuando alguien lo pide desde el portal; las alertas de BI pueden mostrar precios viejos.
- **Herramienta de DualBiz duplicada.** El portal obtiene esos datos de otro servicio; hay que decidir si se retira de aquí.
- **Sin publicación automatizada ni pruebas automáticas.**
