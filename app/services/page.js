import PageHero from "@/components/sections/PageHero";
import FinalCta from "@/components/sections/FinalCta";
import ServicesAnimated from "@/components/sections/ServicesAnimated";
import CinematicScene from "@/components/animations/CinematicScene";
import { services } from "@/lib/data/services";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Residential, commercial, interior, and exterior painting services in Toronto — plus cabinet painting and thorough surface preparation.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Painting services for homes and workplaces."
        description="Every scope starts with the surface in front of us — not a one-size checklist. Explore how we work across interiors, exteriors, and commercial spaces."
      />
      <CinematicScene
        ariaLabel="Services cinematic"
        variant="fullBleed"
        height="300vh"
        heightMobile="210vh"
        startInset={0.2}
        veil={0.5}
        imageSrc="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Interior painting detail"
        lines={[
          { text: "One trade. Many surfaces.", motion: "riseTighten" },
          { text: "Homes and workplaces.", motion: "growShrink" },
          { text: "Scoped clearly.", motion: "opacityPulse" },
        ]}
      />
      <ServicesAnimated services={services} />
      <FinalCta title="Need help choosing a service?" />
    </>
  );
}
