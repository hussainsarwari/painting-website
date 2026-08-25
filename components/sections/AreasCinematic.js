import CinematicScene from "@/components/animations/CinematicScene";
import Button from "@/components/ui/Button";

/** Cinematic bridge for service areas. */
export default function AreasCinematic() {
  return (
    <CinematicScene
      ariaLabel="Service areas"
      variant="wash"
      height="280vh"
      heightMobile="200vh"
      veil={0.52}
      imageSrc="https://images.unsplash.com/photo-1600047509807-ba8f99d36b69?auto=format&fit=crop&w=2000&q=80"
      imageAlt="Toronto residential streetscape"
      lines={[
        { text: "Downtown to the ends.", motion: "riseTighten" },
        { text: "Toronto & select GTA.", motion: "horizontalToVertical" },
        { text: "We come to your address.", motion: "opacityPulse" },
      ]}
      footer={
        <Button
          href="/service-areas"
          variant="secondary"
          className="w-full border-brand-ivory/40 text-brand-ivory hover:border-brand-ivory/80 sm:w-auto"
        >
          View areas
        </Button>
      }
    />
  );
}
