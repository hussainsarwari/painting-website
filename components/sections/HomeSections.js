import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ServiceBlocks from "@/components/sections/ServiceBlocks";
import WorkGallery from "@/components/sections/WorkGallery";
import Process from "@/components/sections/Process";
import BeforeAfter from "@/components/sections/BeforeAfter";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import AreasPreview from "@/components/sections/AreasPreview";
import Testimonials from "@/components/sections/Testimonials";
import FaqSection from "@/components/sections/FaqSection";
import FinalCta from "@/components/sections/FinalCta";

const DEFAULT_ORDER = [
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
];

export default function HomeSections({
  page,
  faqs,
  projects,
  testimonials,
  beforeAfter,
  neighbourhoods,
  services,
}) {
  const order = Array.isArray(page?.layout?.order) && page.layout.order.length
    ? page.layout.order
    : DEFAULT_ORDER;
  const visibility = page?.layout?.visibility || {};

  const nodes = {
    hero: <Hero key="hero" content={page.hero} services={services} />,
    trust: <TrustBar key="trust" content={page.trust} />,
    services: <ServiceBlocks key="services" content={page.services} services={services} />,
    gallery: <WorkGallery key="gallery" content={page.gallery} projects={projects} />,
    process: <Process key="process" content={page.process} />,
    beforeAfter: (
      <BeforeAfter key="beforeAfter" content={page.beforeAfter} items={beforeAfter} />
    ),
    why: <WhyChooseUs key="why" content={page.why} />,
    areas: <AreasPreview key="areas" content={{ ...page.areas, items: neighbourhoods }} />,
    testimonials: (
      <Testimonials key="testimonials" content={page.testimonials} items={testimonials} />
    ),
    faq: <FaqSection key="faq" limit={5} content={page.faq} faqs={faqs} />,
    finalCta: <FinalCta key="finalCta" content={page.finalCta} />,
  };

  return (
    <>
      {order.map((id) => {
        if (visibility[id] === false) return null;
        return nodes[id] || null;
      })}
    </>
  );
}
