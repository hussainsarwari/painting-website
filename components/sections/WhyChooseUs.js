"use client";

import Button from "@/components/ui/Button";
import CinematicScene from "@/components/animations/CinematicScene";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Reveal from "@/components/animations/Reveal";
import { whyChooseUs } from "@/lib/data/content";

export default function WhyChooseUs() {
  return (
    <>
      <CinematicScene
        ariaLabel="Why Hassan"
        variant="fullBleed"
        height="340vh"
        heightMobile="230vh"
        startInset={0.22}
        veil={0.52}
        imageSrc="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Painter carefully cutting in along architectural trim"
        lines={[
          { text: "Craft over shortcuts.", motion: "riseTighten" },
          { text: "Prep before paint.", motion: "horizontalToVertical" },
          { text: "Respect for your space.", motion: "growShrink" },
        ]}
      />

      <Section className="relative z-10 bg-brand-ivory pt-16 md:pt-20 lg:pt-24">
        <Container>
          <h2 className="sr-only">Why choose Hassan Painting</h2>
          <ul className="mx-auto grid max-w-4xl gap-8 sm:gap-10 md:grid-cols-2">
            {whyChooseUs.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 0.06}
                direction={index % 2 === 0 ? "left" : "right"}
                distance={28}
                as="li"
              >
                <div className="border-t border-brand-ink/10 pt-6 sm:pt-8">
                  <h3 className="font-display text-lg font-medium tracking-tight sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-brand-ink/60">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
          <div className="mt-12 text-center sm:mt-14">
            <Button href="/quote" variant="accent" className="w-full max-w-xs sm:w-auto">
              Get a Free Quote
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
