import PageHero from "@/components/sections/PageHero";
import FinalCta from "@/components/sections/FinalCta";
import AreasAnimated from "@/components/sections/AreasAnimated";
import CinematicScene from "@/components/animations/CinematicScene";
import { getActiveServiceAreas } from "@/lib/data/service-areas";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Service Areas",
  description:
    "Hassan Painting Co. serves Toronto neighbourhoods and select GTA locations — downtown, midtown, east and west ends, North York, Scarborough, and Etobicoke.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  const areas = getActiveServiceAreas();

  return (
    <>
      <PageHero
        eyebrow="Service Areas"
        title="Toronto neighbourhoods we know well."
        description="From downtown suites to lakeside exteriors — we schedule around building access, weather, and how you use the space."
      />
      <CinematicScene
        ariaLabel="Areas cinematic"
        variant="fullBleed"
        height="280vh"
        heightMobile="200vh"
        startInset={0.24}
        veil={0.5}
        imageSrc="https://images.unsplash.com/photo-1600047509807-ba8f99d36b69?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Toronto neighbourhood homes"
        lines={[
          { text: "Neighbourhood by neighbourhood.", motion: "riseTighten" },
          { text: "Toronto & the GTA.", motion: "horizontalToVertical" },
          { text: "Ask about your address.", motion: "opacityPulse" },
        ]}
      />
      <AreasAnimated areas={areas} />
      <FinalCta
        title="Outside these areas?"
        description="Send your address with your quote request — we’ll confirm whether we can take the project on."
      />
    </>
  );
}
