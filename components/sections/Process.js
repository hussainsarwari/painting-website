import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { DotGrid, OutlineHalo } from "@/components/ui/Geo";
import { getDefaultContent } from "@/lib/cms/defaults";

const defaults = getDefaultContent("process");

function isLocalSrc(src) {
  return typeof src === "string" && src.startsWith("/");
}

export default function Process({ content }) {
  const data = { ...defaults, ...content };
  const steps = Array.isArray(data.steps) && data.steps.length ? data.steps : defaults.steps;

  return (
    <Section id="process" className="relative overflow-hidden">
      <OutlineHalo className="left-[-8rem] top-8 h-64 w-64" />
      <DotGrid className="pointer-events-none absolute right-8 top-12" cols={4} rows={4} />
      <Container className="relative">
        <SectionHeading
          kicker={data.kicker}
          title={data.title}
          description={data.description}
        />
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li key={`${step.number}-${step.title}`} className="relative">
              {index < steps.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute left-[3rem] top-5 hidden h-px w-[calc(100%-1rem)] border-t border-dashed border-navy/20 lg:block"
                />
              ) : null}
              {step.image ? (
                <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl border border-navy/10">
                  <Image
                    src={step.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="220px"
                    unoptimized={isLocalSrc(step.image) || !String(step.image).includes("images.unsplash.com")}
                  />
                </div>
              ) : null}
              <div className="relative z-[1] flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/20 bg-white text-sm text-navy">
                  {step.number}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl text-navy">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/70">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
