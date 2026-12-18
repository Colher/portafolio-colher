#!/usr/bin/env node
// Genera data/site.json (lo único que lee el sitio) a partir de:
//  - config/modulos.json            proyectos de negocio y sistemas
//  - data/modulos-stats.json        fechas, cambios y horas registradas (scripts/modulos.mjs)
//  - informe/proyectos/<slug>.md    ficha para gerencia (frontmatter: estado, avance, horas_estimadas, áreas...)
// Además marca en data/state.json qué repos quedaron cubiertos por las fichas y limpia data/pending.json.
//
// Uso: node scripts/modulos.mjs && node scripts/build.mjs

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => join(ROOT, ...a);
const readJson = (p, d) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : d);
const today = new Date().toISOString().slice(0, 10);

export function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([\w_]+):\s*(.*)$/);
    if (kv) out[kv[1]] = parseValue(kv[2].replace(/\s+#.*$/, "").trim());
  }
  return out;
}
function parseValue(v) {
  if (v === "" || v === "null" || v === "~") return null;
  if (v === "true") return true;
  if (v === "false") return false;
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  if (v.startsWith("[") && v.endsWith("]"))
    return v.slice(1, -1).split(",").map((s) => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
  return v.replace(/^["']|["']$/g, "");
}

const cfg = readJson(P("config", "modulos.json"), { sistemas: [], modulos: [] });
const stats = readJson(P("data", "modulos-stats.json"), { modulos: {} });
const state = readJson(P("data", "state.json"), { repos: {} });
const pending = readJson(P("data", "pending.json"), { repos: {} });

const proyectos = cfg.modulos.map((m) => {
  const file = P("informe", "proyectos", `${m.slug}.md`);
  const fm = existsSync(file) ? frontmatter(readFileSync(file, "utf8")) : {};
  const st = stats.modulos[m.slug] || {};
  const f = st.fechas || {};
  const analizado = fm.analizado_hasta || null;
  return {
    slug: m.slug,
    nombre: fm.nombre || m.nombre,
    sistema: m.sistema,
    tipo: m.tipo,
    una_frase: fm.una_frase || "",
    estado: fm.estado || (m.tipo === "backoffice" ? "Back office" : "Sin ficha"),
    avance: m.tipo === "backoffice" ? null : typeof fm.avance === "number" ? fm.avance : null,
    criticidad: fm.criticidad || null,
    areas: fm.areas || [],
    usuarios: fm.usuarios || null,
    // Fechas: siempre de los datos calculados, para que no se desalineen con la ficha
    fecha_inicio: f.inicio || null,
    fecha_inicio_ingreso: f.inicio_desde_ingreso || null,
    fecha_fin: f.fin || null,
    ultimo_cambio: f.ultimo_cambio || null,
    estado_actividad: st.estado_actividad || null,
    cambios_importantes: st.cambios?.importantes ?? 0,
    cambios_menores: st.cambios?.menores ?? 0,
    cambios_menores_tras_fin: (st.cambios_menores_tras_fin || []).map((c) => c.date),
    horas_estimadas: typeof fm.horas_estimadas === "number" ? fm.horas_estimadas : st.horas_registradas ?? null,
    horas_por_mes: st.horas_por_mes || {},
    md: existsSync(file) ? `informe/proyectos/${m.slug}.md` : null,
    pendiente_de_analisis: !analizado || (f.ultimo_cambio && f.ultimo_cambio > analizado),
    _repos: st.repos || [],
    _analizado: analizado,
  };
});

// Un repo queda cubierto si todos los proyectos que lo usan tienen ficha analizada hasta su último cambio
for (const [repo, r] of Object.entries(state.repos)) {
  const users = proyectos.filter((p) => p._repos.includes(repo));
  const covered = users.length && users.every((p) => p._analizado && (!r.last_commit_date || p._analizado >= r.last_commit_date));
  if (covered) {
    r.analyzed_sha = r.last_sha?.slice(0, 7) || null;
    r.analyzed_at = today;
    delete pending.repos[repo];
  }
}
for (const p of proyectos) { delete p._repos; delete p._analizado; }

const sumH = (arr) => Math.round(arr.reduce((s, p) => s + (Number(p.horas_estimadas) || 0), 0));
const proj = proyectos.filter((p) => p.tipo === "proyecto");
const bo = proyectos.filter((p) => p.tipo === "backoffice");
const medibles = proj.filter((p) => typeof p.avance === "number");

const areaFile = P("informe", "area", "tareas-area.md");
const areaFm = existsSync(areaFile) ? frontmatter(readFileSync(areaFile, "utf8")) : {};
const horasArea = Number(areaFm.horas_estimadas_frentes) || 0;

const site = {
  generado: today,
  sincronizado: state.synced_at || null,
  ingreso: state.ingreso || "2026-04-06",
  sistemas: cfg.sistemas,
  kpis: {
    proyectos: proj.length,
    backoffice: bo.length,
    avance_promedio: medibles.length ? Math.round(medibles.reduce((s, p) => s + p.avance, 0) / medibles.length) : null,
    activos: proj.filter((p) => p.estado_actividad === "activo").length,
    horas_proyectos: sumH(proj),
    horas_backoffice: sumH(bo),
    horas_area: horasArea,
    horas_total: sumH(proyectos) + horasArea,
  },
  documentos: {
    resumen: existsSync(P("informe", "PORTAFOLIO_COLHER.md")) ? "informe/PORTAFOLIO_COLHER.md" : null,
    area: existsSync(areaFile) ? "informe/area/tareas-area.md" : null,
  },
  proyectos,
};

writeFileSync(P("data", "site.json"), JSON.stringify(site, null, 2) + "\n");
writeFileSync(P("data", "state.json"), JSON.stringify(state, null, 2) + "\n");
writeFileSync(P("data", "pending.json"), JSON.stringify(pending, null, 2) + "\n");
console.log(`site.json: ${proj.length} proyectos + ${bo.length} back office · ${site.kpis.horas_total} h estimadas · pendientes: ${Object.keys(pending.repos).join(", ") || "ninguno"}`);
