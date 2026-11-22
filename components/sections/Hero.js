"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Container from "@/components/ui/Container";
import ServiceSearch from "@/components/sections/ServiceSearch";
import Button from "@/components/ui/Button";
import { OutlineTriangle } from "@/components/ui/Geo";
import { getDefaultContent } from "@/lib/cms/defaults";
import { cn } from "@/lib/utils/cn";

const defaults = getDefaultContent("hero");

function isLocalSrc(src) {
  return typeof src === "string" && src.startsWith("/");
}

export default function Hero({ content, services }) {
  const data = { ...defaults, ...content };
  const audiences = Array.isArray(data.audiences) && data.audiences.length
    ? data.audiences
    : defaults.audiences;
  const [audience, setAudience] = useState(audiences[0]?.id || "homeowner");
  const overlay = Math.min(0.85, Math.max(0.2, Number(data.overlayOpacity) || 0.58));
  const bg = data.backgroundImage || defaults.backgroundImage;

  return (
    <section className="relative isolate min-h-[88vh] overflow-hidden bg-navy text-white">
      <div className="absolute inset-0">
        <Image
          src={bg}
          alt=""
          fill
          priority
          unoptimized={isLocalSrc(bg) || !bg.includes("images.unsplash.com")}
          className="object-cover"
          sizes="100vw"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, rgba(12,35,64,${overlay + 0.12}) 0%, rgba(12,35,64,${overlay * 0.75}) 48%, rgba(12,35,64,${overlay * 0.35}) 100%)`,
          }}
        />
      </div>

      <Container className="relative z-10 flex min-h-[88vh] flex-col justify-center pb-16 pt-28 md:pb-20 md:pt-32">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/30">
                <OutlineTriangle size={10} className="text-rust" />
              </span>
              {data.kicker}
            </p>
            <h1 className="mt-5 font-display text-[2.2rem] font-medium leading-[1.08] tracking-tight text-white md:text-5xl">
              <span className="block text-3xl text-white/75 md:text-4xl">{data.brand}</span>
              <span className="mt-2 block">{data.headline}</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/80">{data.subhead}</p>
          </div>

          <div className="w-full max-w-md rounded-2xl border border-white/20 bg-white/95 p-5 text-navy shadow-[0_24px_60px_-28px_rgba(12,35,64,0.55)] backdrop-blur-sm lg:justify-self-end lg:p-6">
            <p className="text-sm font-medium text-navy">{data.audiencePrompt}</p>

            <div
              className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"
              role="radiogroup"
              aria-label="Audience"
            >
              {audiences.map((item) => {
                const active = item.id === audience;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setAudience(item.id)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-left transition-colors",
                      active
                        ? "border-rust bg-rust text-white"
                        : "border-navy/20 bg-white text-navy hover:border-navy/40"
                    )}
                  >
                    <span className="block text-sm font-semibold">{item.label}</span>
                    <span className={cn("text-xs", active ? "text-white/85" : "text-navy/60")}>
                      {item.hint}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <ServiceSearch
                audience={audience}
                placeholder={data.searchPlaceholder || "What do you need done?"}
                services={services}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button
                href={`${data.ctaHref || "/quote"}?audience=${audience === "property" ? "property" : "homeowner"}`}
                showMark={false}
                className="rounded-full px-6 normal-case tracking-normal"
              >
                {data.ctaLabel || "Get a free estimate"}
              </Button>
              <Link
                href={
                  audiences.find((a) => a.id === audience)?.href ||
                  data.secondaryHref ||
                  "/services"
                }
                className="text-sm text-navy/65 underline-offset-4 hover:text-navy hover:underline"
              >
                {data.secondaryLabel || "See services →"}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
