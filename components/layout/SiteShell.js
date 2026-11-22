"use client";

import { createContext, useContext } from "react";
import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollAnimations from "@/components/layout/ScrollAnimations";
import { siteConfig as fallbackSite } from "@/lib/data/site";

const SiteContext = createContext(fallbackSite);

export function useSite() {
  return useContext(SiteContext);
}

export default function SiteShell({ children, site }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const value = site || fallbackSite;

  if (isAdmin) {
    return <div className="admin-shell min-h-screen bg-white">{children}</div>;
  }

  return (
    <SiteContext.Provider value={value}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <ScrollAnimations />
      </div>
    </SiteContext.Provider>
  );
}
