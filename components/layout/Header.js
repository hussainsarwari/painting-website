"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { navigation, siteConfig } from "@/lib/data/site";
import { cn } from "@/lib/utils/cn";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { ease, prefersReducedMotion, registerGsap } from "@/lib/animations/motion";

registerGsap();

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const el = headerRef.current;
    if (!el || prefersReducedMotion()) return;

    gsap.set(el, { opacity: 0, y: -24 });

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: ease.out,
        delay: 0.05,
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300 pt-[env(safe-area-inset-top)]",
        scrolled || open
          ? "bg-brand-ivory/95 backdrop-blur-sm border-b border-brand-ink/8"
          : "bg-transparent"
      )}
    >
      <Container className="flex h-16 items-center justify-between md:h-20">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-brand-ink md:text-xl"
        >
          {siteConfig.shortName}
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navigation.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm tracking-wide transition-colors",
                  active
                    ? "text-brand-terracotta"
                    : "text-brand-ink/70 hover:text-brand-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href="/quote" variant="accent" size="sm">
            Get a Free Quote
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-brand-ink/15 text-brand-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <span className="relative block h-3.5 w-5">
            <span
              className={cn(
                "absolute left-0 top-0 h-px w-full bg-brand-ink transition-transform",
                open && "translate-y-1.5 rotate-45"
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-1.5 h-px w-full bg-brand-ink transition-opacity",
                open && "opacity-0"
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-3 h-px w-full bg-brand-ink transition-transform",
                open && "-translate-y-1.5 -rotate-45"
              )}
            />
          </span>
        </button>
      </Container>

      <div
        id="mobile-nav"
        className={cn(
          "border-t border-brand-ink/8 bg-brand-ivory lg:hidden",
          open ? "block" : "hidden"
        )}
      >
        <Container className="flex flex-col gap-1 py-6">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-3 text-lg text-brand-ink/80"
            >
              {item.label}
            </Link>
          ))}
          <Button href="/quote" variant="accent" className="mt-4 w-full">
            Get a Free Quote
          </Button>
        </Container>
      </div>
    </header>
  );
}
