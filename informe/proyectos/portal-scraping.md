---
slug: portal-scraping
nombre: Monitoreo de precios de la competencia
sistema: portal
tipo: proyecto
estado: En uso
avance: 70
criticidad: Media
areas: [Marketing, Ventas, Gerencia, TI]
usuarios: "El área comercial y de marketing, que empareja los productos y revisa los precios; gerencia consulta el resultado en los reportes de competencia."
horas_estimadas: 75
una_frase: "Recoge los precios publicados en las tiendas en línea de una cadena de farmacias y una cadena de supermercados, y los empareja con los productos de Colher para poder compararlos."
analizado_hasta: 2026-12-18
---

## Qué es

Es el módulo del Portal que trae los catálogos y precios que una cadena de farmacias y una cadena de supermercados publican en sus tiendas en línea, y los guarda junto a los productos de Colher.

En sus pantallas, una persona del área comercial indica qué producto de cada cadena es el mismo que vende Colher y cuáles compiten con él. Ese emparejamiento se hace una sola vez y, a partir de ahí, el Portal puede mostrar la comparación de precios y avisar de ofertas en los reportes de análisis de competencia.

## Quién lo usa y para qué

- **Marketing y área comercial.** Mantienen el emparejamiento entre los productos de Colher y los de cada cadena, y lanzan la actualización de precios. Dejan de relevar precios producto por producto en tiendas o páginas web.
- **Ventas.** Usa la comparación para argumentar precios frente a los clientes y detectar cuándo una cadena baja un precio.
- **Gerencia.** Consulta el resultado en los reportes de competencia y alertas de precio del Portal, como base para decisiones de precio.
- **TI.** Mantiene la conexión con las dos tiendas en línea y renueva el acceso cuando vence.

El beneficio es cualitativo: el relevamiento de precios de dos cadenas grandes deja de ser manual. No hay una medición de horas ahorradas.

## Qué permite hacer

**Lista de precios de la cadena de farmacias**

- Ver los productos de Colher, agrupados por categoría, con su precio de lista al público.
- Ver junto a cada uno los productos de la cadena que ya están emparejados y su precio.
- Buscar productos de la cadena por categoría, por marca o por código de barras.
- Marcar qué producto de la cadena es el equivalente de un producto de Colher y cuáles son competidores.
- Emparejar automáticamente todos los productos cuyo código de barras coincide con los de Colher.
- Agregar productos de la cadena a partir de una lista de códigos de barras; si la marca todavía no estaba registrada, se trae completa.
- Actualizar el catálogo y los precios, de una marca o de todas.
- Dejar de seguir una marca que no interesa.
- Ver el detalle de un producto de la cadena: precio, fotos y descripción.

**Lista de precios de la cadena de supermercados**

- Ver los productos de la cadena con su precio de referencia.
- Ver el precio de un mismo producto sucursal por sucursal.
- Marcar qué producto de la cadena es el equivalente de un producto de Colher y cuáles son competidores; ambos estados se manejan por separado y al guardar se reemplaza el emparejamiento anterior del producto.
- Actualizar la lista de supermercados y sucursales de una ciudad.
- Actualizar los productos y precios de cada sucursal.

**Configuración del supermercado**

- Ver el árbol de rubros, categorías y subcategorías de la cadena.
- Elegir qué rubros, categorías y subcategorías se siguen y cuáles no, para no cargar partes del catálogo que no compiten con Colher.
- Guardar varios cambios de una vez.
- Lanzar la sincronización del catálogo y de los productos con un botón.

**Herramienta complementaria: historial de vendedores en ruta**

- Descargar de la herramienta de preventa el historial diario de los vendedores (inicio y cierre de jornada, clientes asignados, visitados y fuera de ruta) y enviarlo por correo en Excel. Hoy no se usa: el Portal obtiene esa información por otro camino.

## Estado y avance

**En uso - 70 %.** Sin cambios desde el 29 de septiembre de 2026 (80 días al 18 de diciembre).

Listo y en uso:

- Cadena de farmacias, completa: catálogo, marcas, productos por código de barras y emparejamiento manual y automático.
- Cadena de supermercados: sucursales, productos, precios por sucursal, emparejamiento y selección de las categorías a seguir.
- Los datos alimentan los reportes de análisis de competencia y las alertas de precio del Portal.

Lo que falta (el 30 % restante):

- Que la actualización de precios corra sola, de forma programada; hoy alguien la lanza desde el Portal.
- Que el acceso a la tienda de la cadena de supermercados se renueve solo; hoy se renueva a mano.
- Consolidar en la versión oficial los últimos cambios de septiembre, que el Portal ya está usando.
- Automatizar la publicación de nuevas versiones y agregar pruebas automáticas.
- Decidir qué se hace con la herramienta del historial de vendedores en ruta.

La fecha de cierre (29 de septiembre de 2026) indica que el proyecto dejó de recibir cambios, no que esté terminado.

## Línea de tiempo

**Antes del ingreso (equipo externo, sep 2025 - 5 abr 2026):** sin trabajo en este proyecto.

**Desde el ingreso (6 abr 2026):**

- **Abr 2026.** Inicio (19 de abril) con la descarga del historial de vendedores en ruta; primera lectura de la tienda de la cadena de supermercados.
- **May 2026.** El mes de mayor trabajo: lectura y registro del catálogo de la cadena de farmacias, sucursales y productos de la cadena de supermercados, pantallas de lista de precios en el Portal, búsqueda por código de barras, actualización por marca y emparejamiento automático.
- **Jun 2026.** Listados más rápidos, precio al público de Colher dentro de la comparación, envío del historial de vendedores por correo en Excel, y mejoras en la actualización por marca y en el emparejamiento de ambas cadenas.
- **Jul 2026.** En la cadena de supermercados, "equivalente" y "competidor" pasan a ser estados separados.
- **Sep 2026.** Categorías de la cadena de supermercados: pantalla de configuración para elegir qué rubros y categorías seguir, guardado en lote y botón para sincronizar productos (28 y 29 de septiembre).
- **Oct - dic 2026.** Sin cambios.

## Horas estimadas

**75 horas.**

- Horas base registradas: 47,7 h en 22 días con actividad, todas desde el ingreso (4,1 h en abril, 25,1 h en mayo, 10,7 h en junio, 2,5 h en julio y 5,3 h en septiembre).
- La base es razonable pero queda corta frente al tamaño real: dos tiendas en línea distintas que hubo que estudiar una por una, precios por sucursal, tres pantallas y las reglas de emparejamiento.
- Ajuste aplicado: unas 58 horas de construcción (las registradas más el trabajo de investigación de cada tienda, que no queda en el historial) y cerca de un 30 % adicional por pruebas con datos reales, puesta en producción y coordinación con el área comercial.
- No se usa la cantidad de líneas como medida, porque incluye código generado automáticamente.

## Pendientes

- Programar la actualización automática de precios; mientras sea manual, las alertas pueden mostrar precios desactualizados.
- Renovación automática del acceso a la tienda de la cadena de supermercados; cuando vence, la actualización falla hasta que alguien lo renueva.
- Consolidar en la versión oficial los cambios de septiembre.
- Depende de sitios de terceros: si alguna de las dos cadenas cambia su tienda en línea, la recolección puede dejar de funcionar sin aviso. Conviene un control que avise cuando eso pase.
- Publicación automatizada y pruebas automáticas.
- Mejoras de seguridad pendientes (detalle en documento interno del área de TI).
- Definir si se retira la herramienta del historial de vendedores en ruta, que está duplicada.
