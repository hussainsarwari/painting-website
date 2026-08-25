import PageHero from "@/components/sections/PageHero";
import FinalCta from "@/components/sections/FinalCta";
import AboutAnimated from "@/components/sections/AboutAnimated";
import CinematicScene from "@/components/animations/CinematicScene";
import { createPageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/data/site";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Hassan Painting Co. is a Toronto painting company focused on careful preparation, clean workmanship, and finishes built for real homes and workplaces.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A painting company built around craft."
        description={`${siteConfig.shortName} serves residential and commercial clients across Toronto with a simple standard: prepare thoroughly, paint cleanly, leave the space better than we found it.`}
      />
      <CinematicScene
        ariaLabel="About cinematic"
        variant="wash"
        height="280vh"
        heightMobile="200vh"
        veil={0.52}
        imageSrc="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Painter at work on trim"
        lines={[
          { text: "Less noise.", motion: "riseTighten" },
          { text: "More care on site.", motion: "growShrink" },
          { text: "Craft over shortcuts.", motion: "opacityPulse" },
        ]}
      />
      <AboutAnimated />
      <FinalCta title="Let’s talk about your project." />
    </>
  );
}
