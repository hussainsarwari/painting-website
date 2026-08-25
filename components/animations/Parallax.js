"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion, registerGsap } from "@/lib/animations/motion";

registerGsap();

/** Subtle vertical parallax on a wrapper — use around media or text blocks. */
export default function Parallax({
  children,
  className,
  speed = 0.15,
  as: Tag = "div",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -40 * speed * 10 },
        {
          y: 40 * speed * 10,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [speed]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
