"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Container from "@/components/ui/Container";
import { prefersReducedMotion, registerGsap } from "@/lib/animations/motion";
import { cn } from "@/lib/utils/cn";

registerGsap();

/**
 * Shared inner-page hero with 2D typography motion
 * (opacity, scale, clip) — not a home-hero clone.
 */
export default function PageHero({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const eyebrowEl = root.querySelector("[data-ph-eyebrow]");
    const titleEl = root.querySelector("[data-ph-title]");
    const descEl = root.querySelector("[data-ph-desc]");
    const ruleEl = root.querySelector("[data-ph-rule]");

    if (prefersReducedMotion()) {
      gsap.set([eyebrowEl, titleEl, descEl, ruleEl], {
        opacity: 1,
        y: 0,
        scale: 1,
        clearProps: "clipPath",
      });
      return;
    }

    const ctx = gsap.context(() => {
      if (ruleEl) gsap.set(ruleEl, { scaleX: 0, transformOrigin: "left center" });
      if (eyebrowEl) gsap.set(eyebrowEl, { opacity: 0, y: 16 });
      if (titleEl) {
        gsap.set(titleEl, {
          opacity: 0,
          y: 36,
          scale: 0.94,
          clipPath: "inset(0 0 100% 0)",
        });
      }
      if (descEl) gsap.set(descEl, { opacity: 0, y: 24 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (eyebrowEl) {
        tl.to(eyebrowEl, { opacity: 1, y: 0, duration: 0.55 }, 0.05);
      }
      if (titleEl) {
        tl.to(
          titleEl,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.95,
          },
          0.12
        );
        tl.to(titleEl, { scale: 1.02, duration: 0.35 }, 0.95);
        tl.to(titleEl, { scale: 1, duration: 0.3 }, 1.25);
      }
      if (descEl) {
        tl.to(descEl, { opacity: 1, y: 0, duration: 0.7 }, 0.55);
      }
      if (ruleEl) {
        tl.to(ruleEl, { scaleX: 1, duration: 0.8 }, 0.45);
      }
    }, root);

    return () => ctx.revert();
  }, [title]);

  return (
    <section
      ref={rootRef}
      className={cn("border-b border-brand-ink/8 bg-brand-ivory", className)}
    >
      <Container className="pb-12 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4rem))] sm:pb-14 sm:pt-20 md:pb-20 md:pt-24">
        <div
          className={cn(
            "max-w-3xl",
            align === "center" && "mx-auto text-center"
          )}
        >
          {eyebrow ? (
            <p
              data-ph-eyebrow
              className="mb-3 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-brand-ink/45 sm:mb-4 sm:text-xs"
            >
              {eyebrow}
            </p>
          ) : null}
          <h1
            data-ph-title
            className="font-display text-[2rem] font-semibold leading-[1.05] tracking-tightest text-balance sm:text-5xl lg:text-6xl"
          >
            {title}
          </h1>
          <div
            data-ph-rule
            className={cn(
              "mt-5 h-px w-20 bg-brand-terracotta sm:mt-6 sm:w-24",
              align === "center" && "mx-auto"
            )}
            aria-hidden
          />
          {description ? (
            <p
              data-ph-desc
              className="mt-5 max-w-prose text-base leading-relaxed text-brand-ink/65 sm:mt-6 sm:text-lg"
            >
              {description}
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
