import { cn } from "@/lib/utils/cn";

export default function Section({ children, className, id, tone = "white", ...rest }) {
  const tones = {
    white: "bg-white text-navy/70",
    muted: "bg-white text-navy/70",
    navy: "bg-white text-navy/70",
  };

  return (
    <section
      id={id}
      className={cn("py-20 md:py-28", tones[tone] || tones.white, className)}
      {...rest}
    >
      {children}
    </section>
  );
}
