import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  Code2,
  Compass,
  Copy,
  Moon,
  Palette,
  RotateCcw,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ACCENT_PRESETS, useTheme } from "@/context/ThemeContext";
import { useUI } from "@/context/UIContext";
import { LEGAL_LINKS, NAV_LINKS } from "@/data/site";
import { cn } from "@/utils/cn";

export function ThemeCustomizer() {
  const { isDark, setTheme, accent, activePreset, setAccent, resetAppearance } = useTheme();
  const { customizerOpen, openCustomizer, closeCustomizer, showToast } = useUI();
  const [copiedCss, setCopiedCss] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!customizerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCustomizer();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [customizerOpen, closeCustomizer]);

  const cssSnippet = `:root {
  --brand: ${activePreset.brand};
  --brand-light: ${activePreset.brandLight};
  --brand-ink-light: ${activePreset.brandInkLight};
  --violet: ${activePreset.violet};
  --cyan: ${activePreset.cyan};
}`;

  const handleCopyCss = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(cssSnippet);
      }
      setCopiedCss(true);
      showToast(`Copied ${activePreset.name} CSS tokens to clipboard.`, "success");
      window.setTimeout(() => setCopiedCss(false), 2000);
    } catch {
      showToast("Copy from the code box below.", "info");
    }
  };

  const handleJump = (to: string) => {
    navigate(to);
  };

  return (
    <>
      {/* Floating Studio Trigger (Bottom-left) */}
      <div className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6">
        <button
          type="button"
          onClick={openCustomizer}
          aria-label="Open Live Brand & Theme Studio"
          title="Customize Template Brand & Theme"
          className="group flex items-center gap-2 rounded-xl border border-line-strong bg-page/90 px-3 py-2.5 text-xs font-semibold text-ink shadow-[0_16px_40px_-18px_rgba(2,6,23,0.85)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-brand/50"
        >
          <span
            className="flex h-6 w-6 items-center justify-center rounded-lg text-white shadow-sm transition-transform group-hover:rotate-12"
            style={{
              background: `linear-gradient(135deg, ${activePreset.brand}, ${activePreset.cyan})`,
            }}
          >
            <Palette className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">Theme Studio</span>
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: activePreset.brand }}
            aria-hidden="true"
          />
        </button>
      </div>

      <AnimatePresence>
        {customizerOpen && (
          <motion.div
            className="fixed inset-0 z-[82] flex justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <button
              type="button"
              aria-label="Close Theme Studio"
              tabIndex={-1}
              onClick={closeCustomizer}
              className="fixed inset-0 cursor-default bg-[#05070f]/65 backdrop-blur-xs"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Live Brand and Theme Studio"
              initial={reducedMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reducedMotion ? undefined : { x: "100%" }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-sm flex-col overflow-hidden border-l border-line-strong bg-surface shadow-[0_0_90px_rgba(0,0,0,0.8)]"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-xl text-white"
                    style={{
                      background: `linear-gradient(135deg, ${activePreset.brand}, ${activePreset.cyan})`,
                    }}
                  >
                    <Palette className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-sm font-extrabold text-ink">Theme Studio</h2>
                    <p className="text-[10px] text-muted">PixelCoderStudio buyer preview</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      resetAppearance();
                      showToast("Reset to default SaaSFlow appearance.", "info");
                    }}
                    title="Reset to default theme"
                    aria-label="Reset appearance to default"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-2 text-muted transition-colors hover:text-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={closeCustomizer}
                    aria-label="Close Theme Studio"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-2 text-muted transition-colors hover:text-ink"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto p-5">
                {/* Color Mode */}
                <div>
                  <p className="text-[10px] font-bold tracking-[0.14em] text-muted uppercase">
                    1. Appearance Mode
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setTheme("dark")}
                      aria-pressed={isDark}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all",
                        isDark
                          ? "border-brand/50 bg-brand/12 text-ink shadow-[inset_0_0_0_1px_rgba(139,92,246,0.2)]"
                          : "border-line bg-surface-2 text-muted hover:text-ink",
                      )}
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#080B18] text-white border border-white/15">
                        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-xs font-bold">Dark Navy</span>
                        <span className="block text-[9.5px] text-muted">#080B18</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setTheme("light")}
                      aria-pressed={!isDark}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all",
                        !isDark
                          ? "border-brand/50 bg-brand/12 text-ink shadow-[inset_0_0_0_1px_rgba(139,92,246,0.2)]"
                          : "border-line bg-surface-2 text-muted hover:text-ink",
                      )}
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F6F7FC] text-[#0B1224] border border-slate-300">
                        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-xs font-bold">Crisp Light</span>
                        <span className="block text-[9.5px] text-muted">#F6F7FC</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Brand Accent Presets */}
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold tracking-[0.14em] text-muted uppercase">
                      2. Brand Accent Palette
                    </p>
                    <span className="text-[10px] font-semibold text-brand-light">{activePreset.name}</span>
                  </div>
                  <div className="mt-2.5 space-y-2">
                    {ACCENT_PRESETS.map((preset) => {
                      const active = accent === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setAccent(preset.id)}
                          aria-pressed={active}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 rounded-xl border p-2.5 text-left transition-all",
                            active
                              ? "border-brand/50 bg-brand/10"
                              : "border-line bg-surface-2/60 hover:border-line-strong hover:bg-surface-2",
                          )}
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-xs"
                              style={{
                                background: `linear-gradient(135deg, ${preset.brand}, ${preset.violet} 55%, ${preset.cyan})`,
                              }}
                            >
                              {active && <Check className="h-4 w-4 text-white" aria-hidden="true" />}
                            </span>
                            <div>
                              <span className="block text-xs font-bold text-ink">{preset.name}</span>
                              <span className="block text-[10px] text-muted">{preset.tagline}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1" aria-hidden="true">
                            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: preset.brand }} />
                            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: preset.violet }} />
                            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: preset.cyan }} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Export CSS Variables for buyers */}
                <div>
                  <div className="flex items-center justify-between">
                    <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] text-muted uppercase">
                      <Code2 className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" />
                      3. Export Token Snippet
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyCss}
                      className="inline-flex items-center gap-1 rounded-md border border-line bg-surface-2 px-2 py-1 text-[10px] font-semibold text-ink transition-colors hover:border-brand/40"
                    >
                      {copiedCss ? (
                        <>
                          <Check className="h-3 w-3 text-success" aria-hidden="true" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3 text-brand-light" aria-hidden="true" /> Copy CSS
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="mt-2 overflow-x-auto rounded-xl border border-line bg-page p-3 font-mono text-[10px] leading-relaxed text-muted">
                    {cssSnippet}
                  </pre>
                  <p className="mt-1.5 text-[9.5px] leading-4 text-muted">
                    Paste into <code className="rounded bg-surface-2 px-1 py-0.5">src/index.css</code> to make this palette the permanent default for your deployment.
                  </p>
                </div>

                {/* Quick Page Inspector */}
                <div>
                  <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] text-muted uppercase">
                    <Compass className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" />
                    4. Inspect All 7 Pages
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                    {[
                      ...NAV_LINKS,
                      { label: "Article Details", to: "/blog/future-of-ai-in-web-development" },
                      ...LEGAL_LINKS,
                    ].map((link) => {
                      const isCurrent = location.pathname === link.to;
                      return (
                        <button
                          key={link.to}
                          type="button"
                          onClick={() => handleJump(link.to)}
                          className={cn(
                            "flex items-center justify-between rounded-lg border px-2.5 py-2 text-left text-[11px] font-medium transition-colors",
                            isCurrent
                              ? "border-brand/40 bg-brand/12 text-ink"
                              : "border-line bg-surface-2/60 text-muted hover:text-ink",
                          )}
                        >
                          <span className="truncate">{link.label}</span>
                          {isCurrent && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-light" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="border-t border-line bg-surface-2/50 px-5 py-3.5">
                <div className="flex items-center gap-2 text-[10px] text-muted">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-brand-light" aria-hidden="true" />
                  <span>Preferences save automatically in localStorage.</span>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
