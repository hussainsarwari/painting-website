"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { safeRevert } from "@/lib/gsap-safe";
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";

let registered = false;

function ensurePlugin() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

/**
 * Short promise line — scales in on scroll without a long pin tax.
 */
export default function ScrollScaleLine({
  line = "The price on the quote is the price you pay.",
}) {
  const sectionRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    ensurePlugin();
    const section = sectionRef.current;
    if (!section) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      const text = section.querySelector("[data-scale-line]");
      const rule = section.querySelector("[data-scale-rule]");

      gsap.fromTo(
        text,
        { scale: 0.92, opacity: 0.25 },
        {
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            end: "top 35%",
            scrub: 0.4,
          },
        }
      );
      gsap.fromTo(
        rule,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            end: "top 40%",
            scrub: 0.4,
          },
        }
      );
    }, section);

    return () => safeRevert(ctx);
  }, [line]);

  return (
    <section
      ref={sectionRef}
      data-no-scroll-reveal
      className="relative bg-white py-20 md:py-28"
      aria-label="Promise"
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p
          data-scale-line
          className="font-display text-3xl leading-tight text-navy md:text-5xl"
        >
          {line}
        </p>
        <span
          data-scale-rule
          aria-hidden
          className="mx-auto mt-8 block h-px w-32 origin-center bg-rust"
        />
      </div>
    </section>
  );
}
