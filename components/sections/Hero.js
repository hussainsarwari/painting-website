"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { prefersReducedMotion, registerGsap } from "@/lib/animations/motion";
import { resolveMotion } from "@/lib/animations/textMotifs";

registerGsap();

const STORY_LINES = [
  {
    text: "Clean edges. Honest prep.",
    motion: "verticalToHorizontal",
    className:
      "max-w-[22rem] text-center text-[1.65rem] leading-snug sm:max-w-3xl sm:text-4xl md:text-5xl lg:text-6xl",
  },
  {
    text: "Finishes that hold up.",
    motion: "growShrink",
    className:
      "max-w-[20rem] text-center text-[1.85rem] leading-snug sm:max-w-3xl sm:text-5xl md:text-6xl lg:text-7xl",
  },
  {
    text: "Across Toronto homes & workplaces",
    motion: "horizontalToVertical",
    className:
      "max-w-[18rem] text-center text-xl leading-snug sm:max-w-none sm:whitespace-nowrap sm:text-3xl md:text-4xl lg:text-5xl",
  },
  {
    text: "Finished right.",
    motion: "opacityPulse",
    className:
      "max-w-[16rem] text-center text-3xl leading-snug sm:max-w-2xl sm:text-5xl md:text-6xl lg:text-7xl",
  },
];

/**
 * Editorial hero → photo expands fullscreen → 2D typography sequence.
 * Responsive: shorter scroll on mobile, safe type (no off-screen rotation).
 */
export default function Hero() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const introRef = useRef(null);
  const mediaRef = useRef(null);
  const imageInnerRef = useRef(null);
  const veilRef = useRef(null);
  const nextRef = useRef(null);
  const lineRefs = useRef([]);
  const progressRef = useRef(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const intro = introRef.current;
    const media = mediaRef.current;
    const imageInner = imageInnerRef.current;
    const veil = veilRef.current;
    const next = nextRef.current;
    const lines = lineRefs.current.filter(Boolean);

    if (!section || !stage || !intro || !media || !veil || !next || !lines.length)
      return;

    const getBoxes = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const desktop = window.matchMedia("(min-width: 1024px)").matches;

      if (desktop) {
        return {
          start: {
            left: w * 0.48,
            top: h * 0.08,
            width: w * 0.47,
            height: h * 0.84,
            radius: 2,
          },
          end: { left: 0, top: 0, width: w, height: h, radius: 0 },
        };
      }

      // Mobile / tablet: image sits under copy, then expands edge-to-edge
      return {
        start: {
          left: w * 0.04,
          top: h * 0.46,
          width: w * 0.92,
          height: h * 0.48,
          radius: 4,
        },
        end: { left: 0, top: 0, width: w, height: h, radius: 0 },
      };
    };

    const applyMediaBox = (progress) => {
      const { start, end } = getBoxes();
      const lerp = (a, b) => a + (b - a) * progress;

      gsap.set(media, {
        position: "absolute",
        left: lerp(start.left, end.left),
        top: lerp(start.top, end.top),
        width: lerp(start.width, end.width),
        height: lerp(start.height, end.height),
        borderRadius: lerp(start.radius, end.radius),
      });

      if (imageInner) {
        gsap.set(imageInner, { scale: lerp(1.12, 1) });
      }
    };

    applyMediaBox(0);

    if (prefersReducedMotion()) {
      gsap.set(intro, { opacity: 1, x: 0 });
      gsap.set(next, { opacity: 0 });
      gsap.set(veil, { opacity: 0 });
      gsap.set(lines, { opacity: 0 });
      gsap.set(lines[lines.length - 1], {
        opacity: 1,
        rotation: 0,
        scale: 1,
      });
      return;
    }

    gsap.set(veil, { opacity: 0 });
    gsap.set(next, { opacity: 0 });
    lines.forEach((el, i) => {
      gsap.set(el, resolveMotion(STORY_LINES[i].motion, isMobile).from);
    });

    const ctx = gsap.context(() => {
      gsap.from(intro.querySelectorAll("[data-hero-item]"), {
        opacity: 0,
        y: 22,
        duration: 0.85,
        stagger: 0.09,
        ease: "power3.out",
        delay: 0.08,
      });

      const proxy = { p: 0 };
      const scrub = isMobile ? 0.55 : 0.8;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub,
          invalidateOnRefresh: true,
          onRefresh: () => applyMediaBox(progressRef.current),
        },
      });

      tl.to(
        proxy,
        {
          p: 1,
          duration: isMobile ? 1.9 : 2.3,
          onUpdate: () => {
            progressRef.current = proxy.p;
            applyMediaBox(proxy.p);
          },
        },
        0
      );

      tl.to(
        intro,
        { opacity: 0, x: isMobile ? 0 : -36, y: isMobile ? -20 : 0, duration: 1 },
        0.5
      );
      tl.to(veil, { opacity: 0.5, duration: 1.1 }, 0.95);
      tl.to(next, { opacity: 1, duration: 0.25 }, 1.65);

      let cursor = 1.75;
      const beat = isMobile ? 1.25 : 1.5;

      lines.forEach((el, i) => {
        const motion = resolveMotion(STORY_LINES[i].motion, isMobile);
        const isLast = i === lines.length - 1;

        tl.to(el, { ...motion.enter, duration: 0.55 }, cursor);
        tl.to(el, { ...motion.hold, duration: 0.4 }, cursor + 0.5);

        if (!isLast) {
          tl.to(el, { ...motion.exit, duration: 0.4 }, cursor + beat - 0.2);
        } else {
          tl.to(el, { opacity: 0.45, scale: 0.94, duration: 0.28 }, cursor + 0.9);
          tl.to(el, { opacity: 1, scale: 1.06, duration: 0.35 }, cursor + 1.15);
          tl.to(el, { scale: 1, duration: 0.3 }, cursor + 1.45);
        }

        cursor += beat;
      });
    }, section);

    return () => ctx.revert();
  }, [isMobile]);

  const sectionHeight = isMobile ? "280vh" : "400vh";

  return (
    <section
      ref={sectionRef}
      className="relative z-0 bg-brand-ivory"
      style={{ height: sectionHeight }}
      aria-label="Hero"
    >
      <div
        ref={stageRef}
        className="sticky top-0 z-0 h-[100dvh] min-h-[100svh] overflow-hidden bg-brand-ivory"
      >
        <div
          ref={mediaRef}
          className="absolute z-10 overflow-hidden will-change-[left,top,width,height]"
          style={{ left: "4%", top: "46%", width: "92%", height: "48%" }}
        >
          <div ref={imageInnerRef} className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=2200&q=80"
              alt="Bright, carefully finished residential interior with soft natural light"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div
            ref={veilRef}
            className="absolute inset-0 bg-brand-ink opacity-0"
            aria-hidden
          />
        </div>

        <div ref={introRef} className="relative z-20 h-full">
          <Container className="grid h-full items-start gap-6 pt-[max(5.5rem,env(safe-area-inset-top))] pb-6 sm:pt-24 lg:grid-cols-12 lg:items-end lg:pb-16 lg:pt-28">
            <div className="max-w-xl lg:col-span-5 lg:max-w-none lg:pb-8">
              <p
                data-hero-item
                className="mb-3 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-brand-ink/45 sm:mb-5 sm:text-xs"
              >
                Toronto Painting Company
              </p>
              <h1
                data-hero-item
                className="font-display text-[2.05rem] font-semibold leading-[0.98] tracking-tightest text-brand-ink text-balance sm:text-5xl lg:text-6xl xl:text-7xl"
              >
                Professional Painting. Finished Right.
              </h1>
              <p
                data-hero-item
                className="mt-4 max-w-md text-base leading-relaxed text-brand-ink/65 sm:mt-5 sm:text-lg"
              >
                Residential and commercial painting services across Toronto.
              </p>
              <div
                data-hero-item
                className="mt-6 flex w-full max-w-sm flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap"
              >
                <Button
                  href="/quote"
                  variant="accent"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Get a Free Quote
                </Button>
                <Button
                  href="/projects"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  View Our Work
                </Button>
              </div>
            </div>
            <div
              className="pointer-events-none hidden lg:col-span-6 lg:col-start-7 lg:block lg:min-h-[70vh]"
              aria-hidden
            />
          </Container>
        </div>

        <div
          ref={nextRef}
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-5 opacity-0 sm:px-6"
        >
          {STORY_LINES.map((line, index) => (
            <p
              key={line.text}
              ref={(el) => {
                lineRefs.current[index] = el;
              }}
              className={`absolute px-1 font-display font-semibold tracking-tightest text-brand-ivory text-balance will-change-transform ${line.className}`}
            >
              {line.text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
