import Container from "@/components/ui/Container";
import { DotGrid, OutlineHalo, OutlineTriangle } from "@/components/ui/Geo";

export default function PageHero({ kicker, title, description }) {
  return (
    <header className="relative overflow-hidden border-b border-navy/10 bg-white pb-16 pt-28 text-navy md:pb-24 md:pt-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(12,35,64,0.22) 0.7px, transparent 0.8px)",
          backgroundSize: "24px 24px",
        }}
      />
      <OutlineHalo className="-right-[10%] top-[-20%] h-[28rem] w-[28rem]" />
      <DotGrid className="pointer-events-none absolute bottom-10 right-10" cols={5} rows={4} />
      <Container className="relative max-w-3xl">
        {kicker ? (
          <p
            data-reveal="down"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-navy/50"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-navy/20">
              <OutlineTriangle size={9} className="text-rust" />
            </span>
            {kicker}
          </p>
        ) : null}
        <h1 data-reveal="up" className="mt-4 font-display text-4xl md:text-6xl">
          {title}
        </h1>
        {description ? (
          <p data-reveal="up" className="mt-6 max-w-2xl text-lg leading-relaxed text-navy/65">
            {description}
          </p>
        ) : null}
      </Container>
    </header>
  );
}
