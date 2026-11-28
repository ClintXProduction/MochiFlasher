(function () {
  let cfg = CLTX4.loadConfig();
  let activeCat = "branding";
  let pinOk = !cfg.adminPin;

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function toast(msg, ok) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.style.color = ok ? "var(--ok)" : "var(--warn)";
    t.classList.remove("hidden");
    setTimeout(() => t.classList.add("hidden"), 2200);
  }

  function gate() {
    if (pinOk) {
      $("#pinGate")?.classList.add("hidden");
      $("#adminApp")?.classList.remove("hidden");
      return;
    }
    $("#pinGate")?.classList.remove("hidden");
    $("#adminApp")?.classList.add("hidden");
  }

  function renderSidebar() {
    const nav = $("#sideNav");
    if (!nav) return;
    nav.innerHTML = CLTX4.FEATURE_CATS.map((c) => {
      const count =
        c.id === "firmware" || c.id === "import"
          ? ""
          : ` <span class="faint">(${CLTX4.FEATURES.filter((f) => f.cat === c.id).length})</span>`;
      return `<button type="button" data-cat="${c.id}" class="${c.id === activeCat ? "active" : ""}">${c.label}${count}</button>`;
    }).join("");
    $$("[data-cat]", nav).forEach((b) =>
      b.addEventListener("click", () => {
        activeCat = b.dataset.cat;
        renderSidebar();
        renderMain();
      })
    );
  }

  function controlHtml(f) {
    const val = cfg[f.id] !== undefined ? cfg[f.id] : f.def;
    if (f.type === "toggle") {
      return `<label class="checkbox-row"><input type="checkbox" data-feat="${f.id}" ${val ? "checked" : ""}/> Enabled</label>`;
    }
    if (f.type === "select") {
      return `<select data-feat="${f.id}">${(f.options || [])
        .map((o) => `<option value="${o}" ${String(val) === String(o) ? "selected" : ""}>${o}</option>`)
        .join("")}</select>`;
    }
    if (f.type === "range") {
      return `<div class="flex items-center gap-2"><input type="range" data-feat="${f.id}" min="${f.min}" max="${f.max}" value="${val}" style="flex:1"/><span class="mono text-xs" data-range-val="${f.id}">${val}</span></div>`;
    }
    if (f.type === "color") {
      return `<div class="flex items-center gap-2"><input type="color" data-feat="${f.id}" value="${val || "#00E676"}"/><input type="text" data-feat-text="${f.id}" value="${val || ""}" style="flex:1"/></div>`;
    }
    if (f.type === "textarea") {
      return `<textarea data-feat="${f.id}" rows="3">${String(val ?? "")}</textarea>`;
    }
    return `<input type="text" data-feat="${f.id}" value="${String(val ?? "").replace(/"/g, "&quot;")}"/>`;
  }

  function bindControls(root) {
    $$("[data-feat]", root).forEach((el) => {
      const id = el.dataset.feat;
      const apply = () => {
        let v;
        if (el.type === "checkbox") v = el.checked;
        else if (el.type === "range" || el.type === "number") v = Number(el.value);
        else v = el.value;
        cfg[id] = v;
        const rv = $(`[data-range-val="${id}"]`);
        if (rv) rv.textContent = v;
        if (el.type === "color") {
          const t = $(`[data-feat-text="${id}"]`);
          if (t) t.value = v;
        }
      };
      el.addEventListener("input", apply);
      el.addEventListener("change", apply);
    });
    $$("[data-feat-text]", root).forEach((el) => {
      el.addEventListener("change", () => {
        const id = el.dataset.featText;
        cfg[id] = el.value;
        const c = $(`input[type="color"][data-feat="${id}"]`);
        if (c) c.value = el.value;
      });
    });
  }

  function renderMain() {
    const main = $("#adminMain");
    if (!main) return;
    const cat = CLTX4.FEATURE_CATS.find((c) => c.id === activeCat);

    if (activeCat === "firmware") {
      main.innerHTML = `
        <h1>Firmware catalog</h1>
        <p class="muted text-sm mt-1">Static catalog baked into <code class="mono">js/data.js</code>. Edit that file to add releases for GitHub Pages.</p>
        <div class="grid gap-3 mt-4">
          ${CLTX4.FIRMWARES.map(
            (f) => `<div class="panel panel-body">
              <div class="flex justify-between"><strong>${f.name}</strong><span class="badge">${f.version}</span></div>
              <p class="mono text-xs muted mt-2">${f.fileName} · ${f.flashAddress} · ${CLTX4.formatBytes(f.sizeBytes)}</p>
              <p class="text-sm muted mt-2">${f.releaseNotes}</p>
            </div>`
          ).join("")}
        </div>
        <div class="alert alert-warn mt-4 text-sm"><span>ℹ</span><span>This static zip has no server. OTA upload and remote catalogs require your own backend.</span></div>`;
      return;
    }

    if (activeCat === "import") {
      main.innerHTML = `
        <h1>Import / Export</h1>
        <p class="muted text-sm mt-1">${CLTX4.FEATURES.length}+ feature settings can be exported as JSON and re-imported on any browser.</p>
        <div class="grid gap-3 mt-4" style="max-width:40rem">
          <button type="button" class="btn btn-primary" id="exportCfg">Export config JSON</button>
          <button type="button" class="btn" id="importCfg">Import config JSON</button>
          <input type="file" id="importFile" accept="application/json,.json" class="hidden"/>
          <button type="button" class="btn" id="resetCfg">Reset all features to defaults</button>
          <button type="button" class="btn" id="clearMetrics">Clear local metrics</button>
        </div>
        <pre id="cfgPreview" class="panel panel-body mono text-xs mt-4" style="max-height:20rem;overflow:auto;white-space:pre-wrap"></pre>`;
      $("#exportCfg").onclick = () => {
        if (cfg.lockThemeExport === false) {
          toast("Export disabled in safety settings", false);
          return;
        }
        const blob = new Blob([JSON.stringify(cfg, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "cltx4-config.json";
        a.click();
        toast("Config exported", true);
      };
      $("#importCfg").onclick = () => $("#importFile").click();
      $("#importFile").onchange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const text = await file.text();
          const data = JSON.parse(text);
          cfg = { ...cfg, ...data };
          $("#cfgPreview").textContent = JSON.stringify(cfg, null, 2);
          toast("Config loaded — click Save to persist", true);
        } catch {
          toast("Invalid JSON", false);
        }
      };
      $("#resetCfg").onclick = () => {
        if (cfg.lockReset === false) {
          toast("Reset disabled", false);
          return;
        }
        if (!confirm("Reset all admin features to defaults?")) return;
        localStorage.removeItem(CLTX4.STORAGE_KEY);
        cfg = CLTX4.loadConfig();
        toast("Defaults restored — click Save", true);
        renderMain();
      };
      $("#clearMetrics").onclick = () => {
        localStorage.removeItem(CLTX4.METRICS_KEY);
        toast("Metrics cleared", true);
        renderMetrics();
      };
      $("#cfgPreview").textContent = JSON.stringify(cfg, null, 2);
      return;
    }

    const feats = CLTX4.FEATURES.filter((f) => f.cat === activeCat);
    main.innerHTML = `
      <div class="flex justify-between items-center flex-wrap gap-2">
        <div>
          <h1>${cat ? cat.label : activeCat}</h1>
          <p class="muted text-sm mt-1">${feats.length} features in this category · ${CLTX4.FEATURES.length} total</p>
        </div>
        <div class="flex gap-2">
          <button type="button" class="btn btn-primary" id="saveBtn">Save changes</button>
          <a class="btn" href="index.html">Open public site</a>
        </div>
      </div>
      <div class="feature-grid mt-4">
        ${feats
          .map(
            (f) => `<div class="feature-card">
              <div class="title">${f.label}</div>
              <div class="desc">${f.desc}</div>
              <div class="control field">${controlHtml(f)}</div>
              <p class="mono text-xs faint mt-2">${f.id}</p>
            </div>`
          )
          .join("")}
      </div>`;
    bindControls(main);
    $("#saveBtn").onclick = save;
  }

  function renderMetrics() {
    const host = $("#metricsBar");
    if (!host || cfg.showMetricsInAdmin === false) {
      if (host) host.classList.add("hidden");
      return;
    }
    host.classList.remove("hidden");
    const m = CLTX4.loadMetrics();
    host.innerHTML = `
      <div class="stat-card"><div class="label">Page views</div><div class="value">${m.views || 0}</div></div>
      <div class="stat-card"><div class="label">Flash sessions</div><div class="value">${m.flashes || 0}</div></div>
      <div class="stat-card"><div class="label">Serial opens</div><div class="value">${m.serial || 0}</div></div>
      <div class="stat-card"><div class="label">Features</div><div class="value">${CLTX4.FEATURES.length}</div></div>`;
  }

  function save() {
    if (cfg.persistConfig === false) {
      toast("Persistence disabled in safety settings", false);
      return;
    }
    CLTX4.saveConfig(cfg);
    CLTX4.applyTheme(cfg);
    toast("Saved to localStorage", true);
    renderMetrics();
  }

  function wire() {
    CLTX4.applyTheme(cfg);
    gate();
    $("#pinSubmit")?.addEventListener("click", () => {
      const v = $("#pinInput")?.value || "";
      if (v === String(cfg.adminPin || "")) {
        pinOk = true;
        gate();
        boot();
      } else toast("Wrong PIN", false);
    });
    if (pinOk) boot();
  }

  function boot() {
    renderSidebar();
    renderMain();
    renderMetrics();
    $("#featureCount") && ($("#featureCount").textContent = CLTX4.FEATURES.length + "+ features");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
})();
