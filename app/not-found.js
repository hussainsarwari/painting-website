import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-brand-ivory py-28 md:py-36">
      <Container narrow className="text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-brand-ink/40">
          404
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tightest sm:text-5xl">
          Page not found.
        </h1>
        <p className="mt-5 text-brand-ink/60">
          The page you’re looking for doesn’t exist or has moved.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary">
            Back home
          </Button>
          <Button href="/quote" variant="secondary">
            Request a quote
          </Button>
        </div>
        <p className="mt-8 text-sm text-brand-ink/40">
          Or browse{" "}
          <Link href="/services" className="underline underline-offset-4">
            services
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
