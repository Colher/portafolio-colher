---
slug: bo-almacen-archivos
nombre: Almacén central de archivos e imágenes
sistema: plataforma
tipo: backoffice
estado: Operativo (mejora continua)
avance: null
criticidad: Media
areas: [TI, Marketing, Ventas]
usuarios: "No lo usa nadie directamente: lo usan el Portal y la app de ventas cada vez que alguien sube o abre una foto, un PDF o un adjunto."
horas_estimadas: 30
una_frase: "El lugar único donde todos los sistemas de Colher guardan y recuperan sus fotos y documentos, con registro de quién subió cada archivo y cuándo."
analizado_hasta: 2026-12-18
---

## Qué es

Es el depósito común de archivos de los sistemas de Colher: fotos de artículos, logos de marcas, PDF, hojas de cálculo y adjuntos en general. Cada sistema le entrega sus archivos y el almacén los revisa, los ordena y lleva un registro de cada uno.

No tiene pantallas propias. Las pantallas donde se suben o se ven archivos están en el Portal y en la app de ventas; este frente es lo que hay detrás. Se construyó íntegramente después del ingreso.

## Quién lo usa y para qué

- **Marketing.** Las fotos del catálogo de artículos, los logos de marcas, los respaldos de los pedidos de presupuesto publicitario y las imágenes del catálogo de promociones se guardan aquí.
- **Ventas.** La app de ventas en campo guarda aquí sus fotos, y los vendedores ven las imágenes de los artículos que salen de este almacén.
- **Todas las áreas.** Los adjuntos de las Actividades y de sus comentarios también se guardan aquí.
- **TI.** Un solo lugar que respaldar y vigilar, y un problema que no hay que volver a resolver: cualquier sistema nuevo que necesite adjuntos usa este almacén en lugar de construir el suyo.

No hay cifras medidas de ahorro; el beneficio es de orden, de seguridad y de reutilización.

## Qué permite hacer

### Recibir archivos

- Guardar un archivo indicando a qué sistema y carpeta pertenece.
- Recibirlo también en el formato que usan los celulares y algunos formularios.
- Revisarlo antes de aceptarlo: tamaño máximo, bloqueo de programas ejecutables y comprobación de que una imagen sea realmente una imagen.
- Generar una versión pequeña de cada imagen para que los listados y catálogos carguen rápido.
- Detectar que un archivo idéntico ya fue subido antes, para no ocupar espacio dos veces.
- Registrar quién lo subió, cuándo, con qué nombre original, tamaño y dimensiones.

### Entregar archivos

- Mostrar o descargar un archivo con su nombre original.
- Entregar la versión pequeña de una imagen.
- Consultar la ficha de un archivo.
- Generar un enlace por archivo para incluirlo en un correo, en lugar de adjuntar archivos pesados.

### Eliminar y liberar espacio

- Marcar un archivo como eliminado sin borrarlo todavía, de modo que se pueda recuperar.
- Eliminar un archivo de inmediato cuando corresponde.
- Borrar definitivamente lo que fue eliminado hace más de un plazo (30 días por defecto), conservando el registro como historial.

### Conexión con el Portal

- Una pieza común permite que cada módulo del Portal suba y borre sus propios archivos con la misma regla, sin tratarlos cada uno a su manera.

## Estado y avance

**Operativo (mejora continua).** Como back office no se mide en porcentaje. Está en producción desde noviembre de 2026 y lo usan el Portal y la app de ventas.

Qué se mantiene y con qué frecuencia:

- **Conexión de módulos nuevos:** cada vez que un módulo necesita adjuntos (catálogo, presupuesto publicitario y Actividades entre noviembre y diciembre de 2026).
- **Limpieza de archivos eliminados:** hoy manual, según necesidad.
- **Vigilancia del espacio y respaldo:** periódica.

## Línea de tiempo

### Antes del ingreso

No aplica: el frente empezó el 23 de septiembre de 2026.

### Desde el ingreso (6 de abril de 2026)

- **Sep 2026.** Arranque: se ordena el servicio heredado, se adoptan las reglas comunes del área y se retira lo que no se usa.
- **Nov 2026.** Registro propio de cada archivo, detección de duplicados, versiones pequeñas de las imágenes, eliminación recuperable y limpieza; publicación automática; el Portal empieza a guardar aquí las fotos de artículos y los adjuntos de Marketing.
- **Dic 2026.** Enlaces por archivo en los correos del presupuesto publicitario y adjuntos del nuevo módulo de Actividades.

## Horas estimadas

**30 horas.** La base registrada es de 6,5 horas en 5 días con actividad, todo desde el ingreso.

La base subestima: el grueso del trabajo (registro de archivos, duplicados, miniaturas, eliminación recuperable y limpieza) se registró en un solo día de noviembre. Por tamaño funcional, unas doce funciones con sus comprobaciones más la conexión con el Portal, la construcción ronda las 22 horas; con pruebas, puesta en producción y la migración de las fotos que ya existían se llega a 30.

## Pendientes

- **Programar la limpieza** de archivos eliminados para que corra sola; si nadie la lanza, el disco crece.
- **Versiones pequeñas para un formato de imagen moderno** que hoy se muestra a tamaño completo.
- **Registro retroactivo** de los archivos subidos antes de noviembre de 2026.
- Retirar la herramienta temporal usada para migrar fotos.
- Pruebas automáticas y mejoras de seguridad pendientes (detalle en documento interno del área de TI).
