import { cn } from "@/lib/utils/cn";

export default function Section({
  children,
  className,
  id,
  dark = false,
  as: Tag = "section",
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "relative z-10 py-16 sm:py-20 md:py-28 lg:py-32",
        dark ? "bg-brand-ink text-brand-ivory" : "bg-brand-ivory text-brand-ink",
        className
      )}
    >
      {children}
    </Tag>
  );
}
