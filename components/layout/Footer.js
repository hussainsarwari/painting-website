import Link from "next/link";
import { navigation, siteConfig } from "@/lib/data/site";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-brand-ink/10 bg-brand-ink text-brand-ivory">
      <Container className="py-12 sm:py-16 md:py-20">
        <div className="grid gap-10 sm:gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
              {siteConfig.name}
            </p>
            <p className="mt-4 max-w-sm text-brand-ivory/65 leading-relaxed">
              Residential and commercial painting across Toronto. Careful
              preparation, clean workmanship, finishes built to last.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="text-xs uppercase tracking-[0.18em] text-brand-ivory/40">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-brand-ivory/75 transition-colors hover:text-brand-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/quote"
                  className="text-brand-terracotta transition-colors hover:text-brand-ivory"
                >
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.18em] text-brand-ivory/40">
              Contact
            </p>
            <ul className="mt-5 space-y-3 text-brand-ivory/75">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="transition-colors hover:text-brand-ivory"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-brand-ivory"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>Toronto, Ontario</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-brand-ivory/10 pt-8 text-sm text-brand-ivory/40 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Serving {siteConfig.serviceArea}.</p>
        </div>
      </Container>
    </footer>
  );
}
