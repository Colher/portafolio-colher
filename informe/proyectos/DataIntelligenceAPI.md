---
repo: DataIntelligenceAPI
nombre: "Servicio de datos en memoria (prototipo)"
categoria: Datos y BI
tipo_medicion: backoffice
estado: Prototipo
avance: null
criticidad: Baja
fecha_creacion_repo: 2026-05-20
fecha_inicio: 2026-05-20
fecha_inicio_ingreso: 2026-05-20
fecha_fin: 2026-05-20
ultimo_commit: 2026-05-20
commits_significativos: 1
commits_menores: 0
endpoints: 5
pantallas: null
integra_con: [Portal Colher, Inicio de sesión central]
una_frase: "Una prueba técnica de un día para que los reportes respondan más rápido guardando resultados en memoria; la idea se aprovechó luego en los reportes de BI y de competencia."
analizado_hasta_sha: dd3cfe2
analizado_el: 2026-12-18
---

## Qué es

Es una prueba de concepto hecha en un solo día (20 de mayo de 2026) para comprobar una idea: que un reporte pesado se calcule una vez y las siguientes consultas respondan desde la memoria del servidor, sin volver a la base de datos.

No es un producto ni tiene usuarios. La idea funcionó y se incorporó al motor de reportes BI y al servicio de precios de la competencia, donde hoy está en uso. Este proyecto quedó sin cambios desde entonces.

## Para qué le sirve a la empresa

Su aporte es indirecto: sirvió para probar, sin riesgo para los sistemas en uso, la técnica que hoy hace que los reportes de BI y de competencia respondan rápido en lugar de recalcularse en cada consulta.

Por sí mismo no presta ningún servicio a la operación. No hay cifras de ahorro atribuibles a este proyecto.

## Funcionalidades

### Memoria de resultados (2 funciones)

- **Ver qué hay guardado.** Lista de los resultados en memoria, cuáles siguen vigentes y cuáles ya vencieron.
- **Vaciar la memoria.** Borra un resultado guardado o todos, para forzar un cálculo nuevo.

### Ventas (1 función)

- **Ventas del año o de un mes.** Devuelve el detalle de ventas de una gestión completa o de un mes (documento, fecha, cliente, artículo, almacén, cantidad, precio, descuento, neto y costo). El resultado queda guardado 10 minutos.

### Acceso (2 funciones)

- **Inicio de sesión y renovación de sesión**, heredados de la plantilla base y delegados en el servicio central de acceso.

## Con qué sistemas se conecta

- **Base de datos del Portal Colher.** Solo lee las ventas con detalle.
- **Servicio central de acceso.** Solo para el inicio de sesión heredado de la plantilla.

Ninguna pantalla del portal ni otro servicio lo utiliza.

## Estado y avance

**Prototipo concluido - sin porcentaje de avance.**

No se le asigna un porcentaje porque no tiene un alcance de negocio propio que medir: fue una prueba técnica y cumplió su objetivo. Lo que se probó aquí ya está funcionando dentro de otros dos proyectos.

- Listo: la técnica de memoria de resultados, con su documentación.
- No tiene ni se planea: usuarios, pantallas, publicación automatizada.

Recomendación: archivarlo, o reactivarlo solo si se decide tener un servicio central de datos en memoria compartido por todos los sistemas.

## Línea de tiempo

**Antes del ingreso (equipo externo):** sin trabajo en este proyecto. El historial anterior es de la plantilla base.

**Desde el ingreso (6 abr 2026):**

- **May 2026.** El 20 de mayo se crea el proyecto y se implementa, el mismo día, la memoria de resultados y la consulta de ventas del año.
- **Jun 2026.** La técnica se lleva al motor de reportes BI y al servicio de precios de la competencia.
- **Jun - dic 2026.** Sin cambios (212 días al 18 de diciembre de 2026).

## Cambios menores después del cierre

Ninguno.

## Pendientes y riesgos

- **Decidir su destino.** Archivarlo o convertirlo en un servicio central; hoy no lo usa nadie.
- **No debe ponerse en uso tal como está.** Es un prototipo y no fue preparado para operar en producción.
- **Seguridad.** Mejoras de seguridad pendientes (detalle en documento interno del área de TI), a resolver solo si se reactiva.
- **Sin pruebas automáticas** y con restos de código de prueba sin uso.
