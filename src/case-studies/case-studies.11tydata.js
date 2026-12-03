module.exports = {
  layout: "case-study.njk",
  tags: "caseStudy",
  eleventyComputed: {
    permalink: (d) => `/case-studies/${d.page.fileSlug}/`,
    breadcrumb: () => ({ name: "Case studies", url: "/case-studies/" }),
    image: (d) => (d.gallery && d.gallery[0] && d.gallery[0].src) || d.ogImage || undefined,
    jsonld: (d) =>
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: d.title,
        description: d.description,
        url: `${d.site.url}/case-studies/${d.page.fileSlug}/`,
        author: { "@type": "Person", name: d.site.author, url: d.site.linkedin },
        publisher: { "@type": "Organization", name: d.site.name, url: d.site.url },
        about: d.kind,
        contentLocation: undefined,
      }),
  },
};
