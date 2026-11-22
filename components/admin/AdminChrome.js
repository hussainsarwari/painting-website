"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/lib/data/site";
import { ADMIN_NAV } from "@/lib/cms/pages";
import { cn } from "@/lib/utils/cn";

export default function AdminChrome({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isLogin = pathname === "/admin/login";

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  if (isLogin) {
    return <div className="min-h-screen bg-[#F7F4F0]">{children}</div>;
  }

  function isActive(href) {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const sidebar = (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-navy/10 bg-white">
      <div className="border-b border-navy/10 px-5 py-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-rust">Admin</p>
        <p className="mt-1 font-display text-2xl text-navy">{siteConfig.shortName}</p>
        <p className="mt-1 text-xs text-navy/50">Manage website content</p>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Admin">
        {ADMIN_NAV.map((item) => {
          if (item.type === "link") {
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "mb-1 block rounded-lg px-3 py-2.5 text-sm transition-colors",
                  isActive(item.href)
                    ? "bg-navy/[0.06] font-medium text-navy"
                    : "text-navy/65 hover:bg-navy/[0.04] hover:text-navy"
                )}
              >
                {item.label}
              </Link>
            );
          }
          return (
            <div key={item.label} className="mb-4 mt-2">
              <p className="px-3 pb-2 text-[10px] font-medium uppercase tracking-[0.16em] text-navy/40">
                {item.label}
              </p>
              {item.items.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "mb-0.5 block rounded-lg px-3 py-2 text-sm transition-colors",
                    isActive(child.href)
                      ? "bg-navy/[0.06] font-medium text-navy"
                      : "text-navy/65 hover:bg-navy/[0.04] hover:text-navy"
                  )}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          );
        })}
      </nav>
      <div className="space-y-2 border-t border-navy/10 px-4 py-4 text-sm">
        <Link href="/" className="block text-navy/65 hover:text-navy">
          View site →
        </Link>
        <button type="button" onClick={logout} className="text-navy underline underline-offset-4">
          Log out
        </button>
      </div>
    </aside>
  );

  return (
    <div className="admin-shell flex min-h-screen bg-[#F7F4F0] text-navy">
      <div className="hidden lg:block">{sidebar}</div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-navy/40"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 h-full shadow-xl">{sidebar}</div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-navy/10 bg-white px-4 py-3 lg:px-8">
          <button
            type="button"
            className="rounded-lg border border-navy/15 px-3 py-2 text-sm lg:hidden"
            onClick={() => setMobileOpen(true)}
          >
            Menu
          </button>
          <p className="hidden text-sm text-navy/55 lg:block">Website management</p>
          <Link
            href="/"
            className="rounded-full bg-rust px-4 py-2 text-xs font-medium uppercase tracking-wide text-white"
          >
            View site
          </Link>
        </header>
        <div className="flex-1 px-4 py-8 md:px-8">{children}</div>
      </div>
    </div>
  );
}
