"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  offsets,
  prefersReducedMotion,
  registerGsap,
} from "@/lib/animations/motion";
import { cn } from "@/lib/utils/cn";

registerGsap();

function getOffset(direction, distance) {
  const base = offsets[direction] || offsets.up;
  const d = distance ?? null;

  if (d == null) {
    return { x: base.x, y: base.y };
  }

  switch (direction) {
    case "left":
      return { x: d, y: 0 };
    case "right":
      return { x: -d, y: 0 };
    case "down":
      return { x: 0, y: -d };
    case "up":
    default:
      return { x: 0, y: d };
  }
}

export default function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.95,
  direction = "up",
  distance,
  as: Tag = "div",
  once = true,
  start = "top 88%",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1, x: 0, y: 0, clearProps: "transform" });
      return;
    }

    const { x, y } = getOffset(direction, distance);

    const scrollTrigger = {
      trigger: el,
      start,
      once: Boolean(once),
    };

    if (!once) {
      scrollTrigger.toggleActions = "play none none reverse";
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, x, y },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger,
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, duration, direction, distance, once, start]);

  return (
    <Tag ref={ref} className={cn("opacity-0 will-change-transform", className)}>
      {children}
    </Tag>
  );
}
