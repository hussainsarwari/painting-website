import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-navy/65">404</p>
      <h1 className="mt-4 font-display text-5xl text-navy">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md">That page does not exist. Head home or request an estimate.</p>
      <div className="mt-10 flex justify-center gap-4">
        <Button href="/">Home</Button>
        <Button href="/quote" variant="secondary">
          Get a free estimate
        </Button>
      </div>
    </Container>
  );
}
