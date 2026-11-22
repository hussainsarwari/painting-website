export const services = [
  {
    id: "1",
    name: "General Handyman",
    slug: "general-handyman",
    icon: "handyman",
    description: "Small repairs, assembly, and punch-list work around the home or building.",
    longDescription:
      "When the job is too small for a full renovation crew and too mixed for a single trade, we send a handyman. Typical work includes hanging, patching, hardware, and the leftover list after a move-in or turnover.",
    image_url:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 1,
    audiences: ["homeowner", "property"],
    keywords: ["repair", "fix", "handyman", "assembly", "mount", "hang"],
    tasks: ["TV mounting", "Furniture assembly", "Door hardware", "Caulking", "Punch list"],
    highlights: [
      "Mixed small repairs in one visit",
      "Homes, condos, and rentals",
      "Clear scope before we start",
    ],
    relatedFaqIds: ["1", "2", "5"],
  },
  {
    id: "2",
    name: "Carpentry",
    slug: "carpentry",
    icon: "carpentry",
    description: "Trim, doors, baseboards, and small built-ins that sit square and finish clean.",
    longDescription:
      "Carpentry for Toronto homes and properties: sticking doors, damaged trim, stair parts, and modest millwork. We cut, fit, and finish so the paint or stain that follows looks intentional.",
    image_url:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 2,
    audiences: ["homeowner", "property"],
    keywords: ["wood", "trim", "baseboard", "door", "frame", "shelf"],
    tasks: ["Door repair", "Baseboard install", "Trim repair", "Closet shelves"],
    highlights: [
      "Doors, trim, and millwork",
      "Repair or replace to match existing",
      "Ready for paint when needed",
    ],
    relatedFaqIds: ["2", "5", "6"],
  },
  {
    id: "3",
    name: "Drywall",
    slug: "drywall",
    icon: "drywall",
    description: "Patches, holes, cracks, and skim work so walls are ready to paint.",
    longDescription:
      "Drywall repair from picture-hanger holes to larger patches after plumbing or electrical. We tape, mud, and sand so the next coat of paint reads even — including popcorn removal when scoped.",
    image_url:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 3,
    audiences: ["homeowner", "property"],
    keywords: ["drywall", "patch", "hole", "crack", "skim", "popcorn"],
    tasks: ["Hole patching", "Crack repair", "Popcorn ceiling removal", "Skim coat"],
    highlights: [
      "Patches that disappear under paint",
      "Water-stain and settling cracks",
      "Prep for a full repaint",
    ],
    relatedFaqIds: ["3", "5", "6"],
  },
  {
    id: "4",
    name: "Painting",
    slug: "painting",
    icon: "painting",
    description: "Interior, exterior, cabinets, and commercial painting with careful prep.",
    longDescription:
      "Painting is still the core of the work: walls, ceilings, trim, cabinets, and exteriors across Toronto and the GTA. Low- and no-VOC options for interiors. Exterior coatings chosen for Ontario weather.",
    image_url:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 4,
    audiences: ["homeowner", "property"],
    keywords: ["paint", "interior", "exterior", "cabinet", "wall", "ceiling", "trim"],
    tasks: ["Interior painting", "Exterior painting", "Cabinet painting", "Condo suite paint"],
    highlights: [
      "Interior, exterior, and cabinets",
      "Condo-friendly protection",
      "The price on the quote is the price you pay",
    ],
    relatedFaqIds: ["1", "3", "4"],
  },
  {
    id: "5",
    name: "Plumbing",
    slug: "plumbing",
    icon: "plumbing",
    description: "Leaks, fixtures, and small plumbing repairs — not new-home rough-in.",
    longDescription:
      "Service plumbing for occupied homes and rentals: dripping taps, running toilets, supply-line swaps, and fixture replacements. Larger re-pipes are scoped separately or referred out so the estimate stays honest.",
    image_url:
      "https://images.unsplash.com/photo-1585704032917-c157bb7641d3?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 5,
    audiences: ["homeowner", "property"],
    keywords: ["leak", "faucet", "toilet", "sink", "pipe", "tap", "drain"],
    tasks: ["Faucet repair", "Toilet repair", "Sink install", "Leak tracing"],
    highlights: [
      "Fixtures and small leaks",
      "Turnover-ready suites",
      "Clear limits on larger pipe work",
    ],
    relatedFaqIds: ["2", "5", "8"],
  },
  {
    id: "6",
    name: "Exteriors",
    slug: "exteriors",
    icon: "exteriors",
    description: "Siding touch-ups, exterior paint, decks, fences, and curb-side repairs.",
    longDescription:
      "Exterior work follows the Toronto season. We handle paint and stain, small siding repairs, decks, fences, and entry details so the building looks cared for and sheds water as it should.",
    image_url:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 6,
    audiences: ["homeowner", "property"],
    keywords: ["siding", "deck", "fence", "brick", "eavestrough", "garage", "exterior"],
    tasks: ["Deck staining", "Fence paint", "Siding repair", "Brick touch-up"],
    highlights: [
      "Paint, stain, and small repairs",
      "Scheduled around weather",
      "Houses and small buildings",
    ],
    relatedFaqIds: ["4", "5", "7"],
  },
  {
    id: "7",
    name: "Small Renovation",
    slug: "small-renovation",
    icon: "renovation",
    description: "Room-scale refreshes: one bathroom, a kitchen wall, a basement corner — not a gut renovation.",
    longDescription:
      "We take on contained renovations where several trades need to move in sequence: a powder room, a laundry, or a suite turnover. Full gut jobs and structural work are outside this scope.",
    image_url:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 7,
    audiences: ["homeowner", "property"],
    keywords: ["renovate", "refresh", "bathroom", "kitchen", "basement", "turnover"],
    tasks: ["Powder room refresh", "Suite turnover", "Kitchen walls and trim"],
    highlights: [
      "One room or a defined area",
      "Coordinated trades",
      "Honest about what we will not take on",
    ],
    relatedFaqIds: ["1", "5", "8"],
  },
  {
    id: "8",
    name: "Tile & Grout",
    slug: "tile-grout",
    icon: "tile",
    description: "Regrouting, recaulking, cracked tiles, and small tiled repairs.",
    longDescription:
      "Tile and grout work for kitchens, baths, and entries: failed grout, cracked tiles, and recaulking at tubs and showers. Full custom tile installs are quoted only when the area is modest and access is clear.",
    image_url:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1600&q=80",
    is_active: true,
    sort_order: 8,
    audiences: ["homeowner", "property"],
    keywords: ["tile", "grout", "caulk", "backsplash", "shower", "bathroom"],
    tasks: ["Regrout shower", "Replace cracked tile", "Backsplash repair", "Recaulk tub"],
    highlights: [
      "Repairs before a full redo",
      "Kitchens and baths",
      "Clean, even grout lines",
    ],
    relatedFaqIds: ["2", "5", "6"],
  },
];

export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug) || null;
}

export function getActiveServices() {
  return services
    .filter((service) => service.is_active)
    .sort((a, b) => a.sort_order - b.sort_order);
}

export function getServicesForAudience(audience) {
  const list = getActiveServices();
  if (!audience) return list;
  return list.filter((service) => service.audiences.includes(audience));
}

export function searchServices(query, audience) {
  const q = String(query || "").trim().toLowerCase();
  const list = getServicesForAudience(audience);
  if (!q) return list;
  return list.filter((service) => {
    const hay = [
      service.name,
      service.description,
      ...(service.keywords || []),
      ...(service.tasks || []),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}
