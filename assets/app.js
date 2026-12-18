// Portafolio de sistemas Colher. Lee data/site.json (generado por scripts/build.mjs)
// y los .md de informe/ directamente. No hay build: editar los MD y correr build.mjs basta.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const fdate = (d) => { if (!d) return "—"; const [y, m, dd] = String(d).split("-"); return `${+dd} ${MESES[+m - 1]} ${y}`; };
  const fmonth = (d) => { const [y, m] = String(d).split("-"); return `${MESES[+m - 1]} ${y.slice(2)}`; };

  // ---------- tema y menú ----------
  const root = document.documentElement;
  const saved = localStorage.getItem("colher-theme");
  if (saved) root.dataset.theme = saved;
  $("#theme-toggle").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; localStorage.setItem("colher-theme", root.dataset.theme); };
  $("#burger").onclick = (e) => { const open = $("#nav-links").classList.toggle("is-open"); e.currentTarget.setAttribute("aria-expanded", open); };
  $("#nav-links").onclick = (e) => { if (e.target.tagName === "A") $("#nav-links").classList.remove("is-open"); };

  // ---------- markdown ----------
  const stripFm = (t) => t.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
  const md = (t) => DOMPurify.sanitize(marked.parse(stripFm(t), { gfm: true }));
  const cache = {};
  const fetchText = (url) => (cache[url] ??= fetch(url, { cache: "no-cache" }).then((r) => (r.ok ? r.text() : Promise.reject(r.status))));

  const estadoClass = (e = "") => {
    const s = e.toLowerCase();
    if (s.includes("desarrollo")) return "b-dev";
    if (s.includes("producción")) return "b-prod";
    if (s.includes("estable") || s.includes("finalizado")) return "b-done";
    if (s.includes("pausado")) return "b-pause";
    if (s.includes("prototipo")) return "b-proto";
    return "b-legacy";
  };

  let DATA, cat = "", estado = "", q = "";

  fetch("data/site.json", { cache: "no-cache" }).then((r) => r.json()).then((d) => { DATA = d; init(); })
    .catch(() => { $("#grid").innerHTML = '<div class="empty">No se pudo cargar data/site.json. Abre el sitio con un servidor (p. ej. <code>python -m http.server</code>).</div>'; });

  function init() {
    const k = DATA.kpis;
    $("#meta").textContent = `Actualizado el ${fdate(DATA.generado)} · repos sincronizados el ${fdate(DATA.sincronizado)}`;
    $("#footer-date").textContent = `Datos al ${fdate(DATA.generado)}`;
    const kpis = [
      [k.proyectos, "sistemas en el portafolio"],
      [k.avance_promedio != null ? k.avance_promedio + "%" : "—", "avance promedio (medibles)"],
      [k.activos, "con trabajo en los últimos 45 días"],
      [k.endpoints, "funciones automatizadas"],
      [k.pantallas || "—", "pantallas / módulos"],
      [k.commits_desde_ingreso, "cambios desde el ingreso"],
    ];
    $("#kpis").innerHTML = kpis.map(([n, l]) => `<div class="kpi"><div class="kpi__n">${esc(n)}</div><div class="kpi__l">${esc(l)}</div></div>`).join("");

    $("#legend").innerHTML = [
      ["Fecha de inicio", "Primer trabajo real en el proyecto. No es la fecha de creación del repositorio, que suele venir de una plantilla."],
      ["Fecha de fin", "Último cambio significativo de un proyecto estable (sin cambios importantes en 45 días)."],
      ["Cambios menores", "Ajustes pequeños después del cierre (textos, versión, configuración). Se anotan pero no reabren el proyecto."],
      ["% de avance", "Cuánto de lo previsto está construido y en uso. El trabajo de back office (estándares, despliegues, soporte) no se mide en %."],
    ].map(([t, d]) => `<div class="legend__item"><strong>${t}</strong>${d}</div>`).join("");

    renderResumen(); renderFilters(); renderGrid(); renderGantt(); renderArea();
    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash.startsWith("p/")) openProject(hash.slice(2));
  }

  // ---------- resumen ----------
  function renderResumen() {
    if (!DATA.documentos.resumen) { $("#resumen-doc").innerHTML = '<p class="muted">Resumen pendiente.</p>'; return; }
    fetchText(DATA.documentos.resumen).then((t) => { $("#resumen-doc").innerHTML = md(t); });
    $("#resumen-toggle").onclick = (e) => {
      const c = $("#resumen-doc").classList.toggle("doc--collapsed");
      e.currentTarget.textContent = c ? "Leer resumen completo ↓" : "Contraer ↑";
    };
  }

  // ---------- filtros ----------
  function renderFilters() {
    const cats = {}; DATA.proyectos.forEach((p) => (cats[p.categoria] = (cats[p.categoria] || 0) + 1));
    const chips = [["", "Todos", DATA.proyectos.length], ...Object.entries(cats).map(([c, n]) => [c, c, n])];
    $("#chips").innerHTML = chips.map(([v, l, n]) => `<button class="chip${v === cat ? " is-active" : ""}" data-v="${esc(v)}">${esc(l)}<span>${n}</span></button>`).join("");
    $("#chips").onclick = (e) => { const b = e.target.closest(".chip"); if (!b) return; cat = b.dataset.v; renderFilters(); renderGrid(); };
    const sel = $("#estado-filter");
    if (sel.options.length === 1) {
      [...new Set(DATA.proyectos.map((p) => p.estado).filter(Boolean))].sort().forEach((e) => sel.add(new Option(e, e)));
      sel.onchange = () => { estado = sel.value; renderGrid(); };
      $("#search").oninput = (e) => { q = e.target.value.toLowerCase().trim(); renderGrid(); };
    }
  }

  // ---------- tarjetas ----------
  function renderGrid() {
    const list = DATA.proyectos.filter((p) =>
      (!cat || p.categoria === cat) && (!estado || p.estado === estado) &&
      (!q || [p.nombre, p.una_frase, p.categoria, ...(p.integra_con || [])].join(" ").toLowerCase().includes(q)));
    if (!list.length) { $("#grid").innerHTML = '<div class="empty">Ningún sistema coincide con el filtro.</div>'; return; }
    $("#grid").innerHTML = list.map(card).join("");
    $("#grid").onclick = (e) => { const c = e.target.closest(".card"); if (c) openProject(c.dataset.repo); };
  }

  function card(p) {
    const bo = typeof p.avance !== "number";
    const fin = p.fecha_fin ? fdate(p.fecha_fin) : "en curso";
    const stats = [
      p.endpoints ? `${p.endpoints} funciones` : null,
      p.pantallas ? `${p.pantallas} pantallas` : null,
      p.version ? `versión ${p.version}` : null,
      p.cambios_menores_tras_fin?.length ? `${p.cambios_menores_tras_fin.length} cambios menores tras cierre` : null,
    ].filter(Boolean);
    return `<button class="card" data-repo="${esc(p.repo)}">
      ${p.pendiente_de_analisis ? '<span class="flag" title="Hay avances recientes que todavía no se reflejan en esta ficha">actualización pendiente</span>' : ""}
      <div class="card__top">
        <div><div class="card__cat">${esc(p.categoria)} · ${esc(p.criticidad || "")}</div><h3>${esc(p.nombre)}</h3></div>
        <span class="badge ${estadoClass(p.estado)}">${esc(p.estado)}</span>
      </div>
      <p class="card__phrase">${esc(p.una_frase)}</p>
      <div>
        <div class="progress__row"><span>${bo ? "Back office · no medible en %" : "Avance"}</span>${bo ? "" : `<strong>${p.avance}%</strong>`}</div>
        <div class="bar${bo ? " bar--bo" : ""}"><i style="width:${bo ? 100 : p.avance}%"></i></div>
      </div>
      <div class="card__dates"><span>inicio ${fdate(p.fecha_inicio)}</span><span>fin ${fin}</span></div>
      ${stats.length ? `<div class="card__stats">${stats.map((s) => `<span class="pill">${esc(s)}</span>`).join("")}</div>` : ""}
    </button>`;
  }

  // ---------- línea de tiempo ----------
  function renderGantt() {
    const ps = DATA.proyectos.filter((p) => p.fecha_inicio);
    if (!ps.length) return;
    const start = new Date("2025-09-01"), end = new Date(DATA.generado); end.setDate(end.getDate() + 15);
    const span = end - start;
    const x = (d) => Math.max(0, Math.min(100, ((new Date(d) - start) / span) * 100));
    const months = []; for (let d = new Date(start); d <= end; d.setMonth(d.getMonth() + 1)) months.push(d.toISOString().slice(0, 7));
    const rows = [...ps].sort((a, b) => (a.fecha_inicio < b.fecha_inicio ? -1 : 1)).map((p) => {
      const s = p.fecha_inicio < "2025-09-01" ? "2025-09-01" : p.fecha_inicio;
      const f = p.fecha_fin || DATA.generado;
      const ing = DATA.ingreso;
      let segs = "";
      if (s < ing) segs += `<span class="gantt__seg seg-pre" style="left:${x(s)}%;width:${Math.max(.6, x(f < ing ? f : ing) - x(s))}%"></span>`;
      if (f >= ing) {
        const s2 = s < ing ? ing : s;
        segs += `<span class="gantt__seg ${p.fecha_fin ? "seg-post" : "seg-open"}" style="left:${x(s2)}%;width:${Math.max(.6, x(f) - x(s2))}%"></span>`;
      }
      const dots = (p.cambios_menores_tras_fin || []).map((d) => `<span class="gantt__dot" style="left:${x(d)}%" title="Cambio menor · ${esc(fdate(d))}"></span>`).join("");
      return `<div class="gantt__row" data-repo="${esc(p.repo)}" title="${esc(p.nombre)}: ${fdate(p.fecha_inicio)} → ${p.fecha_fin ? fdate(p.fecha_fin) : "en curso"}">
        <div class="gantt__name">${esc(p.nombre)}<small>${esc(p.estado)}${typeof p.avance === "number" ? " · " + p.avance + "%" : ""}</small></div>
        <div class="gantt__track">${segs}${dots}</div></div>`;
    }).join("");
    $("#gantt").innerHTML = `<div class="gantt__inner">
      <div class="gantt__axis" style="grid-template-columns:repeat(${months.length},1fr)">${months.map((m) => `<span>${fmonth(m)}</span>`).join("")}</div>
      <div style="position:relative">
        <div style="position:absolute;left:220px;right:0;top:0;bottom:0">
          <div class="gantt__line" style="left:${x(DATA.ingreso)}%"><span>ingreso ${fdate(DATA.ingreso)}</span></div>
          <div class="gantt__line gantt__line--today" style="left:${x(DATA.generado)}%"><span>hoy</span></div>
        </div>
        ${rows}
      </div></div>`;
    $("#gantt").onclick = (e) => { const r = e.target.closest(".gantt__row"); if (r) openProject(r.dataset.repo); };
  }

  // ---------- tareas del área ----------
  function renderArea() {
    if (!DATA.documentos.area) { $("#area-grid").innerHTML = '<p class="muted">Pendiente.</p>'; return; }
    fetchText(DATA.documentos.area).then((t) => {
      const body = stripFm(t);
      const parts = body.split(/^## /m);
      const intro = parts.shift().replace(/^# .*$/m, "").trim();
      $("#area-grid").innerHTML =
        (intro ? `<div class="area__intro doc">${DOMPurify.sanitize(marked.parse(intro))}</div>` : "") +
        parts.map((p) => {
          const [title, ...rest] = p.split("\n");
          const html = DOMPurify.sanitize(marked.parse(rest.join("\n").replace(/^### /gm, "#### ")));
          return `<article class="area__card"><h3>${esc(title.trim())}</h3><div class="doc">${html}</div></article>`;
        }).join("");
    });
  }

  // ---------- detalle ----------
  const drawer = $("#drawer");
  $("#drawer-close").onclick = () => drawer.close();
  drawer.addEventListener("click", (e) => { if (e.target === drawer) drawer.close(); });
  drawer.addEventListener("close", () => history.replaceState(null, "", location.pathname + "#proyectos"));

  function openProject(repo) {
    const p = DATA.proyectos.find((x) => x.repo === repo);
    if (!p) return;
    history.replaceState(null, "", "#p/" + encodeURIComponent(repo));
    $("#drawer-kicker").textContent = `${p.categoria} · criticidad ${(p.criticidad || "—").toLowerCase()}`;
    $("#drawer-title").textContent = p.nombre;
    const months = Object.keys(p.commits_por_mes).sort();
    const max = Math.max(1, ...Object.values(p.commits_por_mes));
    const facts = [
      ["Estado", `<span class="badge ${estadoClass(p.estado)}">${esc(p.estado)}</span>`],
      ["Avance", typeof p.avance === "number" ? `${p.avance}%` : "No medible"],
      ["Criticidad", esc(p.criticidad || "—")],
      ["Inicio", fdate(p.fecha_inicio)],
      ["Desde el ingreso", fdate(p.fecha_inicio_ingreso)],
      ["Fin", p.fecha_fin ? fdate(p.fecha_fin) : "En curso"],
      ["Último cambio", fdate(p.ultimo_commit)],
      ["Cambios registrados", `${p.commits_significativos ?? 0} importantes · ${p.commits_menores ?? 0} menores`],
      ...(p.endpoints ? [["Funciones", p.endpoints]] : []),
      ...(p.pantallas ? [["Pantallas", p.pantallas]] : []),
      ...(p.version ? [["Versión", esc(p.version)]] : []),
      ...(p.integra_con?.length ? [["Se conecta con", esc(p.integra_con.join(", "))]] : []),
    ];
    $("#drawer-facts").innerHTML = facts.map(([l, v]) => `<div class="fact"><div class="fact__l">${l}</div><div class="fact__v">${v}</div></div>`).join("") +
      (months.length ? `<div class="spark" title="Cambios por mes">${months.map((m) => `<i style="height:${(p.commits_por_mes[m] / max) * 100}%" title="${fmonth(m)}: ${p.commits_por_mes[m]}"></i>`).join("")}</div>` : "");

    const body = $("#drawer-body");
    body.innerHTML = "<p class='muted'>Cargando…</p>";
    fetchText(p.md).then((txt) => { body.innerHTML = md(txt); })
      .catch(() => { body.innerHTML = "<p class='muted'>No se pudo cargar la ficha.</p>"; });
    if (!drawer.open) drawer.showModal();
    drawer.scrollTop = 0;
  }
})();
