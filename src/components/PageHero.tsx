import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { cn } from "@/utils/cn";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
  className?: string;
  align?: "center" | "left";
};

export function PageHero({ eyebrow, title, description, children, className, align = "center" }: PageHeroProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section className={cn("relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20", className)}>
      <AuroraBackground variant="page" />

      <div className="shell relative">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left")}
        >
          <span className="eyebrow mb-6 border-brand/30 bg-brand/10 text-brand-light shadow-[0_0_25px_-5px_rgba(139,92,246,0.4)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="text-[38px] leading-[1.04] font-extrabold tracking-[-0.045em] text-ink sm:text-6xl lg:text-[68px]">
            {title}
          </h1>
          <p
            className={cn(
              "mt-5 text-[15.5px] leading-7 text-muted sm:text-lg sm:leading-8",
              align === "center" ? "mx-auto max-w-2xl" : "max-w-xl",
            )}
          >
            {description}
          </p>
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
