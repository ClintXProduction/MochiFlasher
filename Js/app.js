(function () {
  const cfg = CLTX4.loadConfig();
  CLTX4.applyTheme(cfg);

  if (cfg.trackViews !== false) {
    const m = CLTX4.loadMetrics();
    m.views = (m.views || 0) + 1;
    CLTX4.saveMetrics(m);
  }

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  let view = cfg.defaultView === "flasher" ? "flasher" : "boards";
  let diagramId = "full";
  let source = "cloud";
  let fwId = CLTX4.FIRMWARES[0].id;
  let stage = "idle";
  let percent = 0;
  let linked = false;
  let monitorOn = false;
  let localBin = null;
  let guideLang = cfg.guideLangDefault || "both";
  let logs = [];
  let runToken = 0;
  let baud = Number(cfg.defaultBaudRate) || 115200;
  let mode = cfg.defaultFlashMode || "dio";
  let freq = cfg.defaultFlashFreq || "80m";
  let size = cfg.defaultFlashSize || "16MB";
  let erase = false;
  let offset = "0x0";
  let uart = cfg.serialDefaultEnding || "LF";
  let faceMood = 0;

  function firmware() {
    return CLTX4.FIRMWARES.find((f) => f.id === fwId) || CLTX4.FIRMWARES[0];
  }

  function stamp() {
    return new Date().toLocaleTimeString(undefined, { hour12: false });
  }

  function push(level, text) {
    logs.push({ id: Date.now() + "-" + logs.length, time: stamp(), level, text });
    const max = Number(cfg.logMaxLines) || 180;
    if (logs.length > max) logs = logs.slice(-max);
    renderLog();
  }

  function wait(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  function setView(v) {
    view = v;
    $$(".view").forEach((el) => el.classList.toggle("active", el.dataset.view === v));
    $$("[data-nav]").forEach((el) => el.classList.toggle("active", el.dataset.nav === v));
  }

  function renderLog() {
    const box = $("#logBox");
    if (!box) return;
    box.innerHTML = logs.length
      ? logs
          .map(
            (l) =>
              `<div class="log-line"><span class="log-time">[${l.time}]</span><span class="log-${l.level}">${escapeHtml(
                l.text
              )}</span></div>`
          )
          .join("")
      : `<p class="faint">Output cleared.</p>`;
    if (cfg.autoScrollLog !== false) box.scrollTop = box.scrollHeight;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function diagramSvg(id) {
    const ink = "var(--ink)";
    const muted = "var(--muted)";
    const accent = "var(--accent)";
    const line = "var(--line)";
    const surface = "var(--elevated)";
    const chip = (x, y) => `
      <rect x="${x}" y="${y}" width="148" height="92" rx="2" fill="${surface}" stroke="${accent}" stroke-width="1.5"/>
      <text x="${x + 74}" y="${y + 28}" text-anchor="middle" fill="${accent}" font-size="11" font-family="monospace">ESP32-C5</text>
      <text x="${x + 74}" y="${y + 46}" text-anchor="middle" fill="${ink}" font-size="13">N16R8</text>
      <text x="${x + 74}" y="${y + 66}" text-anchor="middle" fill="${muted}" font-size="9" font-family="monospace">RISC-V · Wi-Fi 6</text>`;
    if (id === "oled") {
      return `<svg viewBox="0 0 640 360"><rect width="640" height="360" fill="#07140f"/>${chip(360, 130)}
        <rect x="48" y="78" width="220" height="150" rx="2" fill="#0a1c14" stroke="${accent}"/>
        <rect x="68" y="98" width="180" height="90" fill="#07140f" stroke="${line}"/>
        <circle cx="130" cy="140" r="6" fill="${accent}"/><circle cx="186" cy="140" r="6" fill="${accent}"/>
        <path d="M118 162 H198" stroke="${accent}" stroke-width="3"/>
        <text x="158" y="214" text-anchor="middle" fill="${muted}" font-size="11" font-family="monospace">0.96" I2C</text></svg>`;
    }
    if (id === "buttons") {
      return `<svg viewBox="0 0 640 360"><rect width="640" height="360" fill="#07140f"/>${chip(380, 130)}
        ${[70, 150, 230]
          .map(
            (y, i) =>
              `<circle cx="120" cy="${y}" r="28" fill="${surface}" stroke="${accent}"/><text x="120" y="${
                y + 4
              }" text-anchor="middle" fill="${ink}" font-size="11" font-family="monospace">${["UP", "SELECT", "DOWN"][i]}</text>`
          )
          .join("")}</svg>`;
    }
    if (id === "ir") {
      return `<svg viewBox="0 0 640 360"><rect width="640" height="360" fill="#07140f"/>${chip(360, 130)}
        <rect x="56" y="90" width="90" height="150" rx="2" fill="${surface}" stroke="${accent}"/>
        <text x="101" y="130" text-anchor="middle" fill="${ink}">TX</text>
        <text x="101" y="152" text-anchor="middle" fill="${muted}" font-size="11" font-family="monospace">GPIO4</text>
        <rect x="180" y="90" width="90" height="150" rx="2" fill="${surface}" stroke="${line}"/>
        <text x="225" y="130" text-anchor="middle" fill="${ink}">RX</text>
        <text x="225" y="152" text-anchor="middle" fill="${muted}" font-size="11" font-family="monospace">GPIO5</text></svg>`;
    }
    if (id === "usb") {
      return `<svg viewBox="0 0 640 360"><rect width="640" height="360" fill="#07140f"/>${chip(340, 124)}
        <rect x="70" y="120" width="160" height="90" rx="8" fill="${surface}" stroke="${accent}"/>
        <rect x="96" y="146" width="70" height="28" rx="6" fill="#07140f" stroke="${line}"/>
        <text x="150" y="196" text-anchor="middle" fill="${muted}" font-size="11" font-family="monospace">USB-C DATA</text></svg>`;
    }
    return `<svg viewBox="0 0 640 360"><rect width="640" height="360" fill="#07140f"/>${chip(246, 124)}
      <rect x="36" y="36" width="150" height="64" fill="${surface}" stroke="${line}"/><text x="48" y="64" fill="${ink}" font-size="13">OLED 128×64</text><text x="48" y="84" fill="${muted}" font-size="11" font-family="monospace">SDA 6 · SCL 7</text>
      <rect x="454" y="36" width="150" height="64" fill="${surface}" stroke="${line}"/><text x="466" y="64" fill="${ink}" font-size="13">IR pair</text><text x="466" y="84" fill="${muted}" font-size="11" font-family="monospace">TX 4 · RX 5</text>
      <rect x="36" y="250" width="150" height="64" fill="${surface}" stroke="${line}"/><text x="48" y="278" fill="${ink}" font-size="13">Buttons</text><text x="48" y="298" fill="${muted}" font-size="11" font-family="monospace">2 · 0 · 3</text>
      <rect x="454" y="250" width="150" height="64" fill="${surface}" stroke="${line}"/><text x="466" y="278" fill="${ink}" font-size="13">USB-C</text><text x="466" y="298" fill="${muted}" font-size="11" font-family="monospace">data + EN</text></svg>`;
  }

  function renderDiagram() {
    const d = CLTX4.DIAGRAMS.find((x) => x.id === diagramId) || CLTX4.DIAGRAMS[0];
    const wrap = $("#diagramArt");
    const title = $("#diagramTitle");
    const sub = $("#diagramSub");
    const pins = $("#pinGrid");
    if (wrap) wrap.innerHTML = diagramSvg(d.id);
    if (title) title.textContent = d.title;
    if (sub) sub.textContent = d.subtitle;
    if (pins && cfg.showPinList !== false) {
      pins.innerHTML = d.pins
        .map((p) => `<div class="pin-item"><span class="muted">${escapeHtml(p.name)}</span><span>${escapeHtml(p.wire)}</span></div>`)
        .join("");
    }
    $$("[data-diagram]").forEach((b) => b.classList.toggle("active", b.dataset.diagram === d.id));
  }

  function renderFirmwareCard() {
    const fw = firmware();
    const el = $("#firmwareCard");
    if (!el) return;
    el.innerHTML = `
      <div class="flex justify-between gap-3">
        <div>
          <h2>${escapeHtml(fw.name)}</h2>
          <p class="mono text-xs muted mt-1">v${escapeHtml(fw.version)} · ${escapeHtml(fw.chipFamily)} · ${escapeHtml(fw.fileName)}</p>
        </div>
      </div>
      <div class="grid grid-3 mt-3 text-xs mono" style="border-top:1px solid var(--line);padding-top:0.75rem">
        <div><div class="faint">Offset</div><div class="mt-1">${escapeHtml(fw.flashAddress)}</div></div>
        <div><div class="faint">Size</div><div class="mt-1">${CLTX4.formatBytes(fw.sizeBytes)}</div></div>
        <div><div class="faint">SHA-256</div><div class="mt-1" title="${escapeHtml(fw.sha256)}">${
          cfg.showShaPreview === false ? "—" : escapeHtml(fw.sha256.slice(0, 12))
        }</div></div>
      </div>
      ${
        cfg.showReleaseNotes === false
          ? ""
          : `<div class="mt-3" style="border-top:1px solid var(--line);padding-top:0.75rem">
        <p class="mono text-xs faint" style="text-transform:uppercase;letter-spacing:0.06em">Release notes</p>
        <p class="text-xs muted mt-1">${escapeHtml(fw.releaseNotes)}</p>
      </div>`
      }
      <p class="alert alert-warn mt-3 text-xs"><span>⚠</span><span><strong class="warn">Warning:</strong> On a real board, do not unplug until you see the <strong class="ok">green success</strong> line.</span></p>`;
  }

  function renderGuides() {
    const host = $("#levelGuides");
    if (!host || cfg.showLevelGuide === false) return;
    const keys = guideLang === "both" ? ["english", "tagalog"] : [guideLang];
    host.className = "grid gap-3" + (keys.length === 2 ? " grid-2" : "");
    host.innerHTML = keys
      .map((k) => {
        const rows = CLTX4.LEVEL_GUIDES[k] || [];
        return `<article class="panel panel-elevated">
          <div class="panel-head"><strong>${k === "english" ? "English" : "Tagalog"} guide</strong></div>
          <ul style="list-style:none;padding:0.75rem">
            ${rows
              .map(
                (r) =>
                  `<li style="display:grid;grid-template-columns:1fr auto;gap:0.25rem 0.5rem;font-size:0.75rem;margin-bottom:0.5rem">
                <span>${escapeHtml(r.level)}</span><span class="accent mono">${escapeHtml(r.xp)}</span>
                <span class="muted" style="grid-column:1/-1">${escapeHtml(r.detail)}</span>
              </li>`
              )
              .join("")}
          </ul>
        </article>`;
      })
      .join("");
    $$("[data-guide-lang]").forEach((b) => b.classList.toggle("active", b.dataset.guideLang === guideLang));
  }

  function renderFace() {
    const el = $("#chipFace");
    if (!el || cfg.showChipFace === false) return;
    const moods = ["idle", "blink", "wink", "hop", "scan"];
    const mood = stage === "flashing" ? "scan" : stage === "complete" ? "hop" : moods[faceMood % moods.length];
    const left = mood !== "blink";
    const right = mood !== "blink" && mood !== "wink";
    const hop = mood === "hop" ? -6 : 0;
    el.innerHTML = `<svg viewBox="0 0 160 120" width="140" height="105" aria-hidden="true">
      <rect x="18" y="${22 + hop}" width="124" height="78" rx="3" fill="#07140f" stroke="#00E676" stroke-width="1.5"/>
      ${left ? `<rect x="47" y="${52 + hop}" width="10" height="12" fill="#00E676"/>` : `<path d="M42 ${58 + hop} H62" stroke="#00E676" stroke-width="2.5"/>`}
      ${right ? `<rect x="103" y="${52 + hop}" width="10" height="12" fill="#00E676"/>` : `<path d="M98 ${58 + hop} H118" stroke="#00E676" stroke-width="2.5"/>`}
      <path d="${mood === "hop" ? `M58 ${82 + hop} Q80 ${96 + hop} 102 ${82 + hop}` : `M60 ${84 + hop} H100`}" fill="none" stroke="#00E676" stroke-width="2.5"/>
    </svg>`;
  }

  function renderProgress() {
    const bar = $("#progressBar");
    const label = $("#progressLabel");
    const msg = $("#progressMsg");
    if (bar) bar.style.width = percent + "%";
    if (label) label.textContent = stage + " · " + percent + "%";
    if (msg) msg.textContent =
      stage === "idle"
        ? "Ready to connect an ESP32-C5 over Web Serial."
        : stage === "complete"
          ? "Flash complete. Image verified and the board restarted."
          : "Working…";
    const warn = $("#flashWarn");
    const ok = $("#flashOk");
    if (warn) warn.classList.toggle("hidden", !(stage === "flashing" && cfg.warnUnplug !== false));
    if (ok) ok.classList.toggle("hidden", !(stage === "complete" && cfg.successBanner !== false));
    const flashBtn = $("#flashBtn");
    if (flashBtn) {
      flashBtn.disabled = stage === "connecting" || stage === "downloading" || stage === "flashing" || source === "ota";
      flashBtn.innerHTML = linked ? "Flash firmware now" : "Connect & flash ESP32-C5";
    }
    $("#disconnectBtn")?.classList.toggle("hidden", !linked);
    const sessions = CLTX4.loadMetrics().flashes || 0;
    const sc = $("#sessionCount");
    if (sc && cfg.showSessionCounter !== false) sc.textContent = sessions + " preview session" + (sessions === 1 ? "" : "s");
    const mac = $("#macLine");
    if (mac) mac.textContent = linked ? "ESP32-C5 · " + (cfg.fakeMac || "7C:DF:A1:4E:19:C5") : "ESP32-C5 target";
  }

  function renderSourceTabs() {
    $$("[data-source]").forEach((b) => b.classList.toggle("active", b.dataset.source === source));
    $("#cloudPane")?.classList.toggle("hidden", source !== "cloud");
    $("#localPane")?.classList.toggle("hidden", source !== "local");
    $("#otaPane")?.classList.toggle("hidden", source !== "ota");
  }

  async function doFlash() {
    if (source === "local" && !localBin) {
      push("warn", "Drop a .bin file before flashing.");
      return;
    }
    if (source === "ota") {
      push("warn", "No OTA image is published in this static build.");
      return;
    }
    if (cfg.confirmBeforeFlash && !confirm("Start flash session?")) return;

    const token = ++runToken;
    const fw = firmware();
    const label = source === "local" && localBin ? localBin.name : fw.fileName;
    const address = source === "local" ? offset || "0x0" : fw.flashAddress;
    const total = source === "local" && localBin ? localBin.size : fw.sizeBytes;
    const speed = Number(cfg.flashAnimSpeed) || 280;

    linked = true;
    stage = "connecting";
    percent = 4;
    renderProgress();
    push("serial", "Opening port at " + baud + " baud.");
    await wait(speed + 100);
    if (runToken !== token) return;

    if (cfg.mockChipDetect !== false) {
      push("success", "Detected ESP32-C5 (MAC " + (cfg.fakeMac || "7C:DF:A1:4E:19:C5") + ", flash " + size + ").");
    }
    stage = "downloading";
    percent = 12;
    renderProgress();
    push("info", "Image " + label + " → " + address + " · " + String(mode).toUpperCase() + " " + freq + " · " + size + ".");
    await wait(speed);
    if (runToken !== token) return;
    if (erase) push("warn", "Erase-before-write armed for this preview only. The chip is not erased.");

    stage = "flashing";
    const steps = [18, 31, 47, 63, 78, 91];
    for (const p of steps) {
      if (runToken !== token) return;
      percent = p;
      renderProgress();
      await wait(speed);
    }
    if (runToken !== token) return;
    if (cfg.mockMd5 !== false) push("serial", "MD5 of written range matches the image digest.");
    if (cfg.mockHardReset !== false) push("serial", "Hard reset via EN.");
    percent = 100;
    stage = "complete";
    renderProgress();
    if (cfg.previewDisclaimer !== false) {
      push("success", "Session finished for " + label + ". No bytes were written to a physical chip.");
    } else {
      push("success", "Session finished for " + label + ".");
    }
    if (cfg.trackFlashes !== false) {
      const m = CLTX4.loadMetrics();
      m.flashes = (m.flashes || 0) + 1;
      CLTX4.saveMetrics(m);
    }
    renderProgress();
    if (cfg.serialAutoConnect) {
      monitorOn = true;
      $("#monitorBtn").textContent = "Pause monitor";
      $("#cmdInput").disabled = false;
      $("#sendBtn").disabled = false;
    }
  }

  function disconnect() {
    runToken++;
    linked = false;
    monitorOn = false;
    stage = "idle";
    percent = 0;
    push("info", "Serial session closed.");
    renderProgress();
    $("#monitorBtn").textContent = "Connect serial monitor";
    $("#cmdInput").disabled = true;
    $("#sendBtn").disabled = true;
  }

  function sendCmd(e) {
    e.preventDefault();
    if (!monitorOn) return;
    const input = $("#cmdInput");
    const text = (input.value || "").trim();
    if (!text) return;
    if (cfg.serialEcho !== false) push("serial", "> " + text);
    const key = text.toLowerCase();
    if (key === "help" && cfg.cmdHelp !== false) push("info", "Commands: help, status, version, mood, clear.");
    else if (key === "status" && cfg.cmdStatus !== false) push("success", "ESP32-C5-N16R8 · link up · OLED ok · buttons idle.");
    else if (key === "version" && cfg.cmdVersion !== false) push("info", firmware().name + " v" + firmware().version);
    else if (key === "mood" && cfg.cmdMood !== false) {
      faceMood++;
      renderFace();
      push("success", "Face pack cycled.");
    } else if (key === "clear" && cfg.cmdClear !== false) {
      logs = [];
      renderLog();
    } else push("warn", 'Unknown lab command "' + text + '". Try help.');
    input.value = "";
  }

  async function onFile(file) {
    if (!file) {
      localBin = null;
      $("#localMeta").textContent = "Merged image at 0x0, or app at 0x10000";
      return;
    }
    const max = (Number(cfg.maxBinMb) || 16) * 1024 * 1024;
    if (file.size === 0) {
      push("error", "File is empty.");
      return;
    }
    if (file.size > max) {
      push("error", "File exceeds " + cfg.maxBinMb + " MB limit.");
      return;
    }
    const buf = await file.arrayBuffer();
    const digest = await crypto.subtle.digest("SHA-256", buf);
    const hash = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
    localBin = { name: file.name, size: file.size, hash };
    $("#localName").textContent = file.name;
    $("#localMeta").textContent = CLTX4.formatBytes(file.size) + " · SHA-256 " + hash.slice(0, 12);
    push("info", 'Loaded local file "' + file.name + '".');
  }

  function wire() {
    // branding
    const brand = cfg.brandName || "CLTX4";
    $$("[data-brand]").forEach((el) => (el.textContent = brand));
    if (cfg.logoText) $$("[data-logo]").forEach((el) => (el.textContent = cfg.logoText));
    if (cfg.heroTitle) $("#heroTitle") && ($("#heroTitle").textContent = cfg.heroTitle);
    if (cfg.heroSubtitle) $("#heroSub") && ($("#heroSub").textContent = cfg.heroSubtitle);
    if (cfg.footerNote) $("#footerNote") && ($("#footerNote").textContent = cfg.footerNote);
    if (cfg.pageTitle) document.title = cfg.pageTitle;
    if (cfg.creatorCredit) $("#creatorCredit") && ($("#creatorCredit").textContent = cfg.creatorCredit);
    if (cfg.announcementText && cfg.showAnnouncement !== false) {
      const a = $("#announce");
      if (a) {
        a.classList.remove("hidden");
        a.textContent = cfg.announcementText;
      }
    }
    if (cfg.showAdminLink === false) $("#adminLink")?.classList.add("hidden");

    // layout toggles
    if (cfg.showSerialMonitor === false) $("#serialSection")?.classList.add("hidden");
    if (cfg.showFlashGuide === false) $("#guideSection")?.classList.add("hidden");
    if (cfg.showLevelGuide === false) $("#levelPanel")?.classList.add("hidden");
    if (cfg.showLabStatus === false) $("#statusPanel")?.classList.add("hidden");
    if (cfg.allowLocalBin === false) $$('[data-source="local"]').forEach((b) => b.classList.add("hidden"));
    if (cfg.allowOtaTab === false) $$('[data-source="ota"]').forEach((b) => b.classList.add("hidden"));
    if (cfg.allowErase === false) $("#eraseRow")?.classList.add("hidden");

    // nav
    $$("[data-nav]").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (btn.dataset.nav === "flasher" && cfg.showBoardNotice !== false) openNotice();
        setView(btn.dataset.nav);
      })
    );
    $("#openFlasher")?.addEventListener("click", () => {
      if (cfg.showBoardNotice !== false) openNotice();
      setView("flasher");
    });
    $("#backBoards")?.addEventListener("click", () => setView("boards"));

    // diagrams
    $$("[data-diagram]").forEach((b) =>
      b.addEventListener("click", () => {
        diagramId = b.dataset.diagram;
        renderDiagram();
      })
    );
    $("#zoomDiagram")?.addEventListener("click", () => {
      if (cfg.allowDiagramZoom === false) return;
      const d = CLTX4.DIAGRAMS.find((x) => x.id === diagramId);
      $("#zoomBody").innerHTML = diagramSvg(d.id);
      $("#zoomTitle").textContent = d.title;
      $("#zoomModal").classList.remove("hidden");
    });
    $("#closeZoom")?.addEventListener("click", () => $("#zoomModal").classList.add("hidden"));
    $("#zoomModal")?.addEventListener("click", (e) => {
      if (e.target.id === "zoomModal") $("#zoomModal").classList.add("hidden");
    });

    // notice
    function openNotice() {
      $("#noticeModal")?.classList.remove("hidden");
    }
    $("#closeNotice")?.addEventListener("click", () => $("#noticeModal").classList.add("hidden"));
    $("#ackNotice")?.addEventListener("click", () => $("#noticeModal").classList.add("hidden"));
    $("#boardCheck")?.addEventListener("click", openNotice);

    // source tabs
    $$("[data-source]").forEach((b) =>
      b.addEventListener("click", () => {
        source = b.dataset.source;
        renderSourceTabs();
      })
    );

    // firmware select
    const sel = $("#fwSelect");
    if (sel) {
      sel.innerHTML = CLTX4.FIRMWARES.map(
        (f) =>
          `<option value="${f.id}">${escapeHtml(f.name)} (${escapeHtml(f.version)}) · ${escapeHtml(f.flashAddress)} · ${CLTX4.formatBytes(
            f.sizeBytes
          )}</option>`
      ).join("");
      sel.addEventListener("change", () => {
        fwId = sel.value;
        renderFirmwareCard();
      });
    }

    // settings
    $("#baudSelect")?.addEventListener("change", (e) => (baud = Number(e.target.value)));
    $("#modeSelect")?.addEventListener("change", (e) => (mode = e.target.value));
    $("#freqSelect")?.addEventListener("change", (e) => (freq = e.target.value));
    $("#sizeSelect")?.addEventListener("change", (e) => (size = e.target.value));
    $("#eraseCheck")?.addEventListener("change", (e) => (erase = e.target.checked));
    $("#offsetInput")?.addEventListener("input", (e) => (offset = e.target.value));

    // local file
    const dz = $("#dropzone");
    const fileInput = $("#fileInput");
    dz?.addEventListener("click", () => fileInput?.click());
    fileInput?.addEventListener("change", (e) => onFile(e.target.files?.[0] || null));
    dz?.addEventListener("dragover", (e) => {
      e.preventDefault();
      dz.classList.add("drag");
    });
    dz?.addEventListener("dragleave", () => dz.classList.remove("drag"));
    dz?.addEventListener("drop", (e) => {
      e.preventDefault();
      dz.classList.remove("drag");
      onFile(e.dataTransfer.files?.[0] || null);
    });

    $("#flashBtn")?.addEventListener("click", () => doFlash());
    $("#disconnectBtn")?.addEventListener("click", disconnect);
    $("#clearLog")?.addEventListener("click", () => {
      logs = [];
      renderLog();
    });
    $("#releaseCard")?.addEventListener("click", () => {
      if (cfg.downloadReleaseCard === false) return;
      const fw = firmware();
      const text = ["CLTX4 release card", fw.name, "v" + fw.version, fw.fileName, fw.flashAddress, fw.sha256, fw.releaseNotes, "Static preview — no binary bundled."].join(
        "\n"
      );
      const blob = new Blob([text], { type: "text/plain" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "cltx4-release-card.txt";
      a.click();
      push("info", "Downloaded release card.");
    });

    // serial
    $("#monitorBtn")?.addEventListener("click", () => {
      monitorOn = !monitorOn;
      $("#monitorBtn").textContent = monitorOn ? "Pause monitor" : "Connect serial monitor";
      $("#cmdInput").disabled = !monitorOn;
      $("#sendBtn").disabled = !monitorOn;
      if (monitorOn && cfg.trackSerial !== false) {
        const m = CLTX4.loadMetrics();
        m.serial = (m.serial || 0) + 1;
        CLTX4.saveMetrics(m);
        push("success", "Monitor attached to the preview UART.");
      } else if (!monitorOn) push("info", "Monitor paused.");
    });
    $("#cmdForm")?.addEventListener("submit", sendCmd);
    $("#uartEnding")?.addEventListener("change", (e) => (uart = e.target.value));

    // guides
    $$("[data-guide-lang]").forEach((b) =>
      b.addEventListener("click", () => {
        guideLang = b.dataset.guideLang;
        renderGuides();
      })
    );

    // boot log
    push("info", cfg.customBootLog || "CLTX4 ESP32-C5 WebFlasher ready. Preview session does not write a chip.");

    // face timer
    if (cfg.showChipFace !== false && cfg.reduceMotion !== true) {
      setInterval(() => {
        if (stage === "idle") {
          faceMood++;
          renderFace();
        }
      }, Number(cfg.faceMoodCycleMs) || 1600);
    }

    // initial render
    setView(view);
    renderDiagram();
    renderFirmwareCard();
    renderGuides();
    renderFace();
    renderProgress();
    renderSourceTabs();
    renderLog();

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        $("#zoomModal")?.classList.add("hidden");
        $("#noticeModal")?.classList.add("hidden");
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
})();
