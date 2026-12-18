#!/usr/bin/env node
// Calcula, por PROYECTO DE NEGOCIO (config/modulos.json), fechas, cambios y horas registradas
// a partir de los commits de data/repos/*.json. Resultado: data/modulos-stats.json (solo local).
//
// Horas registradas (estimación por sesiones de trabajo):
//  - Por autor, se ordenan todos sus commits (de todos los repos) por hora.
//  - Commits del mismo autor separados por <= MAX_GAP_H forman una sesión; cada sesión suma sus intervalos
//    más FIRST_H horas (trabajo previo al primer commit).
//  - Las horas de la sesión se reparten entre sus commits según el tamaño del cambio, y las de cada commit
//    entre los proyectos según cuántos archivos tocó de cada uno.
//  - Los merges no suman horas.
// Las fichas aplican luego criterio (análisis, pruebas, reuniones, soporte) sobre esta base.
//
// Uso: node scripts/modulos.mjs

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => join(ROOT, ...a);
const INGRESO = "2026-04-06";
const STABLE_DAYS = 45;
const MAX_GAP_H = 4;
const FIRST_H = 2.5;
const today = new Date().toISOString().slice(0, 10);
const days = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);
const r1 = (n) => Math.round(n * 10) / 10;

const cfg = JSON.parse(readFileSync(P("config", "modulos.json"), "utf8"));
const repos = {};
for (const f of readdirSync(P("data", "repos"))) {
  const j = JSON.parse(readFileSync(P("data", "repos", f), "utf8"));
  repos[j.name] = j;
}

// Matchers por repo
const matchers = {}; // repo -> [{slug, test(path)}]
for (const m of cfg.modulos) {
  for (const { repo, paths } of m.match || []) {
    const tests = paths.map((p) =>
      p === "*" ? () => true : p.startsWith("re:") ? ((re) => (x) => re.test(x))(new RegExp(p.slice(3))) : (x) => x.startsWith(p));
    (matchers[repo] ||= []).push({ slug: m.slug, fallback: !!m.fallback, test: (x) => tests.some((t) => t(x)) });
  }
}

// Todos los commits reales con su reparto por módulo
const events = [];
for (const [name, j] of Object.entries(repos)) {
  for (const c of j.commits) {
    if (c.kind === "template") continue;
    const share = {};
    const paths = c.paths || [];
    for (const path of paths) {
      // Módulos "fallback" (base común) solo reciben el archivo si ningún módulo específico lo reclama
      const ms = matchers[name] || [];
      let hit = ms.filter((mm) => !mm.fallback && mm.test(path)).map((mm) => mm.slug);
      if (!hit.length) hit = ms.filter((mm) => mm.fallback && mm.test(path)).map((mm) => mm.slug);
      const slugs = hit.length ? hit : [`_sin_asignar:${name}`];
      for (const s of slugs) share[s] = (share[s] || 0) + 1 / slugs.length;
    }
    if (!paths.length) share[`_sin_asignar:${name}`] = 1;
    const total = Object.values(share).reduce((a, b) => a + b, 0) || 1;
    for (const k in share) share[k] /= total;
    events.push({ repo: name, ...c, author: c.self ? "self" : c.author.toLowerCase(), share, hours: 0 });
  }
}

// Horas por sesiones, por autor y en todos los repos.
// Los commits se hacen en lote al cerrar el trabajo (commit por módulo), así que las horas de cada SESIÓN
// se reparten entre todos sus commits según el tamaño del cambio (raíz de las líneas), no solo al primero.
const byAuthor = {};
for (const e of events) (byAuthor[e.author] ||= []).push(e);
for (const list of Object.values(byAuthor)) {
  list.sort((a, b) => (a.ts < b.ts ? -1 : 1));
  let prev = null, session = null;
  const sessions = [];
  for (const e of list) {
    if (e.merge) continue;
    const gap = prev ? (new Date(e.ts) - new Date(prev.ts)) / 3600000 : Infinity;
    if (gap <= MAX_GAP_H) { session.hours += gap; session.items.push(e); }
    else { session = { hours: FIRST_H, items: [e] }; sessions.push(session); }
    prev = e;
  }
  for (const s of sessions) {
    const w = s.items.map((e) => Math.sqrt(1 + e.ins + e.del));
    const tw = w.reduce((a, b) => a + b, 0);
    s.items.forEach((e, i) => (e.hours = (s.hours * w[i]) / tw));
  }
}

const empty = () => ({ commits: [], horas: 0, horas_desde_ingreso: 0, horas_propias: 0 });
const acc = {};
for (const e of events) {
  for (const [slug, w] of Object.entries(e.share)) {
    const a = (acc[slug] ||= empty());
    a.commits.push({ ...e, w });
    a.horas += e.hours * w;
    if (e.date >= INGRESO) a.horas_desde_ingreso += e.hours * w;
    if (e.author === "self") a.horas_propias += e.hours * w;
  }
}

function summarize(slug, a) {
  const cs = a.commits.sort((x, y) => (x.ts < y.ts ? 1 : -1));
  const sig = cs.filter((c) => c.kind === "significant");
  const post = cs.filter((c) => c.kind === "significant" || c.kind === "minor");
  const first = cs[cs.length - 1]?.date || null;
  const firstPost = [...post].reverse()[0]?.date || null;
  const lastSig = sig[0]?.date || null;
  const idle = lastSig ? days(lastSig, today) : null;
  let estado_actividad = !cs.length ? "sin_actividad" : !post.length ? "sin_cambios_desde_ingreso" : idle !== null && idle <= STABLE_DAYS ? "activo" : "estable";
  const meses = {};
  for (const c of cs) meses[c.date.slice(0, 7)] = r1((meses[c.date.slice(0, 7)] || 0) + c.hours * c.w);
  return {
    slug,
    fechas: {
      inicio: first,
      inicio_desde_ingreso: firstPost,
      ultimo_cambio_significativo: lastSig,
      ultimo_cambio: cs[0]?.date || null,
      fin: estado_actividad === "estable" ? lastSig : null,
      dias_sin_cambios_significativos: idle,
    },
    estado_actividad,
    cambios: {
      importantes: sig.length,
      menores: cs.filter((c) => c.kind === "minor").length,
      antes_del_ingreso: cs.filter((c) => c.kind === "pre_ingreso").length,
    },
    cambios_menores_tras_fin: lastSig ? post.filter((c) => c.kind === "minor" && c.date > lastSig).map((c) => ({ date: c.date, subject: c.subject })) : [],
    dias_con_actividad: new Set(cs.map((c) => c.date)).size,
    dias_con_actividad_desde_ingreso: new Set(cs.filter((c) => c.date >= INGRESO).map((c) => c.date)).size,
    lineas_cambiadas: Math.round(cs.reduce((s, c) => s + (c.ins + c.del) * c.w, 0)),
    horas_registradas: r1(a.horas),
    horas_registradas_desde_ingreso: r1(a.horas_desde_ingreso),
    horas_registradas_propias: r1(a.horas_propias),
    horas_por_mes: meses,
    repos: [...new Set(cs.map((c) => c.repo))],
    ultimos_cambios: cs.slice(0, 15).map((c) => ({ date: c.date, kind: c.kind, repo: c.repo, subject: c.subject })),
  };
}

const out = { generado: today, ingreso: INGRESO, criterio_horas: { max_gap_h: MAX_GAP_H, first_h: FIRST_H }, modulos: {}, sin_asignar: {} };
for (const m of cfg.modulos) out.modulos[m.slug] = { nombre: m.nombre, sistema: m.sistema, tipo: m.tipo, ...summarize(m.slug, acc[m.slug] || empty()) };
for (const [k, a] of Object.entries(acc)) if (k.startsWith("_sin_asignar:")) out.sin_asignar[k.split(":")[1]] = { commits: a.commits.length, horas: r1(a.horas) };
out.total_horas_registradas = r1(Object.values(acc).reduce((s, a) => s + a.horas, 0));
out.total_horas_desde_ingreso = r1(Object.values(acc).reduce((s, a) => s + a.horas_desde_ingreso, 0));

writeFileSync(P("data", "modulos-stats.json"), JSON.stringify(out, null, 2) + "\n");
console.log(`módulos: ${cfg.modulos.length} · horas registradas: ${out.total_horas_registradas} (desde ingreso ${out.total_horas_desde_ingreso})`);
for (const [slug, m] of Object.entries(out.modulos))
  console.log(`${slug.padEnd(34)} ${String(m.horas_registradas).padStart(7)} h  ${m.fechas.inicio} → ${m.fechas.fin || "en curso"}  ${m.estado_actividad}`);
if (Object.keys(out.sin_asignar).length) console.log("sin asignar:", JSON.stringify(out.sin_asignar));
