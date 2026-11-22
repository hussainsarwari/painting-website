import { OutlineTriangle } from "@/components/ui/Geo";
import { cn } from "@/lib/utils/cn";

export default function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  invert = false,
}) {
  return (
    <div
      data-reveal="up"
      className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}
    >
      {kicker ? (
        <p
          className={cn(
            "mb-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em]",
            invert ? "text-white/55" : "text-navy/50",
            align === "center" && "justify-center"
          )}
        >
          <span
            className={cn(
              "inline-flex h-5 w-5 items-center justify-center rounded-full border",
              invert ? "border-white/25" : "border-navy/20"
            )}
          >
            <OutlineTriangle size={9} className="text-rust" />
          </span>
          {kicker}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-display text-4xl font-medium leading-tight tracking-tight md:text-5xl",
          invert ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-xl text-base leading-relaxed md:text-lg",
            invert ? "text-white/75" : "text-navy/70",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
