"use client";

import Link from "next/link";
import { navigation } from "@/lib/data/site";
import { getActiveServices } from "@/lib/data/services";
import Container from "@/components/ui/Container";
import { DotGrid, OutlineHalo, OutlineTriangle } from "@/components/ui/Geo";
import { useSite } from "@/components/layout/SiteShell";

export default function Footer() {
  const siteConfig = useSite();
  const services = getActiveServices();

  return (
    <footer className="relative overflow-hidden border-t border-navy/10 bg-white text-navy/65">
      <OutlineHalo className="-left-24 bottom-0 h-72 w-72" />
      <DotGrid className="pointer-events-none absolute right-8 top-10" cols={4} rows={4} />
      <Container className="relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="flex items-center gap-2.5 font-display text-2xl text-navy">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-navy/20">
              <OutlineTriangle size={12} className="text-rust" />
            </span>
            {siteConfig.name}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            {siteConfig.footerBlurb ||
              "Painting, repairs, and small renovations for homes and properties across Toronto and the GTA."}
          </p>
          <p className="mt-5 text-sm text-navy/80">Licensed and insured in Ontario</p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-navy">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="hover:text-navy">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-navy">Site</p>
          <ul className="mt-4 space-y-2 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-navy">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/quote" className="hover:text-navy">
                Get a free estimate
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-navy">Hours</p>
          <ul className="mt-4 space-y-2 text-sm">
            {(siteConfig.hours || []).map((row) => (
              <li key={row.day} className="flex justify-between gap-4">
                <span>{row.day}</span>
                <span className="text-navy">{row.hours}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm">
            <a href={siteConfig.phoneHref} className="text-navy">
              {siteConfig.phone}
            </a>
            <br />
            <a href={`mailto:${siteConfig.email}`} className="hover:text-navy">
              {siteConfig.email}
            </a>
          </p>
        </div>
      </Container>
      <div className="relative border-t border-navy/10">
        <Container className="flex flex-col gap-2 py-6 text-xs md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <p>
            {siteConfig.address?.locality}, {siteConfig.address?.region}
          </p>
        </Container>
      </div>
    </footer>
  );
}
