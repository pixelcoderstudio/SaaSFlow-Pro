import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/utils/cn";

type BillingToggleProps = {
  yearly: boolean;
  onChange: (yearly: boolean) => void;
  className?: string;
  compact?: boolean;
};

export function BillingToggle({ yearly, onChange, className, compact = false }: BillingToggleProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "inline-flex flex-wrap items-center justify-center gap-2 rounded-xl border border-line bg-surface p-1.5",
        compact ? "text-xs" : "text-[13px]",
        className,
      )}
      role="group"
      aria-label="Billing period"
    >
      {(["Monthly", "Yearly"] as const).map((label) => {
        const isYearly = label === "Yearly";
        const active = yearly === isYearly;
        return (
          <button
            key={label}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(isYearly)}
            className={cn(
              "relative inline-flex items-center gap-2 rounded-lg font-semibold transition-colors duration-200",
              compact ? "px-3 py-1.5" : "px-4 py-2",
              active ? "text-white" : "text-muted hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId={reducedMotion ? undefined : "billing-pill"}
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
                className="absolute inset-0 rounded-lg bg-[linear-gradient(110deg,#7c3aed,#8b5cf6)] shadow-[0_6px_18px_-8px_rgba(139,92,246,0.9)]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{label}</span>
            {isYearly && (
              <span
                className={cn(
                  "relative z-10 rounded-full px-1.5 py-0.5 text-[9px] font-bold tracking-wide uppercase",
                  active ? "bg-white/20 text-white" : "bg-success/15 text-success",
                )}
              >
                −20%
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
