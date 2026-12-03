module.exports = {
  eleventyComputed: {
    jsonld: (d) =>
      JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "ProfessionalService", "@id": d.site.url + "/#business", name: d.site.name, url: d.site.url, description: d.site.description, email: d.site.email,
            founder: { "@type": "Person", name: d.site.author, sameAs: [d.site.linkedin] }, areaServed: "US",
            serviceType: ["Fractional product and design leadership", "UX and conversion audits", "Founder advisory"] },
          { "@type": "WebSite", "@id": d.site.url + "/#website", url: d.site.url, name: d.site.name, publisher: { "@id": d.site.url + "/#business" } },
        ],
      }),
  },
};
