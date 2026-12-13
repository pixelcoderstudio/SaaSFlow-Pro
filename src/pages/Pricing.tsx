import {
  ArrowRight,
  Check,
  Globe2,
  Headphones,
  HelpCircle,
  Minus,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { useUI } from "@/context/UIContext";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PLANS, PLAN_INCLUDES, PRICING_COMPARISON, PRICING_FAQS, type ComparisonValue, type Plan } from "@/data/pricing";
import { PageHero } from "@/components/PageHero";
import { BillingToggle } from "@/components/ui/BillingToggle";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CURRENCIES, PricingCards, type CurrencyCode } from "@/components/PricingCards";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { cn } from "@/utils/cn";

function ValueCell({ value }: { value: ComparisonValue }) {
  if (value === true) {
    return (
      <>
        <Check className="mx-auto h-4 w-4 text-success" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <Minus className="mx-auto h-3.5 w-3.5 text-muted/50" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </>
    );
  }
  return <span className="text-[11.5px] font-medium text-muted">{value}</span>;
}

const valueProps = [
  {
    icon: Wallet,
    title: "Predictable pricing",
    description: "Know what you will pay before you invite the team. No hidden platform or onboarding fees.",
  },
  {
    icon: ReceiptText,
    title: "Transparent billing",
    description: "Clear invoices, simple plan changes and a 20% saving when you choose annual billing.",
  },
  {
    icon: Headphones,
    title: "Support that responds",
    description: "A real person, a helpful answer and 24/7 coverage when you are on Enterprise.",
  },
];

export function Pricing() {
  usePageMeta(
    "Pricing",
    "Simple, transparent SaaSFlow pricing. Compare Starter, Professional and Enterprise plans with monthly and yearly billing. Illustrative demo pricing included with the template.",
  );
  const { openAuth } = useUI();
  const [yearly, setYearly] = useState(false);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [teamSeats, setTeamSeats] = useState(12);
  const [needsSso, setNeedsSso] = useState(false);

  const curr = CURRENCIES[currency];

  const recommendedId: Plan["id"] =
    needsSso || teamSeats > 20 ? "enterprise" : teamSeats <= 2 ? "starter" : "professional";
  const recommendedPlan = PLANS.find((p) => p.id === recommendedId) ?? PLANS[1];
  const recommendedPrice = Math.round((yearly ? recommendedPlan.yearly : recommendedPlan.monthly) * curr.rate);

  return (
    <>
      <PageHero
        eyebrow="Pricing & plans"
        title={
          <>
            Start free.
            <br />
            <span className="gradient-text">Grow on your terms.</span>
          </>
        }
        description="Three clear plans, no surprise line items and a generous free tier. Choose the one that fits today — you can change it whenever your team does."
      >
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <BillingToggle yearly={yearly} onChange={setYearly} />

            {/* Multi-Currency Switcher */}
            <div
              className="inline-flex items-center gap-1 rounded-xl border border-line bg-surface p-1.5 text-xs"
              role="group"
              aria-label="Display currency"
            >
              <Globe2 className="ml-1.5 h-3.5 w-3.5 text-muted" aria-hidden="true" />
              {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  aria-pressed={currency === code}
                  className={cn(
                    "rounded-lg px-2.5 py-1.5 text-[11.5px] font-semibold transition-colors",
                    currency === code
                      ? "bg-brand/15 text-ink shadow-[inset_0_0_0_1px_rgba(139,92,246,0.3)]"
                      : "text-muted hover:text-ink",
                  )}
                >
                  {code} ({CURRENCIES[code].symbol})
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11.5px] text-muted">
            {PLAN_INCLUDES.map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" /> {item}
              </span>
            ))}
          </div>
        </div>
      </PageHero>

      <section className="shell pb-14 sm:pb-20">
        <Reveal>
          <PricingCards yearly={yearly} currency={currency} recommendedId={recommendedId} />
        </Reveal>

        {/* Interactive Team Size & Plan Recommender */}
        <Reveal className="mt-7">
          <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
                    <Users className="h-4 w-4 text-brand-light" aria-hidden="true" />
                    Interactive Plan Recommender
                  </span>
                  <span className="rounded-md border border-brand/25 bg-brand/10 px-2.5 py-0.5 font-display text-xs font-bold text-brand-light">
                    {teamSeats} {teamSeats === 1 ? "workspace seat" : "workspace seats"}
                  </span>
                </div>

                <label htmlFor="pricing-seat-slider" className="sr-only">
                  Number of workspace seats
                </label>
                <input
                  id="pricing-seat-slider"
                  type="range"
                  min={1}
                  max={60}
                  step={1}
                  value={teamSeats}
                  onChange={(e) => setTeamSeats(Number(e.target.value))}
                  className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-surface-2 outline-none [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-brand [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-brand"
                />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[11px] text-muted">
                  <span>Slide to match your team size (1–60+ seats)</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={needsSso}
                    onClick={() => setNeedsSso((curr) => !curr)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                      needsSso
                        ? "border-brand/40 bg-brand/12 text-ink"
                        : "border-line bg-surface-2 text-muted hover:text-ink",
                    )}
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" />
                    Require SAML SSO & Audit Logs
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-xl border border-line bg-surface-2/70 p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.14em] text-brand-light uppercase">
                    Best fit for {teamSeats} {teamSeats === 1 ? "seat" : "seats"}
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold text-ink">
                    {recommendedPlan.name} Plan ·{" "}
                    <span className="text-brand-light">
                      {curr.symbol}
                      {recommendedPrice}/mo
                    </span>
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-muted">
                    {recommendedId === "starter"
                      ? "Fits inside the free forever 2-seat tier."
                      : recommendedId === "professional"
                        ? "Includes up to 20 seats & unlimited automations."
                        : "Includes unlimited seats, SSO, SCIM & 99.9% SLA."}
                  </p>
                </div>
                <Button
                  size="sm"
                  icon={ArrowRight}
                  onClick={() => openAuth("signup", recommendedPlan.name)}
                  className="shrink-0"
                >
                  Choose {recommendedPlan.name}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-4 flex flex-col items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-5 py-4 text-center sm:flex-row sm:text-left">
          <p className="flex items-center gap-2 text-[11.5px] text-muted">
            <Sparkles className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" />
            Every paid plan begins with a 14-day Professional trial. No credit card required.
          </p>
          <p className="text-[10.5px] text-muted">
            Prices shown in {curr.code} ({curr.symbol}) · illustrative template data
          </p>
        </Reveal>
      </section>

      <section className="border-y border-line bg-surface-2/40 py-14 sm:py-16">
        <div className="shell">
          <div className="grid gap-4 md:grid-cols-3">
            {valueProps.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="flex h-full gap-3.5 rounded-2xl border border-line bg-surface p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-light">
                    <item.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-[13.5px] font-bold text-ink">{item.title}</h2>
                    <p className="mt-1.5 text-[11.5px] leading-5 text-muted">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section id="compare" className="shell scroll-mt-28 py-16 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Compare plans"
            eyebrowIcon={ReceiptText}
            title={
              <>
                Every detail, <span className="gradient-text">side by side.</span>
              </>
            }
            description="A clear view of what changes between plans. All prices and limits are illustrative template content and easy to edit in one data file."
          />
        </Reveal>

        <Reveal delay={0.06} className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <caption className="sr-only">Feature comparison for Starter, Professional and Enterprise plans</caption>
                <thead>
                  <tr className="border-b border-line bg-surface-2/60">
                    <th
                      scope="col"
                      className="w-[34%] px-5 py-5 text-[11px] font-semibold tracking-[0.1em] text-muted uppercase"
                    >
                      Feature
                    </th>
                    {PLANS.map((plan) => {
                      const planPrice = Math.round((yearly ? plan.yearly : plan.monthly) * curr.rate);
                      return (
                        <th
                          key={plan.id}
                          scope="col"
                          className={cn("px-4 py-5 text-center", plan.featured && "bg-brand/8")}
                        >
                          <span className="flex items-center justify-center gap-1.5 font-display text-[13px] font-bold text-ink">
                            {plan.name}
                            {plan.featured && (
                              <span className="rounded-full bg-brand px-1.5 py-0.5 text-[7.5px] font-bold tracking-wide text-white uppercase">
                                Popular
                              </span>
                            )}
                          </span>
                          <span className="mt-1 block text-[11px] text-muted">
                            {curr.symbol}
                            {planPrice}
                            <span className="text-[9px]"> / mo</span>
                          </span>
                          <span className="mt-0.5 block text-[8.5px] text-muted">
                            {plan.monthly === 0 ? "Free forever" : yearly ? "billed yearly" : "billed monthly"}
                          </span>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {PRICING_COMPARISON.map((row) => {
                    if (row.section) {
                      return (
                        <tr key={row.label} className="border-b border-line bg-surface-2/35">
                          <th
                            scope="colgroup"
                            colSpan={4}
                            className="px-5 py-3 text-left text-[10px] font-bold tracking-[0.14em] text-ink uppercase"
                          >
                            {row.label}
                          </th>
                        </tr>
                      );
                    }
                    return (
                      <tr
                        key={row.label}
                        className="border-b border-line transition-colors last:border-0 hover:bg-surface-2/40"
                      >
                        <th scope="row" className="px-5 py-3.5 text-[12px] font-medium text-ink/85">
                          {row.label}
                        </th>
                        <td className="px-4 py-3.5 text-center">
                          <ValueCell value={row.starter} />
                        </td>
                        <td className="bg-brand/5 px-4 py-3.5 text-center">
                          <ValueCell value={row.professional} />
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          <ValueCell value={row.enterprise} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col items-start justify-between gap-3 border-t border-line bg-surface-2/40 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-[10.5px] text-muted">
                Scroll horizontally on smaller screens. Demo data — update anytime.
              </p>
              <div className="flex w-full gap-2 sm:w-auto">
                <Button size="sm" variant="secondary" onClick={() => openAuth("signup")} className="flex-1 sm:flex-none">
                  Start free
                </Button>
                <Button size="sm" to="/contact?plan=enterprise" icon={ArrowRight} className="flex-1 sm:flex-none">
                  Contact sales
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Enterprise CTA */}
      <section className="shell pb-16 sm:pb-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] border border-line bg-surface-2/50 p-6 sm:p-10">
            <div
              className="pointer-events-none absolute -top-20 -right-10 h-64 w-64 rounded-full bg-brand/18 blur-[80px]"
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="eyebrow border-brand/25 bg-brand/8 text-brand-light">
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" /> Custom requirements?
                </span>
                <h2 className="mt-4 text-2xl font-extrabold tracking-[-0.035em] text-ink sm:text-3xl">
                  Let&apos;s shape SaaSFlow around your team.
                </h2>
                <p className="mt-2 max-w-xl text-[13px] leading-6 text-muted">
                  Custom data residency, volume pricing, procurement support and guided migration. Tell us what your
                  security review needs and we will map the path.
                </p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {["Custom contracts", "Dedicated success manager", "Priority onboarding"].map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5 text-[11px] text-muted">
                      <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" /> {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto">
                <Button to="/contact?plan=enterprise" icon={ArrowRight} size="lg">
                  Talk to sales
                </Button>
                <p className="text-center text-[10px] text-muted">Demo contact form · no message is sent</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <FAQSection
        id="faq"
        eyebrow="Pricing questions"
        title="The fine print, minus the fine print."
        description="Clear answers about trials, billing and everything you can switch later. Still unsure? Send us a note."
        items={PRICING_FAQS}
      />
      <CTASection
        title="Try every feature before you decide."
        description="Start your 14-day Professional trial and invite your team. If it does not feel right, you can stay on Starter or cancel in a click."
        secondaryLabel="Explore features"
      />
    </>
  );
}
