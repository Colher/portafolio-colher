---
slug: bo-usuarios-permisos
nombre: Usuarios y permisos
sistema: plataforma
tipo: backoffice
estado: Operativo (mejora continua)
avance: null
criticidad: Alta
areas: [TI, Gerencia, Ventas, Marketing, Finanzas, Almacén]
usuarios: "Lo administra el área de TI; lo usa indirectamente todo el personal, porque cada ingreso al Portal y a la app de ventas pasa por aquí."
horas_estimadas: 90
una_frase: "La puerta de entrada única a los sistemas de Colher: define quién puede entrar, a qué aplicación y qué puede ver y hacer cada persona."
analizado_hasta: 2026-12-18
---

## Qué es

Es el frente que controla el acceso a todos los sistemas de Colher. Tiene dos partes: el inicio de sesión único (un solo usuario y contraseña para el Portal, la app de ventas en campo y los reportes) y las pantallas del módulo "Seguridad" del Portal, desde donde TI da de alta a las personas y decide, acción por acción, qué puede hacer cada una.

Es trabajo de back office: el personal no lo "usa" como un módulo más, pero sin él nadie puede entrar a nada. Por eso su criticidad es alta.

## Quién lo usa y para qué

- **TI (administrador del Portal).** Crea usuarios, les asigna área y rol, les envía sus datos de acceso, los da de baja cuando dejan la empresa y define qué pantallas y acciones ve cada persona o cada rol. Lo que antes requería intervención técnica directa hoy es un trámite desde una pantalla.
- **Gerencia y jefaturas.** Tienen la garantía de que la información sensible (comisiones, cartera, precios, costos) solo la ve quien corresponde, y de que una baja corta el acceso a todos los sistemas a la vez.
- **Ventas.** Cada vendedor ve solo lo suyo y cada supervisor ve a su equipo, sin configurarlo sistema por sistema: el inicio de sesión reconoce la posición de cada persona en la estructura comercial del ERP.
- **Todo el personal (Marketing, Finanzas, Almacén y demás).** Un solo usuario y contraseña para todo, y un menú que muestra únicamente lo que cada uno necesita.

## Qué permite hacer

### Inicio de sesión único

- Entrar con el mismo usuario y contraseña a todas las aplicaciones de Colher.
- Mantener la sesión abierta sin volver a escribir la contraseña mientras la persona sigue trabajando.
- Negar el ingreso a una aplicación sobre la que la persona no tiene ningún permiso.
- Reconocer si la persona es vendedor, supervisor o jefe y qué vendedores tiene a su cargo, para que reportes y pantallas filtren la información por equipo.
- Indicar a los demás módulos quiénes son los responsables de una acción (por ejemplo, quién aprueba), para dirigirles avisos por correo o al celular.
- Buscar usuarios activos por nombre o correo al elegir aprobadores, copias o responsables en otros módulos.

### Pantalla "Administración de usuarios"

- Ver el listado de usuarios con su rol y su área, y el detalle de cada uno.
- Crear un usuario, verificando que su documento de identidad y sus correos no estén repetidos; si no se indica contraseña, el sistema genera una inicial.
- Modificar datos, área, rol y configuraciones avanzadas.
- Habilitar o deshabilitar un usuario (la baja aplica a todas las aplicaciones de inmediato).
- Enviar al usuario sus datos de acceso por correo, con un botón que lo lleva al Portal.
- Restablecer la contraseña.
- Exportar el listado a Excel (también en una variante con datos de acceso, restringida por permiso).
- Consultar el historial de modificaciones (pantalla disponible; ver Pendientes).

### Pantalla "Asignación de permisos"

- Mantener el catálogo de permisos en cuatro niveles: aplicación, módulo, pantalla y acción. Se puede crear, editar, activar, desactivar y eliminar cada elemento.
- Ver los permisos de un usuario y los de un rol.
- Asignar o quitar permisos a un usuario o a un rol: se puede dar acceso a una pantalla sin dar acceso a sus acciones sensibles.
- Protección contra errores: no se puede borrar ni desactivar un elemento que todavía tiene otros dependiendo de él o que ya está asignado a alguien.
- Consultar roles y áreas de la empresa.

Hoy el catálogo del Portal reúne 13 módulos, 44 pantallas y unas 170 acciones con permiso, además de la app de ventas en campo.

## Estado y avance

**Operativo (mejora continua).** Como frente de back office no se mide en porcentaje: no tiene un alcance cerrado, crece cada vez que nace un módulo nuevo.

Qué se mantiene y con qué frecuencia:

- **Cada vez que se publica un módulo o una acción nueva** (varias veces al mes en el último trimestre): se registran sus permisos y se asignan a los roles correspondientes.
- **Altas, bajas y cambios de personal:** según demanda, desde las pantallas.
- **Ajustes del inicio de sesión:** ocasionales; el último grupo de mejoras fue en octubre y noviembre de 2026.

Está listo todo lo que se usa a diario: inicio de sesión único, catálogo de permisos, asignación por usuario y por rol, gestión de usuarios y envío de datos de acceso. Falta lo indicado en Pendientes.

## Línea de tiempo

### Antes del ingreso (equipo externo, sep 2025 a mar 2026)

- **Sep 2025.** Arranque: primer inicio de sesión y primeras funciones de usuarios y roles.
- **Nov 2025.** Alta, edición y consulta de usuarios.
- **Ene 2026.** El mes de mayor trabajo: menú y permisos por usuario, exigencia de sesión iniciada en todo el sistema y restablecimiento de contraseña con aviso por correo.
- **Feb 2026.** Ajustes de parámetros de seguridad.

### Desde el ingreso (6 de abril de 2026)

- **Abr 2026.** Corrección de un error que provocaba rechazos de sesión.
- **Jul 2026.** La estructura de vendedores y supervisores del ERP se incorpora al inicio de sesión: cada uno ve lo suyo y a su equipo.
- **Oct 2026.** Se niega el acceso a quien no tiene permisos sobre la aplicación; publicación automática del servicio de inicio de sesión.
- **Nov 2026.** Envío de datos de acceso por correo desde el listado de usuarios; corrección de dos fallas que mandaban al usuario a "acceso denegado" al recargar o al volver a entrar; identificadores visibles en el catálogo de permisos para configurar más rápido.
- **Dic 2026.** Buscador de usuarios para elegir aprobadores y responsables en Marketing y Actividades; alta de los permisos de los módulos nuevos.

## Horas estimadas

**90 horas.** La base registrada es de 65 horas en 45 días con actividad (unas 50 antes del ingreso, concentradas en enero de 2026, y unas 14 desde el ingreso en 26 días con actividad).

Se ajusta al alza de forma moderada: el frente incluye el inicio de sesión único, el servicio de administración y dos pantallas con un catálogo de cuatro niveles, y a la base hay que sumarle análisis, pruebas con usuarios reales, puesta en producción y el registro continuo de permisos de cada módulo nuevo, que no deja rastro en el historial. Reparto aproximado: 60 horas antes del ingreso y 30 desde el ingreso.

## Pendientes

- **Administrar roles desde el Portal.** Hoy se pueden consultar y asignar, pero crear o editar un rol todavía requiere intervención técnica.
- **Historial de modificaciones de usuarios.** La pantalla existe pero aún no muestra información real; falta conectar el registro de quién cambió qué.
- **Pruebas automáticas.** Es un frente del que dependen todos los demás y cada cambio se valida a mano.
- **Mejoras de seguridad pendientes** (detalle en documento interno del área de TI).
- **Limpieza** de funciones de prueba heredadas que no se usan.
