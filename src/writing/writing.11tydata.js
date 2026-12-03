module.exports = {
  layout: "post.njk",
  tags: "post",
  eleventyComputed: {
    permalink: (d) => `/writing/${d.page.fileSlug}/`,
    breadcrumb: () => ({ name: "Writing", url: "/writing/" }),
    jsonld: (d) =>
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: d.title,
        description: d.description,
        datePublished: d.page.date && new Date(d.page.date).toISOString(),
        dateModified: d.updated ? new Date(d.updated).toISOString() : d.page.date && new Date(d.page.date).toISOString(),
        mainEntityOfPage: `${d.site.url}/writing/${d.page.fileSlug}/`,
        author: { "@type": "Person", name: d.site.author, url: d.site.linkedin },
        publisher: { "@type": "Organization", name: d.site.name, url: d.site.url },
      }),
  },
};
