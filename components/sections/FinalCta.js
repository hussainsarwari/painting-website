"use client";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { DotGrid, OutlineHalo } from "@/components/ui/Geo";
import { useSite } from "@/components/layout/SiteShell";
import { getDefaultContent } from "@/lib/cms/defaults";

const defaults = getDefaultContent("finalCta");

export default function FinalCta({ content }) {
  const site = useSite();
  const data = { ...defaults, ...content };
  const phone = site?.phone;
  const phoneHref = site?.phoneHref;

  return (
    <section className="relative overflow-hidden border-y border-navy/10 bg-white py-20 md:py-28">
      <OutlineHalo className="-left-[10%] top-[-20%] h-[24rem] w-[24rem]" />
      <DotGrid className="pointer-events-none absolute right-10 top-12 opacity-40" cols={4} rows={4} />
      <Container className="relative text-center">
        <h2 className="mx-auto max-w-3xl font-display text-4xl text-navy md:text-5xl">{data.title}</h2>
        <p className="mx-auto mt-5 max-w-lg text-navy/70">{data.description}</p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <Button
            href={data.ctaHref || "/quote"}
            showMark={false}
            className="rounded-full px-8 normal-case tracking-normal"
          >
            {data.ctaLabel || "Get a free estimate"}
          </Button>
          {data.showPhone !== false && phone ? (
            <a href={phoneHref} className="text-sm text-navy/65 hover:text-navy">
              Or call {phone}
            </a>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
