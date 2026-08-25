import CinematicScene from "@/components/animations/CinematicScene";

/** Cinematic bridge before testimonials. */
export default function TestimonialsCinematic() {
  return (
    <CinematicScene
      ariaLabel="Client notes"
      variant="clipOpen"
      height="300vh"
      heightMobile="210vh"
      veil={0.5}
      imageSrc="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=2000&q=80"
      imageAlt="Bright finished living space"
      lines={[
        { text: "Clear communication.", motion: "verticalToHorizontal" },
        { text: "Tidy sites. Sharp edges.", motion: "growShrink" },
        { text: "Work you can live with.", motion: "opacityPulse" },
      ]}
    />
  );
}
