export const serviceAreas = [
  {
    id: "1",
    name: "Downtown Toronto",
    slug: "downtown-toronto",
    province: "Ontario",
    description:
      "Condos, lofts, and commercial spaces across the core — scheduled with building access in mind.",
    is_active: true,
  },
  {
    id: "2",
    name: "Midtown",
    slug: "midtown",
    province: "Ontario",
    description:
      "Homes and suites around Yonge, Eglinton, and Davisville with careful weekday and weekend options.",
    is_active: true,
  },
  {
    id: "3",
    name: "East End",
    slug: "east-end",
    province: "Ontario",
    description:
      "The Beach, Leslieville, Riverdale, and surrounding neighbourhoods for interior and exterior work.",
    is_active: true,
  },
  {
    id: "4",
    name: "West End",
    slug: "west-end",
    province: "Ontario",
    description:
      "High Park, Roncesvalles, Parkdale, and nearby streets — residential and light commercial.",
    is_active: true,
  },
  {
    id: "5",
    name: "North York",
    slug: "north-york",
    province: "Ontario",
    description:
      "Houses and multi-unit properties across North York with clear scopes and tidy site management.",
    is_active: true,
  },
  {
    id: "6",
    name: "Scarborough",
    slug: "scarborough",
    province: "Ontario",
    description:
      "Interior and exterior painting for homes and local businesses across Scarborough.",
    is_active: true,
  },
  {
    id: "7",
    name: "Etobicoke",
    slug: "etobicoke",
    province: "Ontario",
    description:
      "Residential and commercial painting throughout Etobicoke and lakeside neighbourhoods.",
    is_active: true,
  },
  {
    id: "8",
    name: "Greater Toronto Area",
    slug: "gta",
    province: "Ontario",
    description:
      "Select projects across the GTA — ask us about scheduling for your address.",
    is_active: true,
  },
];

export function getActiveServiceAreas() {
  return serviceAreas.filter((area) => area.is_active);
}
