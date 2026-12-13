import { ImageOff, Sparkles } from "lucide-react";
import { useState } from "react";
import { cn } from "@/utils/cn";

type ImageWithFallbackProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  eager?: boolean;
  showIcon?: boolean;
};

/**
 * Renders licensed demo photography with a polished, branded fallback.
 * A failed image never leaves an empty/broken area in the layout.
 */
export function ImageWithFallback({
  src,
  alt,
  className,
  imageClassName,
  eager = false,
  showIcon = true,
}: ImageWithFallbackProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[linear-gradient(135deg,rgba(109,40,217,0.5),rgba(16,22,42,0.85)_52%,rgba(34,211,238,0.35))]",
        className,
      )}
    >
      <div className="bg-grid absolute inset-0 opacity-50" aria-hidden="true" />
      <div
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/75 transition-opacity duration-300",
          loaded && !failed ? "opacity-0" : "opacity-100",
        )}
        aria-hidden="true"
      >
        {failed ? <ImageOff className="h-6 w-6" /> : <Sparkles className="h-6 w-6 animate-pulse" />}
        {showIcon && <span className="font-display text-[11px] font-semibold tracking-[0.18em] uppercase">SaaSFlow</span>}
      </div>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "relative h-full w-full object-cover transition-all duration-500",
            loaded ? "opacity-100" : "opacity-0",
            imageClassName,
          )}
        />
      )}
    </div>
  );
}
