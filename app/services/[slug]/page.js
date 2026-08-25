import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import FinalCta from "@/components/sections/FinalCta";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Reveal from "@/components/animations/Reveal";
import { getServiceBySlug, services } from "@/lib/data/services";
import { createPageMetadata } from "@/lib/seo/metadata";
import { serviceJsonLd } from "@/lib/seo/jsonld";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return createPageMetadata({
    title: service.name,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const jsonLd = serviceJsonLd(service);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Service"
        title={service.name}
        description={service.description}
      />

      <Section className="pt-10 md:pt-14 lg:pt-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
              <Image
                src={service.image_url}
                alt={service.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </Reveal>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal>
                <p className="text-lg leading-relaxed text-brand-ink/70">
                  {service.longDescription}
                </p>
                <ul className="mt-10 space-y-4 border-t border-brand-ink/10 pt-8">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-brand-ink/75 leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-terracotta" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  <Button href="/quote" variant="accent" size="lg">
                    Get a Free Quote
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <FinalCta
        title={`Planning ${service.name.toLowerCase()}?`}
        description="Share a few details about your property and timeline — we’ll follow up with next steps."
      />
    </>
  );
}
