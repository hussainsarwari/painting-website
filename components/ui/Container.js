import { cn } from "@/lib/utils/cn";

export default function Container({ children, className, as: Tag = "div" }) {
  return (
    <Tag className={cn("mx-auto w-full max-w-content px-6 md:px-8", className)}>
      {children}
    </Tag>
  );
}
