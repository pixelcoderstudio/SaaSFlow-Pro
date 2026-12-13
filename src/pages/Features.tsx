import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  CirclePlay,
  Clock,
  Code2,
  Copy,
  Fingerprint,
  Gauge,
  Layers,
  Plug,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useUI } from "@/context/UIContext";
import { usePageMeta } from "@/hooks/usePageMeta";
import { FEATURE_DETAILS, FEATURES, REPORTING_FEATURES, type Feature } from "@/data/features";
import { INTEGRATIONS } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { FeatureMicroVisual } from "@/components/FeatureMicroVisual";
import { FEATURE_PREVIEWS, SecurityPreview } from "@/components/Mockups";
import { DashboardMockup } from "@/components/Mockups";
import { cn } from "@/utils/cn";

const FEATURE_DETAIL_INDEX: Record<string, number> = {
  "smart-analytics": 0,
  "real-time-reporting": 0,
  "workflow-automation": 1,
  "custom-integrations": 1,
  "team-collaboration": 2,
  "advanced-security": 3,
};

const accentStyles: Record<Feature["accent"], string> = {
  violet: "bg-brand/12 text-brand-light border-brand/20",
  cyan: "bg-cyan/10 text-cyan-700 border-cyan-500/20 dark:text-cyan-300",
  emerald: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-300",
  amber: "bg-amber-500/10 text-amber-700 border-amber-500/20 dark:text-amber-300",
};

const WEBHOOK_EVENTS = [
  {
    id: "anomaly",
    event: "metric.anomaly_detected",
    endpoint: "POST https://api.yourapp.com/webhooks/saasflow",
    latency: "34ms",
    payload: `{
  "event": "metric.anomaly_detected",
  "workspace": "ws_northstar_labs",
  "metric": "weekly_active_teams",
  "delta_pct": 18.2,
  "confidence": 0.98,
  "triggered_at": "2026-02-24T09:14:22Z"
}`,
  },
  {
    id: "workflow",
    event: "workflow.completed",
    endpoint: "POST https://api.yourapp.com/webhooks/automation",
    latency: "29ms",
    payload: `{
  "event": "workflow.completed",
  "flow_id": "flw_enterprise_trial_routing",
  "steps_executed": 4,
  "status": "succeeded",
  "saved_minutes": 18,
  "completed_at": "2026-02-24T09:15:04Z"
}`,
  },
  {
    id: "report",
    event: "report.delivered",
    endpoint: "POST https://api.yourapp.com/webhooks/digests",
    latency: "41ms",
    payload: `{
  "event": "report.delivered",
  "report": "Weekly Executive Digest",
  "recipients": 12,
  "net_revenue_usd": 128420,
  "delivered_at": "2026-02-24T09:00:00Z"
}`,
  },
] as const;

const INTEGRATION_GROUPS = [
  { id: "All", label: "All (12)", matches: [] as string[] },
  { id: "Collaboration", label: "Collaboration", matches: ["Communication", "Knowledge", "Video", "Support"] },
  { id: "Engineering", label: "Engineering & Design", matches: ["Engineering", "Design", "Planning"] },
  { id: "Revenue", label: "Revenue & Data", matches: ["Billing", "CRM", "Automation", "Storage", "Data"] },
] as const;

function ReportPreview() {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 shadow-[0_30px_70px_-40px_rgba(2,6,23,0.5)] sm:p-5">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div>
          <p className="text-[9px] font-semibold tracking-[0.14em] text-brand-light uppercase">Scheduled report</p>
          <p className="mt-1 font-display text-sm font-bold text-ink">Weekly executive digest</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-success/25 bg-success/10 px-2 py-1 text-[9px] font-semibold text-success">
          <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" /> Scheduled
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { label: "Net revenue", value: "$128.4k", change: "+18.2%" },
          { label: "Activation", value: "64.8%", change: "+6.4%" },
          { label: "Churn", value: "0.82%", change: "−0.3%" },
        ].map((metric) => (
          <div key={metric.label} className="rounded-lg border border-line bg-surface-2 p-2.5">
            <p className="text-[8.5px] text-muted">{metric.label}</p>
            <p className="mt-1 text-[13px] font-bold text-ink">{metric.value}</p>
            <p className="mt-0.5 text-[8.5px] font-medium text-success">{metric.change}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-3">
        {[
          { label: "North America", width: "82%", value: "$52.4k" },
          { label: "Europe", width: "64%", value: "$41.0k" },
          { label: "Asia Pacific", width: "46%", value: "$27.2k" },
          { label: "Rest of world", width: "22%", value: "$7.8k" },
        ].map((row) => (
          <div key={row.label}>
            <div className="flex items-center justify-between text-[9.5px]">
              <span className="text-muted">{row.label}</span>
              <span className="font-semibold text-ink">{row.value}</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#8b5cf6,#22d3ee)]"
                style={{ width: row.width }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[9px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3 w-3" aria-hidden="true" /> Delivered every Monday at 9:00
        </span>
        <span className="inline-flex items-center gap-1 text-brand-light">
          <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Auto-generated
        </span>
      </div>
    </div>
  );
}

export function Features() {
  usePageMeta(
    "Features",
    "Explore SaaSFlow features: smart analytics, automation, collaboration, reporting, security and 150+ integrations — all polished and frontend-ready in this premium template.",
  );
  const { openAuth, openTour, showToast } = useUI();
  const { hash } = useLocation();
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [integrationGroup, setIntegrationGroup] = useState<(typeof INTEGRATION_GROUPS)[number]["id"]>("All");
  const [webhookIdx, setWebhookIdx] = useState(0);
  const [webhookCopied, setWebhookCopied] = useState(false);
  const [webhookStatus, setWebhookStatus] = useState<string | null>(null);

  const currentWebhook = WEBHOOK_EVENTS[webhookIdx];
  const filteredIntegrations = INTEGRATIONS.filter((item) => {
    if (integrationGroup === "All") return true;
    const group = INTEGRATION_GROUPS.find((g) => g.id === integrationGroup);
    return group ? (group.matches as readonly string[]).includes(item.category) : true;
  });

  useEffect(() => {
    const key = hash.replace("#", "");
    const index = FEATURE_DETAILS.findIndex((detail) => detail.id === key);
    if (index >= 0) setActive(index);
  }, [hash]);

  const activeDetail = FEATURE_DETAILS[active];

  return (
    <>
      <PageHero
        eyebrow="One workspace. Every capability."
        title={
          <>
            Powerful features.
            <br />
            <span className="gradient-text">Thoughtfully connected.</span>
          </>
        }
        description="Everything your team needs to understand the product, automate the routine and keep the important work moving — designed to feel effortless."
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" icon={ArrowRight} onClick={() => openAuth("signup")}>
            Start free trial
          </Button>
          <Button size="lg" variant="secondary" to="/pricing">
            View pricing
          </Button>
          <button
            type="button"
            onClick={openTour}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface/60 px-4 py-3.5 text-sm font-semibold text-muted backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-brand/45 hover:text-ink"
          >
            <CirclePlay className="h-4 w-4 text-brand-light" aria-hidden="true" />
            Interactive Tour
          </button>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-muted">
          {["Built for teams of 2–2,000", "No credit card", "Setup in minutes"].map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" /> {item}
            </span>
          ))}
        </div>
      </PageHero>

      <section id="showcase" className="shell scroll-mt-28 pb-14 sm:pb-20">
        <Reveal>
          <div className="relative">
            <div className="pointer-events-none absolute inset-x-10 top-8 bottom-8 rounded-full bg-brand/20 blur-[80px]" aria-hidden="true" />
            <div className="relative rounded-[24px] border border-line bg-surface p-2 sm:p-3">
              <DashboardMockup />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 text-[10.5px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              Interactive product preview · try the chart range selector
            </span>
            <span>Illustrative demo data</span>
          </div>
        </Reveal>
      </section>

      <section id="overview" className="shell scroll-mt-28 pb-16 sm:pb-20">
        <Reveal>
          <SectionHeading
            eyebrow="Feature overview"
            eyebrowIcon={Layers}
            title={
              <>
                Six capabilities. <span className="gradient-text">Zero clutter.</span>
              </>
            }
            description="Purpose-built tools that share the same design language, permissions and data model. Less context switching, more forward motion."
          />
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.id} delay={Math.min(index * 0.05, 0.25)}>
              <article id={feature.id} className="card-hover group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6">
                <div
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-light/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <FeatureMicroVisual featureId={feature.id} />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border", accentStyles[feature.accent])}>
                      <feature.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-[17px] font-bold text-ink">{feature.title}</h3>
                  </div>
                  <span className="font-display text-[10px] font-bold tracking-[0.12em] text-muted/60">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-6 text-muted">{feature.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {feature.bullets.map((bullet) => (
                    <span key={bullet} className="rounded-md border border-line bg-surface-2 px-2 py-1 text-[10px] text-muted">
                      {bullet}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActive(FEATURE_DETAIL_INDEX[feature.id] ?? 0);
                    document.getElementById("deep-dive")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
                  }}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-left text-[11.5px] font-semibold text-brand-light transition-colors hover:text-ink"
                >
                  Explore this feature <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive deep dive */}
      <section id="deep-dive" className="relative scroll-mt-28 overflow-hidden border-y border-line bg-surface-2/40 py-16 sm:py-24">
        <div className="pointer-events-none absolute top-0 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-brand/12 blur-[100px]" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <SectionHeading
              eyebrow="Go deeper"
              eyebrowIcon={Sparkles}
              title={
                <>
                  A closer look at the <span className="gradient-text">workflows that matter.</span>
                </>
              }
              description="Choose a capability to see how it feels in the product. Each view is a real, responsive UI composition — not a static screenshot."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
            <Reveal>
              <div className="overflow-hidden rounded-2xl border border-line bg-surface p-2">
                <div
                  className="flex gap-1 overflow-x-auto lg:flex-col"
                  role="tablist"
                  aria-label="Feature details"
                  aria-orientation="vertical"
                >
                  {FEATURE_DETAILS.map((detail, index) => (
                    <button
                      key={detail.id}
                      id={detail.id === "security" ? "feature-security-tab" : detail.id}
                      role="tab"
                      type="button"
                      aria-selected={active === index}
                      aria-controls="feature-detail-panel"
                      tabIndex={active === index ? 0 : -1}
                      onClick={() => setActive(index)}
                      className={cn(
                        "group flex min-w-[180px] items-start gap-3 rounded-xl px-3 py-3.5 text-left transition-all lg:min-w-0",
                        active === index
                          ? "bg-brand/10 shadow-[inset_0_0_0_1px_rgba(139,92,246,0.25)]"
                          : "hover:bg-surface-2",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                          active === index
                            ? "border-brand/30 bg-brand/15 text-brand-light"
                            : "border-line bg-surface-2 text-muted group-hover:text-ink",
                        )}
                      >
                        <detail.icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className={cn("block font-display text-[13.5px] font-bold", active === index ? "text-ink" : "text-ink/80")}>
                          {detail.eyebrow}
                        </span>
                        <span className="mt-0.5 hidden text-[10.5px] leading-4 text-muted sm:block">
                          {detail.points[0].title}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
                <div className="mt-2 flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-3 py-2.5">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" aria-hidden="true" />
                  <p className="text-[10px] leading-4 text-muted">All features included in Professional</p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { label: "Teams onboarded", value: "10K+", icon: Gauge },
                  { label: "Platform uptime", value: "99.9%", icon: ShieldCheck },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-line bg-surface p-3.5">
                    <stat.icon className="h-4 w-4 text-brand-light" aria-hidden="true" />
                    <p className="mt-2 font-display text-lg font-extrabold text-ink">{stat.value}</p>
                    <p className="text-[9.5px] text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div
                id="feature-detail-panel"
                role="tabpanel"
                aria-labelledby={activeDetail.id === "security" ? "feature-security-tab" : activeDetail.id}
                className="rounded-2xl border border-line bg-surface p-5 sm:p-6"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeDetail.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="max-w-md">
                        <p className="text-[9.5px] font-bold tracking-[0.16em] text-brand-light uppercase">
                          {activeDetail.eyebrow}
                        </p>
                        <h3 className="mt-2 font-display text-xl font-extrabold tracking-[-0.03em] text-ink sm:text-2xl">
                          {activeDetail.title}
                        </h3>
                      </div>
                      <div className="rounded-lg border border-success/20 bg-success/8 px-3 py-2">
                        <p className="text-[8.5px] text-muted">{activeDetail.metric.label}</p>
                        <p className="mt-0.5 flex items-baseline gap-1.5 font-display text-base font-bold text-ink">
                          {activeDetail.metric.value}
                          <span className="text-[9px] font-semibold text-success">{activeDetail.metric.change}</span>
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 max-w-xl text-[13px] leading-6 text-muted">{activeDetail.description}</p>

                    <div className="mt-5">{FEATURE_PREVIEWS[activeDetail.preview]}</div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {activeDetail.points.map((point) => (
                        <div key={point.title} className="rounded-xl border border-line bg-surface-2 p-3">
                          <point.icon className="h-4 w-4 text-brand-light" aria-hidden="true" />
                          <p className="mt-2 text-[11.5px] font-semibold text-ink">{point.title}</p>
                          <p className="mt-1 text-[10px] leading-4 text-muted">{point.description}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Reporting */}
      <section className="shell py-16 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="eyebrow border-brand/25 bg-brand/8 text-brand-light">
              <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" /> Reporting tools
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-4xl">
              Reports that arrive before anyone asks.
            </h2>
            <p className="mt-4 text-[14.5px] leading-7 text-muted">
              Build a narrative from live data, schedule it once and let every stakeholder wake up to the same version of
              the truth. Export, share or present — without touching a spreadsheet.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {REPORTING_FEATURES.map((feature) => (
                <div key={feature.label} className="flex items-center gap-2.5 text-[12.5px] text-muted">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-brand-light">
                    <feature.icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {feature.label}
                </div>
              ))}
            </div>
            <Button variant="secondary" to="/pricing" icon={ArrowRight} className="mt-7">
              See what&apos;s included
            </Button>
          </Reveal>
          <Reveal delay={0.08} className="relative">
            <div className="absolute inset-8 rounded-3xl bg-brand/12 blur-[60px]" aria-hidden="true" />
            <div className="relative">
              <ReportPreview />
              <div className="absolute -right-3 -bottom-5 hidden items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 shadow-xl sm:flex">
                <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                <div>
                  <p className="text-[9.5px] font-semibold text-ink">Delivered to 12 leaders</p>
                  <p className="text-[8.5px] text-muted">7 minutes ago</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Security */}
      <section id="security" className="relative scroll-mt-28 overflow-hidden border-y border-line bg-surface-2/40 py-16 sm:py-24">
        <div className="shell relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow border-emerald-500/25 bg-emerald-500/8 text-emerald-700 dark:text-emerald-300">
              <Fingerprint className="h-3.5 w-3.5" aria-hidden="true" /> Security & trust
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-4xl">
              Enterprise controls. <span className="gradient-text">Zero drama.</span>
            </h2>
            <p className="mt-4 max-w-lg text-[14.5px] leading-7 text-muted">
              Security reviews should not stall a great partnership. SaaSFlow is designed with least-privilege access,
              encrypted data and a complete audit trail from the very first workspace.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "SSO and SCIM provisioning",
                "Granular role permissions",
                "SOC 2 aligned controls",
                "Encrypted data in transit and at rest",
                "Custom retention policies",
                "Full audit and export logs",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[12.5px] leading-5 text-muted">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {["SOC 2", "GDPR", "SSO", "SCIM"].map((badge) => (
                <span key={badge} className="rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[10px] font-semibold text-muted">
                  {badge}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08} className="relative">
            <div className="absolute inset-8 rounded-3xl bg-cyan/8 blur-[50px]" aria-hidden="true" />
            <div className="relative">
              <SecurityPreview />
              <p className="mt-2.5 text-center text-[9px] text-muted">Interactive preview · toggle the controls</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Integrations */}
      <section id="integrations" className="shell scroll-mt-28 py-16 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Integrations"
            eyebrowIcon={Plug}
            title={
              <>
                Connected to the tools <span className="gradient-text">you already love.</span>
              </>
            }
            description="Sync data from your product, revenue and customer stack. If we do not have a connector, our open API and webhooks have you covered."
          />

          {/* Interactive Category Filter Tabs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Filter integrations">
            {INTEGRATION_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setIntegrationGroup(group.id)}
                aria-pressed={integrationGroup === group.id}
                className={cn(
                  "rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all",
                  integrationGroup === group.id
                    ? "border-brand/45 bg-brand/12 text-ink shadow-[inset_0_0_0_1px_rgba(139,92,246,0.2)]"
                    : "border-line bg-surface text-muted hover:border-brand/30 hover:text-ink",
                )}
              >
                {group.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {filteredIntegrations.map((integration, index) => (
            <Reveal key={integration.name} delay={Math.min(index * 0.03, 0.2)}>
              <div className="group flex h-full items-center gap-3 rounded-xl border border-line bg-surface p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 font-display text-xs font-extrabold text-ink transition-colors group-hover:border-brand/30 group-hover:bg-brand/10 group-hover:text-brand-light">
                  {integration.letter}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-semibold text-ink">{integration.name}</p>
                  <p className="truncate text-[9.5px] text-muted">{integration.category}</p>
                </div>
                <Plug className="ml-auto h-3.5 w-3.5 shrink-0 text-muted/40 transition-colors group-hover:text-brand-light" aria-hidden="true" />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Interactive Webhook & API Playground */}
        <Reveal className="mt-8">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="flex flex-col justify-between p-5 sm:p-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-brand/10 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-brand-light uppercase">
                    <Terminal className="h-3 w-3" aria-hidden="true" /> Developer API & Webhooks
                  </span>
                  <h3 className="mt-3 font-display text-xl font-extrabold text-ink">
                    Real-time webhook events for your own stack
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-muted">
                    Select a sample event below to inspect the signed JSON payload and simulate an instant webhook
                    delivery in your browser.
                  </p>

                  <div className="mt-4 space-y-1.5" role="tablist" aria-label="Sample webhook events">
                    {WEBHOOK_EVENTS.map((item, idx) => {
                      const isSelected = idx === webhookIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => {
                            setWebhookIdx(idx);
                            setWebhookStatus(null);
                          }}
                          className={cn(
                            "flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left font-mono text-xs transition-all",
                            isSelected
                              ? "border-brand/45 bg-brand/10 text-ink font-semibold"
                              : "border-line bg-surface-2/60 text-muted hover:text-ink",
                          )}
                        >
                          <span>{item.event}</span>
                          <span className="text-[10px] text-brand-light">{item.latency}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 pt-4 border-t border-line">
                  <Button
                    size="sm"
                    icon={Send}
                    onClick={() => {
                      setWebhookStatus(`200 OK · Delivered (${currentWebhook.latency})`);
                      showToast(`Simulated ${currentWebhook.event} webhook (demo only).`, "success");
                    }}
                  >
                    Simulate Webhook
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => showToast("API documentation is illustrative in this frontend-only template.", "info")}
                  >
                    API Reference
                  </Button>
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-line bg-[#090e1f] p-5 text-slate-200 lg:border-t-0 lg:border-l">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Code2 className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                    <span className="font-mono text-[10.5px] text-slate-300">{currentWebhook.endpoint}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {webhookStatus && (
                      <span className="rounded-md bg-emerald-400/15 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-emerald-300">
                        {webhookStatus}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard?.writeText(currentWebhook.payload);
                        } catch {
                          /* ignore */
                        }
                        setWebhookCopied(true);
                        showToast("Webhook JSON copied to clipboard.", "success");
                        window.setTimeout(() => setWebhookCopied(false), 1800);
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-1 text-[10px] font-semibold text-slate-200 transition-colors hover:bg-white/10"
                    >
                      {webhookCopied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-300" aria-hidden="true" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3 text-violet-300" aria-hidden="true" /> Copy JSON
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <pre className="my-4 overflow-x-auto font-mono text-[11px] leading-relaxed text-cyan-200/95">
                  {currentWebhook.payload}
                </pre>

                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[10px] text-slate-400">
                  <span>Signed with HMAC-SHA256</span>
                  <span>Automatic retry with exponential backoff</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="mt-4 text-center text-[10px] text-muted">
          Integration names and webhook payloads are demos. Edit connectors in{" "}
          <code className="rounded bg-surface-2 px-1 py-0.5 text-[9.5px]">src/data/site.ts</code>.
        </p>
      </section>

      <CTASection
        title="Less tool switching. More meaningful work."
        description="Explore every capability with a free Professional trial. No credit card, no commitment and no setup call required."
        secondaryLabel="Compare plans"
        secondaryTo="/pricing"
      />
    </>
  );
}
