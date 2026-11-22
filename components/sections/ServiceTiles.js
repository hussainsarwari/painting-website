import Link from "next/link";
import ServiceIcon from "@/components/ui/ServiceIcon";
import { getServicesForAudience } from "@/lib/data/services";

export default function ServiceTiles({ audience = "homeowner", services }) {
  const list = Array.isArray(services)
    ? services.filter((s) => !audience || (s.audiences || []).includes(audience))
    : getServicesForAudience(audience);

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4">
      {list.map((service, index) => (
        <li
          key={service.slug}
          data-reveal={index % 2 === 0 ? "left" : "right"}
        >
          <Link
            href={`/services/${service.slug}?audience=${audience}`}
            className="group flex h-full min-h-[7.5rem] flex-col items-start gap-3 rounded-2xl border border-navy/12 bg-white px-4 py-4 text-navy transition-colors hover:border-rust/50 hover:bg-navy/[0.02]"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-navy text-white transition-colors group-hover:border-rust group-hover:bg-rust">
              <ServiceIcon name={service.icon} className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold leading-tight">{service.name}</span>
              <span className="mt-1 line-clamp-2 block text-xs leading-snug text-navy/55">
                {service.tasks?.[0] || service.description}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
