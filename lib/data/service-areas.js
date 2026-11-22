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
      "Homes and suites around Yonge, Eglinton, and Davisville.",
    is_active: true,
  },
  {
    id: "3",
    name: "East End",
    slug: "east-end",
    province: "Ontario",
    description:
      "The Beach, Leslieville, Riverdale, and nearby streets.",
    is_active: true,
  },
  {
    id: "4",
    name: "West End",
    slug: "west-end",
    province: "Ontario",
    description:
      "High Park, Roncesvalles, Parkdale, and surrounding neighbourhoods.",
    is_active: true,
  },
  {
    id: "5",
    name: "North York",
    slug: "north-york",
    province: "Ontario",
    description: "Houses and multi-unit properties across North York.",
    is_active: true,
  },
  {
    id: "6",
    name: "Scarborough",
    slug: "scarborough",
    province: "Ontario",
    description: "Interior and exterior painting for homes and local businesses.",
    is_active: true,
  },
  {
    id: "7",
    name: "Etobicoke",
    slug: "etobicoke",
    province: "Ontario",
    description: "Residential and commercial painting throughout Etobicoke.",
    is_active: true,
  },
  {
    id: "8",
    name: "Mississauga & Oakville",
    slug: "mississauga-oakville",
    province: "Ontario",
    description: "Select GTA projects west of the city. Ask us about your address.",
    is_active: true,
  },
];

export const neighbourhoods = [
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
  "Parkdale",
  "Roncesvalles",
  "The Junction",
  "Danforth",
  "Scarborough",
  "Midtown",
  "Liberty Village",
  "Distillery District",
];

export function getActiveServiceAreas() {
  return serviceAreas.filter((area) => area.is_active);
}
