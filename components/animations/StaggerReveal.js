"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ease, prefersReducedMotion, registerGsap } from "@/lib/animations/motion";
import { cn } from "@/lib/utils/cn";

registerGsap();

/**
 * Staggers direct children (or [data-stagger] nodes) on scroll.
 */
export default function StaggerReveal({
  children,
  className,
  delay = 0,
  stagger = 0.1,
  direction = "up",
  y = 36,
  x = 0,
  as: Tag = "div",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const items = root.querySelectorAll("[data-stagger]");
    const targets = items.length ? items : root.children;

    if (prefersReducedMotion()) {
      gsap.set(targets, { opacity: 1, x: 0, y: 0 });
      return;
    }

    const from = {
      opacity: 0,
      y: direction === "up" ? y : direction === "down" ? -y : 0,
      x: direction === "left" ? Math.abs(x || 40) : direction === "right" ? -Math.abs(x || 40) : x,
    };

    const ctx = gsap.context(() => {
      gsap.fromTo(targets, from, {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.9,
        delay,
        stagger,
        ease: ease.out,
        scrollTrigger: {
          trigger: root,
          start: "top 85%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [delay, stagger, direction, y, x]);

  return (
    <Tag ref={ref} className={cn(className)}>
      {children}
    </Tag>
  );
}
