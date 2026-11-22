"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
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

export default function ServiceSearch({
  audience = "homeowner",
  placeholder = "What do you need done?",
  variant = "light",
  services,
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    if (Array.isArray(services)) {
      return filterServices(services, query, audience).slice(0, 6);
    }
    return searchServices(query, audience).slice(0, 6);
  }, [query, audience, services]);

  function go(slug) {
    setOpen(false);
    router.push(`/services/${slug}?audience=${audience}`);
  }

  function onSubmit(event) {
    event.preventDefault();
    if (results[0]) {
      go(results[0].slug);
      return;
    }
    router.push(`/services?audience=${audience}&q=${encodeURIComponent(query)}`);
  }

  return (
    <form onSubmit={onSubmit} className="relative">
      <div
        className={cn(
          "flex min-h-12 items-center overflow-hidden rounded-full border bg-white",
          variant === "light" ? "border-navy/20" : "border-transparent"
        )}
      >
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 180)}
          placeholder={placeholder}
          className="min-h-12 flex-1 bg-transparent px-4 text-navy outline-none placeholder:text-navy/40"
          aria-label="Search services"
          autoComplete="off"
        />
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center gap-2 bg-rust px-4 text-sm font-medium text-white transition-colors hover:bg-rust/90 sm:px-5"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20 16.5 16.5" />
          </svg>
          <span className="hidden sm:inline">Search</span>
          <span className="sr-only sm:hidden">Search</span>
        </button>
      </div>
      {open && query.trim() ? (
        <ul className="absolute z-40 mt-2 w-full overflow-hidden rounded-2xl border border-navy/10 bg-white text-left shadow-[0_18px_40px_-28px_rgba(12,35,64,0.45)]">
          {results.length ? (
            results.map((item) => (
              <li key={item.slug}>
                <button
                  type="button"
                  className="block w-full px-4 py-3 text-left text-sm text-navy hover:bg-navy/[0.04]"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => go(item.slug)}
                >
                  <span className="font-medium">{item.name}</span>
                  <span className="mt-0.5 block text-navy/55">
                    {item.tasks?.[0] || item.description}
                  </span>
                </button>
              </li>
            ))
          ) : (
            <li className="px-4 py-3 text-sm text-navy/60">
              No match — browse all services after search.
            </li>
          )}
        </ul>
      ) : null}
    </form>
  );
}
