import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import Process from "@/components/sections/Process";
import FaqSection from "@/components/sections/FaqSection";
import FinalCta from "@/components/sections/FinalCta";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import {
  getFaqsCatalog,
  getServiceBySlugAsync,
  getServicesCatalog,
} from "@/lib/cms/catalog";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo/metadata";
import { serviceJsonLd, faqJsonLd } from "@/lib/seo/jsonld";

export const dynamic = "force-dynamic";

function isLocalSrc(src) {
  return typeof src === "string" && src.startsWith("/");
}

export async function generateStaticParams() {
  const services = await getServicesCatalog();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await getServiceBySlugAsync(slug);
  if (!service) {
    return pageMetadata({ title: "Service", path: "/services" });
  }
  return pageMetadata({
    title: `${service.name} in Toronto`,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params, searchParams }) {
  const { slug } = await params;
  const query = await searchParams;
  const audience = query.audience === "property" ? "property" : "homeowner";
  const [service, faqs, home] = await Promise.all([
    getServiceBySlugAsync(slug),
    getFaqsCatalog(),
    getPageContent("home"),
  ]);
  if (!service || service.is_active === false) {
    notFound();
  }

  const relatedFaqs = (service.relatedFaqIds || [])
    .map((id) => faqs.find((f) => String(f.id) === String(id)))
    .filter(Boolean);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(service)) }}
      />
      {relatedFaqs.length ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(relatedFaqs)) }}
        />
      ) : null}
      <PageHero
        kicker="Service"
        title={`${service.name} in Toronto`}
        description={service.description}
      />
      <Section>
        <Container className="grid items-start gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            {service.image_url ? (
              <Image
                src={service.image_url}
                alt={service.name}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
                unoptimized={
                  isLocalSrc(service.image_url) ||
                  !String(service.image_url).includes("images.unsplash.com")
                }
              />
            ) : null}
          </div>
          <div>
            <h2 className="font-display text-3xl text-navy">Scope</h2>
            <p className="mt-4 leading-relaxed">{service.longDescription}</p>
            <ul className="mt-8 space-y-3 text-navy">
              {(service.highlights || []).map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-px w-5 shrink-0 bg-navy/30" />
                  {item}
                </li>
              ))}
            </ul>
            {service.tasks?.length ? (
              <>
                <h3 className="mt-10 font-display text-2xl text-navy">Typical tasks</h3>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-navy">
                  {service.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </>
            ) : null}
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={`/quote?service=${service.slug}&audience=${audience}`}>
                Get a free estimate
              </Button>
              <Link
                href="/services"
                className="inline-flex min-h-11 items-center text-sm text-navy underline underline-offset-4"
              >
                All services
              </Link>
            </div>
          </div>
        </Container>
      </Section>
      <Process content={home.process} />
      <FaqSection
        faqs={relatedFaqs.length ? relatedFaqs : faqs.slice(0, 4)}
        kicker="FAQ"
        title={`${service.name} questions`}
        showAllLink
      />
      <FinalCta content={home.finalCta} />
    </>
  );
}
