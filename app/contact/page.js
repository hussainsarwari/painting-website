import PageHero from "@/components/sections/PageHero";
import ContactAnimated from "@/components/sections/ContactAnimated";
import CinematicScene from "@/components/animations/CinematicScene";
import Button from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Hassan Painting Co. in Toronto — call, email, or send a message about your painting project.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a conversation."
        description="Questions about timing, scope, or whether we cover your neighbourhood — reach out anytime."
      />
      <CinematicScene
        ariaLabel="Contact cinematic"
        variant="wash"
        height="260vh"
        heightMobile="190vh"
        veil={0.55}
        imageSrc="https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Bright interior awaiting a conversation about painting"
        lines={[
          { text: "Tell us about the space.", motion: "riseTighten" },
          { text: "We’ll follow up clearly.", motion: "growShrink" },
          { text: "Toronto painting, done right.", motion: "opacityPulse" },
        ]}
        footer={
          <Button href="/quote" variant="accent" size="lg">
            Or request a quote
          </Button>
        }
      />
      <ContactAnimated />
    </>
  );
}
