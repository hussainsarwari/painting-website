import { services as seedServices } from "@/lib/data/services";
import { projects as seedProjects } from "@/lib/data/projects";
import { testimonials as seedTestimonials } from "@/lib/data/testimonials";
import { faqs as seedFaqs } from "@/lib/data/faqs";
import { beforeAfterProjects as seedBeforeAfter } from "@/lib/data/before-after";
import { serviceAreas as seedServiceAreas } from "@/lib/data/service-areas";
import { navigation as seedNavTop } from "@/lib/data/site";

export const ENTITY_KEYS = [
  "entities:services",
  "entities:projects",
  "entities:testimonials",
  "entities:faqs",
  "entities:beforeAfter",
  "entities:serviceAreas",
  "entities:navigation",
];

export const entityDefaults = {
  "entities:services": { items: structuredClone(seedServices) },
  "entities:projects": { items: structuredClone(seedProjects) },
  "entities:testimonials": { items: structuredClone(seedTestimonials) },
  "entities:faqs": { items: structuredClone(seedFaqs) },
  "entities:beforeAfter": { items: structuredClone(seedBeforeAfter) },
  "entities:serviceAreas": {
    items: structuredClone(seedServiceAreas).map((area, index) => ({
      ...area,
      sort_order: index + 1,
    })),
  },
  "entities:navigation": { items: structuredClone(seedNavTop) },
};
