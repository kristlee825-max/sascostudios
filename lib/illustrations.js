function starPts(cx, cy, ro, ri) {
  var p = [];
  for (var i = 0; i < 10; i++) { var r = i % 2 ? ri : ro, a = -Math.PI / 2 + i * Math.PI / 5; p.push((cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1)); }
  return p.join(" ");
}
function svgWrap(label, inner) {
  return '<svg class="thumb" viewBox="0 0 320 180" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg"><rect class="tb-bg" width="320" height="180"/>' + inner + '</svg>';
}
function lines(x, y, w, n, gap) { var s = ""; for (var i = 0; i < n; i++) s += '<rect class="s-line" x="' + x + '" y="' + (y + i * gap) + '" width="' + (i === n - 1 ? w * 0.6 : w) + '" height="4" rx="2"/>'; return s; }
var THUMBS = {
  "north-star": function () {
    var s = "";
    [["Onboard", 14], ["Diligence", 118], ["Term sheet", 222]].forEach(function (c) {
      s += '<text class="s-m" x="' + c[1] + '" y="26">' + c[0] + '</text><rect class="s-card" x="' + c[1] + '" y="32" width="84" height="108" rx="8"/><rect class="s-acc" x="' + c[1] + '" y="32" width="84" height="14" rx="8"/><rect class="s-acc" x="' + c[1] + '" y="40" width="84" height="6"/>';
    });
    s += lines(24, 58, 64, 4, 12) + '<rect class="s-acc" x="24" y="110" width="40" height="14" rx="7"/>';
    s += '<rect class="s-line" x="128" y="58" width="10" height="40"/><rect class="s-acc" x="144" y="72" width="10" height="26"/><rect class="s-line" x="160" y="50" width="10" height="48" style="transform:translateY(8px)"/><rect class="s-acc" x="176" y="64" width="10" height="34"/>' + lines(128, 108, 64, 3, 9);
    s += lines(232, 58, 64, 3, 12) + '<circle class="s-acc" cx="264" cy="112" r="14"/><path d="M257 112 l5 5 l9 -10" fill="none" stroke="var(--surface)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<path class="s-arrow" d="M100 86 h14 m-4 -4 l4 4 l-4 4"/><path class="s-arrow" d="M204 86 h14 m-4 -4 l4 4 l-4 4"/>';
    s += '<text class="s-a" x="14" y="166">$9M+ raised on these prototypes</text>';
    return svgWrap("Three prototype screens: onboarding, due diligence and term sheet", s);
  },
  "product-process": function () {
    var s = '<circle cx="160" cy="90" r="52" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 4"/>';
    [["Research", 160, 34], ["Workshops", 218, 90], ["Ship", 160, 146], ["OKRs", 102, 90]].forEach(function (n) {
      s += '<rect class="s-card" x="' + (n[1] - 36) + '" y="' + (n[2] - 12) + '" width="72" height="24" rx="12"/><text class="s-pill-t" x="' + n[1] + '" y="' + (n[2] + 3) + '">' + n[0] + '</text>';
    });
    s += '<polygon class="s-acc" points="' + starPts(160, 90, 17, 7) + '"/><text class="s-m" x="160" y="122" text-anchor="middle">North Star</text>';
    s += '<text class="s-a" x="14" y="168">+60% velocity</text>';
    return svgWrap("A loop of research, workshops, OKRs and shipping around a North Star", s);
  },
  "service-blueprint": function () {
    var s = "", rows = [["Customer", 40], ["Touchpoints", 84], ["Backstage", 128]], cols = [["Visit", 84], ["Sign up", 138], ["Connect", 192], ["Match", 246]];
    rows.forEach(function (r) {
      s += '<rect class="s-line" x="8" y="' + r[1] + '" width="304" height="36" rx="6" style="opacity:.35"/><text class="s-m" x="14" y="' + (r[1] + 21) + '">' + r[0] + '</text>';
      cols.forEach(function (c) { s += '<rect class="s-card" x="' + c[1] + '" y="' + (r[1] + 6) + '" width="46" height="24" rx="5"/>'; });
    });
    cols.forEach(function (c) { s += '<text class="s-t" x="' + (c[1] + 23) + '" y="30" text-anchor="middle">' + c[0] + '</text>'; });
    s += '<rect class="s-acc" x="192" y="46" width="46" height="24" rx="5"/><path d="M215 70 V166" stroke="var(--mark)" stroke-width="2" stroke-dasharray="4 3" fill="none"/><text class="s-a" x="221" y="168">drop-off</text>';
    return svgWrap("A service blueprint with customer, touchpoint and backstage lanes and a marked drop-off", s);
  },
  "diadem-journey": function () {
    var s = "";
    for (var i = 0; i < 31; i++) s += '<circle class="s-line" cx="' + (22 + (i % 8) * 13) + '" cy="' + (50 + Math.floor(i / 8) * 13) + '" r="4.5"/>';
    s += '<text class="s-t" x="14" y="34">Before: 31 steps</text><text class="s-m" x="14" y="118">One long flow, no way-finding</text>';
    s += '<path class="s-arrow" d="M132 84 h16 m-4 -4 l4 4 l-4 4"/>';
    s += '<text class="s-t" x="164" y="34">Time to build a bucket</text>';
    s += '<text class="s-m" x="164" y="56">Before</text><rect class="s-line" x="164" y="62" width="140" height="18" rx="4"/><text class="s-t" x="170" y="75">10 min</text>';
    s += '<text class="s-m" x="164" y="100">After</text><rect class="s-acc" x="164" y="106" width="66" height="18" rx="4"/><text x="170" y="119" style="font:700 9px var(--font-body);fill:var(--surface)">&lt; 5 min</text>';
    return svgWrap("A 31-step flow reduced, with time to complete falling from 10 minutes to under 5", s);
  },
  "gooten-erp": function () {
    var s = "";
    [["Manufacturer offerings", 30], ["Curated selections", 76], ["Gooten product catalog", 122]].forEach(function (c, i) {
      s += '<rect class="s-card" x="56" y="' + c[1] + '" width="208" height="36" rx="8"/><circle class="' + (i === 2 ? "s-acc" : "s-line") + '" cx="78" cy="' + (c[1] + 18) + '" r="9"/><text class="s-t" x="96" y="' + (c[1] + 21) + '">' + c[0] + '</text>';
      if (i < 2) s += '<path class="s-arrow" d="M160 ' + (c[1] + 38) + ' v6 m-4 -4 l4 4 l4 -4"/>';
    });
    s += '<text class="s-m" x="56" y="22">Three layers of product data</text><text class="s-a" x="56" y="170">Create · Edit · Manage</text>';
    return svgWrap("Three layers of product data feeding an internal product catalog", s);
  },
  "zero-to-one": function () {
    var s = "";
    [[30, 32, 60, 116], [230, 32, 60, 116]].forEach(function (p, i) {
      s += '<rect class="s-card" x="' + p[0] + '" y="' + p[1] + '" width="' + p[2] + '" height="' + p[3] + '" rx="10"/>' + lines(p[0] + 8, 48, 44, 3, 10);
      s += i ? '<rect class="s-acc" x="238" y="92" width="10" height="38"/><rect class="s-line" x="254" y="104" width="10" height="26"/><rect class="s-line" x="270" y="98" width="10" height="32"/>' : '<rect class="s-line" x="38" y="100" width="44" height="6" rx="3"/><rect class="s-line" x="38" y="112" width="44" height="6" rx="3"/><rect class="s-acc" x="38" y="126" width="44" height="12" rx="6"/>';
    });
    s += '<rect class="s-card" x="116" y="12" width="88" height="156" rx="14"/><circle cx="160" cy="68" r="22" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="160" cy="68" r="22" fill="none" stroke="var(--mark)" stroke-width="9" stroke-dasharray="64 75" transform="rotate(-90 160 68)"/>';
    s += lines(128, 102, 64, 3, 10) + '<rect class="s-acc" x="128" y="140" width="64" height="16" rx="8"/>';
    return svgWrap("Three mobile screens of a consumer investing app with a portfolio chart", s);
  }
};

function wireSVG(kind, label) {
  var inner = '<rect class="s-card" x="16" y="12" width="288" height="156" rx="6"/><circle class="s-line" cx="28" cy="24" r="3"/><circle class="s-line" cx="38" cy="24" r="3"/><circle class="s-line" cx="48" cy="24" r="3"/><rect class="s-line" x="16" y="34" width="288" height="1"/>', i;
  if (kind === "form") inner += lines(40, 54, 150, 2, 12) + '<rect class="s-card" x="40" y="86" width="150" height="16" rx="3"/><rect class="s-card" x="40" y="110" width="150" height="16" rx="3"/><rect class="s-acc" x="40" y="136" width="70" height="16" rx="3"/><rect class="s-line" x="220" y="54" width="64" height="98" rx="4" style="opacity:.6"/>';
  if (kind === "dash") { for (i = 0; i < 3; i++) inner += '<rect class="s-card" x="' + (32 + i * 92) + '" y="46" width="80" height="34" rx="4"/><rect class="s-acc" x="' + (40 + i * 92) + '" y="54" width="28" height="8" rx="2"/><rect class="s-line" x="' + (40 + i * 92) + '" y="68" width="50" height="4" rx="2"/>'; for (i = 0; i < 9; i++) inner += '<rect class="' + (i % 3 === 1 ? "s-acc" : "s-line") + '" x="' + (40 + i * 28) + '" y="' + (150 - (20 + (i * 17) % 40)) + '" width="16" height="' + (20 + (i * 17) % 40) + '"/>'; }
  if (kind === "list") for (i = 0; i < 4; i++) inner += '<circle class="' + (i === 1 ? "s-acc" : "s-line") + '" cx="40" cy="' + (56 + i * 26) + '" r="7"/><rect class="s-line" x="58" y="' + (50 + i * 26) + '" width="' + (150 + (i % 2) * 40) + '" height="5" rx="2"/><rect class="s-line" x="58" y="' + (59 + i * 26) + '" width="90" height="4" rx="2" style="opacity:.6"/><rect class="s-card" x="248" y="' + (49 + i * 26) + '" width="40" height="14" rx="7"/>';
  if (kind === "cards") for (i = 0; i < 3; i++) inner += '<rect class="s-card" x="' + (30 + i * 92) + '" y="48" width="82" height="106" rx="5"/><rect class="' + (i === 0 ? "s-acc" : "s-line") + '" x="' + (38 + i * 92) + '" y="56" width="66" height="34" rx="3"/>' + lines(38 + i * 92, 100, 62, 3, 11);
  if (kind === "lanes") for (i = 0; i < 3; i++) { inner += '<rect class="s-line" x="28" y="' + (46 + i * 38) + '" width="264" height="30" rx="4" style="opacity:.4"/>'; for (var j = 0; j < 4; j++) inner += '<rect class="' + (i === 1 && j === 2 ? "s-acc" : "s-card") + '" x="' + (74 + j * 54) + '" y="' + (51 + i * 38) + '" width="44" height="20" rx="4"/>'; }
  if (kind === "steps") { for (i = 0; i < 31; i++) inner += '<circle class="' + (i === 17 ? "s-acc" : "s-line") + '" cx="' + (46 + (i % 11) * 22) + '" cy="' + (62 + Math.floor(i / 11) * 28) + '" r="8"/>'; inner += '<rect class="s-line" x="46" y="148" width="224" height="4" rx="2"/>'; }
  if (kind === "loop") inner += '<circle cx="160" cy="98" r="44" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 4"/><polygon class="s-acc" points="' + starPts(160, 98, 15, 6) + '"/>' + [[160, 54], [204, 98], [160, 142], [116, 98]].map(function (n) { return '<circle class="s-card" cx="' + n[0] + '" cy="' + n[1] + '" r="9"/>'; }).join("");
  if (kind === "phone") inner += [[40, 44], [128, 38], [216, 44]].map(function (n, i) { return '<rect class="s-card" x="' + n[0] + '" y="' + n[1] + '" width="64" height="' + (i === 1 ? 118 : 108) + '" rx="9"/>' + lines(n[0] + 8, n[1] + 14, 48, 3, 10) + '<rect class="' + (i === 1 ? "s-acc" : "s-line") + '" x="' + (n[0] + 8) + '" y="' + (n[1] + (i === 1 ? 92 : 82)) + '" width="48" height="12" rx="6"/>'; }).join("");
  return '<svg class="thumb" viewBox="0 0 320 180" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg"><rect class="tb-bg" width="320" height="180"/>' + inner + '</svg>';
}

module.exports={thumb:(id)=>THUMBS[id]?THUMBS[id]():"",wire:wireSVG};
