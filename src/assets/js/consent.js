/* Cookie notice and consent gate for Sasco Studios.
   - Google Tag Manager loads only after the visitor accepts.
   - A Global Privacy Control signal (navigator.globalPrivacyControl) counts as a decline.
   - The choice is remembered in localStorage; "Cookie settings" links reopen the notice. */
(function () {
  "use strict";
  // One Tag Manager container per production domain, so each site reports to its own Google Analytics.
  // Other hosts (Vercel previews, localhost) load nothing.
  var CONTAINERS = { "sascostudios.design": "GTM-TTTDZCKF", "sascostudios.com": "GTM-WJCRN3J2" };
  var GTM_ID = CONTAINERS[location.hostname.replace(/^www\./i, "").toLowerCase()] || "";
  var KEY = "sasco-consent";
  var PRIVACY = "/privacy/";
  var gpc = navigator.globalPrivacyControl === true;
  var banner = null;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGTM() {
    if (window.__gtmLoaded || !GTM_ID) return;
    window.__gtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    document.head.appendChild(s);
  }

  // Remove Google cookies if someone withdraws consent after accepting.
  function clearCookies() {
    var host = location.hostname, parts = host.split("."), domains = [host, "." + host];
    if (parts.length > 2) domains.push("." + parts.slice(-2).join("."));
    else domains.push("." + host);
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (/^(_ga|_gid|_gat|_gcl|_fbp|_gac)/.test(n)) {
        domains.forEach(function (d) {
          document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=" + d;
        });
        document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      }
    });
  }

  var CSS = [
    "#sasco-cookie{position:fixed;z-index:2147483000;left:20px;bottom:20px;width:min(400px,calc(100vw - 40px));box-sizing:border-box;",
    "background:#fff;color:#2d2c2c;border:1px solid #dcdad4;border-radius:2px;padding:22px 22px 20px;",
    "box-shadow:0 1px 0 rgba(0,0,0,.03),0 14px 34px rgba(45,44,44,.18);",
    "font:400 15px/1.5 'Open Sauce Sans',Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;letter-spacing:-.011em;text-align:left}",
    "#sasco-cookie[hidden]{display:none}",
    "#sasco-cookie *{box-sizing:border-box}",
    "#sasco-cookie h2{margin:0 0 6px;font:500 1.15rem/1.2 'Open Sauce Sans',Inter,system-ui,sans-serif;letter-spacing:-.02em;color:#183b5b}",
    "#sasco-cookie p{margin:0 0 16px;color:#2d2c2c}",
    "#sasco-cookie a{color:#183b5b;text-decoration:underline;text-underline-offset:3px}",
    "#sasco-cookie a:hover{text-decoration-thickness:2px}",
    "#sasco-cookie .sc-row{display:flex;gap:10px}",
    "#sasco-cookie button{flex:1 1 0;min-height:44px;padding:11px 14px;border:1px solid #183b5b;border-radius:999px;",
    "font:500 .8rem/1 'Open Sauce Sans',Inter,system-ui,sans-serif;letter-spacing:.07em;text-transform:uppercase;cursor:pointer;",
    "background:transparent;color:#183b5b;transition:background .15s,color .15s}",
    "#sasco-cookie button:hover{background:#c4daf4}",
    "#sasco-cookie button.sc-yes{background:#183b5b;color:#fff}",
    "#sasco-cookie button.sc-yes:hover{background:#102a41;border-color:#102a41}",
    "#sasco-cookie button:focus-visible,#sasco-cookie a:focus-visible{outline:3px solid #607549;outline-offset:2px}",
    "@media (prefers-reduced-motion:no-preference){#sasco-cookie{animation:sc-in .25s ease-out}@keyframes sc-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}}",
    "@media (max-width:560px){#sasco-cookie{left:12px;right:12px;width:auto;bottom:calc(12px + env(safe-area-inset-bottom));padding:18px 16px 16px;font-size:14.5px}",
    "#sasco-cookie h2{font-size:1.05rem}#sasco-cookie p{margin-bottom:14px}}",
    "@media (max-width:340px){#sasco-cookie .sc-row{flex-direction:column}}"
  ].join("");

  function build() {
    if (banner) return banner;
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    banner = document.createElement("section");
    banner.id = "sasco-cookie";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-labelledby", "sc-title");
    banner.hidden = true;
    document.body.appendChild(banner);
    return banner;
  }

  function show(opts) {
    var b = build();
    var privacy = '<a href="' + PRIVACY + '">Read our privacy policy</a>.';
    if (gpc) {
      b.innerHTML =
        '<h2 id="sc-title">Your opt-out signal is on</h2>' +
        "<p>Your browser is sending a Global Privacy Control signal, so analytics and marketing cookies stay off on this site. " + privacy + "</p>" +
        '<div class="sc-row"><button type="button" class="sc-yes" data-sc="close">Got it</button></div>';
    } else {
      b.innerHTML =
        '<h2 id="sc-title">Your privacy choices</h2>' +
        "<p>With your OK, we use cookies from Google to see how this site is used and to measure our marketing. If you decline, none are set. " + privacy + "</p>" +
        '<div class="sc-row"><button type="button" data-sc="no">Decline</button><button type="button" class="sc-yes" data-sc="yes">Accept</button></div>';
    }
    b.hidden = false;
    if (opts && opts.focus) { var f = b.querySelector("button"); if (f) f.focus(); }
  }

  function hide() { if (banner) banner.hidden = true; }

  function choose(v) {
    var before = read();
    write(v);
    hide();
    if (v === "granted") loadGTM();
    else if (before === "granted" || window.__gtmLoaded) { clearCookies(); location.reload(); }
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-sc],[data-cookie-settings]") : null;
    if (!t) return;
    if (t.hasAttribute("data-cookie-settings")) { e.preventDefault(); show({ focus: true }); return; }
    var a = t.getAttribute("data-sc");
    if (a === "yes") choose("granted");
    else if (a === "no") choose("denied");
    else hide();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && banner && !banner.hidden && (read() || gpc)) hide();
  });

  function start() {
    if (gpc) { return; }                       // opt-out signal: never load, no banner
    var c = read();
    if (c === "granted") loadGTM();
    else if (c !== "denied") show();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
