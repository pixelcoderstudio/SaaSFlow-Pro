import { Check, Lock, MessageSquare, ShieldCheck, Sparkles, TrendingUp, Zap } from "lucide-react";
import { IMAGES } from "@/data/images";

export function FeatureMicroVisual({ featureId }: { featureId: string }) {
  switch (featureId) {
    case "smart-analytics":
      return (
        <div
          className="relative mb-4 overflow-hidden rounded-xl border border-line bg-surface-2/75 p-3"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-medium text-muted">Live ARR velocity</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 font-bold text-success">
              <TrendingUp className="h-2.5 w-2.5" /> +245%
            </span>
          </div>
          <div className="mt-2.5 flex h-11 items-end gap-1.5">
            {[28, 42, 36, 58, 49, 72, 66, 86, 78, 100].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-xs bg-gradient-to-t from-brand/35 via-brand/80 to-cyan transition-all duration-300 group-hover:brightness-125"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      );

    case "team-collaboration":
      return (
        <div
          className="relative mb-4 overflow-hidden rounded-xl border border-line bg-surface-2/75 p-3"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between">
            <div className="flex -space-x-2">
              {[IMAGES.avatarMaya, IMAGES.avatarDaniel, IMAGES.avatarElena, IMAGES.avatarMarcus].map((src) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-6 w-6 rounded-full border-2 border-surface object-cover"
                />
              ))}
              <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-surface bg-brand/20 text-[8.5px] font-bold text-brand-light">
                +6
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-cyan/30 bg-cyan/10 px-2 py-0.5 text-[9.5px] font-semibold text-cyan">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" /> 4 viewing live
            </span>
          </div>
          <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[10px]">
            <MessageSquare className="h-3 w-3 shrink-0 text-brand-light" />
            <span className="truncate text-muted">
              <strong className="text-ink">Maya:</strong> Net retention just crossed 118% ✦
            </span>
          </div>
        </div>
      );

    case "workflow-automation":
      return (
        <div
          className="relative mb-4 overflow-hidden rounded-xl border border-line bg-surface-2/75 p-3"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between text-[9.5px] text-muted">
            <span className="inline-flex items-center gap-1 font-semibold text-ink">
              <Zap className="h-3 w-3 text-brand-light" /> Auto-routing flow
            </span>
            <span className="text-success font-semibold">6.4h saved/wk</span>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-1.5">
            {["Trial signup", "Score > 80", "Slack #sales"].map((node, idx) => (
              <div key={node} className="flex flex-1 items-center gap-1.5">
                <span className="w-full truncate rounded-lg border border-line bg-surface px-2 py-1.5 text-center text-[9.5px] font-semibold text-ink shadow-2xs">
                  {node}
                </span>
                {idx < 2 && <span className="h-0.5 w-2.5 shrink-0 bg-brand/60" />}
              </div>
            ))}
          </div>
        </div>
      );

    case "advanced-security":
      return (
        <div
          className="relative mb-4 overflow-hidden rounded-xl border border-line bg-surface-2/75 p-3"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-ink">
              <ShieldCheck className="h-3.5 w-3.5 text-success" /> Zero-Trust Posture
            </span>
            <span className="rounded-md bg-success/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-success">
              99.99% SLA
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {["SOC 2 Type II", "SAML 2.0 SSO", "256-bit AES"].map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2 py-1 text-[9px] font-semibold text-muted"
              >
                <Lock className="h-2.5 w-2.5 text-brand-light" /> {chip}
              </span>
            ))}
          </div>
        </div>
      );

    case "real-time-reporting":
      return (
        <div
          className="relative mb-4 overflow-hidden rounded-xl border border-line bg-surface-2/75 p-3"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between text-[9.5px]">
            <span className="font-semibold text-ink">Monday Executive Digest</span>
            <span className="inline-flex items-center gap-1 text-brand-light font-semibold">
              <Check className="h-3 w-3 text-success" /> Auto-sent
            </span>
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div>
              <div className="flex justify-between text-[8.5px] text-muted">
                <span>Q3 ARR Target</span>
                <span className="font-semibold text-ink">88%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line">
                <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-brand to-cyan" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[8.5px] text-muted">
                <span>Net Dollar Retention</span>
                <span className="font-semibold text-ink">118%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line">
                <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-violet to-brand-light" />
              </div>
            </div>
          </div>
        </div>
      );

    case "custom-integrations":
    default:
      return (
        <div
          className="relative mb-4 overflow-hidden rounded-xl border border-line bg-surface-2/75 p-3"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between text-[9.5px]">
            <span className="font-semibold text-ink">150+ native connectors</span>
            <span className="inline-flex items-center gap-1 text-brand-light font-semibold">
              <Sparkles className="h-2.5 w-2.5" /> 2-way sync
            </span>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-1.5">
            {[
              { code: "Sl", name: "Slack" },
              { code: "St", name: "Stripe" },
              { code: "Gh", name: "GitHub" },
              { code: "Ln", name: "Linear" },
              { code: "No", name: "Notion" },
            ].map((tool) => (
              <span
                key={tool.name}
                className="flex h-7 flex-1 items-center justify-center rounded-lg border border-line bg-surface font-display text-[10px] font-extrabold text-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:border-brand/35"
              >
                {tool.code}
              </span>
            ))}
          </div>
        </div>
      );
  }
}
