"use client";

import Link from "next/link";
import { neighbourhoods } from "@/lib/data/service-areas";
import { cn } from "@/lib/utils/cn";

function splitRows(list) {
  const size = Math.ceil(list.length / 3) || 1;
  return [list.slice(0, size), list.slice(size, size * 2), list.slice(size * 2)];
}

function MarqueeRow({ items, direction = "right", duration = 42 }) {
  const loop = [...items, ...items, ...items];
  const anim =
    direction === "left" ? "aria-marquee-left" : "aria-marquee-right";

  return (
    <div className="relative overflow-hidden py-1.5" data-reveal-ignore>
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent md:w-20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent md:w-20"
        aria-hidden
      />
      <div
        className={cn(
          "flex w-max gap-3 will-change-transform hover:[animation-play-state:paused]",
          anim
        )}
        style={{ animationDuration: `${duration}s` }}
      >
        {loop.map((name, index) => (
          <Link
            key={`${name}-${index}`}
            href={`/quote?neighbourhood=${encodeURIComponent(name)}`}
            className="inline-flex shrink-0 rounded-full border border-navy/15 bg-white px-4 py-2 text-sm text-navy transition-colors hover:border-rust hover:text-rust"
            title={`Get an estimate in ${name}`}
            tabIndex={index >= items.length ? -1 : undefined}
            aria-hidden={index >= items.length ? true : undefined}
          >
            {name}
          </Link>
        ))}
      </div>
    </div>
  );
}

/**
 * Three tag rows: right → left → right.
 * CSS-only so it never fights React/GSAP DOM cleanup.
 */
export default function NeighbourhoodMarquee({
  className,
  rows = splitRows(neighbourhoods),
}) {
  const [row1, row2, row3] = rows;

  return (
    <div
      data-no-scroll-reveal
      className={cn("relative space-y-3", className)}
      role="presentation"
    >
      <MarqueeRow items={row1.length ? row1 : neighbourhoods} direction="right" duration={48} />
      <MarqueeRow
        items={row2.length ? row2 : neighbourhoods}
        direction="left"
        duration={52}
      />
      <MarqueeRow
        items={row3.length ? row3 : neighbourhoods}
        direction="right"
        duration={44}
      />
      <ul className="sr-only">
        {neighbourhoods.map((name) => (
          <li key={name}>
            <Link href={`/quote?neighbourhood=${encodeURIComponent(name)}`}>{name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
