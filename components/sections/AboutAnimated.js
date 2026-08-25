"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { prefersReducedMotion, registerGsap } from "@/lib/animations/motion";
import { siteConfig } from "@/lib/data/site";

registerGsap();

const pillars = [
  {
    title: "Homes",
    text: "Interiors, exteriors, and cabinetry for houses, condos, and townhomes.",
  },
  {
    title: "Workplaces",
    text: "Offices and light commercial spaces scheduled around your operations.",
  },
  {
    title: "Toronto focus",
    text: "Local knowledge of buildings, weather windows, and neighbourhood logistics.",
  },
];

/** About: image scale-in + line grow + staggered pillars. */
export default function AboutAnimated() {
  const storyRef = useRef(null);
  const pillarsRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const story = storyRef.current;
    const pillarsRoot = pillarsRef.current;
    if (!story || !pillarsRoot) return;

    const media = story.querySelector("[data-about-media]");
    const copy = story.querySelector("[data-about-copy]");
    const items = pillarsRoot.querySelectorAll("[data-about-pillar]");

    const ctx = gsap.context(() => {
      gsap.set(media, { scale: 1.12, opacity: 0.4 });
      gsap.set(copy, { opacity: 0, y: 32 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: story,
            start: "top 75%",
            once: true,
          },
        })
        .to(media, { scale: 1, opacity: 1, duration: 1.15, ease: "power3.out" }, 0)
        .to(copy, { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" }, 0.25);

      gsap.set(items, { opacity: 0, y: 24, scale: 0.96 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: pillarsRoot,
          start: "top 80%",
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Section className="pt-10 md:pt-12 lg:pt-14">
        <Container>
          <div
            ref={storyRef}
            className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16"
          >
            <div
              data-about-media
              className="relative aspect-[4/5] overflow-hidden lg:col-span-5"
            >
              <Image
                src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1400&q=80"
                alt="Painter carefully cutting in along trim"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>
            <div data-about-copy className="lg:col-span-6 lg:col-start-7">
              <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
                Less noise. More care on site.
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-brand-ink/65">
                <p>
                  We approach painting as a trade of precision — protecting
                  floors, repairing surfaces, and applying finishes that read
                  even and intentional.
                </p>
                <p>
                  Whether it’s a condo suite downtown or an exterior in the east
                  end, the process stays the same: clear scope, disciplined prep,
                  and a final walkthrough before we call the job done.
                </p>
                <p className="text-base text-brand-ink/50">
                  {siteConfig.shortName} — Toronto.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-y border-brand-ink/8">
        <Container>
          <div ref={pillarsRef} className="grid gap-10 md:grid-cols-3">
            {pillars.map((item) => (
              <div key={item.title} data-about-pillar>
                <h3 className="font-display text-xl font-medium tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 leading-relaxed text-brand-ink/60">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
