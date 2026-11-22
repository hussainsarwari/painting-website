import ContactForm from "@/components/forms/ContactForm";
import PageHero from "@/components/sections/PageHero";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { getMergedSiteConfig, getPageContent } from "@/lib/cms/content";
import { siteConfig as baseSite } from "@/lib/data/site";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const page = await getPageContent("contact");
  return pageMetadata({
    title: page.seo?.title || page.hero?.title || "Contact",
    description:
      page.seo?.description ||
      page.hero?.description ||
      "Call, email, or write to Aria in Toronto. Hours, phone, and a contact form.",
    path: "/contact",
  });
}

export default async function ContactPage() {
  const [page, site] = await Promise.all([
    getPageContent("contact"),
    getMergedSiteConfig(baseSite),
  ]);
  const hero = page.hero || {};
  const aside = page.aside || {};

  return (
    <>
      <PageHero kicker={hero.kicker} title={hero.title} description={hero.description} />
      <Section>
        <Container className="grid gap-16 lg:grid-cols-2">
          <div data-reveal="left">
            <h2 className="font-display text-3xl text-navy">{aside.title || "Studio hours"}</h2>
            {aside.description ? (
              <p className="mt-3 text-navy/70">{aside.description}</p>
            ) : null}
            <ul className="mt-6 max-w-sm space-y-2 text-sm">
              {(site.hours || []).map((row) => (
                <li key={row.day} className="flex justify-between gap-6 border-b border-navy/10 py-2">
                  <span>{row.day}</span>
                  <span className="text-navy">{row.hours}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-navy">
              <a href={site.phoneHref}>{site.phone}</a>
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p className="mt-4 text-sm">
              {[site.address?.street, site.address?.locality, site.address?.region]
                .filter(Boolean)
                .join(", ")}
              <br />
              Licensed and insured in Ontario
            </p>
          </div>
          <div data-reveal="right">
            <h2 className="mb-6 font-display text-3xl text-navy">Write to us</h2>
            <ContactForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
