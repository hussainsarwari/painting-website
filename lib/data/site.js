export const siteConfig = {
  name: "Hassan Painting Co.",
  shortName: "Hassan Painting",
  tagline: "Professional Painting. Finished Right.",
  description:
    "Residential and commercial painting services across Toronto, Ontario. Careful preparation, clean workmanship, and finishes built to last.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://hassanpainting.ca",
  phone: "(416) 555-0184",
  phoneHref: "tel:+14165550184",
  email: "hello@hassanpainting.ca",
  address: {
    street: "Toronto",
    region: "ON",
    country: "CA",
    locality: "Toronto",
  },
  social: {
    instagram: "https://instagram.com/",
  },
  serviceArea: "Toronto and the Greater Toronto Area",
};

export const navigation = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/service-areas", label: "Areas" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];
