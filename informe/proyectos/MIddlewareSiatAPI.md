---
repo: MIddlewareSiatAPI
nombre: "Descarga automática del Registro de Ventas del SIAT"
categoria: Automatización
tipo_medicion: medible
estado: Pausado
avance: 30
criticidad: Baja
fecha_creacion_repo: 2026-07-10
fecha_inicio: 2026-07-10
fecha_inicio_ingreso: 2026-07-10
fecha_fin: 2026-07-10
ultimo_commit: 2026-07-10
commits_significativos: 1
commits_menores: 0
endpoints: 5
pantallas: null
integra_con: [SIAT (Impuestos Nacionales), Inicio de sesión central]
una_frase: "Un robot que entra al sitio de Impuestos Nacionales y descarga el Registro de Ventas de la empresa, para dejar de hacerlo a mano; hoy es un prototipo pausado."
analizado_hasta_sha: b5428f7
analizado_el: 2026-12-18
---

## Qué es

Es un servicio que hace lo mismo que haría una persona en el sitio de Impuestos Nacionales (SIAT): abre un navegador, inicia sesión, entra al Registro de Ventas, elige la gestión y el período, descarga el reporte y devuelve su contenido como datos.

Hoy es un prototipo: el recorrido completo está escrito, pero todavía no se validó contra el sitio real ni se instaló en un servidor.

## Para qué le sirve a la empresa

El objetivo es comparar lo que la empresa facturó en TR4 con lo que Impuestos Nacionales tiene registrado, sin descargar el libro de ventas a mano cada mes. Eso permitiría detectar diferencias antes de las declaraciones.

Ese beneficio todavía no existe. El proyecto está pausado y la parte que compara con TR4 no está construida. No hay evidencia de que se haya usado en la operación.

## Funcionalidades

### Registro de Ventas del SIAT (3 funciones)

- **Descargar el Registro de Ventas** de una gestión y un período: el robot inicia sesión, navega, filtra, descarga el archivo y devuelve sus filas. Atiende una descarga a la vez; si ya hay una en curso, avisa que está ocupado. Si falla, indica en qué paso.
- **Ver el historial de reportes descargados** (nombre, fecha y tamaño).
- **Descargar un reporte del historial.**

### Funciones de soporte (2 funciones)

- Inicio de sesión y renovación de sesión, heredadas de la plantilla.

Previsto a futuro según la documentación, sin construir: el "Registro Masivo" y el registro de compras.

## Con qué sistemas se conecta

- **SIAT - Oficina Virtual Tributaria (Impuestos Nacionales):** única conexión del módulo, a través de un navegador automatizado.
- **Servicio central de acceso del portal:** inicio de sesión heredado de la plantilla.

No guarda nada en base de datos, no envía correos y no tiene tareas programadas. El archivo descargado queda en una carpeta de historial del servidor.

## Estado y avance

**Estado: Pausado. Avance: 30 %.**

Todo el trabajo propio es de un solo día, el 10 de julio de 2026. El sistema lo registra como "estable" porque lleva 161 días sin cambios, pero eso significa "sin tocar desde julio", no "terminado".

Qué está hecho:

- El recorrido completo en código: inicio de sesión, navegación, filtro, descarga, historial y lectura del archivo (Excel o CSV).
- Aviso del paso exacto en que falla y control para no ejecutar dos descargas a la vez.
- Las 3 funciones del módulo.

Qué falta (alrededor del 70 %):

- Confirmar contra el sitio real unos 30 elementos de pantalla que hoy están puestos de forma provisional, y probar el recorrido de punta a punta.
- Configurar el acceso de la empresa al sitio de Impuestos Nacionales.
- Preparar el despliegue automático e instalarlo en un servidor.
- Agregar pruebas.
- Construir el uso de negocio: guardar el libro de ventas del SIAT y compararlo con las ventas de TR4.

## Línea de tiempo

### Antes del ingreso (equipo externo)

Sin trabajo propio. El repositorio solo contiene los cambios heredados de la plantilla base, que no cuentan como trabajo del proyecto.

### Desde el ingreso

| Mes | Hitos |
|---|---|
| 2026-07 | 10 de julio: único cambio propio. Módulo SIAT completo en código, tomando como referencia un servicio anterior que descargaba compras. |
| 2026-08 a 2026-12 | Sin actividad. |

## Cambios menores después del cierre

Ninguno.

## Pendientes y riesgos

1. **Elementos de pantalla provisionales.** Se armaron a partir de capturas y del servicio anterior, no del sitio real. Hasta confirmarlos, no hay garantía de que funcione.
2. **Seguridad.** Mejoras de seguridad pendientes (detalle en documento interno del área de TI); deben resolverse antes de instalarlo.
3. Falta configurar el acceso de la empresa al sitio de Impuestos Nacionales.
4. Sin despliegue automático, sin versiones publicadas y sin pruebas.
5. **Fragilidad propia de este tipo de robot.** Cualquier cambio en el sitio del SIAT, o una verificación tipo captcha, lo detiene. Además necesita un navegador instalado en el servidor.
6. No guarda los datos ni los compara con TR4: el valor de negocio aún no está construido.
7. Arrastra código de la plantilla que no usa y conviene limpiar.
8. Falta una decisión de gerencia: retomarlo con un plazo o archivarlo.
