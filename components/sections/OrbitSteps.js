"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "@/components/ui/Container";
import { DotGrid, OutlineHalo, OutlineTriangle } from "@/components/ui/Geo";
import { processSteps } from "@/lib/data/content";
import { cn } from "@/lib/utils/cn";
import { safeRevert } from "@/lib/gsap-safe";
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";

let registered = false;

function ensurePlugin() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

/**
 * Scroll-driven process: as you scroll, step number, copy, and image change via GSAP.
 */
export default function OrbitSteps() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);
  const activeRef = useRef(0);
  const step = processSteps[active];
  const total = processSteps.length;

  useIsomorphicLayoutEffect(() => {
    ensurePlugin();
    const section = sectionRef.current;
    if (!section) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    // Mobile: tap the step numbers — no long pin that traps scroll.
    if (reduce || !desktop) return undefined;

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * total * 0.55)}`,
        pin: true,
        scrub: 0.55,
        anticipatePin: 1,
        onUpdate: (self) => {
          const next = Math.min(total - 1, Math.floor(self.progress * total));
          if (next !== activeRef.current) {
            activeRef.current = next;
            setActive(next);
          }
        },
      });
      triggerRef.current = st;
    }, section);

    return () => {
      triggerRef.current = null;
      safeRevert(ctx);
    };
  }, [total]);

  useIsomorphicLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panel.querySelectorAll("[data-step-copy] > *"),
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out", overwrite: "auto" }
      );
      gsap.fromTo(
        "[data-step-image]",
        { opacity: 0.35, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out", overwrite: "auto" }
      );
    }, sectionRef);

    return () => safeRevert(ctx);
  }, [active]);

  function goToStep(index) {
    const st = triggerRef.current;
    if (st) {
      const progress = (index + 0.35) / total;
      const y = st.start + (st.end - st.start) * progress;
      window.scrollTo({ top: y, behavior: "smooth" });
      return;
    }
    activeRef.current = index;
    setActive(index);
  }

  return (
    <section
      ref={sectionRef}
      id="how-we-work"
      data-no-scroll-reveal
      className="relative overflow-hidden bg-white"
    >
      <div className="relative flex items-center py-20 md:py-24 lg:min-h-screen lg:py-28">
        <OutlineHalo className="-right-[8%] top-0 h-80 w-80" />
        <DotGrid className="pointer-events-none absolute bottom-16 left-8" cols={4} rows={6} />
        <Container className="relative w-full">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div data-reveal="left" className="relative mx-auto w-full max-w-[26rem]">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[22rem]">
                <div aria-hidden className="absolute inset-0 rounded-[48%] border border-navy/15" />
                <div
                  aria-hidden
                  className="absolute inset-[7%] rounded-[48%] border border-dashed border-navy/15"
                />
                <svg
                  aria-hidden
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 100 100"
                  fill="none"
                >
                  <path
                    d="M28 18 C12 35 12 65 28 82"
                    stroke="#C45C26"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeDasharray="42 120"
                    strokeDashoffset={-active * 8}
                    className="transition-[stroke-dashoffset] duration-500"
                    opacity="0.85"
                  />
                </svg>

                <div
                  data-step-image
                  className="absolute inset-[18%] overflow-hidden rounded-[2rem] border border-navy/15 bg-white shadow-[0_24px_50px_-36px_rgba(12,35,64,0.5)]"
                >
                  <Image
                    key={step.image}
                    src={step.image}
                    alt={`${step.title} — Aria process`}
                    fill
                    className="object-cover"
                    sizes="320px"
                  />
                </div>

                {processSteps.map((item, i) => {
                  const positions = [
                    "left-[8%] top-[16%]",
                    "left-0 top-[34%]",
                    "left-[-2%] top-[52%]",
                    "left-0 top-[70%]",
                    "left-[8%] top-[86%]",
                  ];
                  const isActive = i === active;
                  return (
                    <button
                      key={item.number}
                      type="button"
                      onClick={() => goToStep(i)}
                      className={cn(
                        "absolute z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-xs font-medium transition-all",
                        positions[i],
                        isActive
                          ? "scale-110 border-rust bg-rust text-white"
                          : "border-navy/20 bg-white text-navy/70 hover:border-rust/50"
                      )}
                      aria-label={`Step ${item.number}: ${item.title}`}
                      aria-current={isActive ? "step" : undefined}
                    >
                      {item.number}
                    </button>
                  );
                })}

                <span
                  aria-hidden
                  className="absolute right-[12%] top-[10%] h-2 w-2 rounded-full border border-navy/25"
                />
                <span
                  aria-hidden
                  className="absolute right-[4%] top-[22%] h-1.5 w-1.5 rounded-full bg-rust/70"
                />
              </div>
            </div>

            <div ref={panelRef} data-reveal="right" className="max-w-xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-navy/50">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-navy/20">
                  <OutlineTriangle size={9} className="text-rust" />
                </span>
                How we work
              </p>
              <div data-step-copy>
                <p className="mt-4 font-display text-5xl text-navy/15 md:text-6xl">{step.number}</p>
                <h2 className="mt-2 font-display text-4xl text-navy md:text-5xl">{step.title}</h2>
                <p className="mt-5 text-base leading-relaxed text-navy/70 md:text-lg">
                  {step.description}
                </p>
              </div>

              <div className="mt-8">
                <p className="text-xs text-navy/45">
                  Step {active + 1} of {total}
                  <span className="mx-2 text-navy/25">·</span>
                  {step.title}
                </p>
                <div className="mt-3 flex gap-1.5" aria-hidden>
                  {processSteps.map((item, i) => (
                    <span
                      key={item.number}
                      className={cn(
                        "h-1 flex-1 rounded-full transition-colors",
                        i <= active ? "bg-rust" : "bg-navy/10"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
