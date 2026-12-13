import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Check,
  ChevronRight,
  CirclePlay,
  Clock,
  Compass,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useUI } from "@/context/UIContext";
import { usePageMeta } from "@/hooks/usePageMeta";
import { FEATURES, type Feature } from "@/data/features";
import { HERO_STATS, HOW_IT_WORKS, TRUSTED_COMPANIES } from "@/data/site";
import { HOME_FAQS } from "@/data/testimonials";
import { PLAN_INCLUDES } from "@/data/pricing";
import { BillingToggle } from "@/components/ui/BillingToggle";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroDashboard, AnalyticsPreview, WorkflowPreview, DashboardMockup } from "@/components/Mockups";
import { PricingCards } from "@/components/PricingCards";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { FeatureMicroVisual } from "@/components/FeatureMicroVisual";
import { TemplateShowcase } from "@/components/TemplateShowcase";
import { StatsBand } from "@/components/StatsBand";
import { RoiCalculator } from "@/components/RoiCalculator";
import { cn } from "@/utils/cn";

const accentStyles: Record<Feature["accent"], string> = {
  violet: "bg-brand/12 text-brand-light border-brand/20",
  cyan: "bg-cyan/10 text-cyan-700 border-cyan-500/20 dark:text-cyan-300",
  emerald: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-300",
  amber: "bg-amber-500/10 text-amber-700 border-amber-500/20 dark:text-amber-300",
};

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  return (
    <Reveal delay={Math.min(index * 0.05, 0.25)}>
      <article className="card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <div
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-light/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full bg-brand/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />

        <FeatureMicroVisual featureId={feature.id} />

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border", accentStyles[feature.accent])}>
              <feature.icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-display text-[16px] font-bold text-ink">{feature.title}</h3>
          </div>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-muted/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-light"
            aria-hidden="true"
          />
        </div>
        <p className="mt-2.5 text-[13px] leading-6 text-muted">{feature.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {feature.bullets.map((bullet) => (
            <li
              key={bullet}
              className="rounded-md border border-line bg-surface-2 px-2 py-1 text-[10px] font-medium text-muted"
            >
              {bullet}
            </li>
          ))}
        </ul>
        <Link
          to={`/features#${feature.id}`}
          className="mt-auto inline-flex items-center gap-1 pt-5 text-[11.5px] font-semibold text-brand-light opacity-85 transition-all hover:gap-1.5 hover:opacity-100"
        >
          Learn more <ChevronRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </article>
    </Reveal>
  );
}

export function Home() {
  usePageMeta(
    "Build Smarter. Grow Faster.",
    "SaaSFlow Pro is a premium SaaS website template with a complete analytics product story, dark and light mode, and seven production-ready pages.",
  );
  const { openAuth, openTour } = useUI();
  const reducedMotion = useReducedMotion();
  const [yearly, setYearly] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-10 sm:pt-36 lg:pt-40">
        <AuroraBackground variant="hero" />

        <div className="shell relative">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-4xl text-center"
          >
            <Link
              to="/features"
              className="group mx-auto inline-flex items-center gap-2.5 rounded-full border border-brand/35 bg-surface/75 p-1 pr-4 text-[11.5px] font-medium text-ink/90 shadow-[0_0_30px_-8px_rgba(139,92,246,0.5)] backdrop-blur-xl transition-all hover:border-brand/60 hover:text-ink sm:text-xs"
            >
              <span className="rounded-full bg-[linear-gradient(110deg,var(--brand),var(--violet))] px-2.5 py-1 text-[9.5px] font-extrabold tracking-[0.1em] text-white uppercase shadow-xs">
                New
              </span>
              <span>Next-Gen AI Workflow Insights Released</span>
              <ArrowRight className="h-3.5 w-3.5 text-brand-light transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>

            <h1 className="mt-6 text-[40px] leading-[1] font-extrabold tracking-[-0.055em] text-ink sm:text-6xl lg:text-[76px] xl:text-[84px]">
              Build Smarter.
              <br />
              <span className="gradient-text">Grow Faster.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-7 text-muted sm:mt-6 sm:text-[17px] sm:leading-8">
              Beautiful tools, meaningful analytics and seamless workflows for teams who want to move with clarity —
              not just velocity.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" icon={ArrowRight} onClick={() => openAuth("signup")} className="w-full sm:w-auto">
                Get Started Free
              </Button>
              <Button size="lg" variant="secondary" to="/features" className="w-full sm:w-auto">
                Explore Features
              </Button>
              <button
                type="button"
                onClick={openTour}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface/60 px-4 py-3.5 text-sm font-semibold text-muted backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-brand/45 hover:text-ink sm:w-auto"
              >
                <CirclePlay className="h-4 w-4 text-brand-light transition-transform group-hover:scale-110" aria-hidden="true" />
                <span>Interactive Tour</span>
              </button>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-muted sm:text-xs">
              {["No credit card required", "14-day Pro trial", "Cancel anytime"].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 30, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="pb-10 sm:pb-14"
          >
            <HeroDashboard />
          </motion.div>
        </div>
      </section>

      {/* Trusted logos */}
      <section className="border-y border-line bg-surface/35 py-9">
        <div className="shell">
          <p className="text-center text-[10px] font-semibold tracking-[0.18em] text-muted uppercase">
            Trusted by ambitious teams at <span className="normal-case tracking-normal">(demo brands)</span>
          </p>
          <div className="mt-6 grid grid-cols-3 items-center gap-x-4 gap-y-6 sm:flex sm:justify-between sm:gap-6">
            {TRUSTED_COMPANIES.map((company) => (
              <div
                key={company.name}
                className="flex items-center justify-center gap-2 text-muted/80 transition-colors duration-200 hover:text-ink"
              >
                <company.icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                <span className="font-display text-[13px] font-bold tracking-[-0.02em] sm:text-[15px]">{company.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="shell py-14 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <Reveal className="mb-8 text-center">
            <span className="eyebrow">
              <TrendingUp className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" />
              Momentum you can measure
            </span>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-muted">
              Teams choose SaaSFlow because it feels good to use — and because it keeps producing results long after
              onboarding week.
            </p>
          </Reveal>
          <StatsBand stats={HERO_STATS} />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="shell scroll-mt-28 py-14 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Powerful features"
            eyebrowIcon={Sparkles}
            title={
              <>
                Everything you need to{" "}
                <span className="gradient-text">move with confidence.</span>
              </>
            }
            description="Six thoughtful capabilities that replace a patchwork of tools. Designed to feel obvious from the first click."
          />
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>
        <Reveal className="mt-7 flex justify-center">
          <Button variant="secondary" to="/features" icon={ArrowRight}>
            Explore all features
          </Button>
        </Reveal>
      </section>

      {/* Product showcase */}
      <section id="showcase" className="relative overflow-hidden border-y border-line bg-surface-2/40 py-16 sm:py-24">
        <div className="pointer-events-none absolute top-1/3 left-1/2 h-64 w-[700px] -translate-x-1/2 rounded-full bg-brand/8 blur-[100px]" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <SectionHeading
              eyebrow="Product showcase"
              eyebrowIcon={Compass}
              title={
                <>
                  One calm workspace.
                  <br className="hidden sm:block" /> <span className="gradient-text">Every signal that matters.</span>
                </>
              }
              description="From the first dashboard to the hundredth automation, SaaSFlow keeps the experience focused on what your team needs to decide next."
            />
          </Reveal>

          <div className="mt-14 space-y-16 sm:mt-20 sm:space-y-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <Reveal>
                <span className="eyebrow border-brand/25 bg-brand/8 text-brand-light">
                  <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" /> Advanced analytics
                </span>
                <h3 className="mt-5 text-[28px] leading-[1.12] font-extrabold tracking-[-0.04em] text-ink sm:text-4xl">
                  Clarity, without the spreadsheet archaeology.
                </h3>
                <p className="mt-4 text-[14.5px] leading-7 text-muted">
                  Live product, revenue and customer signals in a workspace your whole team can read at a glance. Ask a
                  better question, get a better answer.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Track activation, retention and revenue in one view",
                    "Build flexible dashboards without waiting on data",
                    "Surface anomalies before they become surprises",
                    "Share a decision-ready report in two clicks",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] leading-6 text-muted">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand/12">
                        <Check className="h-2.5 w-2.5 text-brand-light" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant="secondary" to="/features#analytics" icon={ArrowRight} className="mt-7">
                  Explore analytics
                </Button>
              </Reveal>
              <Reveal delay={0.1} className="relative">
                <div className="absolute inset-6 rounded-3xl bg-brand/20 blur-[60px]" aria-hidden="true" />
                <div className="relative">
                  <AnalyticsPreview />
                  <div className="absolute -top-4 -right-3 hidden rounded-xl border border-white/12 bg-[#121a30] px-3 py-2 text-white shadow-xl sm:block">
                    <p className="flex items-center gap-1.5 text-[9px] text-slate-400">
                      <Zap className="h-3 w-3 text-violet-300" aria-hidden="true" /> Time to insight
                    </p>
                    <p className="mt-0.5 font-display text-sm font-bold">−64% this quarter</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <Reveal delay={0.06} className="relative order-2 lg:order-1">
                <div className="absolute inset-6 rounded-3xl bg-cyan/10 blur-[60px]" aria-hidden="true" />
                <div className="relative">
                  <WorkflowPreview />
                  <div className="absolute -bottom-5 -left-3 hidden rounded-xl border border-white/12 bg-[#121a30] px-3 py-2 text-white shadow-xl sm:block">
                    <p className="flex items-center gap-1.5 text-[9px] text-slate-400">
                      <Clock className="h-3 w-3 text-cyan-300" aria-hidden="true" /> Average saved
                    </p>
                    <p className="mt-0.5 font-display text-sm font-bold">6.4 hrs / week</p>
                  </div>
                </div>
              </Reveal>
              <Reveal className="order-1 lg:order-2">
                <span className="eyebrow border-cyan-500/20 bg-cyan/8 text-cyan-700 dark:text-cyan-300">
                  <Workflow className="h-3.5 w-3.5" aria-hidden="true" /> Workflow automation
                </span>
                <h3 className="mt-5 text-[28px] leading-[1.12] font-extrabold tracking-[-0.04em] text-ink sm:text-4xl">
                  Buy your team back the hours they lose to busywork.
                </h3>
                <p className="mt-4 text-[14.5px] leading-7 text-muted">
                  Build automations with the same ease as a to-do list. Trigger from any event, add human approvals and
                  keep every run visible.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "A visual builder anyone on the team can use",
                    "Approval steps where judgement matters",
                    "Reliable runs with a full activity trail",
                    "Connect the tools you already rely on",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] leading-6 text-muted">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan/12">
                        <Check className="h-2.5 w-2.5 text-cyan-600 dark:text-cyan-300" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant="secondary" to="/features#automation" icon={ArrowRight} className="mt-7">
                  Explore automation
                </Button>
              </Reveal>
            </div>
          </div>

          <Reveal className="mt-16 sm:mt-24">
            <div className="relative overflow-hidden rounded-[24px] border border-line bg-surface p-4 pt-8 sm:p-7 sm:pt-9">
              <div className="pointer-events-none absolute inset-x-16 top-0 h-32 rounded-full bg-brand/20 blur-[55px]" aria-hidden="true" />
              <div className="relative mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow mb-3 border-brand/25 bg-brand/8 text-brand-light">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" /> The command center
                  </p>
                  <h3 className="text-2xl font-extrabold tracking-[-0.035em] text-ink sm:text-3xl">
                    Your whole team, on the same page.
                  </h3>
                </div>
                <p className="max-w-md text-[12.5px] leading-6 text-muted">
                  A live dashboard that answers the question before the meeting starts. Built with role-aware views,
                  saved reports and context-rich comments.
                </p>
              </div>
              <DashboardMockup />
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="shell py-16 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            eyebrowIcon={Zap}
            title={
              <>
                From first click to <span className="gradient-text">first insight.</span>
              </>
            }
            description="A considered onboarding experience, not a configuration project. Most teams see value on day one."
          />
        </Reveal>
        <div className="relative mt-11 grid gap-4 md:grid-cols-3">
          <div className="absolute top-9 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-brand/20 via-brand/40 to-cyan/30 md:block" aria-hidden="true" />
          {HOW_IT_WORKS.map((step, index) => (
            <Reveal key={step.step} delay={index * 0.08}>
              <article className="card-hover relative h-full rounded-2xl border border-line bg-surface p-6 text-center">
                <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/25 bg-brand/10 text-brand-light">
                  <step.icon className="h-6 w-6" aria-hidden="true" />
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full border border-line bg-page font-display text-[10px] font-bold text-ink shadow-sm">
                    {step.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-base font-bold text-ink">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-[13px] leading-6 text-muted">{step.description}</p>
                <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {step.points.map((point) => (
                    <li key={point} className="rounded-md border border-line bg-surface-2 px-2 py-1 text-[10px] text-muted">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button icon={ArrowRight} onClick={() => openAuth("signup")}>
            Start free in minutes
          </Button>
          <span className="text-[11px] text-muted">Most teams are live before their coffee gets cold.</span>
        </Reveal>
      </section>

      <RoiCalculator />

      {/* Testimonials */}
      <section className="border-y border-line bg-surface-2/40 py-16 sm:py-20">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Loved by teams"
                eyebrowIcon={BadgeCheck}
                title={
                  <>
                    Good software. <span className="gradient-text">Better working days.</span>
                  </>
                }
                description="A few words from the people who use SaaSFlow to make their work feel lighter."
                align="left"
                className="max-w-xl"
              />
            </Reveal>
            <Reveal delay={0.08} className="shrink-0">
              <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/12">
                  <span className="font-display text-sm font-extrabold text-warning">4.9</span>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-ink">Average demo rating</p>
                  <p className="text-[10px] text-muted">Based on 480+ reviews</p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="mt-9">
            <TestimonialsCarousel />
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section id="pricing" className="shell scroll-mt-28 py-16 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Simple, transparent pricing"
            eyebrowIcon={Clock}
            title={
              <>
                Start free. <span className="gradient-text">Scale when it matters.</span>
              </>
            }
            description="No surprise line items, no sales gate at every turn. Choose the plan that fits today and change it whenever you need."
          />
          <div className="mt-7 flex justify-center">
            <BillingToggle yearly={yearly} onChange={setYearly} />
          </div>
        </Reveal>
        <div className="mt-9">
          <PricingCards yearly={yearly} />
        </div>
        <Reveal className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-line bg-surface px-5 py-4 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {PLAN_INCLUDES.map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5 text-[11px] text-muted">
                <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" /> {item}
              </span>
            ))}
          </div>
          <Link
            to="/pricing"
            className="group inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand-light transition-colors hover:text-ink"
          >
            Compare every feature
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </Reveal>
        <p className="mt-3 text-center text-[10.5px] text-muted">
          Illustrative template pricing. Toggle monthly or yearly — both are powered by local React state.
        </p>
      </section>

      <TemplateShowcase />
      <FAQSection items={HOME_FAQS} />
      <CTASection />
    </>
  );
}
