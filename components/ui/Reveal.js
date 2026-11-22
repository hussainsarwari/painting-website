"use client";

import { cn } from "@/lib/utils/cn";

/**
 * Marks a node for ScrollAnimations.
 * from: "up" | "down" | "left" | "right"
 */
export default function Reveal({
  children,
  className,
  as: Tag = "div",
  from = "up",
}) {
  return (
    <Tag data-reveal={from} className={cn(className)}>
      {children}
    </Tag>
  );
}
