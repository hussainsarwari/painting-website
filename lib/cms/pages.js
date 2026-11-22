/**
 * Admin page registry — each sidebar page maps to a CMS key and editable sections.
 */

const sharedFinalCta = {
  title: "Ready for a clear estimate?",
  description: "Tell us the address and the job. We’ll follow up with a clear quote.",
  ctaLabel: "Get a free estimate",
  ctaHref: "/quote",
  showPhone: true,
};

const sharedHero = {
  kicker: "Toronto & the GTA",
  brand: "Aria",
  headline: "Home services, finished cleanly",
  subhead: "Painting, repairs, and small renovations — booked simply, priced clearly.",
  backgroundImage:
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=80",
  overlayOpacity: 0.58,
  audiencePrompt: "Which best describes you?",
  searchPlaceholder: "What do you need done?",
  ctaLabel: "Get a free estimate",
  ctaHref: "/quote",
  secondaryLabel: "See services →",
  secondaryHref: "/services",
  audiences: [
    {
      id: "homeowner",
      label: "I'm a homeowner",
      hint: "Repairs, painting, home projects",
      href: "/homeowners",
    },
    {
      id: "property",
      label: "I manage properties",
      hint: "Turnovers, upkeep, shared spaces",
      href: "/commercial",
    },
  ],
};

export const ADMIN_NAV = [
  { type: "link", href: "/admin", label: "Overview" },
  {
    type: "group",
    label: "Website pages",
    items: [
      { href: "/admin/pages/home", label: "Home page", slug: "home" },
      { href: "/admin/pages/homeowners", label: "Homeowners page", slug: "homeowners" },
      { href: "/admin/pages/commercial", label: "Property managers", slug: "commercial" },
      { href: "/admin/pages/services", label: "Services page", slug: "services" },
      { href: "/admin/pages/projects", label: "Projects page", slug: "projects" },
      { href: "/admin/pages/about", label: "About page", slug: "about" },
      { href: "/admin/pages/areas", label: "Areas page", slug: "areas" },
      { href: "/admin/pages/faq", label: "FAQ page", slug: "faq" },
      { href: "/admin/pages/quote", label: "Quote page", slug: "quote" },
      { href: "/admin/pages/contact", label: "Contact page", slug: "contact" },
    ],
  },
  {
    type: "group",
    label: "Lists & media",
    items: [
      { href: "/admin/catalog/services", label: "Services" },
      { href: "/admin/catalog/projects", label: "Projects & gallery" },
      { href: "/admin/catalog/before-after", label: "Before & after" },
      { href: "/admin/catalog/testimonials", label: "Reviews" },
      { href: "/admin/catalog/faqs", label: "FAQ questions" },
      { href: "/admin/catalog/service-areas", label: "Service areas" },
      { href: "/admin/catalog/navigation", label: "Main menu" },
    ],
  },
  {
    type: "group",
    label: "Leads",
    items: [
      { href: "/admin/quotes", label: "Quote requests" },
      { href: "/admin/contacts", label: "Contact messages" },
    ],
  },
  { type: "link", href: "/admin/site", label: "Business settings" },
];

export const PAGE_DEFS = {
  home: {
    slug: "home",
    label: "Home",
    publicPath: "/",
    key: "page:home",
    sections: [
      {
        id: "seo",
        label: "Search listing (SEO)",
        kind: "seo",
        help: "Title and description shown in Google. Keep them clear and honest.",
      },
      {
        id: "layout",
        label: "Section order & visibility",
        kind: "layout",
        help: "Turn sections on/off and change the order they appear on the home page.",
      },
      {
        id: "hero",
        label: "Top banner (Hero)",
        kind: "hero",
        help: "Background photo and main headline visitors see first.",
      },
      {
        id: "trust",
        label: "Trust points",
        kind: "trust",
        help: "Short promises under the banner (e.g. free estimates).",
      },
      {
        id: "services",
        label: "Services section title",
        kind: "headingBlock",
        help: "Heading above the services cards. Edit the actual services under Lists & media.",
      },
      {
        id: "gallery",
        label: "Gallery section title",
        kind: "headingBlock",
        help: "Heading above project photos. Manage photos under Projects & gallery.",
      },
      { id: "process", label: "How we work", kind: "process", help: "Step-by-step process with optional photos." },
      {
        id: "beforeAfter",
        label: "Before & after title",
        kind: "headingBlock",
        help: "Heading for before/after. Manage pairs under Before & after.",
      },
      { id: "why", label: "Why choose us", kind: "why" },
      { id: "areas", label: "Areas section title", kind: "headingBlock" },
      { id: "testimonials", label: "Reviews section title", kind: "headingBlock" },
      { id: "faq", label: "FAQ section title", kind: "headingBlock" },
      { id: "finalCta", label: "Bottom call to action", kind: "finalCta" },
    ],
  },
  homeowners: {
    slug: "homeowners",
    label: "Homeowners",
    publicPath: "/homeowners",
    key: "page:homeowners",
    sections: [
      { id: "hero", label: "Page hero", kind: "pageHero" },
      { id: "body", label: "Content blocks", kind: "richBlocks" },
      { id: "finalCta", label: "Final CTA", kind: "finalCta" },
    ],
  },
  commercial: {
    slug: "commercial",
    label: "Property managers",
    publicPath: "/commercial",
    key: "page:commercial",
    sections: [
      { id: "hero", label: "Page hero", kind: "pageHero" },
      { id: "body", label: "Content blocks", kind: "richBlocks" },
      { id: "finalCta", label: "Final CTA", kind: "finalCta" },
    ],
  },
  services: {
    slug: "services",
    label: "Services",
    publicPath: "/services",
    key: "page:services",
    sections: [
      { id: "hero", label: "Page hero", kind: "pageHero" },
      { id: "intro", label: "Intro", kind: "headingBlock" },
    ],
  },
  projects: {
    slug: "projects",
    label: "Projects",
    publicPath: "/projects",
    key: "page:projects",
    sections: [
      { id: "hero", label: "Page hero", kind: "pageHero" },
      { id: "intro", label: "Intro", kind: "headingBlock" },
    ],
  },
  about: {
    slug: "about",
    label: "About",
    publicPath: "/about",
    key: "page:about",
    sections: [
      { id: "hero", label: "Page hero", kind: "pageHero" },
      { id: "story", label: "Story", kind: "story" },
      { id: "finalCta", label: "Final CTA", kind: "finalCta" },
    ],
  },
  areas: {
    slug: "areas",
    label: "Areas",
    publicPath: "/service-areas",
    key: "page:areas",
    sections: [
      { id: "hero", label: "Page hero", kind: "pageHero" },
      { id: "neighbourhoods", label: "Neighbourhood tags", kind: "tagList" },
    ],
  },
  faq: {
    slug: "faq",
    label: "FAQ",
    publicPath: "/faq",
    key: "page:faq",
    sections: [
      { id: "hero", label: "Page hero", kind: "pageHero" },
      {
        id: "intro",
        label: "Section note",
        kind: "headingBlock",
        help: "Questions themselves are edited under Lists & media → FAQ questions.",
      },
    ],
  },
  quote: {
    slug: "quote",
    label: "Quote",
    publicPath: "/quote",
    key: "page:quote",
    sections: [
      { id: "hero", label: "Page hero", kind: "pageHero" },
      { id: "aside", label: "Aside copy", kind: "headingBlock" },
    ],
  },
  contact: {
    slug: "contact",
    label: "Contact",
    publicPath: "/contact",
    key: "page:contact",
    sections: [
      { id: "hero", label: "Page hero", kind: "pageHero" },
      { id: "aside", label: "Aside copy", kind: "headingBlock" },
    ],
  },
};

export function getPageDef(slug) {
  return PAGE_DEFS[slug] || null;
}

export function getPageDefaults(slug) {
  const def = getPageDef(slug);
  if (!def) return {};

  if (slug === "home") {
    return {
      seo: {
        title: "Home Services in Toronto and the GTA",
        description:
          "Painting, repairs, and small renovations for homeowners and property managers across Toronto and the GTA.",
      },
      layout: {
        order: [
          "hero",
          "trust",
          "services",
          "gallery",
          "process",
          "beforeAfter",
          "why",
          "areas",
          "testimonials",
          "faq",
          "finalCta",
        ],
        visibility: {
          hero: true,
          trust: true,
          services: true,
          gallery: true,
          process: true,
          beforeAfter: true,
          why: true,
          areas: true,
          testimonials: true,
          faq: true,
          finalCta: true,
        },
      },
      hero: structuredClone(sharedHero),
      trust: {
        items: [
          { label: "Free estimates", detail: "Clear quote before work starts" },
          { label: "Licensed & insured", detail: "Ontario coverage on request" },
          { label: "Toronto & the GTA", detail: "Homes and properties nearby" },
        ],
      },
      services: {
        kicker: "Services",
        title: "Explore all services",
        description: "Pick the category closest to your job.",
      },
      gallery: {
        kicker: "Gallery",
        title: "A look at recent Aria work",
        description: "Interiors, exteriors, and property turnovers across Toronto and the GTA.",
      },
      process: {
        kicker: "Process",
        title: "How it works",
        description: "Estimate, schedule, prep, finish, then handoff.",
        steps: [
          {
            number: "01",
            title: "Estimate",
            description:
              "Tell us the address and the work. You get a clear quote — the number on it is the number you pay.",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
          },
          {
            number: "02",
            title: "Schedule",
            description:
              "We book around your calendar, tenants, and building access. Exterior work follows a weather window.",
            image:
              "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
          },
          {
            number: "03",
            title: "Prep",
            description:
              "Floors and furniture protected. Surfaces patched and primed so the finish coat reads even.",
            image:
              "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80",
          },
          {
            number: "04",
            title: "Do the work",
            description:
              "The crew completes the scoped job with tidy days and clear check-ins while the work is underway.",
            image:
              "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
          },
          {
            number: "05",
            title: "Handoff",
            description:
              "We walk the finished space with you and leave the site cleaner than we found it.",
            image:
              "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
          },
        ],
      },
      why: {
        kicker: "Why Aria",
        title: "Why people book Aria",
        description: "Clear pricing, tidy crews, and one schedule for several trades.",
        items: [
          {
            title: "The price is the price",
            description:
              "A detailed estimate before we start. No surprise add-ons on the day of the job.",
          },
          {
            title: "Tidy crews",
            description:
              "Floors and furniture protected. A full cleanup before we go. Homes and workplaces stay usable.",
          },
          {
            title: "One call for several trades",
            description:
              "Painting, drywall, carpentry, and small repairs can sit on one schedule instead of four subcontractors.",
          },
          {
            title: "Toronto and the GTA",
            description:
              "Houses, condos, and properties — scheduled around building rules, weather, and how you use the space.",
          },
        ],
      },
      areas: {
        kicker: "Areas",
        title: "Neighbourhoods we serve",
        description:
          "Tap a neighbourhood to start an estimate with that area noted — or browse the full service map.",
      },
      testimonials: {
        kicker: "Reviews",
        title: "What clients say",
        description: "Notes from recent homes and property jobs.",
      },
      faq: {
        kicker: "FAQ",
        title: "Common questions",
        description: "Straight answers before you book an estimate.",
      },
      beforeAfter: {
        kicker: "Results",
        title: "Before & after",
        description: "Drag the handle to compare the room before work and after the finish.",
      },
      finalCta: structuredClone(sharedFinalCta),
    };
  }

  if (slug === "about") {
    return {
      hero: {
        kicker: "Company",
        title: "Aria",
        description: "Home and property work across Toronto, booked simply and finished cleanly.",
      },
      story: {
        image:
          "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=80",
        title: "One call for the jobs that pile up.",
        paragraphs: [
          "Painting, drywall, carpentry, plumbing fixtures, tile, and small renovations — scoped before anyone arrives. The quote you approve is the price you pay.",
          "Homeowners book a room or a punch list. Property managers book turnovers and common areas. Licensed and insured in Ontario. Certificates of insurance on request.",
        ],
      },
      finalCta: structuredClone(sharedFinalCta),
    };
  }

  if (slug === "homeowners") {
    return {
      hero: {
        kicker: "Homeowners",
        title: "Repairs, painting, and small projects at home",
        description: "One estimate. A crew that shows up. A tidy handoff.",
      },
      body: {
        blocks: [
          {
            title: "For houses, condos, and townhomes",
            text: "From a single room paint to mixed repairs, we scope the job clearly before work starts.",
            image: "",
          },
        ],
      },
      finalCta: structuredClone(sharedFinalCta),
    };
  }

  if (slug === "commercial") {
    return {
      hero: {
        kicker: "Property managers",
        title: "Turnovers and upkeep for buildings",
        description: "Clear quotes, tidy crews, and scheduling that respects access rules.",
      },
      body: {
        blocks: [
          {
            title: "Suites, common areas, and punch lists",
            text: "We work with property managers across Toronto and the GTA on turnovers and shared spaces.",
            image: "",
          },
        ],
      },
      finalCta: structuredClone(sharedFinalCta),
    };
  }

  if (slug === "services") {
    return {
      hero: {
        kicker: "Services",
        title: "Trades we take on",
        description: "Painting, repairs, and small renovations — pick a category to learn more.",
      },
      intro: {
        kicker: "Browse",
        title: "All services",
        description: "Each service page lists typical tasks and how to book an estimate.",
      },
    };
  }

  if (slug === "projects") {
    return {
      hero: {
        kicker: "Projects",
        title: "Recent work",
        description: "A selection of interiors, exteriors, and property jobs across the GTA.",
      },
      intro: {
        kicker: "Gallery",
        title: "Featured projects",
        description: "Photos from completed Aria jobs.",
      },
    };
  }

  if (slug === "areas") {
    return {
      hero: {
        kicker: "Areas",
        title: "Where we work across Toronto and the GTA",
        description: "Send your address with an estimate request and we will confirm availability.",
      },
      neighbourhoods: {
        title: "Neighbourhoods we serve",
        items: [
          "Rosedale",
          "Forest Hill",
          "Yorkville",
          "The Annex",
          "Leaside",
          "Davisville",
          "High Park",
          "Leslieville",
          "Riverdale",
          "The Beaches",
          "Cabbagetown",
          "North York",
          "Etobicoke",
          "Mississauga",
          "Oakville",
          "Port Credit",
        ],
      },
    };
  }

  if (slug === "faq") {
    return {
      hero: {
        kicker: "FAQ",
        title: "Questions before you book",
        description: "Straight answers about estimates, insurance, and how we work.",
      },
      intro: {
        kicker: "Answers",
        title: "Common questions",
        description: "Manage the question list under Lists & media → FAQ questions.",
      },
    };
  }

  if (slug === "quote") {
    return {
      hero: {
        kicker: "Estimate",
        title: "Get a free estimate",
        description: "Share the address and what needs doing. We’ll follow up with a clear quote.",
      },
      aside: {
        kicker: "What to include",
        title: "Helpful details",
        description: "Photos, access notes, and preferred timing help us price accurately.",
      },
    };
  }

  if (slug === "contact") {
    return {
      hero: {
        kicker: "Contact",
        title: "Talk to Aria",
        description: "Questions about a quote, scheduling, or a building requirement — send a note.",
      },
      aside: {
        kicker: "Reach us",
        title: "We’re in Toronto",
        description: "Use the form for non-urgent notes. For active jobs, call the number on your quote.",
      },
    };
  }

  return {};
}

export const PAGE_CMS_KEYS = Object.values(PAGE_DEFS).map((p) => p.key);
