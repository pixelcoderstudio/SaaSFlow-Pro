import { useId } from "react";
import { cn } from "@/utils/cn";

type AuroraBackgroundProps = {
  className?: string;
  variant?: "hero" | "page" | "cta";
};

/**
 * Silky multi-ribbon aurora wave backdrop inspired by premium dark SaaS
 * aesthetics. Adapts automatically to both dark and light mode and respects
 * the active brand CSS variables (--brand, --violet, --cyan).
 */
export function AuroraBackground({ className, variant = "hero" }: AuroraBackgroundProps) {
  const uid = useId().replace(/:/g, "");

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden select-none",
        className,
      )}
      aria-hidden="true"
    >
      {/* Fine architectural grid */}
      <div className="bg-grid absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_25%,black_30%,transparent_90%)]" />

      {/* Deep ambient radial glows */}
      <div
        className={cn(
          "absolute left-1/2 -translate-x-1/2 rounded-full blur-[130px]",
          variant === "hero"
            ? "-top-52 h-[540px] w-[1080px] max-w-[130vw] bg-brand/28 dark:bg-brand/32"
            : variant === "cta"
              ? "-top-32 h-[380px] w-[760px] bg-brand/25 dark:bg-brand/30"
              : "-top-36 h-[420px] w-[880px] max-w-[120vw] bg-brand/22 dark:bg-brand/26",
        )}
      />
      <div className="absolute top-12 -left-28 h-80 w-80 rounded-full bg-violet/18 blur-[110px] dark:bg-violet/24" />
      <div className="absolute top-8 -right-24 h-80 w-80 rounded-full bg-cyan/15 blur-[110px] dark:bg-cyan/22" />

      {/* Sweeping Aurora Wave Ribbons SVG */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
        className={cn(
          "absolute inset-x-0 w-full",
          variant === "hero"
            ? "top-0 h-[620px] opacity-80 dark:opacity-95"
            : variant === "cta"
              ? "inset-y-0 h-full opacity-75 dark:opacity-90"
              : "top-0 h-[440px] opacity-70 dark:opacity-85",
        )}
      >
        <defs>
          <linearGradient id={`aurora-a-${uid}`} x1="0%" y1="20%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="var(--violet)" stopOpacity="0.65" />
            <stop offset="45%" stopColor="var(--brand)" stopOpacity="0.45" />
            <stop offset="80%" stopColor="var(--cyan)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.25" />
          </linearGradient>

          <linearGradient id={`aurora-b-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--cyan)" stopOpacity="0.6" />
            <stop offset="50%" stopColor="var(--brand)" stopOpacity="0.38" />
            <stop offset="100%" stopColor="var(--violet)" stopOpacity="0.55" />
          </linearGradient>

          <linearGradient id={`aurora-rim-${uid}`} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="var(--violet)" stopOpacity="0" />
            <stop offset="25%" stopColor="var(--violet)" stopOpacity="0.75" />
            <stop offset="60%" stopColor="var(--cyan)" stopOpacity="0.85" />
            <stop offset="90%" stopColor="#fde047" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
          </linearGradient>

          <filter id={`aurora-blur-${uid}`} x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="34" />
          </filter>
        </defs>

        {/* Soft diffused aurora ribbon 1 */}
        <path
          d="M-120 210 C 180 390, 460 540, 820 420 C 1100 325, 1310 170, 1560 240 L 1560 660 L -120 660 Z"
          fill={`url(#aurora-a-${uid})`}
          filter={`url(#aurora-blur-${uid})`}
          opacity="0.55"
        />

        {/* Soft diffused aurora ribbon 2 */}
        <path
          d="M-100 440 C 260 560, 620 260, 1020 340 C 1240 385, 1390 220, 1560 150 L 1560 680 L -100 680 Z"
          fill={`url(#aurora-b-${uid})`}
          filter={`url(#aurora-blur-${uid})`}
          opacity="0.45"
        />

        {/* Crisp luminous wave crest 1 */}
        <path
          d="M-80 230 C 210 420, 510 535, 865 405 C 1135 305, 1320 175, 1540 215"
          stroke={`url(#aurora-rim-${uid})`}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Crisp luminous wave crest 2 */}
        <path
          d="M-60 475 C 310 565, 650 300, 1040 355 C 1255 385, 1385 245, 1540 165"
          stroke={`url(#aurora-rim-${uid})`}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>

      {/* Bottom fade into page background */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-page to-transparent" />
    </div>
  );
}
