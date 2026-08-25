export const services = [
  {
    id: "1",
    name: "Residential Painting",
    slug: "residential-painting",
    description:
      "Interior and exterior painting for houses, condos, and townhomes. Careful protection of floors and furniture, crisp edges, and a clean handoff.",
    longDescription:
      "From single rooms to full-home refreshes, we plan around your schedule and treat your space with care. Surfaces are prepared properly before any paint goes on — because the finish only looks as good as the work underneath.",
    image_url:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 1,
    highlights: [
      "Room-by-room or whole-home scopes",
      "Condo-friendly protection and cleanup",
      "Colour consultation on request",
    ],
  },
  {
    id: "2",
    name: "Commercial Painting",
    slug: "commercial-painting",
    description:
      "Offices, retail, and light commercial spaces painted with minimal disruption — coordinated around your hours of operation.",
    longDescription:
      "We coordinate access, dust control, and phasing so your team can keep working. Clear scopes, predictable timelines, and finishes suited to high-traffic commercial environments.",
    image_url:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 2,
    highlights: [
      "After-hours and phased schedules",
      "Durable commercial coatings",
      "Documented scope and walkthrough",
    ],
  },
  {
    id: "3",
    name: "Interior Painting",
    slug: "interior-painting",
    description:
      "Walls, ceilings, trim, and doors finished with precision. Smooth surfaces, consistent colour, and tidy edges throughout.",
    longDescription:
      "Interior work is where detail shows. We repair minor imperfections, sand and prime as needed, and apply finishes suited to each room — from living spaces to high-moisture areas.",
    image_url:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 3,
    highlights: [
      "Walls, ceilings, trim, and doors",
      "Low-odour product options",
      "Detailed edge and cut-in work",
    ],
  },
  {
    id: "4",
    name: "Exterior Painting",
    slug: "exterior-painting",
    description:
      "Weather-ready exterior finishes for siding, trim, doors, and accents — prepared for Toronto seasons.",
    longDescription:
      "Exterior longevity starts with prep: scraping, sanding, priming bare wood, and choosing coatings rated for local climate. We schedule around weather windows for a lasting result.",
    image_url:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 4,
    highlights: [
      "Siding, trim, doors, and accents",
      "Climate-appropriate coatings",
      "Thorough surface preparation",
    ],
  },
  {
    id: "5",
    name: "Cabinet Painting",
    slug: "cabinet-painting",
    description:
      "Kitchen and bath cabinetry refinished with durable coatings — a cleaner alternative to full replacement when structures are sound.",
    longDescription:
      "Cabinet painting demands controlled prep and spray or fine brush technique. We remove doors when needed, prime correctly, and finish with coatings built for daily use.",
    image_url:
      "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 5,
    highlights: [
      "Kitchens and bathrooms",
      "Durable cabinet-grade finishes",
      "Hardware removal and reinstall",
    ],
  },
  {
    id: "6",
    name: "Surface Preparation",
    slug: "surface-preparation",
    description:
      "Patching, sanding, priming, and repair work that makes the final coat look intentional — not rushed.",
    longDescription:
      "Preparation is where premium work is decided. We address stains, minor cracks, peeling paint, and uneven surfaces before colour goes on, so the finish reads clean and even.",
    image_url:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 6,
    highlights: [
      "Patching and skim work",
      "Sanding and priming",
      "Problem-area remediation",
    ],
  },
];

export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug) || null;
}
