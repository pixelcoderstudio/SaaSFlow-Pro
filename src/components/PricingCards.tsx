import { ArrowRight, Check, Sparkles } from "lucide-react";
import { PLANS, type Plan } from "@/data/pricing";
import { useUI } from "@/context/UIContext";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils/cn";

export type CurrencyCode = "USD" | "EUR" | "GBP";

export const CURRENCIES: Record<CurrencyCode, { code: CurrencyCode; symbol: string; rate: number }> = {
  USD: { code: "USD", symbol: "$", rate: 1 },
  EUR: { code: "EUR", symbol: "€", rate: 0.92 },
  GBP: { code: "GBP", symbol: "£", rate: 0.79 },
};

type PricingCardsProps = {
  yearly: boolean;
  currency?: CurrencyCode;
  recommendedId?: Plan["id"];
  className?: string;
};

export function PricingCards({
  yearly,
  currency = "USD",
  recommendedId,
  className,
}: PricingCardsProps) {
  const { openAuth } = useUI();
  const curr = CURRENCIES[currency];

  return (
    <div className={cn("grid gap-5 md:grid-cols-3 lg:gap-6", className)}>
      {PLANS.map((plan) => {
        const basePrice = yearly ? plan.yearly : plan.monthly;
        const price = Math.round(basePrice * curr.rate);
        const isFree = plan.monthly === 0;
        const isRecommended = recommendedId === plan.id;

        const card = (
          <div
            className={cn(
              "relative flex h-full flex-col rounded-[22px] p-6 transition-all duration-300 sm:p-7",
              plan.featured
                ? "border border-brand/45 bg-[linear-gradient(160deg,rgba(139,92,246,0.16),rgba(16,22,42,0.2)_45%,transparent)] shadow-[0_30px_80px_-40px_rgba(139,92,246,0.65)] dark:bg-[linear-gradient(160deg,rgba(139,92,246,0.18),rgba(16,22,42,0.4)_45%,rgba(16,22,42,0.2))]"
                : "border border-line bg-surface",
              isRecommended && !plan.featured && "border-cyan/50 ring-1 ring-cyan/30",
            )}
          >
            {plan.featured && (
              <>
                <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-brand/40 bg-[linear-gradient(110deg,var(--brand),var(--violet))] px-3 py-1 text-[10px] font-bold tracking-[0.1em] text-white uppercase shadow-[0_8px_20px_-8px_rgba(139,92,246,0.8)]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" /> Most popular
                </span>
                <div
                  className="pointer-events-none absolute inset-x-10 top-0 h-24 rounded-full bg-brand/20 blur-[50px]"
                  aria-hidden="true"
                />
              </>
            )}

            <div className="relative">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-ink">{plan.name}</h3>
                {isRecommended && (
                  <span className="rounded-full border border-success/30 bg-success/10 px-2 py-0.5 text-[9.5px] font-bold text-success">
                    Recommended fit
                  </span>
                )}
              </div>
              <p className="mt-1.5 min-h-[40px] text-[12.5px] leading-5 text-muted">{plan.tagline}</p>

              <div className="mt-5 flex items-end gap-1.5">
                <span className="font-display text-[44px] leading-none font-extrabold tracking-[-0.04em] text-ink">
                  {curr.symbol}
                  {price}
                </span>
                <span className="pb-1 text-xs text-muted">/ month</span>
              </div>
              <p className="mt-2 min-h-[18px] text-[11px] text-muted">
                {isFree
                  ? "Free forever. No card needed."
                  : yearly
                    ? `Billed ${curr.symbol}${price * 12} yearly · save 20%`
                    : "Billed monthly · switch anytime"}
              </p>

              <div className="my-5 h-px bg-line" aria-hidden="true" />

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[12.5px] leading-5 text-muted">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand/12">
                      <Check className="h-2.5 w-2.5 text-brand-light" aria-hidden="true" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-auto pt-7">
              {plan.ctaType === "signup" ? (
                <Button
                  fullWidth
                  variant={plan.featured ? "primary" : "secondary"}
                  icon={ArrowRight}
                  onClick={() => openAuth("signup", plan.name)}
                >
                  {plan.cta}
                </Button>
              ) : (
                <Button fullWidth variant="secondary" to="/contact?plan=enterprise" icon={ArrowRight}>
                  {plan.cta}
                </Button>
              )}
              <p className="mt-3 text-center text-[10px] text-muted">
                {plan.id === "starter"
                  ? "No credit card required"
                  : plan.id === "professional"
                    ? "14-day free trial included"
                    : "Custom onboarding available"}
              </p>
            </div>
          </div>
        );

        return <div key={plan.id}>{card}</div>;
      })}
    </div>
  );
}
