import { siteConfig } from "@/lib/data/site";
import { getPublishedFaqs } from "@/lib/data/faqs";

export function localBusinessJsonLd(site = siteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name || siteConfig.name,
    url: site.url || siteConfig.url,
    telephone: site.phone || siteConfig.phone,
    email: site.email || siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address?.street || undefined,
      addressLocality: site.address?.locality || siteConfig.address.locality,
      addressRegion: site.address?.region || "Ontario",
      postalCode: site.address?.postal || undefined,
      addressCountry: site.address?.country || "CA",
    },
    areaServed: ["Toronto", "Mississauga", "Oakville", "Greater Toronto Area"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "16:00",
      },
    ],
  };
}

export function faqJsonLd(list) {
  const items = list || getPublishedFaqs();
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function serviceJsonLd(service, site = siteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.name} in Toronto`,
    description: service.description,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: site.name || siteConfig.name,
      telephone: site.phone || siteConfig.phone,
      areaServed: site.serviceArea || siteConfig.serviceArea,
    },
    areaServed: site.serviceArea || siteConfig.serviceArea,
    url: `${site.url || siteConfig.url}/services/${service.slug}`,
  };
}
