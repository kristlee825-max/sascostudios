const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://sascostudios.design/#business",
      "name": "Sasco Studios",
      "url": "https://sascostudios.design",
      "email": "krista@sascostudios.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Fairfield",
        "addressRegion": "CT",
        "addressCountry": "US"
      },
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Fairfield County, Connecticut"
        },
        {
          "@type": "City",
          "name": "Stamford"
        },
        {
          "@type": "City",
          "name": "Greenwich"
        },
        {
          "@type": "City",
          "name": "Norwalk"
        },
        {
          "@type": "City",
          "name": "Fairfield"
        },
        {
          "@type": "City",
          "name": "Westport"
        },
        {
          "@type": "City",
          "name": "Darien"
        },
        {
          "@type": "City",
          "name": "New Canaan"
        },
        {
          "@type": "City",
          "name": "Bridgeport"
        }
      ]
    },
    {
      "@type": "Service",
      "name": "UX and customer experience audit for Fairfield County firms",
      "serviceType": "UX audit and customer experience consulting",
      "provider": {
        "@id": "https://sascostudios.design/#business"
      },
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "Fairfield County, Connecticut"
      },
      "url": "https://sascostudios.design/fairfield-county-ux-audit/",
      "description": "A fixed-scope audit of one client-facing experience, with fixes ranked by impact, an accessibility and privacy review, an AI opportunity map and a 90-day roadmap."
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a UX audit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A UX audit is a structured review of how real people experience one of your digital products, such as a client portal, onboarding flow, dashboard or website. We find where they get stuck or lose trust, then rank every fix by impact and effort."
          }
        },
        {
          "@type": "Question",
          "name": "Who is this for in Fairfield County?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Wealth management and financial services firms, insurance and insurtech teams, healthcare and professional services groups, and SaaS and subscription businesses, including four-wall businesses with a membership, in Stamford, Greenwich, Norwalk, Fairfield and the towns around them."
          }
        },
        {
          "@type": "Question",
          "name": "What do we get at the end?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A UX and conversion audit, a customer journey map, an accessibility and privacy review, an AI opportunity map, fixes ranked by impact, and a 90-day roadmap with a live walkthrough for your team."
          }
        },
        {
          "@type": "Question",
          "name": "How long does it take and what does it cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It is a fixed-scope project, quoted after a short discovery call so the price and timeline match the experience we audit. Book a call or request your audit and we will follow up."
          }
        },
        {
          "@type": "Question",
          "name": "Can you help us add AI to our product or workflow?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The AI opportunity map shows where AI can plug into the workflows and legacy data you already have, without cluttering the experience or creating new privacy risk."
          }
        },
        {
          "@type": "Question",
          "name": "Do you work in person?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sasco Studios is based in Fairfield, Connecticut, so in-person workshops anywhere in the county are easy. The rest of the work happens remotely, in the tools your team already uses."
          }
        }
      ]
    }
  ]
};

module.exports = {
  eleventyComputed: {
    jsonld: () => JSON.stringify(graph),
  },
};
