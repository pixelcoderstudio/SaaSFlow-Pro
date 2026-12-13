import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  eyebrowIcon?: LucideIcon;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  eyebrowIcon: Icon,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <span className="eyebrow mb-5">
          {Icon ? (
            <Icon className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" />
          ) : (
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand to-cyan" aria-hidden="true" />
          )}
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-extrabold tracking-[-0.035em] text-ink sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 text-[15px] leading-7 text-muted sm:text-base", align === "center" && "mx-auto max-w-xl")}>
          {description}
        </p>
      )}
    </div>
  );
}
