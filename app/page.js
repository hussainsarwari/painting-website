import Hero from "@/components/sections/Hero";
import ServicesList from "@/components/sections/ServicesList";
import ServicesCinematic from "@/components/sections/ServicesCinematic";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import TestimonialsCinematic from "@/components/sections/TestimonialsCinematic";
import ServiceAreasPreview from "@/components/sections/ServiceAreasPreview";
import AreasCinematic from "@/components/sections/AreasCinematic";
import HorizontalProjects from "@/components/animations/HorizontalProjects";
import ProcessScroll from "@/components/animations/ProcessScroll";
import CraftStory from "@/components/sections/CraftStory";
import CtaReveal from "@/components/animations/CtaReveal";
import { createPageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/data/site";
import { getFeaturedProjects } from "@/lib/data/projects";

export const metadata = createPageMetadata({
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      <Hero />
      <ServicesCinematic />
      <ServicesList limit={6} />
      <CraftStory />
      <HorizontalProjects projects={featured} />
      <WhyChooseUs />
      <ProcessScroll />
      <TestimonialsCinematic />
      <Testimonials />
      <AreasCinematic />
      <ServiceAreasPreview />
      <CtaReveal />
    </>
  );
}
