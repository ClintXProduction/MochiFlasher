// CLTX4 3D UI add-on. Flashing, Supabase and admin code are not touched.
(() => {
const css = document.createElement("style");
css.textContent = `
.cube{width:80px;height:80px;margin:20px auto 40px;position:relative;transform-style:preserve-3d;animation:spin 9s linear infinite}
.cube i{position:absolute;inset:0;display:grid;place-items:center;font:800 1.5rem system-ui;font-style:normal;border:2px solid var(--a);border-radius:12px;background:#0c1220aa;box-shadow:0 0 22px var(--b) inset}
@keyframes spin{from{transform:rotateX(-20deg) rotateY(0)}to{transform:rotateX(-20deg) rotateY(360deg)}}
section:not(.hide){animation:flip .5s ease-out}
@keyframes flip{from{opacity:0;transform:perspective(900px) rotateY(25deg) translateX(40px)}}
.fw,.stats{transition:transform .15s,border-color .3s,box-shadow .3s;will-change:transform}
.btn:active{transform:translateY(3px) scale(.97)}
#dock{position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:5;display:none;gap:4px;padding:6px;background:#0c1220ee;border:1px solid var(--line);border-radius:20px}
#dock button,.fab{border:0;background:none;color:var(--tx);font-size:.75rem;cursor:pointer}
#dock button{flex:1;padding:6px 0;border-radius:14px;transition:.25s}
#dock button.on{background:linear-gradient(135deg,var(--a),var(--b));color:#000;transform:translateY(-8px)}
.fab{position:fixed;right:14px;bottom:90px;z-index:6;width:46px;height:46px;border-radius:50%;font-size:1.3rem;background:#0c1220;border:1px solid var(--a)}
#opt{position:fixed;right:14px;bottom:144px;z-index:6;width:200px;display:none}
#opt.on{display:block}#opt .btn{width:100%;margin-top:6px}
body.calm *{animation:none!important;transition:none!important}
body.calm #bg{display:none}
@media(max-width:700px){.tabs{display:none}#dock{display:flex}footer{padding-bottom:100px}#toast{bottom:90px}}
@media(prefers-reduced-motion:reduce){.cube,section{animation:none!important}}`;
document.head.append(css);

// 3D cube above the title
document.querySelector("#client .hero").insertAdjacentHTML("afterbegin",
  `<div class="cube" aria-hidden="true">${[0,90,180,270].map(a =>
    `<i style="transform:rotateY(${a}deg) translateZ(40px)">⚡</i>`).join("")}</div>`);

// Bottom navigation that presses your existing tabs
const tabs = [...document.querySelectorAll(".tabs button")], icons = ["⚡","📟","🔗","🔐"];
const dock = document.createElement("div"); dock.id = "dock";
tabs.forEach((t, i) => {
  const b = document.createElement("button");
  b.innerHTML = `${icons[i]}<br>${t.textContent.replace("Serial ","")}`;
  if (!i) b.className = "on";
  b.onclick = () => { t.click(); scrollTo({top:0,behavior:"smooth"}); };
  t.addEventListener("click", () => [...dock.children].forEach(x => x.classList.toggle("on", x === b)));
  dock.append(b);
});
document.body.append(dock);

// Options menu
let tilt = true, calm = false;
try { calm = localStorage.getItem("cltx4calm") === "1"; } catch (e) {}
document.body.insertAdjacentHTML("beforeend",
  `<div id="opt" class="card"><b>Options</b><button class="btn" id="oT">3D tilt: on</button><button class="btn" id="oM"></button><button class="btn" id="oU">Back to top</button></div><button class="fab" id="oB" aria-label="Options">⚙️</button>`);
const el = id => document.getElementById(id);
const motion = () => { document.body.classList.toggle("calm", calm); el("oM").textContent = "Animations: " + (calm ? "off" : "on"); };
motion();
el("oB").onclick = () => el("opt").classList.toggle("on");
el("oT").onclick = () => { tilt = !tilt; el("oT").textContent = "3D tilt: " + (tilt ? "on" : "off"); };
el("oM").onclick = () => { calm = !calm; motion(); try { localStorage.setItem("cltx4calm", calm ? "1" : "0"); } catch (e) {} };
el("oU").onclick = () => scrollTo({top:0,behavior:"smooth"});

// 3D tilt on firmware cards, links and stats
let last;
const flat = () => { if (last) last.style.transform = ""; last = null; };
document.addEventListener("pointermove", e => {
  const c = e.target.closest(".fw,.stats");
  if (c !== last) flat();
  if (!c || !tilt || calm) return;
  const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  c.style.animation = "none";
  c.style.transform = `perspective(700px) rotateX(${-y*12}deg) rotateY(${x*12}deg) translateY(-4px)`;
  last = c;
});
document.addEventListener("pointerup", flat);
document.addEventListener("pointercancel", flat);
})();
