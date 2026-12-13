import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "white";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  to?: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
  ariaLabel?: string;
};

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[linear-gradient(110deg,var(--brand)_0%,var(--violet)_100%)] text-white shadow-[0_12px_34px_-14px_rgba(139,92,246,0.75)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(139,92,246,0.85)] hover:brightness-110 active:translate-y-0",
  secondary:
    "border border-line-strong bg-surface/80 text-ink backdrop-blur-sm hover:-translate-y-0.5 hover:border-brand/50 hover:bg-surface-2",
  ghost: "text-muted hover:bg-surface-2 hover:text-ink",
  outline:
    "border border-brand/40 bg-brand/5 text-ink hover:-translate-y-0.5 hover:border-brand/70 hover:bg-brand/10",
  white:
    "bg-white text-[#0b1224] shadow-[0_12px_30px_-14px_rgba(255,255,255,0.45)] hover:-translate-y-0.5 hover:bg-slate-100",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-[13px]",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-[15px]",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  icon: Icon,
  iconPosition = "right",
  to,
  href,
  type = "button",
  onClick,
  disabled,
  fullWidth,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], fullWidth && "w-full", className);
  const content = (
    <>
      {Icon && iconPosition === "left" && (
        <Icon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === "right" && (
        <Icon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer noopener" aria-label={ariaLabel}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} aria-label={ariaLabel}>
      {content}
    </button>
  );
}
