# CLTX4 — ESP32-C5 WebFlasher (static)

Browser WebFlasher UI for ESP32-C5 lab boards, plus an **Admin Studio** with **100+ configurable features**.

Pure static files — works on **GitHub Pages**, Netlify, Cloudflare Pages, or any static host. No build step.

## Files

```
cltx4/
  index.html      # Public boards + WebFlasher
  admin.html      # Admin Studio (feature panel)
  css/styles.css
  js/data.js      # Defaults, firmwares, 100+ feature registry
  js/app.js       # Public site logic
  js/admin.js     # Admin panel logic
  assets/favicon.svg
  README.md
```

## Run locally

```bash
# Python
python3 -m http.server 8080

# Node
npx serve .
```

Open `http://localhost:8080/` and `http://localhost:8080/admin.html`.

## Deploy on GitHub Pages

1. Create a new repository (e.g. `cltx4`).
2. Upload the contents of this folder (or push the zip contents).
3. **Settings → Pages → Deploy from branch** → `main` / root (or `/docs` if you put files there).
4. Site URL will be `https://<user>.github.io/<repo>/`.

## Admin panel

Open **admin.html**. Categories:

- Branding, Theme, Layout, Flasher, Serial, Boards, Guides, Lab status, Safety, Advanced, Metrics
- Firmware catalog (read-only list; edit `js/data.js` to change releases)
- Import / Export (JSON config + reset)

Settings save to **localStorage** in the browser. Export JSON to share a theme across machines.

Optional **Admin PIN**: set `adminPin` under Safety, Save, then reload admin.

## Flash behavior

This static package runs a **preview flash session** (progress, log, success UI). It does **not** write a physical ESP32. Use it for demos and UI; for real programming, pair with your own firmware pipeline / esptool workflow.

## License

MIT — use, modify, and host freely.
