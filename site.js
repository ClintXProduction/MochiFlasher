(function(){
var SB="https://zimaxfdivtlxzmphlntv.supabase.co",KEY="sb_publishable_gI3YC-jGC-7a7BdFRO6OiQ_BLsI1xPI";
var CV="2026-12-10"; /* change this when the cookie/privacy policy changes: visitors are asked again */
var P=location.pathname,site=/shop\.html$/.test(P)?"shop":/privacy|terms|cookies|returns/.test(P)?"legal":"flasher";
function get(){try{if(localStorage.getItem("c4cv")!==CV)return null;return localStorage.getItem("c4consent")}catch(e){return null}}
function set(v){try{localStorage.setItem("c4consent",v);localStorage.setItem("c4cv",CV)}catch(e){}}
var ua=navigator.userAgent,dev=/iPad|Tablet/i.test(ua)?"tablet":/Mobi|Android|iPhone/i.test(ua)?"mobile":"desktop";
function vid(){try{var v=localStorage.getItem("c4vid");if(!v){v=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Math.random()).slice(2)+Date.now();localStorage.setItem("c4vid",v)}return v}catch(e){return "x"}}
window.c4track=function(suffix){
  if(get()!=="all")return;
  var ref="";try{if(document.referrer){var h=new URL(document.referrer).hostname;if(h!==location.hostname)ref=h}}catch(e){}
  try{fetch(SB+"/rest/v1/rpc/track_visit",{method:"POST",headers:{"apikey":KEY,"Content-Type":"application/json"},body:JSON.stringify({p_site:site,p_path:(P||"/")+(suffix||""),p_ref:ref,p_dev:dev,p_vid:vid()}),keepalive:true}).catch(function(){})}catch(e){}
};
window.c4getConsent=get;
window.c4setConsent=function(v){set(v);var b=document.getElementById("c4cb");if(b)b.remove();try{document.dispatchEvent(new Event("c4consent"))}catch(e){}if(v==="all")window.c4track();else{try{localStorage.removeItem("c4vid")}catch(e){}}};
function banner(){
  if(get()||document.getElementById("c4cb"))return;
  var d=document.createElement("div");d.id="c4cb";d.setAttribute("role","dialog");d.setAttribute("aria-label","Cookie notice");
  d.style.cssText="position:fixed;left:10px;right:10px;bottom:10px;z-index:99;background:rgba(17,19,28,.97);color:#f4f1f5;border:1px solid #ff2d4a;border-radius:14px;padding:12px;font:13px/1.45 system-ui,Arial;max-width:580px;margin:auto;box-shadow:0 0 24px #ff2d4a44";
  d.innerHTML='🍪 We store a few things in your browser to keep you logged in and remember your cart. With your OK we also count anonymous visits (no ads, no selling data, no IP address saved). <a href="cookies.html" style="color:#ff7a18">Cookie policy</a> • <a href="privacy.html" style="color:#ff7a18">Privacy</a> • <a href="terms.html" style="color:#ff7a18">Terms</a><div style="display:flex;gap:8px;margin-top:10px"><button id="c4a" style="flex:1;padding:9px;border:0;border-radius:10px;background:linear-gradient(90deg,#ff2d4a,#ff7a18);color:#fff;font-weight:700;cursor:pointer">Accept all</button><button id="c4n" style="flex:1;padding:9px;border-radius:10px;background:#14161f;color:#fff;border:1px solid #444;cursor:pointer">Essential only</button></div>';
  document.body.appendChild(d);
  d.querySelector("#c4a").onclick=function(){window.c4setConsent("all")};
  d.querySelector("#c4n").onclick=function(){window.c4setConsent("essential")};
}
window.c4consentReset=function(){try{localStorage.removeItem("c4consent");localStorage.removeItem("c4cv")}catch(e){}banner()};
function start(){banner();window.c4track()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
