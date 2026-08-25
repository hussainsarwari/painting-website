"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion, registerGsap } from "@/lib/animations/motion";
import { cn } from "@/lib/utils/cn";

registerGsap();

/** FAQ accordion with entrance stagger + open/close opacity. */
export default function FaqAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const rows = root.querySelectorAll("[data-faq-row]");
    gsap.set(rows, { opacity: 0, y: 18 });

    const ctx = gsap.context(() => {
      gsap.to(rows, {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 85%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [items]);

  return (
    <div
      ref={rootRef}
      className="divide-y divide-brand-ink/10 border-y border-brand-ink/10"
    >
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div key={item.id} data-faq-row>
            <button
              type="button"
              className="flex min-h-12 w-full items-start justify-between gap-4 py-5 text-left sm:gap-6 sm:py-6"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : item.id)}
            >
              <span className="font-display text-base font-medium tracking-tight sm:text-lg md:text-xl">
                {item.question}
              </span>
              <span
                className={cn(
                  "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center text-lg text-brand-terracotta transition-transform duration-300",
                  open && "rotate-45"
                )}
                aria-hidden
              >
                +
              </span>
            </button>
            <div
              className={cn(
                "overflow-hidden transition-[max-height,opacity] duration-300",
                open ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0"
              )}
            >
              <p className="max-w-prose leading-relaxed text-brand-ink/65">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
