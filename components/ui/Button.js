import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const variants = {
  primary:
    "bg-brand-ink text-brand-ivory hover:bg-brand-ink/90 focus-visible:outline-brand-terracotta",
  accent:
    "bg-brand-terracotta text-brand-ivory hover:bg-brand-terracotta/90 focus-visible:outline-brand-ink",
  secondary:
    "bg-transparent text-brand-ink border border-brand-ink/20 hover:border-brand-ink/50 focus-visible:outline-brand-terracotta",
  ghost:
    "bg-transparent text-brand-ink hover:text-brand-terracotta focus-visible:outline-brand-terracotta",
  inverse:
    "bg-brand-ivory text-brand-ink hover:bg-brand-ivory/90 focus-visible:outline-brand-terracotta",
};

const sizes = {
  sm: "min-h-11 px-4 py-2 text-sm",
  md: "min-h-11 px-6 py-3 text-sm tracking-wide",
  lg: "min-h-12 px-6 py-3.5 text-base tracking-wide sm:px-8 sm:py-4",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-sm",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
