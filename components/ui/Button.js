import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const variants = {
  primary:
    "bg-rust text-white hover:bg-rust/90 border border-rust",
  secondary:
    "bg-transparent text-navy border border-navy hover:bg-navy hover:text-white",
  light: "bg-white text-navy hover:bg-white/90 border border-white",
  ghost: "bg-transparent text-white border border-white/40 hover:bg-white hover:text-navy",
};

export default function Button({
  href,
  children,
  className,
  variant = "primary",
  type = "button",
  showMark = false,
}) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 px-6 text-sm font-medium tracking-[0.04em] transition-colors",
    variants[variant],
    className
  );

  const content = (
    <>
      {showMark ? <span aria-hidden className="text-xs opacity-80">●</span> : null}
      <span>{children}</span>
    </>
  );

  if (href) {
    const external =
      href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http");
    if (external) {
      return (
        <a href={href} className={classes}>
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {content}
    </button>
  );
}
