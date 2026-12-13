import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useState } from "react";
import { TESTIMONIALS } from "@/data/testimonials";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { cn } from "@/utils/cn";

export function TestimonialsCarousel() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const total = TESTIMONIALS.length;

  const go = (direction: 1 | -1) => setActive((current) => (current + direction + total) % total);

  // Show two testimonials on desktop and one on smaller screens.
  const visible = [TESTIMONIALS[active], TESTIMONIALS[(active + 1) % total]];

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Customer testimonials"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1 font-semibold text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" aria-hidden="true" />
            Demo reviews
          </span>
          <span>
            {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-muted transition-all hover:border-brand/40 hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-muted transition-all hover:border-brand/40 hover:text-ink"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2" aria-live="polite">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((testimonial, position) => (
            <motion.article
              key={`${testimonial.name}-${active}-${position}`}
              initial={reducedMotion ? false : { opacity: 0, x: position === 0 ? -14 : 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "group relative flex flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brand/30 sm:p-7",
                position === 1 && "hidden lg:flex",
              )}
              aria-hidden={position === 1 ? undefined : false}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-warning text-warning" aria-hidden="true" />
                  ))}
                </div>
                <Quote className="h-6 w-6 text-brand/20 transition-colors group-hover:text-brand/40" aria-hidden="true" />
              </div>
              <blockquote className="mt-4 flex-1 text-[14px] leading-6 text-ink/90 sm:text-[14.5px] sm:leading-7">
                “{testimonial.quote}”
              </blockquote>
              <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <ImageWithFallback
                  src={testimonial.avatar}
                  alt={`${testimonial.name}, demo testimonial author`}
                  className="h-9 w-9 shrink-0 rounded-full"
                  imageClassName="object-cover"
                  showIcon={false}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-semibold text-ink">{testimonial.name}</p>
                  <p className="truncate text-[10.5px] text-muted">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
                <span className="hidden shrink-0 rounded-full border border-brand/20 bg-brand/8 px-2 py-1 text-[9px] font-semibold text-brand-light sm:inline-block">
                  {testimonial.metric}
                </span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-5 flex justify-center gap-1.5 lg:justify-start" role="tablist" aria-label="Choose testimonial">
        {TESTIMONIALS.map((testimonial, index) => (
          <button
            key={testimonial.name}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-label={`Show testimonial from ${testimonial.name}`}
            onClick={() => setActive(index)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              index === active ? "w-6 bg-brand" : "w-1.5 bg-line-strong hover:bg-muted",
            )}
          />
        ))}
      </div>
      <p className="mt-5 text-[10px] leading-5 text-muted">
        Testimonial names, roles, companies and metrics are illustrative demo content included with this template.
      </p>
    </div>
  );
}
