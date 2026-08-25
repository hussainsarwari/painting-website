"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  ease,
  prefersReducedMotion,
  registerGsap,
} from "@/lib/animations/motion";
import { cn } from "@/lib/utils/cn";

registerGsap();

export default function ImageReveal({
  src,
  alt,
  className,
  imageClassName,
  priority = false,
  sizes = "100vw",
  parallax = false,
  parallaxAmount = 12,
}) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const media = el.querySelector("[data-reveal-image]");
    if (!media) return;

    if (prefersReducedMotion()) {
      gsap.set(el, { clipPath: "inset(0% 0% 0% 0%)" });
      gsap.set(media, { scale: 1, yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });

      tl.fromTo(
        el,
        { clipPath: "inset(14% 10% 14% 10%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.25,
          ease: ease.out,
        },
        0
      ).fromTo(
        media,
        { scale: 1.12 },
        {
          scale: 1,
          duration: 1.45,
          ease: ease.soft,
        },
        0
      );

      if (parallax) {
        gsap.fromTo(
          media,
          { yPercent: -parallaxAmount / 2 },
          {
            yPercent: parallaxAmount / 2,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [parallax, parallaxAmount]);

  return (
    <div ref={wrapRef} className={cn("relative overflow-hidden", className)}>
      <Image
        data-reveal-image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn("object-cover will-change-transform", imageClassName)}
      />
    </div>
  );
}
