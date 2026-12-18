---
repo: colher-market
nombre: "Tienda Colher Online (demostración)"
categoria: Producto
tipo_medicion: medible
estado: Prototipo
avance: 40
criticidad: Baja
fecha_creacion_repo: 2026-11-27
fecha_inicio: 2026-11-27
fecha_inicio_ingreso: 2026-11-27
fecha_fin: null
ultimo_commit: 2026-11-27
commits_significativos: 1
commits_menores: 0
endpoints: null
pantallas: 15
integra_con: [Catálogo del Portal Colher, Sitio corporativo]
una_frase: "Una maqueta navegable de cómo sería la tienda en línea de Colher para el público, con productos reales pero con compras, pagos y cuentas simulados."
analizado_hasta_sha: 5f7f30a
analizado_el: 2026-12-18
---

## Qué es

Es una demostración de una tienda en línea para el consumidor final. Se recorre como una tienda real: se buscan productos, se arma un carrito, se elige la entrega y se "paga". Los productos, fotos y precios son los del catálogo real de Colher, pero las compras, los pagos, las cuentas de usuario y los pedidos son simulados y no salen del navegador de quien la prueba.

Hoy no vende nada ni genera pedidos. Es un proyecto creado íntegramente después del ingreso.

## Para qué le sirve a la empresa

- **Decidir antes de invertir.** Permite a gerencia ver y probar cómo sería una tienda propia antes de comprometer presupuesto en lo que falta: pedidos reales, cobros, facturación, logística y atención al cliente.
- **Base reutilizable.** Si se decide avanzar, las pantallas no se rehacen: están preparadas para que la parte simulada se reemplace por la conexión real sin cambiar lo que ve el cliente.
- **Catálogo sin doble carga.** Los productos salen del Portal Colher, no se cargan de nuevo a mano.

No hay cifras de ventas ni de ahorro: es una herramienta de evaluación, no un sistema en operación.

## Funcionalidades

La demostración tiene 15 pantallas. Todo lo que implica dinero, usuarios o pedidos está simulado.

### Encontrar productos

- **Inicio.** Imágenes destacadas, beneficios, acceso por categoría, filas de productos (liquidación, más vendidos, combos, salud, bebé y novedades), anuncios y marcas.
- **Búsqueda.** Resultados por texto, con sugerencias mientras se escribe.
- **Departamento y subcategoría.** 6 departamentos (Cuidado Personal, Belleza y Cuidado Facial, Salud y Bienestar, Bebés y Niños, Hogar y Limpieza, Combos y Packs), con filtros por subcategoría, marca, precio, disponibilidad y descuento, y distintas formas de ordenar.
- **Productos de una marca**, con su logo.
- **Colecciones.** Liquidación, ofertas, combos, más vendidos y novedades.
- **Todas las marcas** (20).
- **Ficha del producto.** Fotos con ampliación, precio y cuotas, disponibilidad, cantidad, agregar al carrito o comprar ahora, opciones de envío, descripción, especificaciones, opiniones y productos relacionados.

### Comprar

- **Carrito rápido.** Panel lateral que se abre al agregar un producto y muestra cuánto falta para el envío gratis.
- **Carrito.** Cambiar cantidades, pasar un producto a favoritos, vaciar, aplicar un cupón de descuento y ver el resumen.
- **Compra en 4 pasos.** Identificación; datos personales y de facturación; entrega (a domicilio, exprés o retiro); y pago (tarjeta con cuotas, QR, transferencia o contra entrega).
- **Confirmación.** Resumen del pedido realizado.

### Cuenta del cliente

- **Ingreso y registro.** Por código enviado al correo, por correo y contraseña o con redes sociales, además de crear cuenta y recuperar contraseña.
- **Mi cuenta.** Perfil, direcciones, pedidos con su seguimiento y posibilidad de cancelarlos, favoritos y cambio de contraseña. Solo se accede con sesión iniciada.

### Información y soporte

- **Páginas institucionales.** Acerca de, trabaja con nosotros, contacto, sucursales, preguntas frecuentes, términos, privacidad, envíos, cambios y devoluciones, y métodos de pago.
- **Página de "no encontrada"** para direcciones que no existen.

### Funciones generales

- **Actualización del catálogo.** Un proceso que se ejecuta a pedido toma del Portal Colher los artículos activos que tienen foto y precio (392 de unos 2.200), usa el precio al público o el de oferta si es menor, identifica liquidaciones y combos, y ordena las categorías del ERP en los 6 departamentos de la tienda.
- **Publicación automática.** Cada cambio se comprueba y se publica sin intervención manual.
- **Alcance geográfico fijo:** Santa Cruz de la Sierra.

## Con qué sistemas se conecta

- **Portal Colher (catálogo de artículos).** Solo cuando se actualiza el catálogo. Mientras el visitante navega, la tienda no consulta ningún sistema de la empresa.
- **Sitio corporativo.** El sitio institucional enlaza a esta tienda.
- **Alojamiento web.** Donde está publicada la demostración.

No está conectada al ERP TR4, a ningún medio de pago, al sistema de facturación de Impuestos ni al servicio de acceso de usuarios.

## Estado y avance

**Estado: prototipo.** Como demostración está prácticamente terminada. Como tienda que vende, falta toda la parte que no se ve.

**Avance: 40 %**, medido contra una tienda en operación, no contra la demostración.

Lo que está listo (40 puntos):

- Todas las pantallas del recorrido de compra, publicadas como demostración (35 de 35).
- Catálogo real, pero como una foto tomada a pedido, sin precios ni existencias al momento (5 de 10).

Lo que no se ha iniciado (60 puntos):

- Registro real de pedidos y su ingreso al ERP TR4 (20).
- Cuentas reales de clientes, con sus datos protegidos (10).
- Cobro real con tarjeta o QR y emisión de factura (15).
- Puesta en marcha: dominio, logística de entrega, contenido definitivo y atención (10).

## Línea de tiempo

### Antes del ingreso (equipo externo)

Sin actividad. El proyecto no existía.

### Desde el ingreso

- **Noviembre 2026 (1 cambio, el día 27).** Se publica la demostración completa: catálogo real, búsqueda, filtros, ficha, carrito con cupones, compra en 4 pasos, cuenta de usuario y páginas institucionales.
- **Diciembre 2026.** Sin cambios (21 días al momento del análisis). El proyecto se considera en curso y no tiene fecha de fin.

## Cambios menores después del cierre

Ninguno.

## Pendientes y riesgos

- **Decisión de negocio pendiente.** Antes de seguir desarrollando hay que definir si Colher venderá directamente al consumidor final, con lo que implica en logística, cobro y atención. El prototipo existe para apoyar esa decisión.
- **No debe usarse con clientes reales.** Las cuentas y los pagos son simulados; es aceptable solo como demostración.
- **Datos de muestra que deben retirarse antes de un lanzamiento.** Las calificaciones, las opiniones, los "más vendidos" y el precio anterior en liquidación son simulados.
- **Catálogo que no se actualiza solo.** Precios y existencias quedan con la foto del 27 de noviembre de 2026, y una categoría nueva del ERP no aparece hasta que se la asigna a un departamento.
- **Cobro y facturación sin definir.** Falta elegir un proveedor de pagos y resolver la emisión de facturas.
- **Cuentas de clientes.** El servicio de acceso actual está pensado para el personal interno; para el público haría falta uno adecuado.
- **Pocas comprobaciones automáticas** (2), ninguna sobre el recorrido de compra.
