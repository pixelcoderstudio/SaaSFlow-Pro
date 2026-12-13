import { ArrowRight, Check, Sparkles } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

type CTASectionProps = {
  title?: string;
  description?: string;
  eyebrow?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
};

export function CTASection({
  title = "Ready to build smarter?",
  description = "Join thousands of teams using SaaSFlow to turn scattered signals into confident decisions. Start free and upgrade when you are ready.",
  eyebrow = "Start your next chapter",
  primaryLabel = "Get Started Free",
  secondaryLabel = "Explore features",
  secondaryTo = "/features",
}: CTASectionProps) {
  const { openAuth } = useUI();

  return (
    <section className="shell py-20 sm:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[28px] border border-brand/30 bg-surface px-6 py-12 text-center shadow-[0_40px_100px_-45px_rgba(139,92,246,0.45)] sm:px-12 sm:py-16 lg:py-20">
          {/* Top specular rim light */}
          <div
            className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-brand-light/70 to-transparent"
            aria-hidden="true"
          />
          <AuroraBackground variant="cta" />

          <div className="relative mx-auto max-w-2xl">
            <span className="eyebrow border-brand/30 bg-brand/10 text-brand-light shadow-[0_0_24px_-6px_rgba(139,92,246,0.45)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {eyebrow}
            </span>
            <h2 className="mt-6 text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-5xl sm:leading-[1.08]">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-muted sm:text-base">{description}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" icon={ArrowRight} onClick={() => openAuth("signup")}>
                {primaryLabel}
              </Button>
              <Button size="lg" variant="secondary" to={secondaryTo}>
                {secondaryLabel}
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11.5px] text-muted">
              {["14-day Pro trial", "No credit card", "Cancel anytime"].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
