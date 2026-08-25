"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { prefersReducedMotion, registerGsap } from "@/lib/animations/motion";
import { getMotion, resolveMotion } from "@/lib/animations/textMotifs";
import { cn } from "@/lib/utils/cn";

registerGsap();

/**
 * Shared cinematic scene (2D only), responsive heights & mobile-safe type.
 */
export default function CinematicScene({
  imageSrc,
  imageAlt = "",
  lines = [],
  height = "320vh",
  heightMobile = "220vh",
  veil = 0.48,
  variant = "fullBleed",
  ariaLabel = "Story",
  className,
  footer = null,
  startInset = 0.18,
}) {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const imageRef = useRef(null);
  const veilRef = useRef(null);
  const lineRefs = useRef([]);
  const footerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const image = imageRef.current;
    const veilEl = veilRef.current;
    const texts = lineRefs.current.filter(Boolean);
    const footerEl = footerRef.current;

    if (!section || !frame || !image || !veilEl || !texts.length) return;

    if (prefersReducedMotion()) {
      gsap.set(frame, { clearProps: "all" });
      gsap.set(image, { scale: 1, clipPath: "none" });
      gsap.set(veilEl, { opacity: veil * 0.7 });
      gsap.set(texts, { opacity: 0, scale: 1, rotation: 0, x: 0, y: 0 });
      gsap.set(texts[texts.length - 1], { opacity: 1 });
      if (footerEl) gsap.set(footerEl, { opacity: 1 });
      return;
    }

    const inset = isMobile ? Math.min(startInset, 0.12) : startInset;
    const clipSide = isMobile ? 28 : 38;

    const ctx = gsap.context(() => {
      if (variant === "fullBleed") {
        gsap.set(frame, {
          scale: 1 - inset,
          borderRadius: 4,
        });
        gsap.set(image, { scale: 1.12 });
      } else if (variant === "clipOpen") {
        gsap.set(frame, { scale: 1, borderRadius: 0 });
        gsap.set(image, { scale: 1.06 });
        gsap.set(frame, {
          clipPath: `inset(0% ${clipSide}% 0% ${clipSide}%)`,
        });
      } else {
        gsap.set(frame, { scale: 1, borderRadius: 0 });
        gsap.set(image, { scale: 1.04 });
      }

      gsap.set(veilEl, { opacity: variant === "wash" ? veil * 0.35 : 0 });

      texts.forEach((el, i) => {
        const key = lines[i]?.motion;
        const motion = key
          ? resolveMotion(key, isMobile)
          : getMotion(i, isMobile);
        gsap.set(el, motion.from);
      });

      if (footerEl) gsap.set(footerEl, { opacity: 0, y: 20, scale: 0.96 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: isMobile ? 0.55 : 0.8,
          invalidateOnRefresh: true,
        },
      });

      if (variant === "fullBleed") {
        tl.to(frame, { scale: 1, borderRadius: 0, duration: 2 }, 0).to(
          image,
          { scale: 1, duration: 2 },
          0
        );
      } else if (variant === "clipOpen") {
        tl.to(
          frame,
          { clipPath: "inset(0% 0% 0% 0%)", duration: 2 },
          0
        ).to(image, { scale: 1, duration: 2 }, 0);
      } else {
        tl.to(image, { scale: 1, duration: 1.4 }, 0);
      }

      tl.to(veilEl, { opacity: veil, duration: 1.1 }, 0.6);

      let cursor = 1.85;
      const beat = isMobile ? 1.35 : 1.55;

      texts.forEach((el, i) => {
        const key = lines[i]?.motion;
        const motion = key
          ? resolveMotion(key, isMobile)
          : getMotion(i, isMobile);
        const isLast = i === texts.length - 1;

        tl.to(el, { ...motion.enter, duration: 0.6 }, cursor);
        tl.to(el, { ...motion.hold, duration: 0.45 }, cursor + 0.55);

        if (!isLast) {
          tl.to(el, { ...motion.exit, duration: 0.4 }, cursor + beat - 0.2);
        } else {
          tl.to(el, { opacity: 0.55, scale: 0.96, duration: 0.28 }, cursor + 0.95);
          tl.to(el, { opacity: 1, scale: 1.04, duration: 0.35 }, cursor + 1.15);
          if (footerEl) {
            tl.to(
              footerEl,
              { opacity: 1, y: 0, scale: 1, duration: 0.4 },
              cursor + 1.2
            );
          }
        }

        cursor += beat;
      });
    }, section);

    return () => ctx.revert();
  }, [imageSrc, lines, height, veil, variant, startInset, footer, isMobile]);

  const sectionHeight = isMobile ? heightMobile : height;

  return (
    <section
      ref={sectionRef}
      className={cn("relative z-0 bg-brand-ink", className)}
      style={{ height: sectionHeight }}
      aria-label={ariaLabel}
    >
      <div className="sticky top-0 z-0 flex h-[100dvh] min-h-[100svh] items-center justify-center overflow-hidden">
        <div
          ref={frameRef}
          className="relative h-full w-full origin-center overflow-hidden will-change-transform"
        >
          <div ref={imageRef} className="absolute inset-0 will-change-transform">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div
            ref={veilRef}
            className="absolute inset-0 bg-brand-ink"
            aria-hidden
          />

          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 sm:px-8">
            <div className="relative mx-auto min-h-[7rem] w-full max-w-4xl text-center sm:min-h-[9rem]">
              {lines.map((line, index) => {
                const text = typeof line === "string" ? line : line.text;
                return (
                  <p
                    key={`${text}-${index}`}
                    ref={(el) => {
                      lineRefs.current[index] = el;
                    }}
                    className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-1 font-display text-[1.65rem] font-semibold leading-snug tracking-tightest text-brand-ivory text-balance will-change-transform sm:text-4xl md:text-5xl lg:text-6xl"
                  >
                    {text}
                  </p>
                );
              })}
            </div>
            {footer ? (
              <div
                ref={footerRef}
                className="relative z-20 mt-8 flex w-full max-w-sm flex-col items-stretch gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:items-center sm:justify-center"
              >
                {footer}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
