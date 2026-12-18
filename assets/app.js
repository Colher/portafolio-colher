// Portafolio de sistemas Colher. Lee data/site.json (generado por scripts/build.mjs)
// y las fichas .md de informe/. Sin build: editar los MD y correr los scripts basta.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const fdate = (d) => { if (!d) return "—"; const [y, m, dd] = String(d).split("-"); return `${+dd} ${MESES[+m - 1]} ${y}`; };
  const fshort = (d) => { if (!d) return "—"; const [y, m, dd] = String(d).split("-"); return `${+dd} ${MESES[+m - 1]} ${y.slice(2)}`; };
  const fmonth = (d) => { const [y, m] = String(d).split("-"); return `${MESES[+m - 1]} ${y.slice(2)}`; };
  const fh = (n) => (n == null ? "—" : Math.round(n).toLocaleString("es-BO"));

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
    if (s.includes("producción") || s.includes("en uso") || s.includes("operativo")) return "b-prod";
    if (s.includes("estable") || s.includes("finalizado")) return "b-done";
    if (s.includes("pausado")) return "b-pause";
    if (s.includes("prototipo")) return "b-proto";
    return "b-legacy";
  };

  let DATA, sistema = "", estado = "", q = "";
  const sysName = (id) => DATA.sistemas.find((s) => s.id === id)?.nombre || id;

  fetch("data/site.json", { cache: "no-cache" }).then((r) => r.json()).then((d) => { DATA = d; init(); })
    .catch(() => { $("#table").innerHTML = '<div class="empty">No se pudo cargar data/site.json. Abre el sitio con un servidor (p. ej. <code>python -m http.server</code>).</div>'; });

  function init() {
    const k = DATA.kpis;
    $("#meta").textContent = `Datos actualizados al ${fdate(DATA.generado)}`;
    $("#footer-date").textContent = `Datos al ${fdate(DATA.generado)}`;
    const kpis = [
      [fdate(DATA.ingreso), "ingreso del Encargado de Sistemas & BI"],
      [k.proyectos, "proyectos de negocio"],
      [k.avance_promedio != null ? k.avance_promedio + "%" : "—", "avance promedio de los proyectos"],
      [k.activos, "proyectos con trabajo en los últimos 45 días"],
      [fh(k.horas_total) + " h", "horas estimadas en total"],
      [k.backoffice, "frentes de back office"],
    ];
    $("#kpis").innerHTML = kpis.map(([n, l]) => `<div class="kpi"><div class="kpi__n">${esc(n)}</div><div class="kpi__l">${esc(l)}</div></div>`).join("");

    $("#legend").innerHTML = [
      ["Fecha de inicio", "Cuándo empezó realmente el trabajo en el proyecto."],
      ["Fecha de fin", "Último cambio importante de un proyecto que lleva más de 45 días estable. Si sigue cambiando, figura \"en curso\"."],
      ["Ajustes menores", "Correcciones pequeñas después del cierre. Se registran, pero no reabren el proyecto."],
      ["% de avance", "Cuánto de lo previsto está construido y en uso. El back office no se mide en %."],
    ].map(([t, d]) => `<div class="legend__item"><strong>${t}</strong>${d}</div>`).join("");

    renderResumen(); renderEffort(); renderFilters(); renderTable(); renderGantt(); renderArea();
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

  // ---------- esfuerzo ----------
  function renderEffort() {
    const k = DATA.kpis;
    const ps = DATA.proyectos.filter((p) => p.horas_estimadas > 0);
    const max = Math.max(1, ...ps.map((p) => p.horas_estimadas));
    const groups = [...DATA.sistemas.map((s) => [s.nombre, ps.filter((p) => p.tipo === "proyecto" && p.sistema === s.id)]), ["Back office", ps.filter((p) => p.tipo === "backoffice")]]
      .filter(([, l]) => l.length);
    $("#effort").innerHTML = `
      <div class="effort__total">
        <div><div class="effort__big">${fh(k.horas_total)} h</div><div class="muted">horas estimadas en total</div></div>
        <div class="effort__split">
          <div><span>Proyectos</span><b>${fh(k.horas_proyectos)} h</b></div>
          <div><span>Back office de sistemas</span><b>${fh(k.horas_backoffice)} h</b></div>
          ${k.horas_area ? `<div><span>Otras tareas del área</span><b>${fh(k.horas_area)} h</b></div>` : ""}
        </div>
        <p class="effort__note">Desde sep 2025. Incluye el trabajo previo al ingreso (${fdate(DATA.ingreso)}) en los proyectos que ya existían. El detalle de cada cálculo está en la ficha del proyecto.</p>
      </div>
      <div class="effort__bars">${groups.map(([g, l]) => `<div class="hbar__group">${esc(g)}</div>` +
        l.sort((a, b) => b.horas_estimadas - a.horas_estimadas).map((p) =>
          `<div class="hbar" data-slug="${esc(p.slug)}"><span>${esc(p.nombre)}</span><i class="${p.tipo === "backoffice" ? "bo" : ""}" style="width:${(p.horas_estimadas / max) * 100}%"></i><b>${fh(p.horas_estimadas)} h</b></div>`).join("")).join("")}
      </div>`;
    $("#effort").onclick = (e) => { const r = e.target.closest(".hbar"); if (r) openProject(r.dataset.slug); };
  }

  // ---------- filtros ----------
  function renderFilters() {
    const count = (id) => DATA.proyectos.filter((p) => (id === "_bo" ? p.tipo === "backoffice" : p.tipo === "proyecto" && p.sistema === id)).length;
    const chips = [["", "Todos", DATA.proyectos.length], ...DATA.sistemas.map((s) => [s.id, s.nombre, count(s.id)]).filter((c) => c[2]), ["_bo", "Back office", count("_bo")]];
    $("#chips").innerHTML = chips.map(([v, l, n]) => `<button class="chip${v === sistema ? " is-active" : ""}" data-v="${esc(v)}">${esc(l)}<span>${n}</span></button>`).join("");
    $("#chips").onclick = (e) => { const b = e.target.closest(".chip"); if (!b) return; sistema = b.dataset.v; renderFilters(); renderTable(); };
    const sel = $("#estado-filter");
    if (sel.options.length === 1) {
      [...new Set(DATA.proyectos.map((p) => p.estado).filter(Boolean))].sort().forEach((e) => sel.add(new Option(e, e)));
      sel.onchange = () => { estado = sel.value; renderTable(); };
      $("#search").oninput = (e) => { q = e.target.value.toLowerCase().trim(); renderTable(); };
    }
  }

  // ---------- tabla ----------
  function renderTable() {
    const recent = new Date(DATA.generado); recent.setDate(recent.getDate() - 75);
    const isNew = (p) => p.fecha_inicio && new Date(p.fecha_inicio) >= recent;
    const ok = (p) => (!estado || p.estado === estado) &&
      (!q || [p.nombre, p.una_frase, sysName(p.sistema), ...(p.areas || []), p.usuarios].join(" ").toLowerCase().includes(q));
    const groups = [
      ...DATA.sistemas.map((s) => ({ id: s.id, title: s.nombre, desc: s.descripcion, list: DATA.proyectos.filter((p) => p.tipo === "proyecto" && p.sistema === s.id) })),
      { id: "_bo", title: "Back office", desc: "Trabajo que no se ve pero se hace: sostiene a los demás sistemas. No se mide en % de avance.", list: DATA.proyectos.filter((p) => p.tipo === "backoffice") },
    ].filter((g) => (!sistema || sistema === g.id)).map((g) => ({ ...g, list: g.list.filter(ok) })).filter((g) => g.list.length);

    if (!groups.length) { $("#table").innerHTML = '<div class="empty">Ningún proyecto coincide con el filtro.</div>'; return; }
    $("#table").innerHTML = groups.map((g) => {
      const bo = g.id === "_bo";
      const horas = g.list.reduce((s, p) => s + (p.horas_estimadas || 0), 0);
      return `<div class="ptable__wrap"><table class="ptable">
        <caption><strong>${esc(g.title)}</strong><span>${esc(g.desc || "")} · ${g.list.length} ${bo ? "frentes" : "proyectos"} · ${fh(horas)} h estimadas</span></caption>
        <thead><tr><th>${bo ? "Frente" : "Proyecto"}</th><th>Estado</th>${bo ? "" : "<th>Avance</th>"}<th class="hide-sm">Inicio</th><th class="hide-sm">Fin</th><th>Horas</th><th class="hide-sm">Quién lo usa</th></tr></thead>
        <tbody>${g.list.map((p) => `<tr data-slug="${esc(p.slug)}">
          <td class="pname">${esc(p.nombre)}${isNew(p) ? '<span class="tag-new">nuevo</span>' : ""}${p.pendiente_de_analisis ? '<span class="tag-pend" title="Hay avances recientes que todavía no se reflejan en la ficha">por actualizar</span>' : ""}<small>${esc(p.una_frase)}</small></td>
          <td><span class="badge ${estadoClass(p.estado)}">${esc(p.estado)}</span></td>
          ${bo ? "" : `<td>${typeof p.avance === "number" ? `<div class="pbar"><div class="bar"><i style="width:${p.avance}%"></i></div><b>${p.avance}%</b></div>` : "—"}</td>`}
          <td class="num hide-sm">${fshort(p.fecha_inicio)}</td>
          <td class="num hide-sm">${p.fecha_fin ? fshort(p.fecha_fin) : "en curso"}</td>
          <td class="num">${fh(p.horas_estimadas)} h</td>
          <td class="areas hide-sm">${esc((p.areas || []).join(", "))}</td>
        </tr>`).join("")}</tbody></table></div>`;
    }).join("");
    $("#table").onclick = (e) => { const r = e.target.closest("tr[data-slug]"); if (r) openProject(r.dataset.slug); };
  }

  // ---------- línea de tiempo ----------
  function renderGantt() {
    const ps = DATA.proyectos.filter((p) => p.fecha_inicio && p.tipo === "proyecto");
    if (!ps.length) return;
    const start = new Date("2025-09-01"), end = new Date(DATA.generado); end.setDate(end.getDate() + 15);
    const span = end - start;
    const x = (d) => Math.max(0, Math.min(100, ((new Date(d) - start) / span) * 100));
    const months = []; for (let d = new Date(start); d <= end; d.setMonth(d.getMonth() + 1)) months.push(d.toISOString().slice(0, 7));
    const ing = DATA.ingreso;
    const rows = [...ps].sort((a, b) => (a.fecha_inicio < b.fecha_inicio ? -1 : 1)).map((p) => {
      const s = p.fecha_inicio < "2025-09-01" ? "2025-09-01" : p.fecha_inicio;
      const f = p.fecha_fin || DATA.generado;
      let segs = "";
      if (s < ing) segs += `<span class="gantt__seg seg-pre" style="left:${x(s)}%;width:${Math.max(.6, x(f < ing ? f : ing) - x(s))}%"></span>`;
      if (f >= ing) {
        const s2 = s < ing ? ing : s;
        segs += `<span class="gantt__seg ${p.fecha_fin ? "seg-post" : "seg-open"}" style="left:${x(s2)}%;width:${Math.max(.6, x(f) - x(s2))}%"></span>`;
      }
      const dots = (p.cambios_menores_tras_fin || []).map((d) => `<span class="gantt__dot" style="left:${x(d)}%" title="Ajuste menor · ${esc(fdate(d))}"></span>`).join("");
      return `<div class="gantt__row" data-slug="${esc(p.slug)}" title="${esc(p.nombre)}: ${fdate(p.fecha_inicio)} → ${p.fecha_fin ? fdate(p.fecha_fin) : "en curso"}">
        <div class="gantt__name">${esc(p.nombre)}<small>${esc(sysName(p.sistema))} · ${esc(p.estado)}${typeof p.avance === "number" ? " · " + p.avance + "%" : ""}</small></div>
        <div class="gantt__track">${segs}${dots}</div></div>`;
    }).join("");
    $("#gantt").innerHTML = `<div class="gantt__inner">
      <div class="gantt__axis" style="grid-template-columns:repeat(${months.length},1fr)">${months.map((m) => `<span>${fmonth(m)}</span>`).join("")}</div>
      <div style="position:relative">
        <div style="position:absolute;left:220px;right:0;top:0;bottom:0">
          <div class="gantt__line" style="left:${x(ing)}%"><span>ingreso ${fdate(ing)}</span></div>
          <div class="gantt__line gantt__line--today" style="left:${x(DATA.generado)}%"><span>hoy</span></div>
        </div>
        ${rows}
      </div></div>`;
    $("#gantt").onclick = (e) => { const r = e.target.closest(".gantt__row"); if (r) openProject(r.dataset.slug); };
  }

  // ---------- tareas del área (lista desplegable) ----------
  function renderArea() {
    if (!DATA.documentos.area) { $("#area-list").innerHTML = '<p class="muted">Pendiente.</p>'; return; }
    fetchText(DATA.documentos.area).then((t) => {
      const parts = stripFm(t).split(/^## /m);
      const intro = parts.shift().replace(/^# .*$/m, "").trim();
      const items = parts.map((p) => {
        const [title, ...rest] = p.split("\n");
        let body = rest.join("\n").trim();
        // Primera cita "> resumen · Frecuencia: … · Horas estimadas: …" = línea de resumen del frente
        let sub = "", meta = "";
        const bq = body.match(/^>\s*(.+)$/m);
        if (bq && body.indexOf(bq[0]) < 5) {
          body = body.replace(bq[0], "").trim();
          const bits = bq[1].split("·").map((s) => s.trim()).filter(Boolean);
          const h = bits.find((b) => /^horas/i.test(b));
          const fq = bits.find((b) => /^frecuencia/i.test(b));
          sub = bits.filter((b) => b !== h && b !== fq).join(" · ");
          meta = [fq, h].filter(Boolean).map(esc).join("<br>");
        }
        const html = DOMPurify.sanitize(marked.parse(body.replace(/^### /gm, "#### ")));
        return `<details><summary><div><strong>${esc(title.trim())}</strong>${sub ? `<small>${DOMPurify.sanitize(marked.parseInline(sub))}</small>` : ""}</div><div class="meta">${meta}</div></summary><div class="doc">${html}</div></details>`;
      });
      $("#area-list").innerHTML = (intro ? `<div class="acc__intro doc">${DOMPurify.sanitize(marked.parse(intro))}</div>` : "") + `<div class="acc">${items.join("")}</div>`;
    });
  }

  // ---------- detalle ----------
  const drawer = $("#drawer");
  $("#drawer-close").onclick = () => drawer.close();
  drawer.addEventListener("click", (e) => { if (e.target === drawer) drawer.close(); });
  drawer.addEventListener("close", () => history.replaceState(null, "", location.pathname + "#proyectos"));

  function openProject(slug) {
    const p = DATA.proyectos.find((x) => x.slug === slug);
    if (!p) return;
    history.replaceState(null, "", "#p/" + encodeURIComponent(slug));
    $("#drawer-kicker").textContent = p.tipo === "backoffice" ? `Back office · ${sysName(p.sistema)}` : sysName(p.sistema);
    $("#drawer-title").textContent = p.nombre;
    const months = Object.keys(p.horas_por_mes || {}).sort();
    const max = Math.max(1, ...Object.values(p.horas_por_mes || {}));
    const facts = [
      ["Estado", `<span class="badge ${estadoClass(p.estado)}">${esc(p.estado)}</span>`],
      ...(p.tipo === "proyecto" ? [["Avance", typeof p.avance === "number" ? `${p.avance}%` : "—"]] : []),
      ["Inicio", fdate(p.fecha_inicio)],
      ["Fin", p.fecha_fin ? fdate(p.fecha_fin) : "En curso"],
      ["Último cambio", fdate(p.ultimo_cambio)],
      ["Horas estimadas", `${fh(p.horas_estimadas)} h`],
      ["Cambios", `${p.cambios_importantes} importantes · ${p.cambios_menores} menores`],
      ...(p.criticidad ? [["Criticidad", esc(p.criticidad)]] : []),
      ...(p.areas?.length ? [["Áreas que lo usan", esc(p.areas.join(", "))]] : []),
    ];
    $("#drawer-facts").innerHTML = facts.map(([l, v]) => `<div class="fact"><div class="fact__l">${l}</div><div class="fact__v">${v}</div></div>`).join("") +
      (months.length ? `<div class="spark" title="Horas por mes">${months.map((m) => `<i style="height:${(p.horas_por_mes[m] / max) * 100}%" title="${fmonth(m)}: ${fh(p.horas_por_mes[m])} h"></i>`).join("")}</div>` : "");
    const body = $("#drawer-body");
    if (!p.md) body.innerHTML = "<p class='muted'>Ficha en preparación.</p>";
    else {
      body.innerHTML = "<p class='muted'>Cargando…</p>";
      fetchText(p.md).then((txt) => { body.innerHTML = md(txt); }).catch(() => { body.innerHTML = "<p class='muted'>No se pudo cargar la ficha.</p>"; });
    }
    if (!drawer.open) drawer.showModal();
    drawer.scrollTop = 0;
  }
})();
