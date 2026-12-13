import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUI } from "@/context/UIContext";
import {
  AnalyticsPreview,
  CollaborationPreview,
  SecurityPreview,
  WorkflowPreview,
} from "@/components/Mockups";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils/cn";

const TOUR_STEPS = [
  {
    id: "analytics",
    step: "01",
    badge: "Smart Analytics",
    title: "Every product & revenue signal in one calm view",
    description:
      "Connect product usage, cohort retention, and net revenue without writing SQL. Spot anomalies early and share board-ready snapshots in two clicks.",
    icon: BarChart3,
    highlights: ["Live cohort & retention tracking", "Automatic anomaly alerts", "One-click executive digests"],
    preview: <AnalyticsPreview />,
    deepLink: "/features#analytics",
  },
  {
    id: "automation",
    step: "02",
    badge: "Workflow Automation",
    title: "Automate repetitive handoffs in minutes",
    description:
      "Build visual event-driven flows with conditional branching and human-in-the-loop approvals. Save an average of 6.4 hours per teammate every week.",
    icon: Workflow,
    highlights: ["Drag-and-drop flow builder", "Slack, Linear & HubSpot triggers", "Full execution audit logs"],
    preview: <WorkflowPreview />,
    deepLink: "/features#automation",
  },
  {
    id: "collaboration",
    step: "03",
    badge: "Team Collaboration",
    title: "Discuss metrics right next to the live data",
    description:
      "Replace scattered screenshots in chat threads with shared live views, inline annotations, and role-aware workspace permissions.",
    icon: Users,
    highlights: ["Contextual metric comments", "Role-based view permissions", "Live presence indicators"],
    preview: <CollaborationPreview />,
    deepLink: "/features#collaboration",
  },
  {
    id: "security",
    step: "04",
    badge: "Enterprise Security",
    title: "Built for strict security reviews from day one",
    description:
      "Enforce SAML SSO, SCIM provisioning, custom data residency, and 365-day audit retention with zero configuration drama.",
    icon: ShieldCheck,
    highlights: ["Okta & Azure AD SAML SSO", "EU & US data residency", "SOC 2 Type II aligned controls"],
    preview: <SecurityPreview />,
    deepLink: "/features#security",
  },
] as const;

export function ProductTourModal() {
  const { tourOpen, closeTour, openAuth } = useUI();
  const [stepIndex, setStepIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!tourOpen) return;
    setStepIndex(0);
    setAutoPlay(!reducedMotion);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeTour();
      if (event.key === "ArrowRight") {
        setAutoPlay(false);
        setStepIndex((curr) => (curr + 1) % TOUR_STEPS.length);
      }
      if (event.key === "ArrowLeft") {
        setAutoPlay(false);
        setStepIndex((curr) => (curr - 1 + TOUR_STEPS.length) % TOUR_STEPS.length);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [tourOpen, closeTour, reducedMotion]);

  useEffect(() => {
    if (!tourOpen || !autoPlay) return;
    const timer = window.setInterval(() => {
      setStepIndex((curr) => (curr + 1) % TOUR_STEPS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [tourOpen, autoPlay]);

  const current = TOUR_STEPS[stepIndex];

  return (
    <AnimatePresence>
      {tourOpen && (
        <motion.div
          className="fixed inset-0 z-[84] flex items-center justify-center overflow-y-auto p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button
            type="button"
            aria-label="Close interactive product tour"
            tabIndex={-1}
            onClick={closeTour}
            className="fixed inset-0 cursor-default bg-[#05070f]/80 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-tour-title"
            initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 my-auto w-full max-w-4xl overflow-hidden rounded-[24px] border border-line-strong bg-surface shadow-[0_50px_130px_-35px_rgba(0,0,0,0.9)]"
          >
            <div
              className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[520px] -translate-x-1/2 rounded-full bg-brand/20 blur-[90px]"
              aria-hidden="true"
            />

            {/* Header */}
            <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-brand-light uppercase">
                  <Sparkles className="h-3 w-3" aria-hidden="true" /> Interactive Product Tour
                </span>
                <span className="hidden text-xs text-muted sm:inline">
                  Step {stepIndex + 1} of {TOUR_STEPS.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoPlay((curr) => !curr)}
                  aria-pressed={autoPlay}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-[11px] font-semibold text-muted transition-colors hover:text-ink"
                >
                  {autoPlay ? (
                    <>
                      <Pause className="h-3 w-3 text-brand-light" aria-hidden="true" /> Auto-playing
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" aria-hidden="true" /> Auto-play
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={closeTour}
                  aria-label="Close tour"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-2 text-muted transition-colors hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Step Tabs */}
            <div className="grid grid-cols-2 gap-1.5 border-b border-line bg-surface-2/40 p-2 sm:grid-cols-4 sm:px-7">
              {TOUR_STEPS.map((item, idx) => {
                const active = idx === stepIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setStepIndex(idx);
                    }}
                    className={cn(
                      "relative flex items-center gap-2 rounded-xl px-3 py-2 text-left transition-all",
                      active
                        ? "bg-surface text-ink shadow-xs border border-brand/35"
                        : "text-muted hover:bg-surface/50 hover:text-ink",
                    )}
                  >
                    <item.icon
                      className={cn("h-3.5 w-3.5 shrink-0", active ? "text-brand-light" : "text-muted")}
                      aria-hidden="true"
                    />
                    <span className="truncate text-[11px] font-semibold">{item.badge}</span>
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="relative p-5 sm:p-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="grid items-center gap-7 lg:grid-cols-[0.95fr_1.05fr]"
                >
                  <div>
                    <span className="font-display text-xs font-extrabold tracking-[0.16em] text-brand-light uppercase">
                      Chapter {current.step} · {current.badge}
                    </span>
                    <h2
                      id="product-tour-title"
                      className="mt-2 font-display text-2xl font-extrabold tracking-[-0.035em] text-ink sm:text-3xl"
                    >
                      {current.title}
                    </h2>
                    <p className="mt-3 text-[13.5px] leading-6 text-muted">{current.description}</p>

                    <ul className="mt-5 space-y-2.5">
                      {current.highlights.map((point) => (
                        <li key={point} className="flex items-center gap-2.5 text-xs font-medium text-ink/90">
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                            <Check className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                      <Button
                        size="sm"
                        icon={ArrowRight}
                        onClick={() => {
                          closeTour();
                          openAuth("signup");
                        }}
                      >
                        Start Free Trial
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          closeTour();
                          navigate(current.deepLink);
                        }}
                      >
                        See full deep-dive
                      </Button>
                    </div>
                  </div>

                  <div className="relative">
                    <div
                      className="pointer-events-none absolute inset-4 rounded-3xl bg-brand/15 blur-2xl"
                      aria-hidden="true"
                    />
                    <div className="relative">{current.preview}</div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Controls */}
            <div className="flex items-center justify-between gap-4 border-t border-line bg-surface-2/40 px-5 py-3.5 sm:px-7">
              <div className="flex items-center gap-1.5">
                {TOUR_STEPS.map((step, idx) => (
                  <button
                    key={step.id}
                    type="button"
                    aria-label={`Go to step ${idx + 1}`}
                    onClick={() => {
                      setAutoPlay(false);
                      setStepIndex(idx);
                    }}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      idx === stepIndex ? "w-7 bg-brand" : "w-2 bg-line-strong hover:bg-muted",
                    )}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAutoPlay(false);
                    setStepIndex((curr) => (curr - 1 + TOUR_STEPS.length) % TOUR_STEPS.length);
                  }}
                  aria-label="Previous step"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-brand/40 hover:text-ink"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Prev
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAutoPlay(false);
                    setStepIndex((curr) => (curr + 1) % TOUR_STEPS.length);
                  }}
                  aria-label="Next step"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand/40"
                >
                  Next <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
