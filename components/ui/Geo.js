"use client";

import { cn } from "@/lib/utils/cn";

/** Outline triangle (stroke) */
export function OutlineTriangle({ className, size = 18 }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("shrink-0 text-current", className)}
    >
      <path
        d="M12 4.5 20.5 19.5H3.5L12 4.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Dot grid accent */
export function DotGrid({ className, cols = 6, rows = 5, tone = "navy", ...rest }) {
  return (
    <div
      aria-hidden
      data-reveal-ignore
      className={cn(
        "grid gap-2.5 opacity-35",
        tone === "white" ? "text-white" : "text-navy",
        className
      )}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      {...rest}
    >
      {Array.from({ length: cols * rows }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "h-1 w-1 rounded-full bg-current",
            i % 7 === 0 ? "opacity-90" : "opacity-45"
          )}
        />
      ))}
    </div>
  );
}

/**
 * Flat outline orbital frame — supports light (navy lines) or dark (white lines).
 */
export function OrbitalFrame({
  children,
  className,
  size = "lg",
  tags = [],
  tone = "light",
}) {
  const dims =
    size === "sm"
      ? "h-[15rem] w-[15rem] md:h-[17rem] md:w-[17rem]"
      : size === "md"
        ? "h-[17rem] w-[17rem] sm:h-[20rem] sm:w-[20rem] lg:h-[24rem] lg:w-[24rem]"
        : "h-[18rem] w-[18rem] sm:h-[22rem] sm:w-[22rem] lg:h-[26rem] lg:w-[26rem]";

  const line = tone === "dark" ? "border-white/20" : "border-navy/15";
  const lineSoft = tone === "dark" ? "border-white/10" : "border-navy/10";
  const node = tone === "dark" ? "bg-white/55" : "bg-navy/40";
  const tagBox =
    tone === "dark"
      ? "border-white/25 bg-navy/70 text-white/90"
      : "border-navy/15 bg-white/95 text-navy shadow-sm";

  return (
    <div className={cn("relative mx-auto", dims, className)}>
      <div aria-hidden className={cn("absolute inset-[-18%] rounded-full border", lineSoft)}>
        <span className={cn("absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full", node)} />
        <span className="absolute bottom-[18%] left-[6%] h-1 w-1 rounded-full bg-rust/80" />
      </div>
      <div aria-hidden className={cn("absolute inset-[-10%] rounded-full border border-dashed", line)}>
        <span className={cn("absolute right-[12%] top-[22%] h-1.5 w-1.5 rounded-full border border-rust/50 bg-rust/20")} />
        <span className={cn("absolute bottom-[10%] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full", node)} />
      </div>
      <div aria-hidden className={cn("absolute inset-[-3%] rounded-full border", line)}>
        <span className="absolute left-[10%] top-[30%] h-2 w-2 rounded-full border border-rust/80 bg-rust/30" />
        <span className={cn("absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full", node)} />
      </div>

      <div className={cn("absolute inset-[6%] overflow-hidden rounded-full border bg-white", line)}>
        {children}
      </div>

      {tags[0] ? (
        <div className={cn("absolute -right-2 top-[12%] z-10 max-w-[9.5rem] rounded-full border px-3 py-1.5 text-[11px] leading-snug backdrop-blur-sm md:-right-6 md:top-[16%]", tagBox)}>
          {tags[0]}
        </div>
      ) : null}
      {tags[1] ? (
        <div className={cn("absolute -left-1 bottom-[18%] z-10 max-w-[9.5rem] rounded-full border px-3 py-1.5 text-[11px] leading-snug backdrop-blur-sm md:-left-8", tagBox)}>
          {tags[1]}
        </div>
      ) : null}
    </div>
  );
}

export function OutlineHalo({ className, tone = "navy", ...rest }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full border",
        tone === "white" ? "border-white/[0.08]" : "border-navy/10",
        className
      )}
      {...rest}
    />
  );
}
