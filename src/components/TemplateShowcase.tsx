import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Building2,
  Check,
  Code2,
  CreditCard,
  FileText,
  Layers,
  LayoutGrid,
  Mail,
  Palette,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useUI } from "@/context/UIContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const TEMPLATE_PAGES = [
  {
    number: "01",
    title: "Home Page",
    subtitle: "Hero dashboard, Bento features, ROI calculator, testimonials & pricing preview",
    to: "/",
    icon: LayoutGrid,
    badge: "Flagship Landing",
    previewType: "home",
  },
  {
    number: "02",
    title: "Features Page",
    subtitle: "Interactive capability switcher, reporting digest, security controls & API playground",
    to: "/features",
    icon: BarChart3,
    badge: "Deep-Dive Tour",
    previewType: "features",
  },
  {
    number: "03",
    title: "Pricing Page",
    subtitle: "Monthly/yearly toggle, multi-currency switcher, seat recommender & comparison matrix",
    to: "/pricing",
    icon: CreditCard,
    badge: "Conversion Ready",
    previewType: "pricing",
  },
  {
    number: "04",
    title: "About Page",
    subtitle: "Company story, mission & vision, leadership cards, core values & milestone timeline",
    to: "/about",
    icon: Building2,
    badge: "Brand Story",
    previewType: "about",
  },
  {
    number: "05",
    title: "Blog Listing",
    subtitle: "Live instant search, category filter pills, sort order, featured read & pagination",
    to: "/blog",
    icon: BookOpen,
    badge: "9 Articles Included",
    previewType: "blog",
  },
  {
    number: "06",
    title: "Blog Details",
    subtitle: "Scroll-spy table of contents, live reading progress, reactions & native share",
    to: "/blog/future-of-ai-in-web-development",
    icon: FileText,
    badge: "Editorial Layout",
    previewType: "post",
  },
  {
    number: "07",
    title: "Contact Page",
    subtitle: "Quick inquiry templates, frontend validation, studio hours & demo confirmation",
    to: "/contact",
    icon: Mail,
    badge: "Validated Form",
    previewType: "contact",
  },
] as const;

function MiniWindowPreview({ type }: { type: (typeof TEMPLATE_PAGES)[number]["previewType"] }) {
  return (
    <div
      className="relative mb-4 h-28 overflow-hidden rounded-xl border border-white/10 bg-[#080c1d] p-2.5 text-white shadow-inner"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute -top-8 left-1/2 h-20 w-36 -translate-x-1/2 rounded-full bg-brand/30 blur-xl" />
      <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[7.5px] text-slate-400">saasflow.pro/{type === "home" ? "" : type}</span>
      </div>

      {type === "home" && (
        <div className="mt-2 grid grid-cols-[1.05fr_0.95fr] items-center gap-2">
          <div>
            <span className="inline-block rounded-full bg-brand/30 px-1.5 py-0.5 text-[6.5px] font-bold text-violet-200">
              Next-Gen SaaS
            </span>
            <p className="mt-1 font-display text-[10px] leading-tight font-extrabold">
              Build Smarter.
              <br />
              <span className="text-cyan-300">Grow Faster.</span>
            </p>
            <span className="mt-1.5 inline-block rounded bg-brand px-1.5 py-0.5 text-[6.5px] font-bold">
              Get Started →
            </span>
          </div>
          <div className="relative rounded-lg border border-white/15 bg-white/[0.04] p-1.5">
            <div className="flex h-9 items-end gap-0.5">
              {[35, 55, 45, 75, 65, 95].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-[1px] bg-gradient-to-t from-violet-500 to-cyan-300"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <span className="absolute -top-1 -right-1 rounded bg-white px-1 py-0.5 font-display text-[7px] font-extrabold text-[#080B18] shadow">
              +245%
            </span>
          </div>
        </div>
      )}

      {type === "features" && (
        <div className="mt-2 space-y-1.5">
          <div className="grid grid-cols-3 gap-1.5">
            {["Analytics", "Automation", "Security"].map((label) => (
              <div key={label} className="rounded-md border border-white/10 bg-white/[0.04] p-1.5">
                <span className="block h-2 w-2 rounded-xs bg-brand/70" />
                <span className="mt-1 block truncate text-[7px] font-bold text-slate-200">{label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-md border border-violet-400/25 bg-violet-500/10 px-2 py-1 text-[7px]">
            <span className="text-violet-200">Interactive Deep-Dive Explorer</span>
            <span className="font-bold text-emerald-300">+62% faster</span>
          </div>
        </div>
      )}

      {type === "pricing" && (
        <div className="mt-2 grid grid-cols-3 items-end gap-1.5">
          <div className="rounded-md border border-white/10 bg-white/[0.03] p-1.5 text-center">
            <span className="block text-[6.5px] text-slate-400">Starter</span>
            <span className="font-display text-[10px] font-extrabold">$0</span>
          </div>
          <div className="rounded-md border border-brand bg-brand/25 p-1.5 text-center shadow-[0_0_15px_rgba(139,92,246,0.4)]">
            <span className="block text-[6px] font-bold text-cyan-300 uppercase">Popular</span>
            <span className="font-display text-[11px] font-extrabold">$29</span>
          </div>
          <div className="rounded-md border border-white/10 bg-white/[0.03] p-1.5 text-center">
            <span className="block text-[6.5px] text-slate-400">Enterprise</span>
            <span className="font-display text-[10px] font-extrabold">$79</span>
          </div>
        </div>
      )}

      {type === "about" && (
        <div className="mt-2 space-y-1.5">
          <div className="grid grid-cols-4 gap-1 text-center">
            {[
              { k: "10K+", l: "Users" },
              { k: "500+", l: "Teams" },
              { k: "99.9%", l: "Uptime" },
              { k: "24/7", l: "Support" },
            ].map((s) => (
              <div key={s.l} className="rounded border border-white/10 bg-white/[0.04] py-1">
                <span className="block font-display text-[8px] font-extrabold text-white">{s.k}</span>
                <span className="block text-[6px] text-slate-400">{s.l}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded border border-white/10 bg-white/[0.03] px-2 py-1 text-[7px] text-slate-300">
            <span>Our Story · Values · Timeline</span>
            <span className="text-violet-300">4 Team Profiles</span>
          </div>
        </div>
      )}

      {type === "blog" && (
        <div className="mt-2 space-y-1.5">
          <div className="flex items-center justify-between rounded border border-white/10 bg-white/[0.04] px-2 py-1 text-[7px] text-slate-400">
            <span>Search 9 articles…</span>
            <span className="rounded bg-brand/40 px-1 text-white">All · AI · Design</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {["AI in Web Dev", "10 React Patterns", "Design Systems"].map((post) => (
              <div key={post} className="rounded border border-white/10 bg-white/[0.03] p-1">
                <div className="h-4 rounded-xs bg-gradient-to-br from-brand/50 to-cyan/40" />
                <p className="mt-1 truncate text-[6.5px] font-semibold text-slate-200">{post}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {type === "post" && (
        <div className="mt-2 grid grid-cols-[1.35fr_0.65fr] gap-1.5">
          <div className="rounded border border-white/10 bg-white/[0.03] p-1.5">
            <span className="text-[6.5px] text-cyan-300">AI · 8 min read</span>
            <p className="mt-0.5 truncate font-display text-[8.5px] font-bold">The Future of AI in Web Dev</p>
            <div className="mt-1.5 space-y-1">
              <div className="h-1 w-full rounded bg-white/15" />
              <div className="h-1 w-4/5 rounded bg-white/15" />
            </div>
          </div>
          <div className="rounded border border-white/10 bg-white/[0.04] p-1.5 text-[6.5px]">
            <span className="font-bold text-violet-300">Contents</span>
            <div className="mt-1 space-y-0.5 text-slate-400">
              <p className="truncate text-white">• Introduction</p>
              <p className="truncate">• Key Benefits</p>
            </div>
          </div>
        </div>
      )}

      {type === "contact" && (
        <div className="mt-2 grid grid-cols-[0.9fr_1.1fr] gap-1.5">
          <div className="space-y-1 rounded border border-white/10 bg-white/[0.03] p-1.5 text-[6.5px] text-slate-300">
            <p className="font-bold text-white">San Francisco HQ</p>
            <p className="truncate text-slate-400">hello@saasflow.com</p>
            <p className="text-emerald-300">Mon–Fri · 9am–6pm</p>
          </div>
          <div className="space-y-1 rounded border border-white/10 bg-white/[0.04] p-1.5">
            <div className="h-2 rounded bg-white/10" />
            <div className="h-2 rounded bg-white/10" />
            <div className="rounded bg-brand py-0.5 text-center text-[6.5px] font-bold text-white">
              Send Message →
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function TemplateShowcase() {
  const { openCustomizer } = useUI();

  return (
    <section className="relative overflow-hidden border-y border-line bg-surface-2/35 py-16 sm:py-24">
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 h-80 w-[860px] -translate-x-1/2 rounded-full bg-brand/12 blur-[120px]"
        aria-hidden="true"
      />

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            eyebrow="Complete 7-Page Architecture"
            eyebrowIcon={Layers}
            title={
              <>
                Every page crafted to <span className="gradient-text">convert and impress.</span>
              </>
            }
            description="Designed by PixelCoderStudio as a complete, production-ready commercial template. Jump into any of the seven pages below or open the live Theme Studio to test your brand colors."
          />

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {[
              { label: "React 19 + TypeScript", icon: Code2 },
              { label: "Tailwind CSS 4", icon: Palette },
              { label: "Dark & Light Mode", icon: Sparkles },
              { label: "No Database Required", icon: Check },
            ].map((pill) => (
              <span
                key={pill.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-semibold text-muted"
              >
                <pill.icon className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" />
                {pill.label}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEMPLATE_PAGES.map((page, index) => (
            <Reveal key={page.number} delay={Math.min(index * 0.04, 0.24)}>
              <Link
                to={page.to}
                className="card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-4 sm:p-5"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/12 px-2.5 py-0.5 font-display text-[10px] font-extrabold text-brand-light">
                    {page.number}. {page.title}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-light"
                    aria-hidden="true"
                  />
                </div>

                <MiniWindowPreview type={page.previewType} />

                <div className="mt-auto">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-ink group-hover:text-brand-light transition-colors">
                      {page.title}
                    </h3>
                    <span className="rounded-md border border-line bg-surface-2 px-1.5 py-0.5 text-[9px] font-semibold text-muted">
                      {page.badge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11.5px] leading-5 text-muted">{page.subtitle}</p>
                </div>
              </Link>
            </Reveal>
          ))}

          {/* 8th Card: Template Features Checklist Card (mirrors Reference Image 2 bottom-right panel) */}
          <Reveal delay={0.28}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-brand/45 bg-[linear-gradient(160deg,rgba(139,92,246,0.18),rgba(16,22,42,0.35)_55%,rgba(34,211,238,0.12))] p-5 shadow-[0_24px_60px_-30px_rgba(139,92,246,0.65)]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[linear-gradient(110deg,var(--brand),var(--violet))] px-2.5 py-0.5 text-[9.5px] font-bold tracking-wider text-white uppercase">
                    PixelCoderStudio
                  </span>
                  <Sparkles className="h-4 w-4 text-brand-light" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-lg font-extrabold text-ink">Template Features</h3>
                <ul className="mt-3 space-y-2">
                  {[
                    "7 Complete Production Pages",
                    "Dark & Light Mode + 5 Palettes",
                    "100% Responsive & Accessible",
                    "Interactive Charts & Calculators",
                    "Command Palette (⌘K) & Tour",
                    "No Database or Backend Needed",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[11.5px] font-medium text-ink/90">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-success/20 text-success">
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={openCustomizer}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(110deg,var(--brand),var(--violet))] px-4 py-2.5 text-xs font-bold text-white shadow-[0_12px_30px_-12px_rgba(139,92,246,0.85)] transition-all hover:brightness-110"
              >
                <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                Open Live Theme Studio
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
