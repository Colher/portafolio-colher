#!/usr/bin/env node
// Sincroniza los repos de la org Colher y extrae SOLO los commits nuevos.
// Uso:  node scripts/sync.mjs            (clona/actualiza y procesa)
//       node scripts/sync.mjs --offline  (no hace fetch, usa la caché)
//
// Hechos deterministas -> data/repos/<Repo>.json
// Punto de control     -> data/state.json (último SHA analizado por repo)
// Pendientes de leer   -> data/pending.json (commits nuevos que la IA debe interpretar)
//
// Reglas:
//  - Commits de la plantilla TemplateNetCore8 (mismo SHA) se marcan "template" y no cuentan.
//  - Commits antes del 2026-04-06 (ingreso) se marcan "pre_ingreso".
//  - Commits menores (docs/chore/ci/bump/merge o <= 20 líneas) se marcan "minor":
//    se anotan como cambios pero NO mueven la fecha de fin.
//  - Un repo sin cambios significativos en STABLE_DAYS días queda "estable" con fin = último cambio significativo.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = join(ROOT, ".cache", "repos");
const DATA = join(ROOT, "data");
const ORG = "Colher";
const INGRESO = "2026-04-06";
const RELACION_INICIO = "2025-09-01"; // antes de esto todo es plantilla heredada (otras empresas)
const TEMPLATE_REPO = "TemplateNetCore8";
const STABLE_DAYS = 45;
const MINOR_LINES = 20;
const OFFLINE = process.argv.includes("--offline");
const SELF = /mqe10|mauricioquispe/i; // autor = Mauricio

const sh = (cmd, args, cwd) =>
  execFileSync(cmd, args, { cwd, encoding: "utf8", maxBuffer: 256 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
const readJson = (p, d) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : d);
const writeJson = (p, v) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, JSON.stringify(v, null, 2) + "\n"); };
const today = new Date().toISOString().slice(0, 10);
const daysBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);

mkdirSync(CACHE, { recursive: true });

// 1. Lista de repos de la org (o lo que haya en caché si estamos offline)
let repos;
if (OFFLINE) {
  repos = readJson(join(DATA, "state.json"), { repos: {} });
  repos = Object.keys(repos.repos).map((name) => ({ name }));
} else {
  repos = JSON.parse(sh("gh", ["repo", "list", ORG, "--limit", "300", "--json",
    "name,description,createdAt,pushedAt,primaryLanguage,isArchived,defaultBranchRef,url"]));
}

// 2. Clonar o actualizar
for (const r of repos) {
  const dir = join(CACHE, r.name);
  if (OFFLINE) continue;
  if (!existsSync(dir)) sh("gh", ["repo", "clone", `${ORG}/${r.name}`, dir, "--", "--quiet"]);
  else sh("git", ["fetch", "--all", "--tags", "--prune", "--quiet"], dir);
}

// 3. SHAs de la plantilla
const templateShas = new Set();
const tdir = join(CACHE, TEMPLATE_REPO);
if (existsSync(tdir)) {
  // Todo commit de TemplateNetCore8 es plantilla cuando aparece en otro repo
  sh("git", ["rev-list", "--all"], tdir).split("\n").filter(Boolean).forEach((s) => templateShas.add(s));
}

const MINOR_RE = /^(docs|chore|ci|style|build|test|refactor\(docs\))(\(.+?\))?!?:|^merge |^merge branch|^merge pull request|bump|^v?\d+\.\d+\.\d+$|readme|changelog|\.gitignore|typo/i;

function parseLog(dir, range) {
  const SEP = "\u001e", FS = "\u001f";
  const args = ["log", "--no-renames", `--format=${SEP}%H${FS}%P${FS}%an${FS}%ae${FS}%aI${FS}%s`, "--numstat"];
  if (range) args.push(range); else args.push("--all");
  const out = sh("git", args, dir);
  const commits = [];
  for (const chunk of out.split(SEP).slice(1)) {
    const [head, ...rest] = chunk.split("\n");
    const [sha, parents, an, ae, date, subject] = head.split(FS);
    let ins = 0, del = 0; const files = [];
    for (const line of rest) {
      const m = line.match(/^(\d+|-)\t(\d+|-)\t(.+)$/);
      if (!m) continue;
      ins += m[1] === "-" ? 0 : +m[1]; del += m[2] === "-" ? 0 : +m[2]; files.push(m[3]);
    }
    commits.push({ sha, ts: date, date: date.slice(0, 10), author: an, self: SELF.test(an + ae), subject,
      merge: parents.split(" ").length > 1, ins, del, files: files.length,
      areas: [...new Set(files.map((f) => f.split("/").slice(0, 2).join("/")))].slice(0, 8) });
  }
  return commits;
}

function classify(c, repo) {
  if (repo !== TEMPLATE_REPO && templateShas.has(c.sha)) return "template";
  if (repo === TEMPLATE_REPO && c.date < INGRESO) return "template";
  if (c.date < RELACION_INICIO) return "template";
  if (c.date < INGRESO) return "pre_ingreso";
  if (c.merge || MINOR_RE.test(c.subject) || c.ins + c.del <= MINOR_LINES) return "minor";
  return "significant";
}

const state = readJson(join(DATA, "state.json"), { org: ORG, ingreso: INGRESO, repos: {} });
const pending = readJson(join(DATA, "pending.json"), { generated: today, repos: {} });

for (const r of repos) {
  const dir = join(CACHE, r.name);
  if (!existsSync(dir)) continue;
  const file = join(DATA, "repos", `${r.name}.json`);
  const prev = readJson(file, null);
  const st = state.repos[r.name] || {};

  // Commits nuevos: los que no están en el JSON anterior (cubre todas las ramas, sin re-leer lo ya hecho)
  const known = new Set((prev?.commits || []).map((c) => c.sha));
  const all = parseLog(dir);
  const fresh = all.filter((c) => !known.has(c.sha)).map((c) => ({ ...c, kind: classify(c, r.name) }));
  const commits = [...fresh, ...(prev?.commits || [])].sort((a, b) => ((a.ts || a.date) < (b.ts || b.date) ? 1 : -1));

  const tags = sh("git", ["tag", "--sort=-creatordate", "--format=%(refname:short)|%(creatordate:short)"], dir)
    .split("\n").filter(Boolean).map((l) => { const [name, date] = l.split("|"); return { name, date }; });
  const branches = sh("git", ["branch", "-r", "--format=%(refname:short)"], dir).split("\n").filter((b) => b && !b.endsWith("/HEAD"));
  const head = sh("git", ["rev-parse", "HEAD"], dir).trim();

  const real = commits.filter((c) => c.kind !== "template");
  const sig = commits.filter((c) => c.kind === "significant");
  const post = commits.filter((c) => c.kind === "significant" || c.kind === "minor");
  const asc = (arr) => [...arr].sort((a, b) => ((a.ts || a.date) < (b.ts || b.date) ? -1 : 1));
  const firstReal = asc(real)[0]?.date || null;
  const firstPost = asc(post)[0]?.date || null;
  const lastSig = sig[0]?.date || null;
  const lastAny = real[0]?.date || null;
  const idle = lastSig ? daysBetween(lastSig, today) : null;
  const minorAfterEnd = lastSig ? post.filter((c) => c.kind === "minor" && c.date > lastSig) : [];

  let estado_actividad;
  if (!real.length) estado_actividad = "solo_plantilla";
  else if (!post.length) estado_actividad = "sin_cambios_desde_ingreso";
  else if (idle !== null && idle <= STABLE_DAYS) estado_actividad = "activo";
  else estado_actividad = "estable";

  const byMonth = {};
  for (const c of real) { const m = c.date.slice(0, 7); byMonth[m] = (byMonth[m] || 0) + 1; }

  const meta = repos.find((x) => x.name === r.name) || {};
  const out = {
    name: r.name,
    url: meta.url || prev?.url || `https://github.com/${ORG}/${r.name}`,
    description: meta.description ?? prev?.description ?? "",
    language: meta.primaryLanguage?.name ?? prev?.language ?? null,
    created_at: (meta.createdAt || prev?.created_at || "").slice(0, 10),
    default_branch: meta.defaultBranchRef?.name ?? prev?.default_branch ?? null,
    branches, tags,
    fechas: {
      creacion_repo: (meta.createdAt || prev?.created_at || "").slice(0, 10),
      inicio_trabajo_real: firstReal,          // primer commit que no es de la plantilla
      inicio_desde_ingreso: firstPost,          // primer commit desde el 6-abr-2026
      ultimo_cambio_significativo: lastSig,    // = fecha de fin si está estable
      ultimo_commit: lastAny,
      dias_sin_cambios_significativos: idle,
    },
    estado_actividad,
    conteos: {
      total: commits.length,
      template: commits.length - real.length,
      pre_ingreso: commits.filter((c) => c.kind === "pre_ingreso").length,
      significativos: sig.length,
      menores: commits.filter((c) => c.kind === "minor").length,
      propios: real.filter((c) => c.self).length,
      otros_autores: [...new Set(real.filter((c) => !c.self).map((c) => c.author))],
    },
    cambios_menores_tras_fin: minorAfterEnd.map((c) => ({ date: c.date, sha: c.sha.slice(0, 7), subject: c.subject })),
    commits_por_mes: byMonth,
    commits,
  };
  writeJson(file, out);

  if (fresh.some((c) => c.kind !== "template")) {
    pending.repos[r.name] = {
      desde_sha: st.last_sha || null,
      nuevos: fresh.filter((c) => c.kind !== "template").map((c) => ({ sha: c.sha.slice(0, 7), date: c.date, kind: c.kind, subject: c.subject })),
    };
  }
  state.repos[r.name] = { last_sha: head, last_commit_date: lastAny, synced_at: today, analyzed_sha: st.analyzed_sha || null, analyzed_at: st.analyzed_at || null };
  console.log(`${r.name.padEnd(26)} nuevos=${String(fresh.length).padStart(4)} estado=${estado_actividad}`);
}

state.synced_at = today;
pending.generated = today;
writeJson(join(DATA, "state.json"), state);
writeJson(join(DATA, "pending.json"), pending);
console.log(`\nPendientes de interpretar: ${Object.keys(pending.repos).length} repos -> data/pending.json`);
