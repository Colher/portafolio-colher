# Portafolio de sistemas Colher

Sitio estático (GitHub Pages, sin build) que muestra a gerencia el estado, el avance y las funcionalidades de todos los repos de la org **Colher**, más las tareas de back office del área de TI.

## Público vs. local

El repo es **público** (GitHub Pages en plan Free) y el sitio es un **portafolio para gerencia**, no documentación técnica.
- Se publica: `index.html`, `assets/`, `informe/proyectos/`, `informe/PORTAFOLIO_COLHER.md`, `informe/area/`, `data/site.json`, `data/state.json`, `scripts/`.
- Solo local (en `.gitignore`): `config/`, `informe/tecnico/`, `informe/repos/`, `data/repos/`, `data/modulos-stats.json`, `data/pending.json`, `.cache/`. Son la fuente del análisis; nunca forzar su commit.
- Las fichas no llevan jerga técnica (controladores, rutas, librerías, SHAs, nombres de commits), ni hallazgos de seguridad concretos (solo "mejoras de seguridad pendientes"), ni nombres de la competencia o de personas.
- Si se pierde `data/repos/`, `sync.mjs` lo regenera; el punto de control durable es `analizado_hasta` en cada ficha y `data/state.json`.

## Modelo: proyectos de negocio, no repos

Gerencia ve **proyectos de negocio** (módulos del Portal Colher, Gestión TR4, COLMENA, sitios…) y **back office**, nunca repos.
`config/modulos.json` define sistemas y proyectos, y qué rutas de qué repos pertenecen a cada uno (prefijo, `re:` regex o `*` = repo entero; `fallback: true` = base común, solo recibe archivos que ningún otro proyecto reclama). Si aparece un módulo o repo nuevo, agrégalo ahí (la fuente de pantallas/acciones es `informe/tecnico/_permisos_portal.md`).

| Ruta | Qué es | Pública |
|---|---|---|
| `config/modulos.json` | Proyectos de negocio y su mapa a código (tiene rutas con nombres de la competencia) | no |
| `data/repos/<Repo>.json` | Commits con rutas y clasificación (`scripts/sync.mjs`) | no |
| `data/modulos-stats.json` | Por proyecto: fechas, cambios, días con actividad, horas registradas (`scripts/modulos.mjs`) | no |
| `data/state.json` | Último SHA sincronizado/analizado por repo | sí |
| `data/pending.json` | Repos con commits nuevos sin reflejar en fichas | no |
| `informe/proyectos/<slug>.md` | Ficha para gerencia (frontmatter: estado, avance, áreas, usuarios, horas_estimadas, analizado_hasta) | sí |
| `informe/PORTAFOLIO_COLHER.md` | Resumen ejecutivo ("El ecosistema en una mirada") | sí |
| `informe/area/tareas-area.md` | Frentes del área en lista desplegable; cada `## frente` empieza con `> resumen · Frecuencia: … · Horas estimadas: …` | sí |
| `informe/repos/`, `informe/tecnico/` | Fichas por repo e inventario técnico (fuente) | no |
| `data/site.json` | Índice que lee el sitio (`scripts/build.mjs`) | sí |

## Horas estimadas

`scripts/modulos.mjs` reconstruye sesiones por autor (pausas ≤ 4 h = misma sesión, +2,5 h antes del primer commit) y reparte cada sesión entre sus commits por √líneas, y cada commit entre proyectos por archivos tocados. Eso es `horas_registradas` (base). Como los commits se hacen en lote (commit por módulo), la base subestima funcionalidades grandes registradas en pocos lotes: la ficha fija `horas_estimadas` con criterio (tamaño funcional + 20–35 % de análisis/pruebas/coordinación), múltiplos de 5, y explica el ajuste. Las líneas cambiadas están infladas por código generado: no usarlas como medida directa.

## Actualizar (incremental)

1. `node scripts/sync.mjs` — fetch y solo commits nuevos → `data/pending.json`.
2. `node scripts/modulos.mjs` — recalcula fechas y horas por proyecto.
3. Para cada proyecto con `ultimo_cambio` > `analizado_hasta` (el sitio lo marca "por actualizar"): lee solo los cambios nuevos de ese proyecto (`ultimos_cambios` en modulos-stats y, si hace falta, `git log` en `.cache/repos`), actualiza en la ficha solo lo afectado (funcionalidades, línea de tiempo, estado, avance, horas_estimadas) y pon `analizado_hasta` = hoy. Si solo hubo cambios menores, no toques avance.
4. Ajusta el resumen y las tareas del área si cambió algo relevante.
5. `node scripts/build.mjs`, dejar el sitio corriendo en local en un puerto distinto de 4200 (`python -m http.server 5510`), pasar el link y esperar el OK del usuario antes del push.

## Seguridad

El sitio se publica. Nunca escribir cadenas de conexión, contraseñas, tokens, IPs, hosts internos, correos personales ni datos de clientes en `informe/` ni en `data/`.
