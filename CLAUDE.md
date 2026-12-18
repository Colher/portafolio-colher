# Portafolio de sistemas Colher

Sitio estático (GitHub Pages, sin build) que muestra a gerencia el estado, el avance y las funcionalidades de todos los repos de la org **Colher**, más las tareas de back office del área de TI.

## Público vs. local

El repo es **público** (GitHub Pages en plan Free) y el sitio es un **portafolio para gerencia**, no documentación técnica.
- Se publica: `index.html`, `assets/`, `informe/proyectos/`, `informe/PORTAFOLIO_COLHER.md`, `informe/area/`, `data/site.json`, `data/state.json`, `scripts/`.
- Solo local (en `.gitignore`): `informe/tecnico/`, `data/repos/`, `data/pending.json`, `.cache/`. Son la fuente del análisis; nunca forzar su commit.
- Las fichas no llevan jerga técnica (controladores, rutas, librerías, SHAs, nombres de commits), ni hallazgos de seguridad concretos (solo "mejoras de seguridad pendientes"), ni nombres de la competencia o de personas.
- Si se pierde `data/repos/`, `sync.mjs` lo regenera; el punto de control durable es `analizado_hasta_sha` en el frontmatter de cada ficha.

## Estructura

| Ruta | Qué es | Quién la escribe |
|---|---|---|
| `data/repos/<Repo>.json` | Hechos deterministas de commits (fechas, conteos, clasificación) | `scripts/sync.mjs` |
| `data/state.json` | Punto de control: último SHA sincronizado y último SHA **analizado** por repo | `sync.mjs` / `build.mjs` |
| `data/pending.json` | Commits nuevos que todavía no se interpretaron | `sync.mjs` (agrega) / `build.mjs` (limpia) |
| `informe/tecnico/<Repo>.md` | Inventario técnico exhaustivo (endpoints, pantallas, jobs, integraciones) | IA (lectura, Opus) |
| `informe/proyectos/<Repo>.md` | Ficha para gerencia con frontmatter YAML (estado, avance, fechas) | IA (interpretación, Fable) |
| `informe/PORTAFOLIO_COLHER.md` | Resumen ejecutivo del ecosistema | IA |
| `informe/area/tareas-area.md` | Tareas del área no medibles en % (CI/CD, devkit, infra, M365, soporte, compras) | IA + Mauricio |
| `data/site.json` | Índice que lee el sitio | `scripts/build.mjs` |
| `index.html`, `assets/` | El SPA | a mano |
| `.cache/repos/` | Clones de los repos (ignorado por git) | `sync.mjs` |

## Reglas de fechas y estados (no cambiarlas sin avisar)

- **Ingreso**: 2026-04-06. Antes de eso, Mauricio trabajó como equipo externo (desde sep 2025).
- Los commits que vienen de `TemplateNetCore8` (mismo SHA) o anteriores al 2025-09-01 son **plantilla**: no cuentan.
- **fecha_inicio** = primer commit real (no la creación del repo). **fecha_inicio_ingreso** = primer commit desde el ingreso.
- **minor** = docs/chore/ci/bump/merge o ≤ 20 líneas. Se anotan en "Cambios menores después del cierre" y **no** mueven la fecha de fin.
- **fecha_fin** = último commit significativo, solo si el repo lleva > 45 días sin cambios significativos (`estado_actividad: estable`). Si no, `null` (en curso).
- **avance** = % funcional estimado con evidencia; `null` para back office (`tipo_medicion: backoffice`).

## Actualizar (incremental: NUNCA re-mapear lo ya analizado)

1. `node scripts/sync.mjs` → hace fetch de todos los repos de la org, agrega solo los commits que no estaban en `data/repos/*.json` y lista en `data/pending.json` los repos con commits nuevos. Repos nuevos en la org entran solos.
2. Para cada repo en `data/pending.json`:
   - Lee **solo** los commits nuevos: `git -C .cache/repos/<Repo> log --stat <analizado_hasta_sha>..HEAD` (el SHA está en el frontmatter de la ficha y en `state.json`), y el diff si hace falta.
   - Si son todos `minor`: agrega cada uno a "Cambios menores después del cierre" de la ficha. No toques avance ni fecha_fin.
   - Si hay `significant`: actualiza en `informe/tecnico/<Repo>.md` y `informe/proyectos/<Repo>.md` solo las secciones afectadas (endpoints nuevos, funcionalidades, línea de tiempo del mes, pendientes), recalcula `avance`/`estado` si corresponde y copia las fechas de `data/repos/<Repo>.json` → `fechas`.
   - Repo nuevo (sin ficha): análisis completo con las mismas secciones que las fichas existentes.
   - Siempre: `analizado_hasta_sha` = primeros 7 del commit no-plantilla más reciente; `analizado_el` = hoy.
3. Si cambió algo relevante, ajusta `informe/PORTAFOLIO_COLHER.md` (tabla de estados) y `informe/area/tareas-area.md`.
4. `node scripts/build.mjs` → regenera `data/site.json`, marca como analizados los repos cuya ficha cubre su último commit y los saca de `pending.json`. Las tarjetas con commits sin interpretar muestran "cambios sin revisar".
5. Revisar en local (`python -m http.server 5500`) y pedir confirmación antes de hacer push.

## Seguridad

El sitio se publica. Nunca escribir cadenas de conexión, contraseñas, tokens, IPs, hosts internos, correos personales ni datos de clientes en `informe/` ni en `data/`.
