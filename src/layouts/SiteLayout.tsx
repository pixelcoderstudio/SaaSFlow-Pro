import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { BackToTop } from "@/components/BackToTop";
import { CommandPalette } from "@/components/CommandPalette";
import { DemoDialog } from "@/components/DemoDialog";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { ProductTourModal } from "@/components/ProductTourModal";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ThemeCustomizer } from "@/components/ThemeCustomizer";

export function SiteLayout() {
  const location = useLocation();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (location.hash) {
      const id = decodeURIComponent(location.hash.replace("#", ""));
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      }, 120);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname, location.hash]);

  return (
    <div className="flex min-h-screen flex-col bg-page text-ink">
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="flex-1">
        <PageTransition />
      </main>
      <Footer />
      <BackToTop />
      <ThemeCustomizer />
      <ProductTourModal />
      <CommandPalette />
      <DemoDialog />
    </div>
  );
}
