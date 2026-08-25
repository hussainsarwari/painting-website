import Button from "@/components/ui/Button";
import CinematicScene from "@/components/animations/CinematicScene";

export default function CtaReveal({
  title = "Ready for a finish that feels considered?",
  description = "Tell us about your property.",
}) {
  return (
    <CinematicScene
      ariaLabel="Request a quote"
      variant="wash"
      height="280vh"
      heightMobile="200vh"
      veil={0.55}
      imageSrc="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=80"
      imageAlt="Finished residential living space with soft neutral walls"
      lines={[
        { text: title, motion: "growShrink" },
        { text: description, motion: "opacityPulse" },
        { text: "Get a free quote today.", motion: "verticalToHorizontal" },
      ]}
      footer={
        <Button href="/quote" variant="accent" size="lg" className="w-full sm:w-auto">
          Get a Free Quote
        </Button>
      }
    />
  );
}
