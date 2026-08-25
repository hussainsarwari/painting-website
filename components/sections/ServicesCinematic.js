import CinematicScene from "@/components/animations/CinematicScene";
import Button from "@/components/ui/Button";

/** Cinematic bridge before services list. */
export default function ServicesCinematic() {
  return (
    <CinematicScene
      ariaLabel="Services story"
      variant="fullBleed"
      height="300vh"
      heightMobile="210vh"
      startInset={0.2}
      veil={0.5}
      imageSrc="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=2000&q=80"
      imageAlt="Residential interior ready for professional painting"
      lines={[
        { text: "Residential & commercial.", motion: "riseTighten" },
        { text: "Interior to exterior.", motion: "growShrink" },
        { text: "Scoped with care.", motion: "opacityPulse" },
      ]}
      footer={
        <Button
          href="/services"
          variant="secondary"
          className="w-full border-brand-ivory/40 text-brand-ivory hover:border-brand-ivory/80 sm:w-auto"
        >
          Explore services
        </Button>
      }
    />
  );
}
