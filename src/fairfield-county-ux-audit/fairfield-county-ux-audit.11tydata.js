module.exports = {
  faq: [
    { q: "What is a UX audit?", a: "A UX audit is a structured review of how real people experience one of your digital products, such as a client portal, onboarding flow, dashboard or website. We find where they get stuck or lose trust, then rank every fix by impact and effort." },
    { q: "Who is this for in Fairfield County?", a: "Wealth management and financial services firms, insurance and insurtech teams, healthcare and professional services groups, and SaaS and subscription businesses, including four-wall businesses with a membership, in Stamford, Greenwich, Norwalk, Fairfield and the towns around them." },
    { q: "What do we get at the end?", a: "A UX and conversion audit, a customer journey map, an accessibility and privacy review, an AI opportunity map, fixes ranked by impact, and a 90-day roadmap with a live walkthrough for your team." },
    { q: "How long does it take and what does it cost?", a: "It is a fixed-scope project, quoted after a short discovery call so the price and timeline match the experience we audit. Book a call or request your audit and we will follow up." },
    { q: "Can you help us add AI to our product or workflow?", a: "Yes. The AI opportunity map shows where AI can plug into the workflows and legacy data you already have, without cluttering the experience or creating new privacy risk." },
    { q: "Do you work in person?", a: "Sasco Studios is based in Fairfield, Connecticut, so in-person workshops anywhere in the county are easy. The rest of the work happens remotely, in the tools your team already uses." }
  ]
,
  eleventyComputed: {
    jsonld: (d) => {
      const towns = ["Stamford", "Greenwich", "Norwalk", "Fairfield", "Westport", "Darien", "New Canaan", "Bridgeport"];
      const county = { "@type": "AdministrativeArea", name: "Fairfield County, Connecticut" };
      return JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "ProfessionalService", "@id": d.site.url + "/#business", name: d.site.name, url: d.site.url, email: d.site.email,
            address: { "@type": "PostalAddress", addressLocality: "Fairfield", addressRegion: "CT", addressCountry: "US" },
            areaServed: [county, ...towns.map((t) => ({ "@type": "City", name: t }))] },
          { "@type": "Service", name: "UX and customer experience audit for Fairfield County firms", serviceType: "UX audit and customer experience consulting",
            provider: { "@id": d.site.url + "/#business" }, areaServed: county, url: d.site.url + "/fairfield-county-ux-audit/",
            description: "A fixed-scope audit of one client-facing experience, with fixes ranked by impact, an accessibility and privacy review, an AI opportunity map and a 90-day roadmap." },
          { "@type": "FAQPage", mainEntity: d.faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) },
        ],
      });
    },
  },
};
