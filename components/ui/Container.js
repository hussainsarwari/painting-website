import { cn } from "@/lib/utils/cn";

export default function Container({ children, className, narrow = false }) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-10",
        narrow ? "max-w-narrow" : "max-w-content",
        className
      )}
    >
      {children}
    </div>
  );
}
