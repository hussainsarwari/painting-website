import { siteConfig } from "@/lib/data/site";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HousePainter",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    areaServed: {
      "@type": "City",
      name: "Toronto",
      addressRegion: "ON",
      addressCountry: "CA",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
    priceRange: "$$",
  };
}

export function serviceJsonLd(service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "HousePainter",
      name: siteConfig.name,
    },
    areaServed: {
      "@type": "City",
      name: "Toronto",
    },
    url: `${siteConfig.url}/services/${service.slug}`,
  };
}

export function faqJsonLd(faqItems) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
