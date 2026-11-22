"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Drawer } from "antd";
import { getNavigation } from "@/lib/data/site";
import Button from "@/components/ui/Button";
import { OutlineTriangle } from "@/components/ui/Geo";
import { useSite } from "@/components/layout/SiteShell";
import { cn } from "@/lib/utils/cn";

function isLocalSrc(src) {
  return typeof src === "string" && src.startsWith("/");
}

function buildNav(site) {
  const top = Array.isArray(site?.navigation) && site.navigation.length
    ? site.navigation
    : getNavigation();
  const services = Array.isArray(site?.services) ? site.services : [];
  const areas = Array.isArray(site?.serviceAreas) ? site.serviceAreas : [];
  return top.map((item) => {
    if (item.href === "/services" && services.length && !item.children?.length) {
      return {
        ...item,
        children: services.map((service) => ({
          href: `/services/${service.slug}`,
          label: service.name,
          hint: service.tasks?.[0] || service.description,
        })),
        columns: 2,
        footer: { href: "/services", label: "All services" },
      };
    }
    if (item.href === "/service-areas" && areas.length && !item.children?.length) {
      return {
        ...item,
        children: areas.slice(0, 8).map((area) => ({
          href: `/service-areas#${area.slug}`,
          label: area.name,
        })),
        footer: { href: "/service-areas", label: "All areas" },
      };
    }
    return item;
  });
}

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopItem({ item, pathname }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);
  const panelId = useId();
  const hasChildren = Boolean(item.children?.length);
  const active = isActive(pathname, item.href);

  function clearClose() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function show() {
    clearClose();
    setOpen(true);
  }

  function hide() {
    clearClose();
    closeTimer.current = setTimeout(() => setOpen(false), 140);
  }

  useEffect(() => () => clearClose(), []);

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        className={cn(
          "text-[13px] text-navy/70 transition-colors hover:text-navy",
          active && "text-navy"
        )}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <Link
        href={item.href}
        className={cn(
          "inline-flex items-center gap-1 text-[13px] text-navy/70 transition-colors hover:text-navy",
          (active || open) && "text-navy"
        )}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={panelId}
        onFocus={show}
        onBlur={(event) => {
          if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) hide();
        }}
      >
        {item.label}
        <svg
          aria-hidden
          viewBox="0 0 12 12"
          className={cn("h-2.5 w-2.5 opacity-60 transition-transform", open && "rotate-180")}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </Link>

      <div
        id={panelId}
        role="region"
        aria-label={`${item.label} menu`}
        className={cn(
          "absolute left-1/2 top-full z-50 w-[min(22rem,calc(100vw-2rem))] -translate-x-1/2 pt-3 transition-[opacity,transform] duration-150",
          item.columns === 2 && "w-[min(28rem,calc(100vw-2rem))]",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        )}
        onMouseEnter={show}
        onMouseLeave={hide}
      >
        <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white p-3 shadow-[0_24px_60px_-28px_rgba(12,35,64,0.35)]">
          <ul
            className={cn(
              "grid gap-0.5",
              item.columns === 2 ? "sm:grid-cols-2" : "grid-cols-1"
            )}
          >
            {item.children.map((child) => (
              <li key={child.href + child.label}>
                <Link
                  href={child.href}
                  className="block rounded-xl px-3 py-2.5 text-sm text-navy/80 transition-colors hover:bg-navy/[0.04] hover:text-navy"
                  onClick={() => setOpen(false)}
                >
                  <span className="font-medium">{child.label}</span>
                  {child.hint ? (
                    <span className="mt-0.5 block text-xs text-navy/45">{child.hint}</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
          {item.footer ? (
            <div className="mt-2 border-t border-navy/10 px-3 pt-3">
              <Link
                href={item.footer.href}
                className="text-sm text-rust hover:underline"
                onClick={() => setOpen(false)}
              >
                {item.footer.label} →
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function MobileBranch({ item, pathname, onNavigate }) {
  const [open, setOpen] = useState(false);
  const hasChildren = Boolean(item.children?.length);

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        className={cn("text-lg text-navy", isActive(pathname, item.href) && "text-rust")}
        onClick={onNavigate}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <Link
          href={item.href}
          className={cn("text-lg text-navy", isActive(pathname, item.href) && "text-rust")}
          onClick={onNavigate}
        >
          {item.label}
        </Link>
        <button
          type="button"
          className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-navy/15 text-navy"
          aria-expanded={open}
          aria-label={`${open ? "Hide" : "Show"} ${item.label} links`}
          onClick={() => setOpen((value) => !value)}
        >
          <svg
            aria-hidden
            viewBox="0 0 12 12"
            className={cn("h-3 w-3 transition-transform", open && "rotate-180")}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M2.5 4.5 6 8l3.5-3.5" />
          </svg>
        </button>
      </div>
      {open ? (
        <ul className="mt-3 space-y-2 border-l border-navy/15 pl-4">
          {item.children.map((child) => (
            <li key={child.href + child.label}>
              <Link href={child.href} className="block py-1 text-base text-navy/75" onClick={onNavigate}>
                {child.label}
              </Link>
            </li>
          ))}
          {item.footer ? (
            <li>
              <Link href={item.footer.href} className="block py-1 text-base text-rust" onClick={onNavigate}>
                {item.footer.label}
              </Link>
            </li>
          ) : null}
        </ul>
      ) : null}
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const siteConfig = useSite();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = useMemo(() => buildNav(siteConfig), [siteConfig]);
  const logoUrl = siteConfig.logoUrl;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      <div
        className={cn(
          "pointer-events-auto mx-auto flex max-w-content items-center justify-between gap-3 rounded-full border border-navy/10 bg-white/95 px-3 py-2.5 shadow-[0_12px_40px_-24px_rgba(12,35,64,0.35)] backdrop-blur-md transition-shadow md:px-4",
          scrolled && "shadow-[0_16px_40px_-24px_rgba(12,35,64,0.45)]"
        )}
      >
        <Link href="/" className="flex shrink-0 items-center gap-2.5 pl-1 text-navy">
          {logoUrl ? (
            <span className="relative h-8 w-8 overflow-hidden rounded-full border border-navy/15">
              <Image
                src={logoUrl}
                alt=""
                fill
                className="object-contain p-0.5"
                sizes="32px"
                unoptimized={isLocalSrc(logoUrl) || !String(logoUrl).includes("images.unsplash.com")}
              />
            </span>
          ) : (
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-navy/20">
              <OutlineTriangle size={12} className="text-rust" />
            </span>
          )}
          <span className="font-display text-lg tracking-tight md:text-xl">
            {siteConfig.shortName}
          </span>
        </Link>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-5" aria-label="Primary">
          {nav.map((item) => (
            <DesktopItem key={item.href} item={item} pathname={pathname} />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={siteConfig.phoneHref} className="hidden text-sm text-navy md:inline xl:inline">
            {siteConfig.phone}
          </a>
          <Button
            href="/quote"
            showMark={false}
            className="rounded-full px-4 text-xs normal-case tracking-normal md:px-5 md:text-sm"
          >
            Free estimate
          </Button>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-navy/15 text-navy lg:hidden"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
          >
            <span className="flex flex-col gap-1">
              <span className="block h-px w-4 bg-navy" />
              <span className="block h-px w-3 bg-navy" />
              <span className="block h-px w-4 bg-navy" />
            </span>
          </button>
        </div>
      </div>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        placement="right"
        width={320}
        title={
          <span className="inline-flex items-center gap-2">
            <OutlineTriangle size={14} className="text-rust" />
            {siteConfig.shortName}
          </span>
        }
      >
        <nav className="flex flex-col gap-5 pt-2" aria-label="Mobile">
          {nav.map((item) => (
            <MobileBranch
              key={item.href}
              item={item}
              pathname={pathname}
              onNavigate={() => setDrawerOpen(false)}
            />
          ))}
          <a href={siteConfig.phoneHref} className="text-lg text-navy/65">
            {siteConfig.phone}
          </a>
          <Button
            href="/quote"
            showMark={false}
            className="mt-1 w-full rounded-full normal-case tracking-normal"
          >
            Get a free estimate
          </Button>
        </nav>
      </Drawer>
    </header>
  );
}
