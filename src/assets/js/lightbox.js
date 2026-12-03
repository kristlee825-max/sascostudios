(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-lb]"));
  if (!buttons.length) return;
  var items = buttons.map(function (b) {
    return { node: b.querySelector("img, svg"), t: b.getAttribute("data-title") || "", c: b.getAttribute("data-caption") || "" };
  });
  var root = document.createElement("div");
  root.id = "lb"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Image viewer");
  root.innerHTML = '<div class="lb-top"><span class="lb-count" aria-live="polite"></span><button type="button" class="lb-btn lb-close" aria-label="Close full screen view">Close ×</button></div>' +
    '<div class="lb-mid"><button type="button" class="lb-btn nav lb-prev" aria-label="Previous image">←</button><div class="lb-stage"></div><button type="button" class="lb-btn nav lb-next" aria-label="Next image">→</button></div>' +
    '<div class="lb-cap"><h3></h3><p></p></div>';
  document.body.appendChild(root);
  var q = function (s) { return root.querySelector(s); };
  var stage = q(".lb-stage"), h = q(".lb-cap h3"), p = q(".lb-cap p"), count = q(".lb-count"), close = q(".lb-close"), prev = q(".lb-prev"), next = q(".lb-next");
  var cur = 0, opener = null, prevOverflow = "";
  function show(i) {
    cur = Math.max(0, Math.min(items.length - 1, i));
    var it = items[cur];
    stage.textContent = "";
    if (it.node) stage.appendChild(it.node.cloneNode(true));
    h.textContent = it.t; p.textContent = it.c; count.textContent = (cur + 1) + " / " + items.length;
    prev.disabled = cur === 0; next.disabled = cur === items.length - 1;
    prev.style.opacity = prev.disabled ? ".3" : "1"; next.style.opacity = next.disabled ? ".3" : "1";
  }
  function hide() {
    root.classList.remove("open"); document.body.style.overflow = prevOverflow;
    document.removeEventListener("keydown", onKey, true);
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  }
  function onKey(e) {
    if (e.key === "Escape") { e.preventDefault(); hide(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); show(cur + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); show(cur - 1); }
    else if (e.key === "Tab") {
      var f = [close, prev, next].filter(function (b) { return !b.disabled; }), k = f.indexOf(document.activeElement);
      e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  }
  function open(i, btn) {
    opener = btn; show(i); prevOverflow = document.body.style.overflow; document.body.style.overflow = "hidden";
    root.classList.add("open"); document.addEventListener("keydown", onKey, true); close.focus();
  }
  buttons.forEach(function (b, i) { b.addEventListener("click", function () { open(i, b); }); });
  close.addEventListener("click", hide);
  prev.addEventListener("click", function () { show(cur - 1); });
  next.addEventListener("click", function () { show(cur + 1); });
  root.addEventListener("click", function (e) { if (e.target === root || e.target === stage || e.target.classList.contains("lb-mid")) hide(); });
  var tx = null;
  root.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  root.addEventListener("touchend", function (e) { if (tx == null) return; var dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
})();
