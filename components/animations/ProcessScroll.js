"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion, registerGsap } from "@/lib/animations/motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/data/content";
import { cn } from "@/lib/utils/cn";

registerGsap();

/**
 * Vertical process story via sticky + scrub (no ScrollTrigger pin — React-safe).
 */
export default function ProcessScroll() {
  const sectionRef = useRef(null);
  const rootRef = useRef(null);
  const barRef = useRef(null);
  const mobileRef = useRef(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let cancelled = false;
    const root = rootRef.current;
    const bar = barRef.current;
    const mobile = mobileRef.current;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        if (!root || !bar) return;

        const tween = gsap.to(bar, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate: (self) => {
              if (cancelled) return;
              const idx = Math.min(
                processSteps.length - 1,
                Math.floor(self.progress * processSteps.length)
              );
              if (idx !== activeRef.current) {
                activeRef.current = idx;
                setActive(idx);
              }
            },
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      mm.add("(max-width: 1023px)", () => {
        if (!mobile) return;

        gsap.fromTo(
          mobile.querySelectorAll("[data-process-mobile]"),
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: mobile,
              start: "top 78%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, []);

  const step = processSteps[active] || processSteps[0];

  return (
    <section
      ref={sectionRef}
      className="relative z-10 border-y border-brand-ink/8 bg-brand-ivory"
    >
      <div ref={mobileRef} className="bg-brand-ivory py-16 sm:py-20 md:py-28 lg:hidden">
        <Container>
          <SectionHeading
            className="mb-10 sm:mb-14"
            eyebrow="Process"
            title="A clear path from first visit to final walkthrough."
          />
          <ol className="space-y-8 sm:space-y-10">
            {processSteps.map((item) => (
              <li
                key={item.number}
                data-process-mobile
                className="border-l border-brand-terracotta/70 pl-4 sm:pl-5"
              >
                <p className="font-display text-sm text-brand-terracotta">
                  {item.number}
                </p>
                <h3 className="mt-2 font-display text-lg font-medium tracking-tight sm:mt-3 sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-base text-brand-ink/60 leading-relaxed sm:mt-3">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </div>

      <div
        ref={rootRef}
        className="relative hidden lg:block"
        style={{ height: "280vh" }}
      >
        <div className="sticky top-0 flex h-[100dvh] min-h-[100svh] items-center bg-brand-ivory">
          <Container className="w-full">
            <div className="grid grid-cols-12 gap-10">
              <div className="col-span-5">
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-brand-ink/45">
                  Process
                </p>
                <p className="font-display text-sm text-brand-terracotta">
                  {step.number}
                </p>
                <h2 className="mt-4 font-display text-4xl font-semibold tracking-tightest xl:text-5xl">
                  {step.title}
                </h2>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-brand-ink/60">
                  {step.description}
                </p>

                <div className="relative mt-14 h-40 w-px bg-brand-ink/10">
                  <div
                    ref={barRef}
                    className="absolute inset-x-0 top-0 h-full origin-top scale-y-0 bg-brand-terracotta"
                  />
                </div>
              </div>

              <ol className="col-span-6 col-start-7 flex flex-col justify-center gap-2">
                {processSteps.map((item, index) => (
                  <li
                    key={item.number}
                    className={cn(
                      "border-t border-brand-ink/10 py-6 transition-opacity duration-300",
                      index === active ? "opacity-100" : "opacity-35"
                    )}
                  >
                    <div className="flex items-baseline justify-between gap-6">
                      <span className="font-display text-2xl font-medium tracking-tight">
                        {item.title}
                      </span>
                      <span className="font-display text-sm text-brand-ink/35">
                        {item.number}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
