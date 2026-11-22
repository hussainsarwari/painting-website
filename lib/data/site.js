import { getActiveServices } from "@/lib/data/services";
import { getActiveServiceAreas } from "@/lib/data/service-areas";

export const siteConfig = {
  name: "Aria",
  shortName: "Aria",
  tagline: "Home and property services in Toronto",
  description:
    "Painting, repairs, and small renovations across Toronto and the GTA. Book for your home or your properties.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://aria.ca",
  phone: "(416) 555-0184",
  phoneHref: "tel:+14165550184",
  email: "hello@aria.ca",
  address: {
    street: "Toronto",
    region: "ON",
    postal: "",
    country: "CA",
    locality: "Toronto",
  },
  hours: [
    { day: "Monday", hours: "8:00am – 6:00pm" },
    { day: "Tuesday", hours: "8:00am – 6:00pm" },
    { day: "Wednesday", hours: "8:00am – 6:00pm" },
    { day: "Thursday", hours: "8:00am – 6:00pm" },
    { day: "Friday", hours: "8:00am – 6:00pm" },
    { day: "Saturday", hours: "9:00am – 4:00pm" },
    { day: "Sunday", hours: "Closed" },
  ],
  social: {
    instagram: "https://instagram.com/",
  },
  serviceArea: "Toronto and the Greater Toronto Area",
};

export function getNavigation() {
  const services = getActiveServices().map((service) => ({
    href: `/services/${service.slug}`,
    label: service.name,
    hint: service.tasks?.[0] || service.description,
  }));

  const areas = getActiveServiceAreas()
    .slice(0, 8)
    .map((area) => ({
      href: `/service-areas#${area.slug}`,
      label: area.name,
    }));

  return [
    { href: "/homeowners", label: "Homeowners" },
    { href: "/commercial", label: "Property managers" },
    {
      href: "/services",
      label: "Services",
      children: services,
      columns: 2,
      footer: { href: "/services", label: "All services" },
    },
    {
      href: "/service-areas",
      label: "Areas",
      children: areas,
      footer: { href: "/service-areas", label: "All areas" },
    },
    {
      href: "/about",
      label: "Company",
      children: [
        { href: "/about", label: "About Aria" },
        { href: "/projects", label: "Recent work" },
        { href: "/contact", label: "Contact" },
        { href: "/quote", label: "Free estimate" },
      ],
    },
    { href: "/faq", label: "FAQ" },
  ];
}

/** Static snapshot for non-dynamic imports that only need top-level links */
export const navigation = [
  { href: "/homeowners", label: "Homeowners" },
  { href: "/commercial", label: "Property managers" },
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Areas" },
  { href: "/about", label: "Company" },
  { href: "/faq", label: "FAQ" },
];
