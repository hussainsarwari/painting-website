"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ContactForm from "@/components/forms/ContactForm";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/data/site";
import { prefersReducedMotion, registerGsap } from "@/lib/animations/motion";

registerGsap();

/** Contact: info fades up, form slides in from the right. */
export default function ContactAnimated() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const info = root.querySelector("[data-contact-info]");
    const form = root.querySelector("[data-contact-form]");
    const items = root.querySelectorAll("[data-contact-item]");

    const ctx = gsap.context(() => {
      gsap.set(items, { opacity: 0, y: 20 });
      gsap.set(form, {
        opacity: 0,
        x: window.matchMedia("(max-width: 767px)").matches ? 0 : 48,
        y: window.matchMedia("(max-width: 767px)").matches ? 24 : 0,
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 75%",
            once: true,
          },
        })
        .to(
          items,
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
          },
          0
        )
        .to(
          form,
          { opacity: 1, x: 0, y: 0, duration: 0.9, ease: "power3.out" },
          0.15
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <Section className="pt-8 md:pt-10 lg:pt-12">
      <Container>
        <div ref={rootRef} className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div data-contact-info className="lg:col-span-4">
            <div className="space-y-8">
              <div data-contact-item>
                <p className="text-xs uppercase tracking-[0.18em] text-brand-ink/40">
                  Phone
                </p>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-2 block font-display text-xl tracking-tight hover:text-brand-terracotta"
                >
                  {siteConfig.phone}
                </a>
              </div>
              <div data-contact-item>
                <p className="text-xs uppercase tracking-[0.18em] text-brand-ink/40">
                  Email
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-2 block font-display text-xl tracking-tight hover:text-brand-terracotta"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div data-contact-item>
                <p className="text-xs uppercase tracking-[0.18em] text-brand-ink/40">
                  Location
                </p>
                <p className="mt-2 font-display text-xl tracking-tight">
                  Toronto, Ontario
                </p>
              </div>
              <div data-contact-item>
                <Button href="/quote" variant="accent">
                  Prefer a quote form?
                </Button>
              </div>
            </div>
          </div>

          <div data-contact-form className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
