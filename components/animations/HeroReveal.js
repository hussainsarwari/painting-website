"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ease, prefersReducedMotion, registerGsap } from "@/lib/animations/motion";
import { cn } from "@/lib/utils/cn";

registerGsap();

export default function HeroReveal({ children, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const items = root.querySelectorAll("[data-hero-item]");

    if (prefersReducedMotion()) {
      gsap.set(items, { opacity: 1, y: 0, clipPath: "none" });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: ease.out } });

      tl.fromTo(
        items,
        { opacity: 0, y: 42, clipPath: "inset(0 0 100% 0)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 1.05,
          stagger: 0.14,
          delay: 0.12,
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
