---
slug: tienda-online
nombre: Tienda online (demo)
sistema: tienda
tipo: proyecto
estado: Prototipo
avance: 40
criticidad: Baja
areas: [Gerencia, Ventas, Marketing, TI]
usuarios: "Gerencia y las áreas Comercial y de Marketing, como demostración para evaluar la venta en línea; no está abierta a clientes reales."
horas_estimadas: 35
una_frase: "Una maqueta navegable de cómo sería la tienda en línea de Colher para el público, con productos reales pero con compras, pagos y cuentas simulados."
analizado_hasta: 2026-12-18
---

## Qué es

Es una demostración de una tienda en línea para el consumidor final. Se recorre como una tienda real: se buscan productos, se arma un carrito, se elige la entrega y se "paga". Los productos, fotos y precios son los del catálogo real de Colher, pero las compras, los pagos, las cuentas de usuario y los pedidos son simulados y no salen del navegador de quien la prueba.

Hoy no vende nada ni genera pedidos. No está conectada al ERP, a ningún medio de pago ni a la facturación.

## Quién lo usa y para qué

- **Gerencia.** Puede ver y probar cómo sería una tienda propia antes de comprometer presupuesto en lo que falta: pedidos reales, cobros, facturación, logística y atención al cliente.
- **Áreas Comercial y de Marketing.** Evalúan la presentación del catálogo, las colecciones (liquidación, ofertas, combos) y el recorrido de compra, y pueden opinar sobre el diseño con algo concreto delante.
- **TI.** Dispone de una base reutilizable: si se decide avanzar, las pantallas no se rehacen; la parte simulada se reemplaza por la conexión real sin cambiar lo que ve el cliente. El catálogo sale del Portal Colher, sin doble carga.

No hay cifras de ventas ni de ahorro: es una herramienta de evaluación, no un sistema en operación.

## Qué permite hacer

Todo lo que implica dinero, usuarios o pedidos está simulado.

### Encontrar productos

- **Inicio.** Imágenes destacadas, beneficios, acceso por categoría, filas de productos (liquidación, más vendidos, combos, salud, bebé y novedades), anuncios y marcas.
- **Búsqueda** por texto, con sugerencias mientras se escribe.
- **Departamentos y subcategorías.** 6 departamentos (Cuidado Personal, Belleza y Cuidado Facial, Salud y Bienestar, Bebés y Niños, Hogar y Limpieza, Combos y Packs), con filtros por subcategoría, marca, precio, disponibilidad y descuento, y distintas formas de ordenar.
- **Productos de una marca**, con su logo, y la lista de **todas las marcas** (20).
- **Colecciones.** Liquidación, ofertas, combos, más vendidos y novedades.
- **Ficha del producto.** Fotos con ampliación, precio y cuotas, disponibilidad, cantidad, agregar al carrito o comprar ahora, opciones de envío, descripción, especificaciones, opiniones y productos relacionados.

### Comprar

- **Carrito rápido.** Panel lateral que se abre al agregar un producto y muestra cuánto falta para el envío gratis.
- **Carrito.** Cambiar cantidades, pasar un producto a favoritos, vaciar, aplicar un cupón de descuento y ver el resumen.
- **Compra en 4 pasos.** Identificación; datos personales y de facturación; entrega (a domicilio, exprés o retiro); y pago (tarjeta con cuotas, QR, transferencia o contra entrega).
- **Confirmación.** Resumen del pedido realizado.

### Cuenta del cliente

- **Ingreso y registro.** Por código enviado al correo, por correo y contraseña o con redes sociales, además de crear cuenta y recuperar contraseña.
- **Mi cuenta.** Perfil, direcciones, pedidos con su seguimiento y posibilidad de cancelarlos, favoritos y cambio de contraseña.

### Información y soporte

- **Páginas institucionales.** Acerca de, trabaja con nosotros, contacto, sucursales, preguntas frecuentes, términos, privacidad, envíos, cambios y devoluciones, y métodos de pago.
- **Página de "no encontrada"** para direcciones que no existen.

### Funciones generales

- **Actualización del catálogo a pedido.** Toma del Portal los artículos activos que tienen foto y precio (392 de unos 2.200), usa el precio al público o el de oferta si es menor, identifica liquidaciones y combos, y ordena las categorías del ERP en los 6 departamentos de la tienda.
- **Publicación automática.** Cada cambio se comprueba y se publica sin intervención manual.
- **Alcance geográfico:** Santa Cruz de la Sierra.

## Estado y avance

**Estado: Prototipo. Avance: 40 %**, medido contra una tienda en operación, no contra la demostración.

Como demostración está prácticamente terminada. Como tienda que vende, falta toda la parte que no se ve.

Listo:

- Todas las pantallas del recorrido de compra, publicadas como demostración.
- Catálogo real, aunque como una foto tomada a pedido, sin precios ni existencias al momento.

Sin iniciar:

- Registro real de pedidos y su ingreso al ERP TR4.
- Cuentas reales de clientes, con sus datos protegidos.
- Cobro real con tarjeta o QR y emisión de factura.
- Puesta en marcha: dominio, logística de entrega, contenido definitivo y atención al cliente.

Último cambio: 27 de noviembre de 2026. No tiene fecha de fin: su continuidad depende de una decisión de negocio.

## Línea de tiempo

Todo el proyecto es posterior al ingreso (2026-04-06).

| Mes | Hitos |
|---|---|
| 2026-11 | El día 27 se publica la demostración completa: catálogo real, búsqueda, filtros, ficha de producto, carrito con cupones, compra en 4 pasos, cuenta de usuario y páginas institucionales. |
| 2026-12 | Sin cambios al corte (18 de diciembre). |

## Horas estimadas

**35 horas.**

- Base registrada: 2,7 horas reconstruidas del historial, en 1 solo día con actividad (27 de noviembre de 2026), posterior al ingreso.
- La base subestima con claridad: toda la demostración quedó registrada en un único lote, pero abarca 15 pantallas, el recorrido de compra completo y la carga del catálogo real con sus reglas de precios y departamentos.
- Ajuste: unas 27 horas de construcción real (desarrollo asistido por IA, que acelera mucho una maqueta de este tipo) más cerca de 30 % por revisión del catálogo, pruebas del recorrido de compra y puesta en línea.
- Las líneas de código no se usan como medida: incluyen código y datos de catálogo generados automáticamente.

## Pendientes

1. **Decisión de negocio.** Definir si Colher venderá directamente al consumidor final, con lo que implica en logística, cobro y atención. El prototipo existe para apoyar esa decisión.
2. **No usar con clientes reales.** Las cuentas y los pagos son simulados; solo es válida como demostración.
3. **Datos de muestra a retirar antes de un lanzamiento.** Las calificaciones, las opiniones, los "más vendidos" y el precio anterior en liquidación son simulados.
4. **Catálogo que no se actualiza solo.** Precios y existencias quedan con la foto del 27 de noviembre de 2026, y una categoría nueva del ERP no aparece hasta que se la asigna a un departamento.
5. **Cobro y facturación sin definir.** Falta elegir un proveedor de pagos y resolver la emisión de facturas.
6. **Cuentas de clientes.** El acceso actual está pensado para el personal interno; para el público haría falta uno adecuado.
7. Ampliar las comprobaciones automáticas, que hoy no cubren el recorrido de compra.
