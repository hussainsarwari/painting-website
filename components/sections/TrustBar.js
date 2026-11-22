import Container from "@/components/ui/Container";
import { getDefaultContent } from "@/lib/cms/defaults";

const defaults = getDefaultContent("trust");

export default function TrustBar({ content }) {
  const data = { ...defaults, ...content };
  const items = Array.isArray(data.items) && data.items.length ? data.items : defaults.items;

  return (
    <div className="border-y border-navy/10 bg-white">
      <Container className="grid md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-start gap-3 border-b border-navy/10 px-2 py-5 last:border-b-0 md:border-b-0 md:border-r md:px-5 md:py-7 md:last:border-r-0"
          >
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-rust" />
            <div>
              <p className="text-sm font-medium text-navy">{item.label}</p>
              <p className="mt-1 text-xs text-navy/55">{item.detail}</p>
            </div>
          </div>
        ))}
      </Container>
    </div>
  );
}
