/* CLTX4 shared defaults & feature registry */
window.CLTX4 = window.CLTX4 || {};

CLTX4.DEFAULT_CONFIG = {
  brandName: "CLTX4",
  creatorCredit: "lab build",
  heroTitle: "CLTX4 ESP32-C5 WebFlasher",
  heroSubtitle: "Flash pre-configured ESP32-C5 lab firmware from the browser. Inspect the pinout, pick a build, and run a session in one click.",
  footerNote: "CLTX4 · ESP32-C5 Web Serial flasher · Lab images only. Flash boards you own.",
  announcementText: "",
  accentColor: "#00E676",
  canvasColor: "#06120E",
  surfaceColor: "#0C1914",
  themeMode: "dark",
  defaultBaudRate: 115200,
  defaultFlashMode: "dio",
  defaultFlashFreq: "80m",
  defaultFlashSize: "16MB",
  showBoards: true,
  showDiagrams: true,
  showSerialMonitor: true,
  showFlashGuide: true,
  showLevelGuide: true,
  showLabStatus: true,
  showBoardNotice: true,
  allowLocalBin: true,
  allowOtaTab: true,
  allowErase: true,
  previewOnly: true,
  requireChrome: false,
  maxBinMb: 16,
};

CLTX4.FIRMWARES = [
  {
    id: "cltx4-lab-1",
    name: "CLTX4 Lab Default",
    version: "1.4.0",
    chipFamily: "ESP32-C5",
    fileName: "cltx4-esp32c5.bin",
    flashAddress: "0x0",
    sizeBytes: 1245184,
    sha256: "a7c31e90b4d2186f0c55aa91e2b704d8c1f6a093b7e24d55c80a11f2d6e94817",
    releaseNotes: "Merged lab image for ESP32-C5-N16R8. OLED buddy, buttons, IR learn, USB serial console.",
    baudRate: 115200,
    flashMode: "dio",
    flashFreq: "80m",
    flashSize: "16MB",
    active: true,
  },
  {
    id: "cltx4-faces",
    name: "CLTX4 Face Pack",
    version: "1.4.2",
    chipFamily: "ESP32-C5",
    fileName: "cltx4-faces.bin",
    flashAddress: "0x0",
    sizeBytes: 1310720,
    sha256: "19de44a0c8b77215aa03f6e91d204c77b5a8e3310f6c92d4ab17e508c3d61b90",
    releaseNotes: "Lab core plus extra OLED moods and a longer Dino Hop loop. Not for DOIT ESPC5-32 (H4).",
    baudRate: 115200,
    flashMode: "dio",
    flashFreq: "80m",
    flashSize: "16MB",
    active: true,
  },
];

CLTX4.DIAGRAMS = [
  {
    id: "full",
    label: "Full wiring",
    title: "CLTX4 Wi-Fi 6 board — complete pin map",
    subtitle: "ESP32-C5-N16R8 with 0.96\" OLED, buttons, and IR.",
    pins: [
      { name: "OLED SDA", wire: "GPIO6" },
      { name: "OLED SCL", wire: "GPIO7" },
      { name: "UP", wire: "GPIO2" },
      { name: "SELECT", wire: "GPIO0" },
      { name: "DOWN", wire: "GPIO3" },
      { name: "IR TX", wire: "GPIO4" },
      { name: "IR RX", wire: "GPIO5" },
      { name: "3V3 / GND", wire: "rails" },
    ],
  },
  {
    id: "oled",
    label: "0.96\" OLED",
    title: "0.96\" OLED 128×64 I2C",
    subtitle: "SDA → GPIO6 · SCL → GPIO7 · VCC → 3V3 · GND → GND",
    pins: [
      { name: "SDA", wire: "GPIO6" },
      { name: "SCL", wire: "GPIO7" },
      { name: "VCC", wire: "3V3" },
      { name: "GND", wire: "GND" },
    ],
  },
  {
    id: "buttons",
    label: "Buttons",
    title: "Navigation buttons",
    subtitle: "UP → GPIO2 · SELECT → GPIO0 · DOWN → GPIO3 · Common → GND",
    pins: [
      { name: "UP", wire: "GPIO2" },
      { name: "SELECT", wire: "GPIO0" },
      { name: "DOWN", wire: "GPIO3" },
      { name: "Common", wire: "GND" },
    ],
  },
  {
    id: "ir",
    label: "IR TX & RX",
    title: "Infrared learn pair",
    subtitle: "TX DATA → GPIO4 · RX DATA → GPIO5 · both on 3V3",
    pins: [
      { name: "TX DATA", wire: "GPIO4" },
      { name: "RX DATA", wire: "GPIO5" },
      { name: "VCC", wire: "3V3" },
      { name: "GND", wire: "GND" },
    ],
  },
  {
    id: "usb",
    label: "USB",
    title: "USB-C data path",
    subtitle: "Native USB-JTAG/Serial, or CP2102 / CH340 / CH343 bridges.",
    pins: [
      { name: "D+", wire: "USB" },
      { name: "D-", wire: "USB" },
      { name: "BOOT", wire: "GPIO0" },
      { name: "EN / RST", wire: "reset" },
    ],
  },
];

CLTX4.GUIDE_STEPS = [
  {
    index: "01",
    title: "Connect the ESP32-C5 with a data cable",
    body: "Use a USB-C cable that carries data. Native USB-JTAG and CP2102, CH340, or CH343 bridges all show up as a serial port.",
  },
  {
    index: "02",
    title: "Enter the bootloader if auto-reset fails",
    body: "Most N16R8 DevKits drop into download mode on their own. If sync times out, hold BOOT, tap EN once, then release BOOT.",
  },
  {
    index: "03",
    title: "Flash from Chrome or Edge",
    body: "Open CLTX4 on desktop Chrome, Edge, or Opera. Choose the build, then Connect & Flash and wait for the green success line.",
  },
];

CLTX4.LEVEL_GUIDES = {
  english: [
    { level: "01 Boot", xp: "+10", detail: "OLED wakes with the CLTX4 mark." },
    { level: "02 Blink", xp: "+20", detail: "Tap SELECT. The face reacts." },
    { level: "03 Dino Hop", xp: "+40", detail: "Hold UP. Dodge on the 128×64 panel." },
    { level: "04 Night", xp: "+15", detail: "Press DOWN three times to dim." },
    { level: "05 Serial", xp: "+25", detail: "Type status in the monitor." },
  ],
  tagalog: [
    { level: "01 Boot", xp: "+10", detail: "Gumising ang OLED at lumabas ang marka." },
    { level: "02 Blink", xp: "+20", detail: "Pindutin ang SELECT. Kikilos ang mukha." },
    { level: "03 Dino Hop", xp: "+40", detail: "Hawakan ang UP. Iwasan ang hadlang." },
    { level: "04 Gabi", xp: "+15", detail: "DOWN nang tatlong beses para lumabo." },
    { level: "05 Serial", xp: "+25", detail: "I-type ang status sa monitor." },
  ],
};

/* 100+ admin features — data-driven registry */
CLTX4.FEATURES = [
  /* Branding */
  { id: "brandName", cat: "branding", type: "text", label: "Brand name", desc: "Site wordmark in the header.", def: "CLTX4" },
  { id: "creatorCredit", cat: "branding", type: "text", label: "Creator credit", desc: "Small credit under the hero meta line.", def: "lab build" },
  { id: "heroTitle", cat: "branding", type: "text", label: "Hero title", desc: "Main H1 on the WebFlasher view.", def: "CLTX4 ESP32-C5 WebFlasher" },
  { id: "heroSubtitle", cat: "branding", type: "textarea", label: "Hero subtitle", desc: "Supporting copy under the title.", def: CLTX4.DEFAULT_CONFIG.heroSubtitle },
  { id: "footerNote", cat: "branding", type: "text", label: "Footer note", desc: "Text shown in the site footer.", def: CLTX4.DEFAULT_CONFIG.footerNote },
  { id: "announcementText", cat: "branding", type: "textarea", label: "Announcement banner", desc: "Optional site-wide notice above the flasher.", def: "" },
  { id: "pageTitle", cat: "branding", type: "text", label: "Browser tab title", desc: "Document title string.", def: "CLTX4 — ESP32-C5 WebFlasher" },
  { id: "metaDescription", cat: "branding", type: "textarea", label: "Meta description", desc: "SEO / share description.", def: "CLTX4 flashes ESP32-C5 lab firmware from the browser." },
  { id: "logoText", cat: "branding", type: "text", label: "Logo mark text", desc: "Two-letter mark inside the brand chip.", def: "C4" },
  { id: "supportLink", cat: "branding", type: "text", label: "Support URL", desc: "Optional external support link.", def: "" },
  { id: "docsLink", cat: "branding", type: "text", label: "Docs URL", desc: "Optional documentation link.", def: "" },
  { id: "githubLink", cat: "branding", type: "text", label: "GitHub URL", desc: "Repository link for the footer.", def: "" },

  /* Theme */
  { id: "accentColor", cat: "theme", type: "color", label: "Accent color", desc: "Primary action and highlight color.", def: "#00E676" },
  { id: "canvasColor", cat: "theme", type: "color", label: "Canvas background", desc: "Page background color.", def: "#06120E" },
  { id: "surfaceColor", cat: "theme", type: "color", label: "Surface color", desc: "Card / panel background.", def: "#0C1914" },
  { id: "elevatedColor", cat: "theme", type: "color", label: "Elevated surface", desc: "Nested panel background.", def: "#12241C" },
  { id: "inkColor", cat: "theme", type: "color", label: "Primary text", desc: "Main body text color.", def: "#E8F5EE" },
  { id: "mutedColor", cat: "theme", type: "color", label: "Muted text", desc: "Secondary text color.", def: "#9AB8A8" },
  { id: "lineColor", cat: "theme", type: "color", label: "Border line", desc: "Hairline borders.", def: "#1E3D2E" },
  { id: "warnColor", cat: "theme", type: "color", label: "Warning color", desc: "Amber alerts.", def: "#FBBF24" },
  { id: "okColor", cat: "theme", type: "color", label: "Success color", desc: "Green success states.", def: "#34D399" },
  { id: "badColor", cat: "theme", type: "color", label: "Error color", desc: "Rose error states.", def: "#FB7185" },
  { id: "gridOpacity", cat: "theme", type: "range", label: "Grid opacity", desc: "Background grid strength (0–20).", def: 4, min: 0, max: 20 },
  { id: "gridSize", cat: "theme", type: "range", label: "Grid size (px)", desc: "Background grid spacing.", def: 32, min: 16, max: 64 },
  { id: "borderRadius", cat: "theme", type: "select", label: "Corner radius", desc: "Global radius style.", def: "sharp", options: ["sharp", "soft", "rounded"] },
  { id: "fontScale", cat: "theme", type: "range", label: "Font scale (%)", desc: "Base typography scale.", def: 100, min: 85, max: 120 },
  { id: "density", cat: "theme", type: "select", label: "UI density", desc: "Spacing density.", def: "comfortable", options: ["compact", "comfortable", "spacious"] },
  { id: "showGridBg", cat: "theme", type: "toggle", label: "Show grid background", desc: "PCB-style grid behind the page.", def: true },
  { id: "reduceMotion", cat: "theme", type: "toggle", label: "Prefer reduced motion", desc: "Disable non-essential animation.", def: false },

  /* Layout */
  { id: "showBoards", cat: "layout", type: "toggle", label: "Boards view", desc: "Enable Boards & diagram landing view.", def: true },
  { id: "showDiagrams", cat: "layout", type: "toggle", label: "Wiring diagrams", desc: "Show diagram switcher and pin map.", def: true },
  { id: "showSerialMonitor", cat: "layout", type: "toggle", label: "Serial monitor", desc: "Show UART console section.", def: true },
  { id: "showFlashGuide", cat: "layout", type: "toggle", label: "Flash guide", desc: "Show 3-step flashing guide.", def: true },
  { id: "showLevelGuide", cat: "layout", type: "toggle", label: "Level & XP guide", desc: "Show bilingual XP cards.", def: true },
  { id: "showLabStatus", cat: "layout", type: "toggle", label: "Lab status card", desc: "Show chip face status panel.", def: true },
  { id: "showBoardNotice", cat: "layout", type: "toggle", label: "Board compatibility modal", desc: "Prompt about N16R8 vs H4.", def: true },
  { id: "showAnnouncement", cat: "layout", type: "toggle", label: "Announcement bar", desc: "Render announcement when non-empty.", def: true },
  { id: "showFooter", cat: "layout", type: "toggle", label: "Footer", desc: "Show site footer.", def: true },
  { id: "showAdminLink", cat: "layout", type: "toggle", label: "Admin link in header", desc: "Link to admin.html from the public site.", def: true },
  { id: "defaultView", cat: "layout", type: "select", label: "Default view", desc: "First view when opening index.", def: "boards", options: ["boards", "flasher"] },
  { id: "stickyHeader", cat: "layout", type: "toggle", label: "Sticky header", desc: "Keep header pinned while scrolling.", def: true },
  { id: "maxContentWidth", cat: "layout", type: "range", label: "Max content width", desc: "Main column max width (px).", def: 1200, min: 960, max: 1440 },
  { id: "flasherColumns", cat: "layout", type: "select", label: "Flasher columns", desc: "Desktop column layout.", def: "3", options: ["1", "2", "3"] },
  { id: "mobileNavCompact", cat: "layout", type: "toggle", label: "Compact mobile nav", desc: "Short labels on narrow screens.", def: true },

  /* Flasher */
  { id: "defaultBaudRate", cat: "flasher", type: "select", label: "Default baud", desc: "Initial serial baud rate.", def: "115200", options: ["115200", "230400", "460800", "921600"] },
  { id: "defaultFlashMode", cat: "flasher", type: "select", label: "Default flash mode", desc: "SPI mode preset.", def: "dio", options: ["dio", "qio", "dout"] },
  { id: "defaultFlashFreq", cat: "flasher", type: "select", label: "Default flash freq", desc: "SPI frequency preset.", def: "80m", options: ["40m", "80m"] },
  { id: "defaultFlashSize", cat: "flasher", type: "select", label: "Default flash size", desc: "Target flash geometry.", def: "16MB", options: ["4MB", "8MB", "16MB"] },
  { id: "allowLocalBin", cat: "flasher", type: "toggle", label: "Local .bin upload", desc: "Allow custom binary drop zone.", def: true },
  { id: "allowOtaTab", cat: "flasher", type: "toggle", label: "OTA tab", desc: "Show locked OTA tab.", def: true },
  { id: "allowErase", cat: "flasher", type: "toggle", label: "Erase-before-write", desc: "Show erase checkbox.", def: true },
  { id: "previewOnly", cat: "flasher", type: "toggle", label: "Preview-only flash", desc: "Simulate flash; do not write chips.", def: true },
  { id: "maxBinMb", cat: "flasher", type: "range", label: "Max .bin size (MB)", desc: "Reject larger local files.", def: 16, min: 1, max: 64 },
  { id: "flashAnimSpeed", cat: "flasher", type: "range", label: "Flash animation speed", desc: "Preview session step delay (ms).", def: 280, min: 80, max: 800 },
  { id: "autoScrollLog", cat: "flasher", type: "toggle", label: "Auto-scroll log", desc: "Keep flasher output pinned to bottom.", def: true },
  { id: "logMaxLines", cat: "flasher", type: "range", label: "Max log lines", desc: "Ring buffer size for output.", def: 180, min: 50, max: 500 },
  { id: "showShaPreview", cat: "flasher", type: "toggle", label: "Show SHA-256 preview", desc: "Display truncated hash in cards.", def: true },
  { id: "showReleaseNotes", cat: "flasher", type: "toggle", label: "Show release notes", desc: "Render notes under firmware card.", def: true },
  { id: "confirmBeforeFlash", cat: "flasher", type: "toggle", label: "Confirm before flash", desc: "Extra confirm dialog.", def: false },
  { id: "warnUnplug", cat: "flasher", type: "toggle", label: "Unplug warning", desc: "Show do-not-unplug banner while flashing.", def: true },
  { id: "successBanner", cat: "flasher", type: "toggle", label: "Success banner", desc: "Show green success panel.", def: true },
  { id: "downloadReleaseCard", cat: "flasher", type: "toggle", label: "Release card download", desc: "Allow downloading a text release card.", def: true },
  { id: "targetChipLabel", cat: "flasher", type: "text", label: "Target chip label", desc: "Chip family shown in UI.", def: "ESP32-C5 RISC-V" },
  { id: "supportedBoard", cat: "flasher", type: "text", label: "Supported board", desc: "Official supported board name.", def: "ESP32-C5-N16R8 DevKit" },
  { id: "unsupportedBoard", cat: "flasher", type: "text", label: "Unsupported board", desc: "Board to warn against.", def: "DOIT ESPC5-32 (H4) DevKit" },

  /* Serial */
  { id: "serialDefaultEnding", cat: "serial", type: "select", label: "Line ending", desc: "Default UART line ending.", def: "LF", options: ["CRLF", "LF", "NONE"] },
  { id: "serialPlaceholder", cat: "serial", type: "text", label: "Input placeholder", desc: "Placeholder when monitor is connected.", def: "Send a UART command to the ESP32-C5…" },
  { id: "serialHelpText", cat: "serial", type: "text", label: "Help blurb", desc: "Text under Serial monitor heading.", def: "Lab console. Try help, status, version, or mood." },
  { id: "cmdHelp", cat: "serial", type: "toggle", label: "Command: help", desc: "Enable help response.", def: true },
  { id: "cmdStatus", cat: "serial", type: "toggle", label: "Command: status", desc: "Enable status response.", def: true },
  { id: "cmdVersion", cat: "serial", type: "toggle", label: "Command: version", desc: "Enable version response.", def: true },
  { id: "cmdMood", cat: "serial", type: "toggle", label: "Command: mood", desc: "Enable mood response.", def: true },
  { id: "cmdClear", cat: "serial", type: "toggle", label: "Command: clear", desc: "Enable clear log command.", def: true },
  { id: "serialEcho", cat: "serial", type: "toggle", label: "Echo typed commands", desc: "Log > command lines.", def: true },
  { id: "serialAutoConnect", cat: "serial", type: "toggle", label: "Auto-open monitor after flash", desc: "Open monitor when flash completes.", def: false },

  /* Boards & diagrams */
  { id: "diagramFull", cat: "boards", type: "toggle", label: "Diagram: Full", desc: "Show full wiring diagram tab.", def: true },
  { id: "diagramOled", cat: "boards", type: "toggle", label: "Diagram: OLED", desc: "Show OLED diagram tab.", def: true },
  { id: "diagramButtons", cat: "boards", type: "toggle", label: "Diagram: Buttons", desc: "Show buttons diagram tab.", def: true },
  { id: "diagramIr", cat: "boards", type: "toggle", label: "Diagram: IR", desc: "Show IR diagram tab.", def: true },
  { id: "diagramUsb", cat: "boards", type: "toggle", label: "Diagram: USB", desc: "Show USB diagram tab.", def: true },
  { id: "allowDiagramZoom", cat: "boards", type: "toggle", label: "Diagram zoom modal", desc: "Allow enlarge diagram.", def: true },
  { id: "showPinList", cat: "boards", type: "toggle", label: "Pin list under diagram", desc: "Render pin/wire table.", def: true },
  { id: "showSupportedStamp", cat: "boards", type: "toggle", label: "Supported board stamp", desc: "Green N16R8 card.", def: true },
  { id: "showUnsupportedStamp", cat: "boards", type: "toggle", label: "Unsupported board stamp", desc: "Red H4 skip card.", def: true },
  { id: "boardsCtaText", cat: "boards", type: "text", label: "Boards CTA button", desc: "Label for Open WebFlasher.", def: "Open WebFlasher" },
  { id: "boardsCtaBlurb", cat: "boards", type: "textarea", label: "Boards CTA blurb", desc: "Text next to the CTA.", def: "Launch the flasher to run the pre-loaded lab image — or walk the preview session with no hardware." },

  /* Guides */
  { id: "guideLangDefault", cat: "guides", type: "select", label: "Default guide language", desc: "Initial XP guide filter.", def: "both", options: ["both", "english", "tagalog"] },
  { id: "showGuideEnglish", cat: "guides", type: "toggle", label: "English guide", desc: "Offer English XP guide.", def: true },
  { id: "showGuideTagalog", cat: "guides", type: "toggle", label: "Tagalog guide", desc: "Offer Tagalog XP guide.", def: true },
  { id: "guideStep1Title", cat: "guides", type: "text", label: "Guide step 1 title", desc: "Flash guide card 01 title.", def: "Connect the ESP32-C5 with a data cable" },
  { id: "guideStep2Title", cat: "guides", type: "text", label: "Guide step 2 title", desc: "Flash guide card 02 title.", def: "Enter the bootloader if auto-reset fails" },
  { id: "guideStep3Title", cat: "guides", type: "text", label: "Guide step 3 title", desc: "Flash guide card 03 title.", def: "Flash from Chrome or Edge" },
  { id: "xpBoot", cat: "guides", type: "text", label: "XP Boot reward", desc: "XP string for level 01.", def: "+10" },
  { id: "xpDino", cat: "guides", type: "text", label: "XP Dino Hop reward", desc: "XP string for level 03.", def: "+40" },

  /* Lab status */
  { id: "labStatusTitle", cat: "status", type: "text", label: "Status card title", desc: "Heading on lab status panel.", def: "Lab status" },
  { id: "labStatusBlurb", cat: "status", type: "textarea", label: "Status blurb", desc: "Description under status title.", def: "CLTX4 keeps a local tally of preview sessions on this browser. Nothing is uploaded." },
  { id: "showChipFace", cat: "status", type: "toggle", label: "Animated chip face", desc: "Show OLED-style face widget.", def: true },
  { id: "showSessionCounter", cat: "status", type: "toggle", label: "Session counter", desc: "Show local preview session count.", def: true },
  { id: "faceMoodCycleMs", cat: "status", type: "range", label: "Face cycle (ms)", desc: "Mood rotation interval.", def: 1600, min: 600, max: 4000 },
  { id: "fakeMac", cat: "status", type: "text", label: "Demo MAC address", desc: "MAC shown after link.", def: "7C:DF:A1:4E:19:C5" },

  /* Safety & policy */
  { id: "requireHttpsNote", cat: "safety", type: "toggle", label: "HTTPS / Web Serial note", desc: "Show browser capability notice.", def: true },
  { id: "previewDisclaimer", cat: "safety", type: "toggle", label: "Preview disclaimer in log", desc: "State that no chip is written.", def: true },
  { id: "ownBoardOnly", cat: "safety", type: "toggle", label: "Own-board footer reminder", desc: "Remind users to flash boards they own.", def: true },
  { id: "adminPin", cat: "safety", type: "text", label: "Admin PIN (optional)", desc: "If set, admin.html asks for this PIN.", def: "" },
  { id: "lockThemeExport", cat: "safety", type: "toggle", label: "Allow theme export", desc: "Permit downloading config JSON.", def: true },
  { id: "lockReset", cat: "safety", type: "toggle", label: "Allow factory reset", desc: "Show reset-to-defaults control.", def: true },
  { id: "persistConfig", cat: "safety", type: "toggle", label: "Persist config in localStorage", desc: "Save admin changes locally.", def: true },
  { id: "persistSessions", cat: "safety", type: "toggle", label: "Persist session counter", desc: "Save flash session count.", def: true },

  /* Advanced */
  { id: "experimentalOta", cat: "advanced", type: "toggle", label: "Experimental OTA pipeline", desc: "Flag only — no server upload in static build.", def: false },
  { id: "experimentalWebUsb", cat: "advanced", type: "toggle", label: "Experimental WebUSB label", desc: "Show WebUSB badge (informational).", def: false },
  { id: "debugOverlay", cat: "advanced", type: "toggle", label: "Debug overlay", desc: "Show config dump in console on load.", def: false },
  { id: "verboseSerial", cat: "advanced", type: "toggle", label: "Verbose serial logs", desc: "Extra serial stage messages.", def: false },
  { id: "mockChipDetect", cat: "advanced", type: "toggle", label: "Mock chip detect", desc: "Simulate ESP32-C5 detection.", def: true },
  { id: "mockMd5", cat: "advanced", type: "toggle", label: "Mock MD5 verify", desc: "Simulate MD5 verification line.", def: true },
  { id: "mockHardReset", cat: "advanced", type: "toggle", label: "Mock hard reset", desc: "Simulate EN hard reset line.", def: true },
  { id: "featureFlagsJson", cat: "advanced", type: "textarea", label: "Custom feature flags (JSON)", desc: "Free-form flags object for power users.", def: "{}" },
  { id: "customCss", cat: "advanced", type: "textarea", label: "Custom CSS snippet", desc: "Injected into a style tag on the public site.", def: "" },
  { id: "customBootLog", cat: "advanced", type: "text", label: "Custom boot log line", desc: "First flasher log message.", def: "CLTX4 ESP32-C5 WebFlasher ready." },
  { id: "locale", cat: "advanced", type: "select", label: "UI locale hint", desc: "Stored preference only.", def: "en", options: ["en", "tl", "auto"] },
  { id: "timezoneLabel", cat: "advanced", type: "text", label: "Timezone label", desc: "Shown in admin diagnostics.", def: "local" },
  { id: "buildChannel", cat: "advanced", type: "select", label: "Build channel", desc: "Label for lab vs stable.", def: "lab", options: ["lab", "stable", "nightly"] },
  { id: "apiBaseUrl", cat: "advanced", type: "text", label: "API base URL", desc: "Reserved for future backend.", def: "" },
  { id: "cdnPrefix", cat: "advanced", type: "text", label: "CDN prefix", desc: "Reserved for hosted assets.", def: "" },

  /* Analytics-style local metrics */
  { id: "trackViews", cat: "metrics", type: "toggle", label: "Track local page views", desc: "Increment local view counter.", def: true },
  { id: "trackFlashes", cat: "metrics", type: "toggle", label: "Track local flash sessions", desc: "Increment flash counter.", def: true },
  { id: "trackSerial", cat: "metrics", type: "toggle", label: "Track serial opens", desc: "Count monitor connects.", def: true },
  { id: "metricsRetentionDays", cat: "metrics", type: "range", label: "Metrics retention (days)", desc: "Local-only retention hint.", def: 30, min: 1, max: 365 },
  { id: "showMetricsInAdmin", cat: "metrics", type: "toggle", label: "Show metrics dashboard", desc: "Render stats cards in admin.", def: true },
];

CLTX4.FEATURE_CATS = [
  { id: "branding", label: "Branding" },
  { id: "theme", label: "Theme" },
  { id: "layout", label: "Layout" },
  { id: "flasher", label: "Flasher" },
  { id: "serial", label: "Serial" },
  { id: "boards", label: "Boards" },
  { id: "guides", label: "Guides" },
  { id: "status", label: "Lab status" },
  { id: "safety", label: "Safety" },
  { id: "advanced", label: "Advanced" },
  { id: "metrics", label: "Metrics" },
  { id: "firmware", label: "Firmware catalog" },
  { id: "import", label: "Import / Export" },
];

CLTX4.STORAGE_KEY = "cltx4-admin-config-v1";
CLTX4.METRICS_KEY = "cltx4-metrics-v1";

CLTX4.loadConfig = function () {
  const base = {};
  CLTX4.FEATURES.forEach((f) => {
    base[f.id] = f.def;
  });
  Object.assign(base, CLTX4.DEFAULT_CONFIG);
  try {
    const raw = localStorage.getItem(CLTX4.STORAGE_KEY);
    if (raw) Object.assign(base, JSON.parse(raw));
  } catch (_) {}
  return base;
};

CLTX4.saveConfig = function (cfg) {
  localStorage.setItem(CLTX4.STORAGE_KEY, JSON.stringify(cfg));
};

CLTX4.loadMetrics = function () {
  try {
    const raw = localStorage.getItem(CLTX4.METRICS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return { views: 0, flashes: 0, serial: 0 };
};

CLTX4.saveMetrics = function (m) {
  localStorage.setItem(CLTX4.METRICS_KEY, JSON.stringify(m));
};

CLTX4.applyTheme = function (cfg) {
  const r = document.documentElement;
  const map = {
    accentColor: "--accent",
    canvasColor: "--canvas",
    surfaceColor: "--surface",
    elevatedColor: "--elevated",
    inkColor: "--ink",
    mutedColor: "--muted",
    lineColor: "--line",
    warnColor: "--warn",
    okColor: "--ok",
    badColor: "--bad",
  };
  Object.keys(map).forEach((k) => {
    if (cfg[k]) r.style.setProperty(map[k], cfg[k]);
  });
  if (cfg.gridSize) {
    document.body.style.backgroundSize = cfg.gridSize + "px " + cfg.gridSize + "px";
  }
  if (cfg.showGridBg === false) {
    document.body.style.backgroundImage = "none";
  }
  if (cfg.fontScale) {
    document.documentElement.style.fontSize = cfg.fontScale / 100 * 16 + "px";
  }
  if (cfg.customCss) {
    let el = document.getElementById("cltx4-custom-css");
    if (!el) {
      el = document.createElement("style");
      el.id = "cltx4-custom-css";
      document.head.appendChild(el);
    }
    el.textContent = cfg.customCss;
  }
};

CLTX4.formatBytes = function (bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
};
