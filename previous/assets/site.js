// Shared helpers for the Model 2 development site: data loading, header, number formats,
// and a small SVG chart (median line, 90% band, truth, observations, status shading).

const M2 = {};

// The site describes one forecast set at a time: a world bundle (one or more worlds made by the same
// generator) and one model's forecasts on every world of it, listed in data/sets.json "forecast_sets".
// Pages about one world (its entities, observations, fitted parameters, forecasts) show one world of the
// bundle at a time: its built set (data/sets/<id>/, the world and its forecast). The forecast set comes
// from ?set= in the address (a forecast set, or one world's set, which picks its forecast set too), else
// the one last chosen in this browser, else the default; the world from ?world= (its seed or id), else the
// one last chosen, else the bundle's first. The picker at the top right changes the forecast set, the
// world picker under the sub-tabs the world.
// data files are always revalidated with the server (an unchanged one comes back "not modified"):
// Pages lets browsers reuse them for 10 minutes, which would pair a new page with old data
// Published beside a newer main site, the pages sit one folder down and their data stays where it was: a page
// says so with <meta name="m2-data" content="../"> and <meta name="m2-main" content="../">
M2.meta = (n) => document.querySelector(`meta[name="${n}"]`)?.content || "";
M2.fetch = (url) => fetch(url.startsWith("data/") ? M2.meta("m2-data") + url : url, { cache: "no-cache" });
M2.sets = () => (M2._sets ||= M2.fetch("data/sets.json").then((r) => (r.ok ? r.json() : { default: null, sets: [] })));
M2.store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } return null; };
// {fs: the forecast set shown (null on data without forecast sets), member: its world shown, set: that world's set id}
M2.choice = () => (M2._choice ||= M2.sets().then((idx) => {
  const fsets = idx.forecast_sets || [], ids = new Set(idx.sets.map((x) => x.id));
  const built = (fs) => fs.members.filter((m) => m.set);
  const holding = (sid) => fsets.filter((fs) => fs.members.some((m) => m.set === sid)).at(-1);
  const pickMember = (fs, want) => {
    const ms = built(fs);
    return ms.find((m) => want && (String(m.seed) === want || m.world_catalog_id === want || m.set === want)) || ms[0];
  };
  const asked = M2.param("set"), world = M2.param("world");
  let fs = null, member = null;
  if (asked && fsets.some((x) => x.id === asked)) fs = fsets.find((x) => x.id === asked);
  else if (asked && ids.has(asked)) { fs = holding(asked); member = fs && pickMember(fs, asked); }
  if (!fs) fs = fsets.find((x) => x.id === M2.store("m2.fset")) || fsets.find((x) => x.id === idx.default_forecast_set) || fsets.at(-1);
  if (!fs) {   // data from before forecast sets: one world's set, as the site used to choose it
    const saved = M2.store("m2.set");
    const sid = asked && ids.has(asked) ? asked : saved && ids.has(saved) ? saved : idx.default;
    return { fs: null, member: null, set: sid };
  }
  member ||= pickMember(fs, world || M2.store("m2.world"));
  if (asked || world) { M2.store("m2.fset", fs.id); if (member) M2.store("m2.world", String(member.seed ?? member.world_catalog_id)); }
  return { fs, member, set: member?.set || idx.default };
}));
M2.currentSet = async () => (await M2.choice()).set;
// one world's forecast at the forecast set's last as-of date (its built set is named by that forecast)
M2.forecastName = (m) => `Forecast ${(m.set || "").slice(0, 8)}, ${m.seed != null ? `world seed ${m.seed}` : `world ${(m.world_catalog_id || "").slice(0, 8)}`}`;
M2.worldName = (m) => (m.seed != null ? `World seed ${m.seed}` : `World ${(m.world_catalog_id || "").slice(0, 8)}`);
M2.load = async (path) => {
  const set = await M2.currentSet();
  const url = set ? `data/sets/${encodeURIComponent(set)}/${path}` : `data/${path}`;
  const r = await M2.fetch(url);
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r.json();
};

// one world's data file, for pages that show every world of the bundle
M2.loadFor = async (set, path) => {
  const r = await M2.fetch(`data/sets/${encodeURIComponent(set)}/${path}`);
  if (!r.ok) throw new Error(`${set}/${path}: ${r.status}`);
  return r.json();
};
// Next Version data (problems, possible fixes, their testing): the forecast bundle's, or for a bundle of one world
// reported on before forecast bundles, that world's forecast's
M2.loadNext = async (path) => {
  const ch = await M2.choice();
  if (ch.fs) {
    const r = await M2.fetch(`data/bundles/${encodeURIComponent(ch.fs.id)}/${path}`);
    if (r.ok) return r.json();
    if (ch.fs.members.length > 1) throw new Error(`${ch.fs.id}/${path}: ${r.status}`);
  }
  return M2.load(path);
};
// a link to a page showing one world of the forecast set
M2.worldHref = (page, fs, m) => `${page}?set=${encodeURIComponent(fs.id)}&world=${encodeURIComponent(String(m.seed ?? m.world_catalog_id))}`;

M2.param = (k) => new URLSearchParams(location.search).get(k);

M2.esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

M2.PAGES = [["index.html", "Overview"], ["world_overview.html", "Inputs"], ["forecast_overview.html", "Model and Forecast"],
            ["eval_scorecard.html", "Evaluation"], ["next_problems.html", "Next Version"],
            ["ai.html", "AI Access"]];
// Pages shown as sub-tabs under a top-level tab, chosen near the top of the page.
M2.SUBPAGES = {"index.html": [["index.html", "Introduction"], ["howitworks.html", "How It Works"], ["datamodel.html", "Data Model"], ["forecast_model.html", "Model Structure"]],
  "world_overview.html": [["world_overview.html", "Introduction"], ["world_entities.html", "Entities"], ["world_observations.html", "Observations"], ["world_bundle.html", "Sector input delivery"],
                          ["forecast_config.html", "Model Configuration"]],
  "forecast_overview.html": [["forecast_overview.html", "Introduction"], ["forecast_computed.html", "Values Computed From Input Data"],
                             ["forecast_fit.html", "Fitted Parameters"], ["sector.html", "Forecasts"]],
  "next_problems.html": [["next_problems.html", "Current Problems"], ["next_improvements.html", "Possible Improvements"],
                         ["next_testing.html", "Improvement Testing"]],
  "eval_scorecard.html": [["eval_scorecard.html", "Scorecard"], ["eval_revisions.html", "Forecasts against later estimates"], ["eval_observations.html", "Observations against the model"], ["eval_official.html", "Sector totals against official statistics"], ["evaluation.html", "What the data pin down"], ["accuracy.html", "Against ground truth"]]};
// Pages about one world of the bundle: they show the world picker.
M2.PER_WORLD = new Set(["world_entities.html", "world_observations.html", "world_bundle.html", "groupings.html",
                        "forecast_computed.html", "forecast_fit.html", "sector.html", "entity.html"]);
// Pages being rewritten for world bundles: for now they show one world, and say so.
M2.IN_PROGRESS = new Set(["eval_revisions.html", "eval_observations.html", "eval_official.html", "evaluation.html", "accuracy.html"]);
// Pages reached through a sub-tab without being one: they light up that sub-tab.
M2.SUBALIAS = {"entity.html": "sector.html", "groupings.html": "world_entities.html"};
// The Forecasts sub-tab's search panel, on the left of sector.html and entity.html: facets narrow one list
// of sector totals and entities; the facets travel in the address, so they stay set from page to page.
M2.FNAV = ["q", "fs", "fk", "fz", "fr", "fc"];
M2.forecastNav = (el, meta, ents, here) => {
  const F = Object.fromEntries(M2.FNAV.map((k) => [k, M2.param(k) || ""]));
  const short = Object.fromEntries(meta.sectors.map((s) => [s.code, s.short]));
  const keep = () => M2.FNAV.filter((k) => F[k]).map((k) => `&${k}=${encodeURIComponent(F[k])}`).join("");
  const hrefOf = (it) => (it.total ? `sector.html?s=${it.sector}` : `entity.html?e=${encodeURIComponent(it.id)}`) + keep();
  const secs = [...meta.sectors].sort((a, b) => a.short.localeCompare(b.short));
  const items = secs.flatMap((s) => [{ total: true, sector: s.code, name: `${s.short}: sector total`, kind: "total" },
    ...["tracked", "representative"].flatMap((k) => ents.filter((x) => x.sector === s.code && x.kind === k)
      .sort((a, b) => a.name.localeCompare(b.name)))]);
  const opts = (vals, all) => `<option value="">${all}</option>` + vals.map(([v, l]) => `<option value="${M2.esc(v)}">${M2.esc(l)}</option>`).join("");
  const uniq = (f) => [...new Set(ents.map(f).filter(Boolean))].sort();
  el.innerHTML = `<input type="search" id="fq" placeholder="Name contains…" aria-label="Name contains">
    <div class="filters">
      <label>Sector <select data-f="fs">${opts(secs.map((s) => [s.code, s.short]), "all sectors")}</select></label>
      <label>Show <select data-f="fk">${opts([["total", "sector totals"], ["tracked", "tracked entities"], ["representative", "representative entities"]], "everything")}</select></label>
      <label>Size <select data-f="fz">${opts(uniq((x) => x.size).map((v) => [v, v]), "any size")}</select></label>
      <label>Region <select data-f="fr">${opts(uniq((x) => x.region).map((v) => [v, v]), "any region")}</select></label>
      <label>Company <select data-f="fc">${opts(uniq((x) => x.operator).map((v) => [v, v]), "any company")}</select></label>
    </div>
    <div class="fcount"><span id="fcount"></span> <button type="button" id="fclear" class="linkbtn">Clear</button></div>
    <div id="flist" class="flist"></div>`;
  const q = el.querySelector("#fq");
  q.value = F.q;
  el.querySelectorAll("select[data-f]").forEach((sel) => { sel.value = F[sel.dataset.f]; });
  const isHere = (it) => (it.total ? here.total && here.sector === it.sector : it.id === here.id);
  const match = (it) => {
    if (F.fs && it.sector !== F.fs) return false;
    if (F.fk && it.kind !== F.fk) return false;
    if (it.total) return !F.fz && !F.fr && !F.fc && (!F.q || it.name.toLowerCase().includes(F.q.toLowerCase()));
    return (!F.fz || it.size === F.fz) && (!F.fr || it.region === F.fr) && (!F.fc || it.operator === F.fc) &&
      (!F.q || (it.name + " " + it.operator + " " + it.id).toLowerCase().includes(F.q.toLowerCase()));
  };
  const render = () => {
    const xs = items.filter(match);
    let h = "", last = "";
    for (const it of xs) {
      const g = `${short[it.sector]}${it.total ? "" : " · " + it.kind}`;
      if (g !== last) { h += `<div class="grp">${M2.esc(g)}</div>`; last = g; }
      h += `<a href="${hrefOf(it)}" class="${isHere(it) ? "on" : ""}${it.total ? " total" : ""}">${M2.esc(it.total ? "Sector total" : it.name)}` +
        (it.kind === "tracked" ? ` <span class="muted">${it.size}, ${it.region}</span>` : "") + "</a>";
    }
    el.querySelector("#flist").innerHTML = h || `<p class="muted">Nothing matches these filters.</p>`;
    const nt = xs.filter((x) => x.total).length, ne = xs.length - nt;
    el.querySelector("#fcount").textContent = `${nt} sector total${nt === 1 ? "" : "s"}, ${ne} entit${ne === 1 ? "y" : "ies"}`;
    const at = here.total ? "s=" + here.sector : here.id ? "e=" + encodeURIComponent(here.id) : "";
    history.replaceState(null, "", `?${at}${at ? keep() : keep().slice(1)}`);
    return xs;
  };
  // a facet that leaves out what is shown moves to the first match, as the entity navigator does
  // (nothing chosen yet: the page stays empty until the user picks from the list)
  const follow = (xs) => { if ((here.total || here.id) && xs.length && !xs.some(isHere)) location.href = hrefOf(xs[0]); };
  el.querySelectorAll("select[data-f]").forEach((sel) => sel.addEventListener("change", () => { F[sel.dataset.f] = sel.value; follow(render()); }));
  q.addEventListener("input", () => { F.q = q.value; render(); });
  el.querySelector("#fclear").addEventListener("click", () => { M2.FNAV.forEach((k) => { F[k] = ""; }); q.value = "";
    el.querySelectorAll("select[data-f]").forEach((sel) => { sel.value = ""; }); render(); });
  if (F.fs || F.fk || F.fz || F.fr || F.fc) follow(render()); else render();
  // bring the current item into view inside the list (not the page)
  const list = el.querySelector("#flist"), on = list.querySelector("a.on");
  if (on) list.scrollTop = on.offsetTop - list.offsetTop - list.clientHeight / 2;
};

// Grouping kinds (src/firm_model/registry/groupings.py): label, and how members are found.
M2.GROUPING_KINDS = {
  company: ["Company", "entities the company controls through its ownership chain, each at its consolidation share"],
  segment: ["Segment", "entities a company assigns to a business segment in its filings"],
  site: ["Site", "entities at one physical location, each at the share of its own capacity located there (1 for an entity wholly at the site)"],
  census_cell: ["Census cell", "tracked entities in one sector, size class and region, and the representative entity standing for the rest"],
  sector: ["Sector", "every entity in the sector, tracked and representative"],
  region: ["Region", "every entity in one Census region"],
  custom: ["Custom", "entities entered by hand"],
};

// Under the sub-tabs: on a page about one world, which world of the bundle it shows, and on a page about one
// forecast (Model and Forecast), which forecast: one per world (a picker when the bundle has several); on a tab
// still being rewritten for world bundles, a note saying it shows one world for now.
M2.bundleNotes = (page, ch) => {
  const top = Object.keys(M2.SUBPAGES).find((t) => M2.SUBPAGES[t].some(([h]) => h === page)) || page;
  const progress = M2.IN_PROGRESS.has(page), perWorld = M2.PER_WORLD.has(page) || progress;
  if (!perWorld || !ch.member) return;
  const forecast = top === "forecast_overview.html";
  const ms = ch.fs.members, built = ms.filter((m) => m.set);
  const key = (m) => String(m.seed ?? m.world_catalog_id);
  const name = (m) => forecast ? M2.forecastName(m) : M2.worldName(m);
  const pick = ms.length === 1
    ? `<b>${M2.esc(name(ch.member))}</b> <span class="muted">(${forecast ? "the forecast bundle's only forecast" : "the bundle's only world"})</span>`
    : `<select id="worldsel" aria-label="${forecast ? "Forecast" : "World"} shown">${ms.map((m) => `<option value="${M2.esc(key(m))}"${m === ch.member ? " selected" : ""}${m.set ? "" : " disabled"}>${M2.esc(name(m))}${m.set ? "" : " (not built)"}</option>`).join("")}</select>
       <span class="muted">${forecast ? `one forecast for each of the bundle's ${ms.length} worlds` : `${built.length} of ${ms.length} worlds in this bundle`}</span>`;
  const html = `<div class="worldpick"><span class="k">${forecast ? "Forecast" : "World"} shown</span> ${pick}</div>` + (progress
    ? `<p class="note"><b>In progress.</b> This page is being rewritten to describe every world of the bundle together. For now
       it describes one world, chosen above.</p>` : "");
  const sub = document.querySelector("main > .subtabs");
  if (sub) sub.insertAdjacentHTML("afterend", html); else document.querySelector("main").insertAdjacentHTML("afterbegin", html);
  document.getElementById("worldsel")?.addEventListener("change", (e) => {
    M2.store("m2.world", e.target.value);
    const q = new URLSearchParams(location.search);
    q.set("set", ch.fs.id);
    q.set("world", e.target.value);
    location.search = q.toString();
  });
};

M2.header = (meta, page) => {
  const own = page;
  page = M2.SUBALIAS[page] || page;
  const top = Object.keys(M2.SUBPAGES).find((t) => M2.SUBPAGES[t].some(([h]) => h === page)) || page;
  // a tab that leaves the site opens in a new browser tab
  const nav = M2.PAGES.map(([h, l]) => `<a href="${h}" class="${h === top ? "on" : ""}"${/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : ""}>${l}</a>`).join("");
  const subs = M2.SUBPAGES[top];
  if (subs) {
    document.querySelector("main").insertAdjacentHTML("afterbegin", `<nav class="tabs subtabs" aria-label="${M2.esc(M2.PAGES.find((p) => p[0] === top)?.[1])}">`
      + subs.map(([h, l]) => `<a href="${h}" class="${h === page ? "on" : ""}"${h === page ? ' aria-current="page"' : ""}>${l}</a>`).join("") + "</nav>");
  }
  document.body.insertAdjacentHTML("afterbegin", `
    <header class="top"><div class="in"><a class="brand" href="index.html">Model 2</a><nav>${nav}</nav>
    ${M2.meta("m2-main") ? `<a class="run" href="${M2.meta("m2-main")}">Current site</a>` : ""}<span class="setpick" id="setpick" hidden><button type="button" class="run" id="worldtag" aria-haspopup="listbox" aria-expanded="false"></button>
    <div class="setmenu" id="setmenu" hidden></div></span></div></header>
`);
  // heights of the sticky header and sub-tabs, for pages that keep more pinned below them
  const pin = () => {
    const r = document.documentElement.style;
    r.setProperty("--hdr", (document.querySelector("header.top")?.offsetHeight || 0) + "px");
    r.setProperty("--sub", (document.querySelector("main > .subtabs")?.offsetHeight || 0) + "px");
  };
  pin();
  addEventListener("resize", pin);
  // which forecast set the site shows, top right; clicking lists the others to switch to. The forecast set is
  // the one choice: its world bundle and model follow from it, so they are shown as facts about each set
  Promise.all([M2.sets(), M2.choice()]).then(([idx, ch]) => {
    const wrap = document.getElementById("setpick"), btn = document.getElementById("worldtag"), menu = document.getElementById("setmenu");
    const day = (t) => (t ? t.slice(0, 10) : "");
    if (ch.fs && wrap) {
      M2.bundleNotes(page, ch);
      const n = (fs) => `${fs.size} world${fs.size === 1 ? "" : "s"}`;
      btn.textContent = `Forecast bundle ${ch.fs.id.slice(0, 8)} · ${n(ch.fs)} · computed ${day(ch.fs.made_utc)} ▾`;
      btn.title = `Change the forecast bundle this site shows (now: forecast bundle ${ch.fs.id}, made on world bundle ${ch.fs.world_bundle})`;
      wrap.hidden = false;
      const fsets = [...idx.forecast_sets].sort((a, b) => (b.made_utc || "").localeCompare(a.made_utc || ""));
      const seeds = (fs) => fs.members.map((m) => m.seed).filter((s) => s != null);
      menu.innerHTML = `<div class="sm-head">Forecast bundle shown</div>` + fsets.map((x) =>
        `<div class="sm-row${x.id === ch.fs.id ? " on" : ""}">
          <button type="button" class="sm-item" data-set="${M2.esc(x.id)}" role="option" aria-selected="${x.id === ch.fs.id}">
          <span class="sm-w">Forecast bundle <span class="sm-id">${M2.esc(x.id)}</span>${x.id === idx.default_forecast_set ? " <span class=\"sm-k\">· default</span>" : ""}</span>
          <span class="sm-c">${n(x)}${x.kind === "synthetic" ? `, synthetic (${M2.esc(x.generator || "")}; seed${seeds(x).length === 1 ? "" : "s"} ${M2.esc(seeds(x).join(", "))})` : ", real"} · computed ${M2.esc(day(x.made_utc))}</span>
          <span class="sm-f">World bundle <span title="${M2.esc(x.world_bundle)}">${M2.esc(x.world_bundle.slice(0, 8))}</span>${x.model_commit ? ` · model ${M2.esc(x.model_commit)}` : ""} · as-of dates ${M2.esc((x.as_of || []).join(", "))}${x.complete ? "" : " · incomplete"}</span></button></div>`).join("");
      const open = (on) => { menu.hidden = !on; btn.setAttribute("aria-expanded", on); };
      btn.addEventListener("click", (e) => { e.stopPropagation(); open(menu.hidden); });
      document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) open(false); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
      menu.addEventListener("click", (e) => {
        const it = e.target.closest("button[data-set]");
        if (!it) return;
        M2.store("m2.fset", it.dataset.set);
        const q = new URLSearchParams(location.search);
        q.set("set", it.dataset.set);
        q.delete("world");
        location.search = q.toString();
      });
      return;
    }
    const cur = ch.set, c = idx.sets.find((x) => x.id === cur);
    if (!wrap || !c) return;
    btn.textContent = `Forecast ${(c.forecast || c.id).slice(0, 8)} · computed ${day(c.made_utc)} ▾`;
    btn.title = `Change the forecast this site shows (now: forecast ${c.forecast || c.id}, world ${c.world_catalog_id || c.world})`;
    wrap.hidden = false;
    const sets = [...idx.sets].sort((a, b) => (b.made_utc || "").localeCompare(a.made_utc || ""));
    const span = (g) => g ? `Covers ${g.history_start} to ${g.forecast_end} (observed to ${g.last_observed})` : "";
    // each entry switches to that forecast and stays on this page
    menu.innerHTML = `<div class="sm-head">Forecast shown</div>` + sets.map((x) =>
      `<div class="sm-row${x.id === cur ? " on" : ""}">
        <button type="button" class="sm-item" data-set="${M2.esc(x.id)}" role="option" aria-selected="${x.id === cur}">
        <span class="sm-w">Forecast <span class="sm-id">${M2.esc(x.forecast || x.id)}</span>${x.id === idx.default ? " <span class=\"sm-k\">· default</span>" : ""}</span>
        <span class="sm-c">Computed ${M2.esc(day(x.made_utc))}</span>
        <span class="sm-f">${M2.esc(span(x.time_grid))}</span>
        <span class="sm-f">As-of date ${M2.esc(x.as_of)} · world <span title="${M2.esc(x.world_catalog_id || "")}">${M2.esc((x.world_catalog_id || x.world).slice(0, 8))}</span> (${x.world_kind === "synthetic" ? "synthetic" : "real"}, ${M2.esc(x.world)})${x.model_commit ? ` · model ${M2.esc(x.model_commit)}` : ""}</span></button></div>`).join("");
    const open = (on) => { menu.hidden = !on; btn.setAttribute("aria-expanded", on); };
    btn.addEventListener("click", (e) => { e.stopPropagation(); open(menu.hidden); });
    document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) open(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
    menu.addEventListener("click", (e) => {
      const it = e.target.closest("button[data-set]");
      if (!it) return;
      try { localStorage.setItem("m2.set", it.dataset.set); } catch (err) { /* storage blocked: the address carries it */ }
      const q = new URLSearchParams(location.search);
      q.set("set", it.dataset.set);
      location.search = q.toString();
    });
  }).catch(() => {});
  const sub = page === "sector.html" ? (own === "entity.html" ? "Forecasts by entity" : "Forecasts by sector") : subs?.find((p) => p[0] === page)?.[1];
  // the home page is simply "Model 2"; every other page names itself first
  document.title = page === "index.html" ? "Model 2"
    : `${sub && page !== top ? sub : M2.PAGES.find((p) => p[0] === top)?.[1] ?? "Model 2"} · Model 2`;
};

M2.fmt = (v, unit) => {
  if (v == null || !isFinite(v)) return "–";
  if (unit === "share" || unit === "fraction") return (100 * v).toFixed(1) + "%";
  const a = Math.abs(v);
  if (a >= 1e9) return (v / 1e9).toFixed(2) + "B";
  if (a >= 1e6) return (v / 1e6).toFixed(2) + "M";
  if (a >= 1e4) return (v / 1e3).toFixed(1) + "k";
  if (a >= 100) return v.toFixed(0);
  if (a >= 1) return v.toFixed(2);
  if (a === 0) return "0";
  return v.toPrecision(3);
};
M2.pct = (v, d = 1) => (v == null || !isFinite(v) ? "–" : (100 * v).toFixed(d) + "%");

M2.SHORT_VAR = {
  capacity: "Capacity", output: "Output", utilization: "Utilization", backlog: "Order book", shipments: "Shipments",
  price: "Price", unit_cost: "Unit cost", lead_time: "Lead time", new_orders: "New orders",
  backlog_overdue: "Overdue orders", phantom_backlog: "Phantom orders", input_inventory: "Input inventory",
  finished_stock: "Finished inventory", lost_demand: "Lost demand", load_factor: "Load factor",
  capacity_in_use: "Capacity in use", capacity_announced: "Capacity announced",
  capacity_under_construction: "Capacity under construction",
};
// Display names of the run statuses (the data says "smoothed" for months with observations).
M2.STATUS = { smoothed: "history", nowcast: "nowcast", forecast: "forecast" };
M2.isShare = (v) => v === "utilization" || v === "load_factor";

// Observation values from the noise scale back to reported units.
M2.natural = (noise, y) => {
  if (y == null) return null;
  if (noise === "lognormal") return Math.exp(y);
  if (noise === "logit") return 1 / (1 + Math.exp(-y));
  return y;
};

M2.monthIdx = (m) => +m.slice(0, 4) * 12 + (+m.slice(5, 7) - 1);
M2.idxMonth = (i) => `${Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, "0")}`;

function niceTicks(lo, hi, n = 5) {
  if (!(hi > lo)) { hi = lo + 1; }
  const span = hi - lo, step0 = span / n, mag = 10 ** Math.floor(Math.log10(step0));
  const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= step0);
  const out = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9 * span; v += step) out.push(+v.toPrecision(12));
  return out;
}

let tipEl;
function tip(html, ev) {
  if (!tipEl) { tipEl = document.createElement("div"); tipEl.className = "tip"; document.body.appendChild(tipEl); }
  if (!html) { tipEl.hidden = true; return; }
  tipEl.hidden = false; tipEl.innerHTML = html;
  const w = tipEl.offsetWidth, x = ev.clientX + 14 + w > innerWidth ? ev.clientX - w - 14 : ev.clientX + 14;
  tipEl.style.left = x + "px"; tipEl.style.top = Math.max(4, ev.clientY - 10) + "px";
}

/* M2.chart(el, opts)
   opts.bands:  [{month[], q05[], q50[], q95[], color, label, fill}]   member quantiles
   opts.truth:  {month[], value[], color, label}, or a list of them   truth lines (dashed)
   opts.points: [{month, y, lo, hi, label}]                            observations, with optional range
   opts.status: {month[], status[]}                                    shade nowcast and forecast months
   opts.yLabel: y-axis title, with units
   opts.unit, opts.height, opts.yZero, opts.xFrom
   opts.fb:     what the chart shows, for feedback: {kind, id, label, context} (assets/feedback.js) */
M2.chart = (el, o) => {
  const W = 560, H = o.height || 220, L = o.yLabel ? 66 : 52, R = 10, T = 8, B = 22;
  const css = getComputedStyle(document.documentElement);
  const months = new Set(), truths = o.truth ? [].concat(o.truth) : [];
  (o.bands || []).forEach((b) => b.month.forEach((m) => months.add(m)));
  (o.points || []).forEach((p) => months.add(p.month));
  truths.forEach((t) => t.month.forEach((m, i) => t.value[i] != null && months.add(m)));
  let ms = [...months].filter((m) => !o.xFrom || m >= o.xFrom).sort();
  if (!ms.length) { el.innerHTML = `<p class="muted">no data</p>`; return; }
  const x0 = M2.monthIdx(ms[0]), x1 = Math.max(M2.monthIdx(ms[ms.length - 1]), x0 + 1);
  const ys = [];
  const inX = (m) => !o.xFrom || m >= o.xFrom;
  (o.bands || []).forEach((b) => b.month.forEach((m, i) => { if (inX(m)) ys.push(b.q05[i], b.q95[i], b.q50[i]); }));
  truths.forEach((t) => t.month.forEach((m, i) => inX(m) && ys.push(t.value[i])));
  (o.points || []).forEach((p) => { if (inX(p.month)) ys.push(p.y, p.lo, p.hi); });
  const fin = ys.filter((v) => v != null && isFinite(v));
  let lo = Math.min(...fin), hi = Math.max(...fin);
  if (o.yZero && lo > 0) lo = 0;
  const pad = (hi - lo) * 0.06 || Math.abs(hi) * 0.05 || 1;
  lo -= pad; hi += pad;
  if (o.yZero && lo < 0 && Math.min(...fin) >= 0) lo = 0;
  const X = (m) => L + ((M2.monthIdx(m) - x0) / (x1 - x0)) * (W - L - R);
  const Y = (v) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  const fmt = (v) => M2.fmt(v, o.unit);
  let s = "";
  // status shading
  if (o.status) {
    const runs = [];
    o.status.month.forEach((m, i) => {
      const st = o.status.status[i];
      if (st === "smoothed" || !inX(m)) return;
      const last = runs[runs.length - 1];
      if (last && last.st === st) last.m1 = m; else runs.push({ st, m0: m, m1: m });
    });
    runs.forEach((r) => {
      const a = X(r.m0) - 0.5 * (W - L - R) / (x1 - x0), b = X(r.m1) + 0.5 * (W - L - R) / (x1 - x0);
      s += `<rect x="${a}" y="${T}" width="${Math.max(1, b - a)}" height="${H - T - B}" fill="var(--${r.st})"/>`;
      if (b - a > 6 * r.st.length) s += `<text x="${a + 3}" y="${T + 10}">${r.st}</text>`;
    });
  }
  niceTicks(lo, hi, 4).forEach((v) => {
    s += `<line class="gridline" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/>`;
    s += `<text x="${L - 4}" y="${Y(v) + 3}" text-anchor="end">${fmt(v)}</text>`;
  });
  const y0 = Math.floor(x0 / 12), y1 = Math.floor(x1 / 12);
  const every = Math.max(1, Math.ceil((y1 - y0) / 8));
  for (let y = y0 + 1; y <= y1; y++) {
    if ((y - y0) % every) continue;
    const xx = X(`${y}-01`);
    s += `<line class="gridline" x1="${xx}" x2="${xx}" y1="${T}" y2="${H - B}"/><text x="${xx}" y="${H - 6}" text-anchor="middle">${y}</text>`;
  }
  if (o.yLabel) s += `<text class="ylab" transform="rotate(-90)" x="${-(T + (H - T - B) / 2)}" y="11" text-anchor="middle">${M2.esc(o.yLabel)}</text>`;
  (o.bands || []).forEach((b) => {
    const idx = b.month.map((m, i) => i).filter((i) => inX(b.month[i]) && b.q05[i] != null);
    if (!idx.length) return;
    const col = b.color || "var(--accent)";
    if (b.fill !== false) {
      const up = idx.map((i) => `${X(b.month[i])},${Y(b.q95[i])}`), dn = idx.slice().reverse().map((i) => `${X(b.month[i])},${Y(b.q05[i])}`);
      s += `<polygon points="${up.concat(dn).join(" ")}" fill="${b.bandColor || "var(--band)"}" stroke="none"/>`;
    }
    s += `<polyline points="${idx.map((i) => `${X(b.month[i])},${Y(b.q50[i])}`).join(" ")}" fill="none" stroke="${col}" stroke-width="1.6"/>`;
  });
  truths.forEach((t) => {
    const pts = t.month.map((m, i) => [m, t.value[i]]).filter(([m, v]) => v != null && inX(m));
    s += `<polyline points="${pts.map(([m, v]) => `${X(m)},${Y(v)}`).join(" ")}" fill="none" stroke="${t.color || "var(--truth)"}" stroke-width="1.3" stroke-dasharray="4 2"/>`;
  });
  (o.points || []).forEach((p) => {
    if (!inX(p.month) || p.y == null) return;
    if (p.lo != null) s += `<line x1="${X(p.month)}" x2="${X(p.month)}" y1="${Y(p.lo)}" y2="${Y(p.hi)}" stroke="var(--muted)" stroke-width="1"/>`;
    s += `<circle cx="${X(p.month)}" cy="${Y(p.y)}" r="2.6" fill="${p.out ? "var(--bad)" : "var(--obs)"}"/>`;
  });
  s += `<line class="cursor" x1="0" x2="0" y1="${T}" y2="${H - B}" stroke="var(--muted)" stroke-width="0.7" visibility="hidden"/>`;
  el.innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img">${s}<rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}" fill="transparent" class="hit"/></svg>`;
  const svg = el.querySelector("svg"), cur = svg.querySelector(".cursor");
  const host = el.closest(".card") || el;   // feedback on this chart: what it shows
  if (o.fb) host.dataset.fb = JSON.stringify(o.fb);
  svg.querySelector(".hit").addEventListener("mousemove", (ev) => {
    const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    const mi = Math.round(x0 + ((p.x - L) / (W - L - R)) * (x1 - x0)), m = M2.idxMonth(mi);
    cur.setAttribute("x1", X(m)); cur.setAttribute("x2", X(m)); cur.setAttribute("visibility", "visible");
    let h = `<b>${m}</b>`;
    (o.bands || []).forEach((b) => {
      const i = b.month.indexOf(m);
      if (i >= 0) h += `<br>${b.label || "estimate"}: ${fmt(b.q50[i])} <span class="muted">[${fmt(b.q05[i])} – ${fmt(b.q95[i])}]</span>`;
    });
    truths.forEach((t) => { const i = t.month.indexOf(m); if (i >= 0 && t.value[i] != null) h += `<br><span style="color:${t.color || "var(--truth)"}">${t.label || "truth"}: ${fmt(t.value[i])}</span>`; });
    (o.points || []).filter((q) => q.month === m).forEach((q) => { h += `<br>${q.label || "observed: " + fmt(q.y)}`; });
    tip(h, ev);
  });
  svg.querySelector(".hit").addEventListener("mouseleave", () => { tip(null); cur.setAttribute("visibility", "hidden"); });
};

// a dashed item is drawn as a short dashed line, like the dashed lines in the charts
M2.legend = (items) => `<div class="legend">${items.map(([c, l, dash]) => dash
  ? `<span><svg width="24" height="8" aria-hidden="true" style="vertical-align: middle; margin-right: 4px"><line x1="0" y1="4" x2="24" y2="4" stroke="${c}" stroke-width="1.8" stroke-dasharray="4 2"/></svg>${l}</span>`
  : `<span><i style="background:${c}"></i>${l}</span>`).join("")}</div>`;

M2.fail = (e) => {
  document.querySelector("main").innerHTML = `<p class="bad">Could not load site data: ${M2.esc(e.message)}.</p>
    <p>Try a hard reload (Shift-reload) in case the browser kept an old copy of the site's files. If the error stays, the
    data files are missing or out of date: rebuild them with <span class="mono">python scripts/build_site_data.py WORKSPACE</span>
    and redeploy with <span class="mono">scripts/deploy_site.sh</span> (site/README.md).</p>`;
};

/* Plain-language definitions for the "i" buttons on sector charts. The default wording fits
   make-to-order industries (steel); a template's entry replaces it where the meaning differs. */
M2.EXPLAIN = {
  capacity: "The most the sector could produce in a month with the plants and equipment it has.",
  output: "What the sector actually produced in the month.",
  utilization: "Output divided by capacity: how hard the existing plants are running. 100% would be every plant flat out.",
  shipments: "Product delivered to customers in the month. It can differ from output when goods go into or come out of stock.",
  backlog: "Orders customers have placed but not yet received, at the end of the month. A growing order book means demand is outrunning deliveries.",
  new_orders: "Orders received in the month, minus orders canceled.",
  price: "Average selling price per unit, weighted by how much each entity shipped.",
  unit_cost: "Average cost of producing one unit, weighted the same way as price. Price minus unit cost is the margin.",
  lead_time: "Months a customer ordering today is quoted to wait for delivery. Lead time lengthens when the order book is long relative to output.",
  backlog_overdue: "Orders in the order book already past their promised delivery date.",
  phantom_backlog: "Orders customers place beyond what they need (for example ordering from two mills when lead times are long) and later cancel. They inflate the order book without being real demand.",
  input_inventory: "Raw materials on hand at the end of the month (for steel: scrap and iron ore; for chemicals: feedstocks), in input units.",
  finished_stock: "Finished goods produced but not yet shipped, at the end of the month.",
  lost_demand: "Demand turned away because there was no room or no stock. Unmet demand is lost rather than queued.",
  load_factor: "Share of the capacity offered that was sold.",
  capacity_in_use: "Capacity that is leased and in service at the end of the month.",
  capacity_announced: "New capacity announced in the month (press releases, planning filings). Announced projects may still be dropped.",
  capacity_under_construction: "Capacity being built at the end of the month, not yet in service.",
};
M2.EXPLAIN_TEMPLATE = {
  make_to_stock: {
    backlog: "Orders placed but not yet shipped, at the end of the month. Short in make-to-stock industries, which ship most orders from finished inventory.",
    finished_stock: "Finished goods held ready to ship, at the end of the month. Make-to-stock producers aim to hold a target number of months of output.",
    lead_time: "Months a customer ordering today waits for delivery: short when goods ship from inventory.",
  },
  distribution: {
    capacity: "The most the sector could sell in a month with its stores or warehouses and staff, in 2017 dollars of goods.",
    output: "Goods bought from suppliers and put on the shelves in the month, in 2017 dollars.",
    utilization: "Goods bought in divided by capacity: how hard the stores or warehouses are working.",
    shipments: "Goods sold to customers in the month, in 2017 dollars.",
    backlog: "Customer orders not yet filled (online and special orders), at the end of the month.",
    new_orders: "Customer orders in the month, net of cancellations: demand.",
    price: "Average selling price per 2017 dollar of goods: a price index, near 1 at the start.",
    unit_cost: "Average cost of goods per 2017 dollar sold, weighted as price. Price minus unit cost is the gross margin.",
    finished_stock: "Merchandise inventory on hand at the end of the month, in 2017 dollars. Retailers and wholesalers aim to hold a target number of months of sales.",
    lost_demand: "Sales lost because the goods were out of stock.",
    load_factor: "Goods sold divided by goods bought in: above 1 when inventory is running down.",
  },
  pipeline_producer: {
    capacity_announced: "New capacity announced in the month (permits, project announcements). Announced projects may still be dropped.",
    capacity_under_construction: "Capacity being built at the end of the month, not yet producing.",
  },
};
/* Sector wording where the meaning is the sector's own (units, industry terms). */
M2.EXPLAIN_SECTOR = {
  naics_481: {
    capacity: "Seat-miles the airlines' fleets could fly in a month.",
    output: "Seat-miles actually flown in the month (available seat-miles): one seat flown one mile is one seat-mile.",
    utilization: "Seat-miles flown divided by the seat-miles the fleet could fly: how much of the fleet is in the air.",
    shipments: "Passenger-miles sold in the month (revenue passenger-miles): one paying passenger flown one mile.",
    backlog: "Tickets already sold for future flights, in passenger-miles, at the end of the month.",
    new_orders: "Tickets sold in the month, minus cancellations, in passenger-miles.",
    price: "Average fare per passenger-mile (the airline 'yield').",
    unit_cost: "Average cost of flying one seat-mile, weighted as the fare.",
    lead_time: "Months between buying a ticket and the flight, on average.",
    lost_demand: "Passengers turned away because flights were full. A seat that flies empty cannot be sold later, so unmet demand is lost rather than queued.",
  },
  naics_518_dc: {
    capacity: "Total IT power the data centers have built, in megawatts (MW). It is a stock, not a monthly flow.",
    output: "Capacity leased to tenants and in service, in MW.",
    utilization: "Leased capacity divided by built capacity (occupancy).",
    shipments: "MW of leases that started in the month (lease starts).",
    backlog: "MW of leases signed but not yet started, at the end of the month. Data-center operators report it as 'signed not commenced'.",
    new_orders: "MW of new leases signed in the month, net of cancellations.",
    price: "Average monthly rent per MW leased.",
    unit_cost: "Average monthly cost of running one MW, weighted as rent.",
    lead_time: "Months between signing a lease and the tenant moving in: the pre-leasing horizon plus any wait for free capacity.",
  },
  naics_211: {
    capacity: "Oil and gas the producing wells can deliver in a month, in barrels of oil equivalent (boe).",
    output: "Oil and gas produced in the month, in boe.",
    shipments: "Oil and gas sold in the month, in boe.",
    backlog: "Volumes contracted but not yet delivered, at the end of the month.",
    finished_stock: "Oil and gas held in storage at the end of the month.",
    input_inventory: "Drilling and completion supplies on hand (pipe, sand), in units of the boe they serve.",
    capacity_announced: "Capacity of new wells permitted in the month (drilling permits). Permitted wells may still be dropped.",
    capacity_under_construction: "Capacity of wells being drilled and completed at the end of the month.",
    price: "Average realized price per boe.",
    unit_cost: "Average cost of producing one boe, weighted as price.",
    lead_time: "Months between contracting a volume and its delivery.",
  },
  naics_3344: {
    capacity: "Wafers the fabs can start in a month (300-mm equivalents).",
    output: "Wafers started in the month.",
    shipments: "Chips shipped in the month, in wafers' worth.",
    capacity_announced: "Capacity of new fabs or fab expansions announced in the month.",
    capacity_under_construction: "Capacity of fabs being built at the end of the month: a fab takes about two years.",
    lead_time: "Months between ordering chips and delivery (chip lead time).",
    phantom_backlog: "Double orders customers place when lead times stretch, and cancel when supply returns: the classic chip-shortage pattern.",
    price: "Average selling price per wafer's worth of chips.",
  },
  naics_3361: {
    capacity: "Vehicles the assembly plants could build in a month.",
    output: "Vehicles built in the month.",
    shipments: "Vehicles delivered to dealers and fleets in the month.",
    backlog: "Dealer and fleet orders not yet delivered, at the end of the month.",
    finished_stock: "Vehicles built but not yet delivered, at the end of the month.",
    price: "Average transaction price per vehicle.",
  },
  naics_2361: {
    capacity: "Homes the builders could complete in a month with their crews and lots.",
    output: "Homes completed in the month.",
    shipments: "Homes delivered (closed) to buyers in the month.",
    backlog: "Homes sold but not yet delivered, at the end of the month: the builders' backlog.",
    new_orders: "Homes sold in the month, net of cancellations (net new orders).",
    finished_stock: "Completed homes not yet sold or delivered (spec homes), at the end of the month.",
    price: "Average selling price per home.",
    lead_time: "Months between signing a contract and moving in.",
  },
  naics_622: {
    capacity: "Patient-days the hospitals' beds could provide in a month.",
    output: "Patient-days of staffed beds made available in the month.",
    utilization: "Staffed beds divided by all beds: how much of the hospital is open.",
    shipments: "Patient-days of care provided in the month.",
    backlog: "Scheduled admissions not yet admitted, in patient-days, at the end of the month.",
    new_orders: "Admissions scheduled or arriving in the month, in patient-days.",
    load_factor: "Bed occupancy: patient-days provided divided by staffed patient-days available.",
    lost_demand: "Patients turned away or diverted because staffed beds were full.",
    price: "Average revenue per patient-day.",
    unit_cost: "Average cost of a staffed patient-day, weighted as price.",
    lead_time: "Months between scheduling a stay and admission.",
  },
  naics_721: {
    capacity: "Room-nights the hotels could offer in a month.",
    output: "Room-nights offered in the month (rooms open for sale).",
    utilization: "Rooms open divided by all rooms.",
    shipments: "Room-nights sold in the month.",
    backlog: "Room-nights booked for future stays, at the end of the month.",
    new_orders: "Room-nights booked in the month, net of cancellations.",
    load_factor: "Occupancy: room-nights sold divided by room-nights offered.",
    lost_demand: "Guests turned away because the hotels were full.",
    price: "Average daily rate: revenue per room-night sold.",
    unit_cost: "Average cost of offering a room-night, weighted as price.",
    lead_time: "Months between booking and the stay.",
  },
};
M2.explain = (v, template, sector) =>
  (M2.EXPLAIN_SECTOR[sector] || {})[v] || (M2.EXPLAIN_TEMPLATE[template] || {})[v] || M2.EXPLAIN[v] || "";
// An "i" button; its text shows on hover, or on tap (click toggles). The card is the positioning box.
M2.info = (text) => text ? `<span class="infowrap"><button type="button" class="info" aria-label="What is this?">i</button><span class="infotip" role="tooltip">${M2.esc(text)}</span></span>` : "";
document.addEventListener("click", (ev) => {
  const b = ev.target.closest(".info");
  document.querySelectorAll(".infowrap.open").forEach((w) => { if (!b || w !== b.parentElement) w.classList.remove("open"); });
  if (b) b.parentElement.classList.toggle("open");
});

/* Plain definitions of each free parameter, "Name: definition (equation)". */
M2.PARAM = {
  alpha: "Normal utilization: utilization in a month of normal demand, logit scale (L3).",
  beta: "Demand response: how far utilization rises with demand pressure (L3).",
  betaO: "Order response: elasticity of new orders to real demand (L6).",
  c0: "Starting unit cost: unit cost in the first month, log scale.",
  delta: "Capacity drift: monthly change in capacity outside announced projects (L1).",
  ell: "Normal order-book cover: months of output the order book holds in a normal month (L8–L9).",
  emis_a: "Emissions level: log emissions at the reference output.",
  emis_b: "Emissions slope: percent change in emissions per percent change in output.",
  export_share: "Export share: share of shipments exported.",
  k0: "Starting capacity: capacity in the first month, log scale.",
  lf_norm: "Normal load factor: share of seat-miles sold in a normal month (L17).",
  list_gap: "List-price gap: log list price minus log transaction price.",
  lt_bias: "Lead-time bias: quoted lead time over the model's lead time, log scale.",
  m0: "Starting markup: markup in the first month, log scale.",
  mu: "Normal markup: price over unit cost in a normal month, log scale (L5).",
  o: "Order level: new orders relative to the level that keeps the order book steady, log scale (L6).",
  oA: "Announcement rate: capacity announced per unit of capacity, relative to replacement, log scale (L19).",
  u_norm: "Normal occupancy: share of capacity leased in a normal month (L18).",
  z0: "Starting utilization: utilization in the first month relative to normal, logit scale.",
};

/* Observation types: chart title, y-axis title ({u}: the sector's physical unit, {cap}: its
   capacity unit; flows sum over each observation's period), plain definition, the model
   quantity it informs, and its real-world source. */
M2.OBS = {
  revenue: ["Revenue", "Revenue (USD per period)", "Company revenue over the period, from filings.", "Price × shipments over the company's entities (price × capacity in use for data centers)", "SEC EDGAR 10-Q and 10-K, segment notes"],
  production: ["Production", "Production ({u} per period)", "Volume produced over the period.", "Output", "Trade associations, EIA, company reports"],
  stated_capacity: ["Stated capacity", "Stated capacity ({cap})", "Capacity as the company or an industry report states it.", "Capacity", "Trade press, industry reports, EIA-860"],
  export_volume: ["Exports", "Exports ({u} per period)", "Volume exported over the period.", "Shipments × the entity's export share", "Customs and trade data"],
  emissions: ["Emissions", "log emissions", "Greenhouse-gas emissions reported for the year, on a log scale.", "Output, through the entity's emissions level and slope", "EPA GHGRP (annual)"],
  satellite_binary: ["Satellite activity flag", "Probability of activity seen (%)", "Whether a satellite image shows the site active (for example a plume or heat).", "Utilization, through a fixed curve per sensor", "Sentinel-2 and Landsat, per-site pipeline"],
  satellite_index: ["Satellite activity index", "Activity index", "Activity index measured from satellite data (heat, emissions).", "Utilization, through a fixed line per sensor", "VIIRS thermal, Sentinel-5P"],
  price: ["Price", "Price (USD/{u})", "Transaction price per unit.", "Price (unit cost + markup)", "Trade press, company releases (airline yield)"],
  margin_change: ["Margin price index", "Change in the trade margin (log)", "Monthly change in a whole sector's margin per unit: selling price minus what the goods cost the seller.", "Price − unit cost, averaged over the sector", "BLS producer price index for wholesale trade"],
  list_price: ["List price", "List price (USD/{u})", "Published list price per unit.", "Price plus the entity's list-price gap", "Price surveys, mill price sheets"],
  raw_inventory: ["Input inventory", "Input inventory (input units)", "Raw materials on hand at the end of the period.", "Input inventory", "Balance-sheet notes"],
  finished_inventory: ["Finished inventory", "Finished inventory ({u})", "Finished goods on hand at the end of the period.", "Finished inventory", "Balance-sheet notes"],
  backlog: ["Order book", "Order book (USD)", "Dollar value of orders not yet delivered (remaining performance obligations).", "Order book × price", "SEC EDGAR 10-Q remaining performance obligations"],
  signed_not_commenced: ["Signed not commenced", "Signed not commenced (USD/year)", "Annual rent of leases signed but not yet started.", "Order book × price, as annual rent (data centers)", "REIT supplements (SEC EDGAR 8-K)"],
  rent_churn: ["Rent churn", "Rent churn (fraction of rent per period)", "Share of rent lost to leases ending without renewal over the period.", "Lease term (turnover time, L18)", "REIT supplements (for example Equinix MRR churn)"],
  book_to_bill: ["Book-to-bill", "Book-to-bill (ratio)", "New orders divided by shipments over the period.", "New orders net of cancellations, relative to shipments", "Company releases, trade associations"],
  lead_time: ["Quoted lead time", "Lead time (months)", "Lead time quoted by a survey or trade source.", "Lead time, plus the source's bias", "Lead-time surveys, trade press"],
  traffic: ["Traffic", "Traffic ({u} per period)", "Volume sold over the period (revenue passenger-miles for airlines).", "Shipments", "BTS T-100"],
  capacity_offered: ["Capacity offered", "Capacity offered ({u} per period)", "Volume offered over the period (available seat-miles for airlines).", "Output", "BTS T-100"],
  load_factor: ["Load factor", "Load factor (%)", "Share of the volume offered that was sold.", "Shipments ÷ output", "BTS T-100"],
  occupancy: ["Occupancy", "Occupancy (%)", "Share of capacity leased.", "Utilization (share leased)", "Industry reports, broker surveys, REIT leased %"],
  vacancy: ["Vacancy", "Vacancy (%)", "Share of capacity not leased.", "1 − utilization", "Broker surveys"],
  capacity_announced: ["Capacity announced", "Capacity announced ({u} per period)", "New capacity announced over the period.", "Announcements, the start of the construction pipeline (L19)", "Press releases, planning and interconnection filings"],
  under_construction: ["Capacity under construction", "Capacity under construction ({u})", "Capacity being built at the end of the period.", "Capacity under construction", "Filings, construction spending, satellite"],
  employment: ["Employment", "Employment (workers)", "Workers employed by a group of establishments (Census County Business Patterns).", "Labor per unit × output, hence the scale of representative entities (L29)", "Census County Business Patterns"],
  census_shipments: ["Census shipments", "Census shipments (USD per period)", "Value shipped by a group of establishments (Economic Census, every 5 years).", "Price × shipments of a representative entity", "Economic Census"],
  inventory_real: ["Sector inventories", "Inventories (constant prices)", "Merchandise on hand at the end of the period for a whole sector, in constant prices.", "Finished inventory, summed over the sector", "Census Monthly Wholesale Trade Survey"],
  inventory_at_cost: ["Sector inventories at cost", "Inventories at cost (USD)", "Merchandise on hand at the end of the period for a whole sector, valued at cost.", "Finished inventory × unit cost, summed over the sector", "Census Monthly Wholesale Trade Survey"],
  market_vacancy: ["Market vacancy", "Market vacancy (share)", "Share of a market's capacity not in use over the period.", "1 − capacity in use / capacity, over the sector", "Broker market reports"],
};

// feedback on anything (assets/feedback.js), on every page that loads this file
// (the address is taken now: currentScript is gone by DOMContentLoaded, and the deploy adds ?v= to it)
const FB_SRC = new URL("feedback.js", document.currentScript?.src || location.href.replace(/[^/]*$/, "assets/")).href;
document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector('script[src*="feedback.js"]')) return;   // the page loads it itself (AI Access)
  const s = document.createElement("script");
  s.src = FB_SRC;
  document.body.appendChild(s);
});
