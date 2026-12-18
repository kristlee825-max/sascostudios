const illustrations = require("./lib/illustrations.js");

module.exports = function (eleventyConfig) {
  
  // Pages with draft: true are skipped in a production build, shown while you work locally
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") return false;
  });
  // Plain .html files (like the /audit/ pages) are copied untouched, not run through a template engine
  eleventyConfig.setTemplateFormats(["njk", "md", "11ty.js"]);

  // Static files copied as-is
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/audit");
  eleventyConfig.addPassthroughCopy("src/audit-b");
  eleventyConfig.addPassthroughCopy("src/start");
  eleventyConfig.addPassthroughCopy({ "src/favicon.svg": "favicon.svg" });

  // Placeholder illustrations, used until a real image is set in a case study's front matter
  eleventyConfig.addShortcode("thumb", (id) => illustrations.thumb(id));
  eleventyConfig.addShortcode("wire", (kind, label) => illustrations.wire(kind, label));

  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString());
  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("absUrl", (path, base) => new URL(path, base).toString());
  eleventyConfig.addFilter("jsonEscape", (s) => JSON.stringify(String(s == null ? "" : s)));
  eleventyConfig.addFilter("head", (arr, n) => (n < 0 ? arr.slice(n) : arr.slice(0, n)));
  eleventyConfig.addFilter("sortByOrder", (arr) => [...arr].sort((a, b) => (a.data.order || 99) - (b.data.order || 99)));
  // Split rendered markdown into [{title, html}] at each <h2>
  eleventyConfig.addFilter("splitSections", (html) =>
    String(html || "").split(/(?=<h2[ >])/).filter((c) => c.trim()).map((chunk) => {
      const m = chunk.match(/^<h2[^>]*>([\s\S]*?)<\/h2>/);
      return { title: m ? m[1] : "", html: m ? chunk.slice(m[0].length) : chunk };
    })
  );
  // Decide which gallery image sits under which section (index 0 is the hero).
  // sectionImages in a case study's front matter lists one gallery index per section (-1 for none).
  eleventyConfig.addFilter("carouselItems", (gallery, extras, splash) => (!splash && gallery && gallery[0]) ? [gallery[0], ...(extras || [])] : (extras || []));
  eleventyConfig.addFilter("imagePlan", (gallery, n, sectionImages) => {
    const g = gallery || [];
    const map = Array.isArray(sectionImages) ? sectionImages : Array.from({ length: n }, (_, i) => i + 1);
    const used = new Set([0]);
    const per = Array.from({ length: n }, (_, i) => {
      const k = map[i];
      if (k == null || k < 0 || !g[k]) return null;
      used.add(k);
      return g[k];
    });
    return { per, extras: g.filter((_, i) => !used.has(i)) };
  });
  // Pick case studies by file slug, in the order given
  eleventyConfig.addFilter("pickBySlug", (list, slugs) => slugs.map((s) => list.find((c) => c.fileSlug === s)).filter(Boolean));
  // Previous and next case study (next wraps around to the first)
  eleventyConfig.addFilter("neighbors", (list, url) => {
    const i = list.findIndex((c) => c.url === url);
    return { prev: i > 0 ? list[i - 1] : null, next: list[(i + 1) % list.length] };
  });
  eleventyConfig.addFilter("readingTime", (content) => {
    const words = String(content || "").replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 220));
  });

  eleventyConfig.addCollection("caseStudies", (api) =>
    api.getFilteredByGlob("src/case-studies/*.md").sort((a, b) => (a.data.order || 99) - (b.data.order || 99))
  );
  // Posts marked draft: true are hidden from the live build but show while you work locally
  eleventyConfig.addCollection("posts", (api) =>
    api
      .getFilteredByGlob("src/writing/*.md")
            .sort((a, b) => b.date - a.date)
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
