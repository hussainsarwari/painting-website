"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ServiceIcon from "@/components/ui/ServiceIcon";
import { OutlineTriangle } from "@/components/ui/Geo";
import { getActiveServices } from "@/lib/data/services";
import { coreServiceSlugs } from "@/lib/data/content";
import { safeRevert } from "@/lib/gsap-safe";
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";

let registered = false;

function ensurePlugin() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

/**
 * Desktop: vertical scroll drives horizontal cards.
 * Mobile / reduced-motion: native sideways swipe — no long pin.
 */
export default function HorizontalScrollStrip({
  kicker = "Services",
  title = "What we take on",
}) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const services = getActiveServices().filter((s) => coreServiceSlugs.includes(s.slug));

  useIsomorphicLayoutEffect(() => {
    ensurePlugin();
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    if (reduce || !desktop) return undefined;

    const ctx = gsap.context(() => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.min(getDistance() * 0.85, window.innerHeight * 2.2)}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => safeRevert(ctx);
  }, []);

  return (
    <section
      ref={sectionRef}
      data-no-scroll-reveal
      className="relative bg-white"
      aria-label="Services"
    >
      <div className="flex flex-col justify-center py-14 lg:h-screen lg:overflow-hidden lg:py-0">
        <div className="mb-6 px-6 md:mb-8 md:px-10">
          <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-navy/50">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-navy/20">
              <OutlineTriangle size={9} className="text-rust" />
            </span>
            {kicker}
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl text-navy md:text-5xl">{title}</h2>
          <p className="mt-2 text-sm text-navy/50 lg:hidden">Swipe sideways to browse</p>
        </div>

        <div
          ref={trackRef}
          className="flex w-max max-w-none items-stretch gap-4 overflow-x-auto px-6 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] will-change-transform md:gap-5 md:px-10 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {services.map((service, index) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              data-h-card
              className="group relative flex h-[19rem] w-[15.5rem] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[1.5rem] border border-navy/12 bg-white p-5 text-navy transition-colors hover:border-navy/25 md:h-[22rem] md:w-[18rem] md:p-6"
            >
              <span
                aria-hidden
                className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-navy/10"
              />
              <div>
                <p className="text-xs text-navy/40">0{index + 1}</p>
                <span className="mt-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy">
                  <ServiceIcon name={service.icon} className="h-5 w-5" />
                </span>
              </div>
              <div>
                <h3 className="font-display text-2xl leading-tight md:text-3xl">{service.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/60">
                  {service.tasks?.[0] || service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm text-rust">
                  View service
                  <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          ))}

          <Link
            href="/quote"
            data-h-card
            className="flex h-[19rem] w-[15.5rem] shrink-0 snap-start flex-col items-start justify-between rounded-[1.5rem] border border-rust bg-rust p-5 text-white md:h-[22rem] md:w-[18rem] md:p-6"
          >
            <OutlineTriangle size={24} className="text-white" />
            <div>
              <h3 className="font-display text-2xl md:text-3xl">Get a free estimate</h3>
              <p className="mt-2 text-sm text-white/85">
                Tell us the address and the job. Clear quote back.
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
