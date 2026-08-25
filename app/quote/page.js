import PageHero from "@/components/sections/PageHero";
import QuoteForm from "@/components/forms/QuoteForm";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Reveal from "@/components/animations/Reveal";
import { createPageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/data/site";

export const metadata = createPageMetadata({
  title: "Request a Quote",
  description:
    "Request a free painting quote from Hassan Painting Co. — residential and commercial projects across Toronto.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Quote"
        title="Tell us about the project."
        description="Share a few details. We’ll review your request and follow up to confirm scope — often with a site visit when an accurate estimate needs one."
      />

      <Section className="pt-8 md:pt-10 lg:pt-12">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 className="font-display text-2xl font-medium tracking-tight">
                  What helps most
                </h2>
                <ul className="mt-6 space-y-4 text-brand-ink/65 leading-relaxed">
                  <li>Property type and approximate size</li>
                  <li>Interior, exterior, or both</li>
                  <li>Preferred timing or hard deadlines</li>
                  <li>Building access notes for condos</li>
                </ul>
                <p className="mt-10 text-sm text-brand-ink/45">
                  Prefer to talk first? Call{" "}
                  <a
                    href={siteConfig.phoneHref}
                    className="text-brand-ink underline-offset-2 hover:text-brand-terracotta hover:underline"
                  >
                    {siteConfig.phone}
                  </a>
                  .
                </p>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.08}>
              <QuoteForm />
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
