import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Command,
  Compass,
  CornerDownLeft,
  CreditCard,
  FileText,
  Layers,
  MessageCircle,
  Palette,
  Play,
  Search,
  Sparkles,
  SunMoon,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ARTICLES } from "@/data/blog";
import { FEATURES } from "@/data/features";
import { PLANS } from "@/data/pricing";
import { LEGAL_LINKS, NAV_LINKS } from "@/data/site";
import { useTheme } from "@/context/ThemeContext";
import { useUI } from "@/context/UIContext";
import { cn } from "@/utils/cn";

type CommandItem = {
  id: string;
  label: string;
  description: string;
  category: "Pages" | "Features" | "Articles" | "Plans" | "Actions" | "Resources";
  icon: LucideIcon;
  to?: string;
  action?: () => void;
  keywords?: string;
};

export function CommandPalette() {
  const { commandOpen, closeCommand, openAuth, openTour, openCustomizer, showToast } = useUI();
  const { toggleTheme, isDark } = useTheme();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const pages: CommandItem[] = NAV_LINKS.map((link) => ({
      id: `page-${link.to}`,
      label: link.label,
      description: `Go to the ${link.label.toLowerCase()} page`,
      category: "Pages",
      icon: Compass,
      to: link.to,
    }));

    const actions: CommandItem[] = [
      {
        id: "action-trial",
        label: "Start a free trial",
        description: "Open the demo signup dialog",
        category: "Actions",
        icon: Sparkles,
        action: () => openAuth("signup"),
        keywords: "signup register get started account",
      },
      {
        id: "action-tour",
        label: "Watch interactive product tour",
        description: "Step-by-step guided product walkthrough",
        category: "Actions",
        icon: Play,
        action: openTour,
        keywords: "tour video demo walkthrough preview",
      },
      {
        id: "action-studio",
        label: "Open Brand & Theme Studio",
        description: "Switch accent palettes and copy CSS tokens",
        category: "Actions",
        icon: Palette,
        action: openCustomizer,
        keywords: "customize colors brand theme studio preset",
      },
      {
        id: "action-theme",
        label: isDark ? "Switch to light mode" : "Switch to dark mode",
        description: "Change the entire site theme",
        category: "Actions",
        icon: SunMoon,
        action: toggleTheme,
        keywords: "theme appearance dark light",
      },
      {
        id: "action-compare",
        label: "Compare all plans",
        description: "Jump to the full pricing comparison table",
        category: "Actions",
        icon: CreditCard,
        to: "/pricing#compare",
        keywords: "pricing plans starter professional enterprise",
      },
      {
        id: "action-contact",
        label: "Talk to the team",
        description: "Open the demo contact form",
        category: "Actions",
        icon: MessageCircle,
        to: "/contact",
        keywords: "sales support email help",
      },
    ];

    const features: CommandItem[] = FEATURES.map((feature) => ({
      id: `feature-${feature.id}`,
      label: feature.title,
      description: feature.description.slice(0, 78) + "…",
      category: "Features",
      icon: feature.icon,
      to: `/features#${feature.id}`,
      keywords: feature.bullets.join(" "),
    }));

    const articles: CommandItem[] = ARTICLES.map((article) => ({
      id: `article-${article.slug}`,
      label: article.title,
      description: `${article.category} · ${article.readTime}`,
      category: "Articles",
      icon: BookOpen,
      to: `/blog/${article.slug}`,
      keywords: `${article.author.name} ${article.tags.join(" ")} ${article.excerpt}`,
    }));

    const plans: CommandItem[] = PLANS.map((plan) => ({
      id: `plan-${plan.id}`,
      label: `${plan.name} plan`,
      description: plan.monthly === 0 ? "Free forever" : `From $${plan.monthly} per month`,
      category: "Plans",
      icon: Layers,
      to: "/pricing",
      keywords: `pricing ${plan.features.join(" ")}`,
    }));

    const resources: CommandItem[] = LEGAL_LINKS.map((link) => ({
      id: `resource-${link.to}`,
      label: link.label,
      description: "Review template documentation",
      category: "Resources",
      icon: FileText,
      to: link.to,
    }));

    return [...pages, ...actions, ...features, ...articles, ...plans, ...resources];
  }, [isDark, openAuth, openTour, openCustomizer, toggleTheme]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return [...items.filter((item) => item.category === "Pages" || item.category === "Actions"), ...items.filter((item) => item.category === "Features").slice(0, 3), ...items.filter((item) => item.category === "Articles").slice(0, 3)].slice(0, 12);
    }
    return items
      .filter((item) =>
        `${item.label} ${item.description} ${item.category} ${item.keywords ?? ""}`
          .toLowerCase()
          .includes(normalized),
      )
      .slice(0, 12);
  }, [items, query]);

  useEffect(() => {
    if (!commandOpen) return;
    setQuery("");
    setSelected(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previous;
    };
  }, [commandOpen]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    const active = document.getElementById(`command-option-${selected}`);
    active?.scrollIntoView({ block: "nearest" });
  }, [selected, results]);

  const runItem = (item?: CommandItem) => {
    if (!item) return;
    closeCommand();
    if (item.to) {
      navigate(item.to);
      return;
    }
    item.action?.();
    if (item.id === "action-theme") {
      showToast(`Switched to ${isDark ? "light" : "dark"} mode.`, "info");
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelected((current) => (results.length ? (current + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelected((current) => (results.length ? (current - 1 + results.length) % results.length : 0));
    } else if (event.key === "Home") {
      event.preventDefault();
      setSelected(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setSelected(Math.max(0, results.length - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      runItem(results[selected]);
    }
  };

  let lastCategory = "";

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          className="fixed inset-0 z-[85] flex items-start justify-center px-4 pt-[12vh] sm:pt-[16vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
        >
          <button
            type="button"
            aria-label="Close command palette"
            tabIndex={-1}
            onClick={closeCommand}
            className="fixed inset-0 cursor-default bg-[#05070f]/70 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={reducedMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-elevated shadow-[0_50px_120px_-35px_rgba(0,0,0,0.85)]"
          >
            <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-80 -translate-x-1/2 rounded-full bg-brand/20 blur-[60px]" aria-hidden="true" />

            <div className="relative flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-brand-light" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-results"
                aria-autocomplete="list"
                aria-activedescendant={results.length ? `command-option-${selected}` : undefined}
                aria-label="Search pages, features and articles"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search pages, features, articles…"
                className="min-w-0 flex-1 bg-transparent text-[14px] text-ink outline-none placeholder:text-muted"
              />
              <button
                type="button"
                onClick={closeCommand}
                className="rounded-md border border-line bg-surface px-1.5 py-1 text-[9px] font-semibold text-muted transition-colors hover:text-ink"
                aria-label="Close command palette"
              >
                ESC
              </button>
            </div>

            <div id="command-results" role="listbox" aria-label="Search results" className="max-h-[min(52vh,440px)] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="px-4 py-12 text-center">
                  <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand-light">
                    <Search className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="mt-3 text-[13px] font-semibold text-ink">No matches for “{query}”</p>
                  <p className="mt-1 text-[11px] text-muted">Try “pricing”, “security”, “AI” or an article topic.</p>
                </div>
              ) : (
                results.map((item, index) => {
                  const showCategory = item.category !== lastCategory;
                  lastCategory = item.category;
                  const active = index === selected;
                  return (
                    <div key={item.id}>
                      {showCategory && (
                        <p className="px-3 pt-3 pb-1.5 text-[9px] font-bold tracking-[0.14em] text-muted uppercase">
                          {item.category}
                        </p>
                      )}
                      <button
                        id={`command-option-${index}`}
                        role="option"
                        aria-selected={active}
                        type="button"
                        onMouseEnter={() => setSelected(index)}
                        onClick={() => runItem(item)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                          active ? "bg-brand/12" : "hover:bg-surface-2",
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                            active ? "border-brand/30 bg-brand/15 text-brand-light" : "border-line bg-surface text-muted",
                          )}
                        >
                          <item.icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={cn("block truncate text-[12.5px] font-semibold", active ? "text-ink" : "text-ink/85")}>
                            {item.label}
                          </span>
                          <span className="mt-0.5 block truncate text-[10px] text-muted">{item.description}</span>
                        </span>
                        {active && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-light" aria-hidden="true" />}
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface-2/50 px-4 py-2.5 text-[9.5px] text-muted">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="inline-flex items-center rounded border border-line bg-surface px-1.5 py-0.5"><ArrowUp className="h-2.5 w-2.5" aria-hidden="true" /><ArrowDown className="h-2.5 w-2.5" aria-hidden="true" /></kbd>
                  navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="inline-flex items-center rounded border border-line bg-surface px-1.5 py-0.5"><CornerDownLeft className="h-2.5 w-2.5" aria-hidden="true" /></kbd>
                  open
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3 w-3" aria-hidden="true" /> SaaSFlow command bar
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
