export const projects = [
  {
    id: "1",
    title: "Rosedale Interior Refresh",
    slug: "rosedale-interior-refresh",
    description:
      "Full interior repaint across living spaces, bedrooms, and trim — soft neutrals with crisp white millwork.",
    project_type: "Residential Interior",
    location: "Rosedale, Toronto",
    cover_image_url:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
    is_featured: true,
    is_published: true,
    completed_at: "2025-11-12",
  },
  {
    id: "2",
    title: "King West Office Floors",
    slug: "king-west-office-floors",
    description:
      "Phased commercial painting for open workspaces and meeting rooms, completed after hours.",
    project_type: "Commercial",
    location: "King West, Toronto",
    cover_image_url:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80",
    is_featured: true,
    is_published: true,
    completed_at: "2025-09-03",
  },
  {
    id: "3",
    title: "The Beach Exterior",
    slug: "the-beach-exterior",
    description:
      "Exterior body and trim repaint with weather-ready prep on a century home near the lake.",
    project_type: "Residential Exterior",
    location: "The Beach, Toronto",
    cover_image_url:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d36b69?auto=format&fit=crop&w=1600&q=80",
    is_featured: true,
    is_published: true,
    completed_at: "2025-07-22",
  },
  {
    id: "4",
    title: "Leslieville Kitchen Cabinets",
    slug: "leslieville-kitchen-cabinets",
    description:
      "Cabinet refinishing in a soft ivory finish — doors sprayed off-site, frames finished in place.",
    project_type: "Cabinet Painting",
    location: "Leslieville, Toronto",
    cover_image_url:
      "https://images.unsplash.com/photo-1556911220-bff31c8750ea?auto=format&fit=crop&w=1600&q=80",
    is_featured: true,
    is_published: true,
    completed_at: "2025-06-18",
  },
  {
    id: "5",
    title: "Midtown Condo Suite",
    slug: "midtown-condo-suite",
    description:
      "Compact condo repaint with protected floors, elevator logistics, and a quiet weekday schedule.",
    project_type: "Residential Interior",
    location: "Yonge & Eglinton, Toronto",
    cover_image_url:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
    is_featured: false,
    is_published: true,
    completed_at: "2025-04-09",
  },
  {
    id: "6",
    title: "Liberty Village Retail",
    slug: "liberty-village-retail",
    description:
      "Retail interior refresh with accent walls and durable coatings for high foot traffic.",
    project_type: "Commercial",
    location: "Liberty Village, Toronto",
    cover_image_url:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80",
    is_featured: false,
    is_published: true,
    completed_at: "2025-02-27",
  },
];

export function getFeaturedProjects() {
  return projects.filter((project) => project.is_featured && project.is_published);
}

export function getPublishedProjects() {
  return projects.filter((project) => project.is_published);
}
