import { ArrowLeft, ArrowRight, Compass, Home, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
import { NAV_LINKS } from "@/data/site";
import { Button } from "@/components/ui/Button";

export function NotFound() {
  usePageMeta("Page not found", "The page you are looking for could not be found in the SaaSFlow template.");

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
        <div className="absolute top-10 left-1/2 h-96 w-[720px] max-w-[120vw] -translate-x-1/2 rounded-full bg-brand/18 blur-[120px]" />
      </div>
      <div className="shell relative mx-auto max-w-2xl text-center">
        <span className="eyebrow border-brand/25 bg-brand/8 text-brand-light">
          <Search className="h-3.5 w-3.5" aria-hidden="true" /> 404 · page not found
        </span>
        <p className="gradient-text mt-6 font-display text-[100px] leading-none font-extrabold tracking-[-0.07em] sm:text-[150px]">
          404
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-4xl">
          This page took a quiet detour.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[14px] leading-7 text-muted">
          The link may be old or mistyped. Nothing is broken in the template — just this particular route. Let&apos;s get
          you somewhere useful.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button to="/" icon={Home} iconPosition="left">
            Back to home
          </Button>
          <Button to="/blog" variant="secondary" icon={ArrowLeft} iconPosition="left">
            Browse the journal
          </Button>
        </div>

        <div className="mt-10 rounded-2xl border border-line bg-surface p-5">
          <p className="flex items-center justify-center gap-2 text-[10px] font-bold tracking-[0.14em] text-muted uppercase">
            <Compass className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" /> Popular destinations
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {NAV_LINKS.filter((link) => link.to !== "/").map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="group inline-flex items-center gap-1 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-[11px] font-medium text-muted transition-colors hover:border-brand/35 hover:text-ink"
              >
                {link.label}
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
