"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ServiceSearch from "@/components/sections/ServiceSearch";
import ServiceTiles from "@/components/sections/ServiceTiles";
import { searchServices } from "@/lib/data/services";
import { cn } from "@/lib/utils/cn";

function filterServices(list, query, audience) {
  const scoped = audience
    ? list.filter((s) => (s.audiences || []).includes(audience))
    : list;
  const q = String(query || "").trim().toLowerCase();
  if (!q) return scoped;
  return scoped.filter((service) => {
    const hay = [
      service.name,
      service.description,
      ...(service.keywords || []),
      ...(service.tasks || []),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

export default function ServicesExplorer({ services, intro }) {
  const params = useSearchParams();
  const initialAudience = params.get("audience") === "property" ? "property" : "homeowner";
  const [audience, setAudience] = useState(initialAudience);
  const query = params.get("q") || "";
  const matches = useMemo(() => {
    if (Array.isArray(services)) return filterServices(services, query, audience);
    return searchServices(query, audience);
  }, [query, audience, services]);

  return (
    <div>
      {intro?.title ? (
        <div className="mb-10">
          {intro.kicker ? (
            <p className="text-xs uppercase tracking-[0.16em] text-navy/45">{intro.kicker}</p>
          ) : null}
          <h2 className="mt-2 font-display text-3xl text-navy">{intro.title}</h2>
          {intro.description ? <p className="mt-3 text-navy/65">{intro.description}</p> : null}
        </div>
      ) : null}
      <div className="mb-8 grid gap-3 sm:grid-cols-2">
        {[
          { id: "homeowner", label: "Homeowners" },
          { id: "property", label: "Property managers" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setAudience(item.id)}
            className={cn(
              "min-h-12 px-4 text-sm font-medium",
              audience === item.id ? "bg-rust text-white" : "border border-navy/15 text-navy"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <ServiceSearch
        audience={audience}
        placeholder="Type a repair or install"
        services={services}
      />
      <p className="mt-3 text-sm text-navy/60">
        Type a repair or install, then pick from the tasks that show up.
      </p>
      <h2 className="mt-12 font-display text-3xl text-navy">Explore all services</h2>
      <p className="mt-3 mb-8 text-navy/65">
        Choose the category closest to your job. Each page covers what we handle and how to request an estimate.
      </p>
      <ServiceTiles audience={audience} services={services} />
      {query ? (
        <div className="mt-12">
          <h3 className="font-display text-2xl text-navy">Matches for “{query}”</h3>
          <ul className="mt-4 divide-y divide-navy/10">
            {matches.map((service) => (
              <li key={service.slug} className="py-4">
                <Link
                  href={`/services/${service.slug}?audience=${audience}`}
                  className="text-navy underline underline-offset-4"
                >
                  {service.name}
                </Link>
                <p className="mt-1 text-sm">{service.description}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
