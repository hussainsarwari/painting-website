import { cn } from "@/lib/utils/cn";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  dark = false,
}) {
  return (
    <div
      className={cn(
        "max-w-prose",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-4 text-xs font-medium uppercase tracking-[0.2em]",
            dark ? "text-brand-ivory/50" : "text-brand-ink/45"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-display text-[1.65rem] font-semibold leading-snug tracking-tightest text-balance sm:text-4xl lg:text-5xl",
          dark ? "text-brand-ivory" : "text-brand-ink"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            dark ? "text-brand-ivory/70" : "text-brand-ink/65"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
