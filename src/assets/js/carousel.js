(function () {
  document.querySelectorAll(".xcar").forEach(function (c) {
    var track = c.querySelector(".xcar-track"), slides = c.querySelectorAll(".xcar-slide");
    var prev = c.querySelector(".xcar-prev"), next = c.querySelector(".xcar-next"), count = c.querySelector(".xcar-count");
    if (!prev) return;
    function idx() { var w = slides[0].getBoundingClientRect().width; return Math.round(track.scrollLeft / (w + 24)); }
    function go(i) { i = Math.max(0, Math.min(slides.length - 1, i)); slides[i].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" }); }
    function update() { var i = idx(); count.textContent = (i + 1) + " / " + slides.length; prev.disabled = i <= 0; next.disabled = i >= slides.length - 1; }
    prev.addEventListener("click", function () { go(idx() - 1); });
    next.addEventListener("click", function () { go(idx() + 1); });
    track.addEventListener("scroll", function () { window.requestAnimationFrame(update); }, { passive: true });
    track.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { e.preventDefault(); go(idx() + 1); } else if (e.key === "ArrowLeft") { e.preventDefault(); go(idx() - 1); } });
    update();
  });
})();
