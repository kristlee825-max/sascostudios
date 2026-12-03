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
