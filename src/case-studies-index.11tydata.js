module.exports = {
  eleventyComputed: {
    jsonld: (d) =>
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Case studies",
        url: d.site.url + "/case-studies/",
        hasPart: d.collections.caseStudies.map((c) => ({ "@type": "CreativeWork", name: c.data.title, url: d.site.url + c.url })),
      }),
  },
};
