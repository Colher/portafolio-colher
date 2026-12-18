#!/usr/bin/env node
// Lee el frontmatter de informe/proyectos/*.md + hechos de data/repos/*.json
// y genera data/site.json, que es lo único que lee el sitio para pintar tarjetas y la línea de tiempo.
// También marca como "analizado" cada repo cuya ficha cubre su último commit, y lo saca de data/pending.json.
//
// Uso: node scripts/build.mjs

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => join(ROOT, ...a);
const readJson = (p, d) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : d);

export function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([\w_]+):\s*(.*)$/);
    if (!kv) continue;
    out[kv[1]] = parseValue(kv[2].replace(/\s+#.*$/, "").trim());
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

const projDir = P("informe", "proyectos");
const files = existsSync(projDir) ? readdirSync(projDir).filter((f) => f.endsWith(".md")) : [];
const state = readJson(P("data", "state.json"), { repos: {} });
const pending = readJson(P("data", "pending.json"), { repos: {} });
const today = new Date().toISOString().slice(0, 10);

const proyectos = files.map((f) => {
  const fm = frontmatter(readFileSync(join(projDir, f), "utf8"));
  const facts = readJson(P("data", "repos", `${fm.repo || f.replace(/\.md$/, "")}.json`), null);
  const repo = fm.repo || f.replace(/\.md$/, "");
  const real = (facts?.commits || []).filter((c) => c.kind !== "template");

  // ¿La ficha cubre el último commit? -> marcar como analizado
  // Cubierto si el SHA analizado existe y no hay commits de un día posterior
  // (el análisis lee el repo entero, así que los commits del mismo día ya están incluidos).
  const latest = real[0]?.sha?.slice(0, 7);
  const ref = real.find((c) => c.sha.startsWith(String(fm.analizado_hasta_sha || "").slice(0, 7)) && fm.analizado_hasta_sha);
  const covered = !!latest && !!ref && !real.some((c) => c.date > ref.date);
  if (covered && state.repos[repo]) {
    state.repos[repo].analyzed_sha = latest;
    state.repos[repo].analyzed_at = fm.analizado_el || today;
    delete pending.repos[repo];
  }

  // Solo datos para gerencia: nada técnico (sin mensajes de commit, SHAs, enlaces a repos ni informes técnicos)
  const { analizado_hasta_sha, ...pub } = fm;
  return {
    ...pub,
    repo,
    md: `informe/proyectos/${f}`,
    version: facts?.tags?.[0]?.name || null,
    estado_actividad: facts?.estado_actividad || null,
    dias_sin_cambios: facts?.fechas?.dias_sin_cambios_significativos ?? null,
    commits_por_mes: facts?.commits_por_mes || {},
    cambios_menores_tras_fin: (facts?.cambios_menores_tras_fin || []).map((c) => c.date),
    pendiente_de_analisis: !covered,
  };
});

const order = { "Producto": 1, "Integración": 2, "Plataforma": 3, "Datos y BI": 4, "Automatización": 5, "App móvil": 6, "Sitio web": 7, "Back office": 8 };
proyectos.sort((a, b) => (order[a.categoria] || 9) - (order[b.categoria] || 9) || (b.commits_significativos || 0) - (a.commits_significativos || 0));

const medibles = proyectos.filter((p) => typeof p.avance === "number");
const site = {
  generado: today,
  sincronizado: state.synced_at || null,
  ingreso: state.ingreso || "2026-04-06",
  kpis: {
    proyectos: proyectos.length,
    medibles: medibles.length,
    avance_promedio: medibles.length ? Math.round(medibles.reduce((s, p) => s + p.avance, 0) / medibles.length) : null,
    endpoints: proyectos.reduce((s, p) => s + (Number(p.endpoints) || 0), 0),
    pantallas: proyectos.reduce((s, p) => s + (Number(p.pantallas) || 0), 0),
    commits_desde_ingreso: proyectos.reduce((s, p) => s + (p.commits_significativos || 0) + (p.commits_menores || 0), 0),
    activos: proyectos.filter((p) => p.estado_actividad === "activo").length,
  },
  documentos: {
    resumen: existsSync(P("informe", "PORTAFOLIO_COLHER.md")) ? "informe/PORTAFOLIO_COLHER.md" : null,
    area: existsSync(P("informe", "area", "tareas-area.md")) ? "informe/area/tareas-area.md" : null,
  },
  proyectos,
};

writeFileSync(P("data", "site.json"), JSON.stringify(site, null, 2) + "\n");
writeFileSync(P("data", "state.json"), JSON.stringify(state, null, 2) + "\n");
writeFileSync(P("data", "pending.json"), JSON.stringify(pending, null, 2) + "\n");
console.log(`site.json: ${proyectos.length} proyectos · pendientes de análisis: ${Object.keys(pending.repos).join(", ") || "ninguno"}`);
