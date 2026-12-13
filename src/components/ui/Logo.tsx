import { useId } from "react";
import { cn } from "@/utils/cn";

type LogoProps = {
  className?: string;
  showPro?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { mark: "h-8 w-8 rounded-[10px]", text: "text-[17px]", pro: "text-[7px] px-1 py-0.5" },
  md: { mark: "h-9 w-9 rounded-xl", text: "text-lg", pro: "text-[8px] px-1.5 py-0.5" },
  lg: { mark: "h-11 w-11 rounded-xl", text: "text-[22px]", pro: "text-[9px] px-1.5 py-0.5" },
};

export function Logo({ className, showPro = true, size = "md" }: LogoProps) {
  const id = useId().replace(/:/g, "");
  const styles = sizes[size];

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center overflow-hidden shadow-[0_8px_22px_-8px_rgba(139,92,246,0.9)]",
          styles.mark,
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-full w-full" role="presentation">
          <defs>
            <linearGradient id={`logo-${id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--brand)" />
              <stop offset="52%" stopColor="var(--violet)" />
              <stop offset="100%" stopColor="var(--cyan)" />
            </linearGradient>
          </defs>
          <rect width="36" height="36" fill={`url(#logo-${id})`} />
          <path
            d="M10.5 12.4h8.7a4.1 4.1 0 0 1 0 8.2h-3.3"
            stroke="white"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M10.5 24.2h6.4" stroke="white" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
          <circle cx="25.6" cy="25.4" r="1.8" fill="white" opacity="0.9" />
        </svg>
      </span>
      <span className={cn("font-display font-extrabold tracking-[-0.04em] text-ink", styles.text)}>
        SaaSFlow
        {showPro && (
          <span
            className={cn(
              "ml-1.5 inline-flex translate-y-[-2px] items-center rounded-full border border-brand/25 bg-brand/10 align-middle font-sans font-semibold tracking-[0.12em] text-brand-light",
              styles.pro,
            )}
          >
            PRO
          </span>
        )}
      </span>
    </span>
  );
}
