import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bot,
  Check,
  CheckCircle2,
  CircleHelp,
  Clock,
  Command,
  Fingerprint,
  LayoutDashboard,
  Layers,
  LockKeyhole,
  MessageSquare,
  MoreHorizontal,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { useId, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useUI } from "@/context/UIContext";
import { IMAGES } from "@/data/images";
import { cn } from "@/utils/cn";

const CHART_DATA = {
  "24h": [
    { label: "12a", revenue: 18 },
    { label: "4a", revenue: 12 },
    { label: "8a", revenue: 32 },
    { label: "12p", revenue: 46 },
    { label: "4p", revenue: 38 },
    { label: "8p", revenue: 62 },
    { label: "Now", revenue: 74 },
  ],
  "7d": [
    { label: "Mon", revenue: 34 },
    { label: "Tue", revenue: 52 },
    { label: "Wed", revenue: 44 },
    { label: "Thu", revenue: 68 },
    { label: "Fri", revenue: 58 },
    { label: "Sat", revenue: 76 },
    { label: "Sun", revenue: 88 },
  ],
  "30d": [
    { label: "Wk 1", revenue: 22 },
    { label: "Wk 2", revenue: 38 },
    { label: "Wk 3", revenue: 31 },
    { label: "Wk 4", revenue: 55 },
    { label: "Wk 5", revenue: 49 },
    { label: "Wk 6", revenue: 72 },
    { label: "Wk 7", revenue: 92 },
  ],
  "1y": [
    { label: "Q1", revenue: 48 },
    { label: "Q2", revenue: 64 },
    { label: "Q3", revenue: 82 },
    { label: "Q4", revenue: 112 },
    { label: "Q1+", revenue: 128 },
    { label: "Q2+", revenue: 149 },
    { label: "Now", revenue: 174 },
  ],
} as const;

type Range = keyof typeof CHART_DATA;

const RANGE_METRICS: Record<
  Range,
  {
    headline: string;
    delta: string;
    cards: { label: string; value: string; change: string; color: string; icon: typeof TrendingUp }[];
  }
> = {
  "24h": {
    headline: "$4,820",
    delta: "+9.4%",
    cards: [
      { label: "24h net revenue", value: "$4.82k", change: "+9.4%", color: "text-emerald-300", icon: TrendingUp },
      { label: "Active sessions", value: "3,410", change: "+6.8%", color: "text-cyan-300", icon: Users },
      { label: "Trial conversion", value: "8.91%", change: "+1.4%", color: "text-violet-300", icon: Activity },
    ],
  },
  "7d": {
    headline: "$32,640",
    delta: "+14.6%",
    cards: [
      { label: "Weekly revenue", value: "$32.6k", change: "+14.6%", color: "text-emerald-300", icon: TrendingUp },
      { label: "Active teams", value: "9,120", change: "+10.2%", color: "text-cyan-300", icon: Users },
      { label: "Conversion", value: "8.64%", change: "+1.9%", color: "text-violet-300", icon: Activity },
    ],
  },
  "30d": {
    headline: "$128,420",
    delta: "+18.2%",
    cards: [
      { label: "Monthly revenue", value: "$128.4k", change: "+18.2%", color: "text-emerald-300", icon: TrendingUp },
      { label: "Active teams", value: "12,840", change: "+12.4%", color: "text-cyan-300", icon: Users },
      { label: "Conversion", value: "8.42%", change: "+2.1%", color: "text-violet-300", icon: Activity },
    ],
  },
  "1y": {
    headline: "$1,482,900",
    delta: "+42.8%",
    cards: [
      { label: "Annual run rate", value: "$1.48M", change: "+42.8%", color: "text-emerald-300", icon: TrendingUp },
      { label: "Active teams", value: "14,920", change: "+31.0%", color: "text-cyan-300", icon: Users },
      { label: "Net retention", value: "118.4%", change: "+6.4%", color: "text-violet-300", icon: Activity },
    ],
  },
};

const AI_INSIGHTS = [
  "Enterprise cohort retention rose +6.4% after enabling automated Slack digests.",
  "EU workspaces convert 19% faster when SAML SSO is configured in week one.",
  "3 workflow automations saved 41.5 engineering hours across Northstar Labs.",
];

const NOTIFICATIONS = [
  { id: 1, title: "Q3 board digest delivered", time: "4m ago", unread: true },
  { id: 2, title: "New Enterprise trial: Lumina AI", time: "28m ago", unread: true },
  { id: 3, title: "SOC 2 automated check passed", time: "2h ago", unread: false },
];

type MockTab = "overview" | "analytics" | "automations";

export function DashboardMockup({ className }: { className?: string }) {
  const [range, setRange] = useState<Range>("30d");
  const [activeTab, setActiveTab] = useState<MockTab>("overview");
  const [insightIdx, setInsightIdx] = useState(0);
  const [notifOpen, setNotifOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2);
  const { openCommand } = useUI();

  const gradientId = `area-${useId().replace(/[:]/g, "")}`;
  const dotId = `dot-${useId().replace(/[:]/g, "")}`;
  const currentRange = RANGE_METRICS[range];

  const navItems: { id: MockTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "analytics", label: "Cohorts", icon: BarChart3 },
    { id: "automations", label: "Flows", icon: Workflow },
  ];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/12 bg-[#090e1f] text-slate-200 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.85),0_0_90px_-50px_rgba(139,92,246,0.9)] sm:rounded-[22px]",
        className,
      )}
    >
      {/* Browser Top Bar */}
      <div className="flex h-10 items-center gap-3 border-b border-white/8 bg-white/[0.025] px-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]/80" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="mx-auto flex items-center gap-1.5 rounded-md border border-white/8 bg-white/[0.04] px-3 py-1 text-[9px] text-slate-400">
          <LockKeyhole className="h-2.5 w-2.5 text-emerald-400" aria-hidden="true" />
          <span>app.saasflow.com/{activeTab}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[9px] text-emerald-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
          Live
        </div>
      </div>

      <div className="grid lg:grid-cols-[56px_minmax(0,1fr)]">
        {/* Interactive Sidebar */}
        <aside
          className="hidden flex-col items-center gap-1.5 border-r border-white/8 bg-white/[0.02] px-2 py-4 lg:flex"
          aria-label="Dashboard preview navigation"
        >
          <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 shadow-[0_6px_18px_-6px_rgba(139,92,246,0.9)]">
            <Command className="h-4 w-4 text-white" aria-hidden="true" />
          </div>
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                title={`Switch preview to ${item.label}`}
                aria-label={`Switch preview to ${item.label}`}
                aria-pressed={active}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-all",
                  active
                    ? "bg-violet-500/25 text-violet-200 shadow-[inset_0_0_0_1px_rgba(167,139,250,0.4)]"
                    : "text-slate-500 hover:bg-white/[0.05] hover:text-slate-300",
                )}
              >
                <item.icon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            );
          })}
          {[Users, Layers].map((Icon, index) => (
            <div
              key={index}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600"
              aria-hidden="true"
            >
              <Icon className="h-3.5 w-3.5" />
            </div>
          ))}
          <div className="mt-auto flex flex-col gap-1.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500" aria-hidden="true">
              <CircleHelp className="h-3.5 w-3.5" />
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500" aria-hidden="true">
              <Settings className="h-3.5 w-3.5" />
            </div>
            <img
              src={IMAGES.avatarMaya}
              alt=""
              className="mt-1 h-7 w-7 rounded-full border border-white/20 object-cover"
              loading="lazy"
            />
          </div>
        </aside>

        {/* Main Workspace Canvas */}
        <div className="relative min-w-0 p-3.5 sm:p-4 lg:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-[9px] font-medium tracking-[0.16em] text-violet-300 uppercase">
                  Workspace {activeTab}
                </p>
                {/* Mobile / Tablet Quick View Tabs */}
                <div className="flex items-center gap-1 rounded-lg border border-white/8 bg-white/[0.03] p-0.5">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      aria-pressed={activeTab === item.id}
                      className={cn(
                        "rounded-md px-2 py-0.5 text-[8.5px] font-semibold transition-colors",
                        activeTab === item.id
                          ? "bg-violet-500/80 text-white"
                          : "text-slate-400 hover:text-white",
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
              <h3 className="mt-1 font-display text-[15px] font-bold tracking-tight text-white sm:text-lg">
                Good morning, Maya
              </h3>
              <p className="mt-0.5 hidden text-[10px] text-slate-400 sm:block">
                Here&apos;s how Northstar Labs is performing ({range} window).
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={openCommand}
                title="Open site command bar"
                className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[9px] text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white sm:flex"
              >
                <Search className="h-3 w-3 text-violet-300" aria-hidden="true" /> Search
                <kbd className="rounded border border-white/10 px-1 text-[8px]">⌘K</kbd>
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen((curr) => !curr);
                    setUnreadCount(0);
                  }}
                  aria-label="Toggle workspace notifications preview"
                  aria-expanded={notifOpen}
                  className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white"
                >
                  <Bell className="h-3 w-3" aria-hidden="true" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-violet-400" />
                  )}
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.96 }}
                      transition={{ duration: 0.16 }}
                      className="absolute top-9 right-0 z-30 w-60 rounded-xl border border-white/15 bg-[#10182f] p-2.5 text-left shadow-2xl"
                    >
                      <div className="flex items-center justify-between border-b border-white/8 pb-1.5 text-[9px]">
                        <span className="font-bold text-white">Activity Feed</span>
                        <button
                          type="button"
                          onClick={() => setNotifOpen(false)}
                          className="text-violet-300 hover:underline"
                        >
                          Close
                        </button>
                      </div>
                      <div className="mt-1.5 space-y-1.5">
                        {NOTIFICATIONS.map((n) => (
                          <div key={n.id} className="rounded-lg bg-white/[0.03] px-2 py-1.5 text-[8.5px]">
                            <p className="font-medium text-slate-200">{n.title}</p>
                            <p className="text-[7.5px] text-slate-500">{n.time}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => setInsightIdx((curr) => (curr + 1) % AI_INSIGHTS.length)}
                className="flex items-center gap-1.5 rounded-lg border border-violet-400/25 bg-violet-500/15 px-2.5 py-1.5 text-[9px] font-semibold text-violet-200 transition-colors hover:bg-violet-500/25"
                title="Cycle AI insight"
              >
                <Sparkles className="h-2.5 w-2.5 text-violet-300" aria-hidden="true" />
                AI Insight
                <RefreshCw className="h-2.5 w-2.5 opacity-75" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Interactive AI Insight Banner */}
          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-violet-400/20 bg-violet-500/[0.08] px-3 py-2 text-[9.5px] text-slate-200">
            <span className="flex items-center gap-2 truncate">
              <Sparkles className="h-3 w-3 shrink-0 text-violet-300" aria-hidden="true" />
              <span className="truncate">{AI_INSIGHTS[insightIdx]}</span>
            </span>
            <span className="shrink-0 text-[8px] text-violet-300">
              {insightIdx + 1}/{AI_INSIGHTS.length}
            </span>
          </div>

          {/* KPI Cards synced with selected range */}
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {currentRange.cards.map((metric) => (
              <div
                key={metric.label}
                className={cn(
                  "rounded-xl border border-white/8 bg-white/[0.035] p-2.5 sm:p-3",
                  metric.label.includes("conversion") || metric.label.includes("Conversion") || metric.label.includes("retention")
                    ? "col-span-2 sm:col-span-1"
                    : "",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[8.5px] text-slate-400 sm:text-[9.5px]">{metric.label}</span>
                  <metric.icon className={cn("h-3 w-3 shrink-0", metric.color)} aria-hidden="true" />
                </div>
                <p className="mt-1.5 font-display text-base font-bold tracking-tight text-white sm:text-lg">
                  {metric.value}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[8.5px] text-emerald-300">
                  <TrendingUp className="h-2.5 w-2.5" aria-hidden="true" />
                  {metric.change} <span className="text-slate-500">vs prior {range}</span>
                </p>
              </div>
            ))}
          </div>

          {/* Tab-aware Lower Canvas */}
          {activeTab === "overview" && (
            <div className="mt-2.5 grid gap-2.5 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
              <div className="min-w-0 rounded-xl border border-white/8 bg-white/[0.03] p-3 sm:p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-[10px] text-slate-400">Net revenue ({range})</p>
                    <div className="mt-0.5 flex items-baseline gap-2">
                      <span className="font-display text-lg font-bold text-white sm:text-xl">
                        {currentRange.headline}
                      </span>
                      <span className="rounded-md bg-emerald-400/10 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-300">
                        {currentRange.delta}
                      </span>
                    </div>
                  </div>
                  <div
                    className="flex rounded-lg border border-white/8 bg-white/[0.03] p-0.5"
                    role="group"
                    aria-label="Chart range"
                  >
                    {(Object.keys(CHART_DATA) as Range[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setRange(key)}
                        aria-pressed={range === key}
                        className={cn(
                          "rounded-md px-2 py-1 text-[8.5px] font-semibold transition-colors sm:px-2.5",
                          range === key ? "bg-violet-500/90 text-white" : "text-slate-400 hover:text-white",
                        )}
                      >
                        {key}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-2 h-[138px] w-full sm:h-[158px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[...CHART_DATA[range]]} margin={{ top: 8, right: 4, left: -24, bottom: 0 }}>
                      <defs>
                        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.45} />
                          <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id={dotId} x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#8b5cf6" />
                          <stop offset="100%" stopColor="#22d3ee" />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.09)" vertical={false} />
                      <XAxis
                        dataKey="label"
                        tick={{ fill: "#64748b", fontSize: 8 }}
                        axisLine={false}
                        tickLine={false}
                        dy={4}
                      />
                      <YAxis tick={{ fill: "#64748b", fontSize: 8 }} axisLine={false} tickLine={false} width={32} />
                      <Tooltip
                        cursor={{ stroke: "rgba(167,139,250,0.3)", strokeWidth: 1 }}
                        contentStyle={{
                          background: "#11182d",
                          border: "1px solid rgba(148,163,184,0.2)",
                          borderRadius: 8,
                          fontSize: 10,
                          color: "#e2e8f0",
                          padding: "6px 10px",
                        }}
                        labelStyle={{ color: "#94a3b8", fontSize: 9, marginBottom: 2 }}
                        formatter={(value) => [`$${(Number(value) * 1000).toLocaleString()}`, "Revenue"]}
                      />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke={`url(#${dotId})`}
                        strokeWidth={2}
                        fill={`url(#${gradientId})`}
                        activeDot={{ r: 3, fill: "#a78bfa", stroke: "#0a0f21", strokeWidth: 2 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-1">
                <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3 sm:p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] text-slate-400">Quarterly goal</p>
                    <MoreHorizontal className="h-3 w-3 text-slate-500" aria-hidden="true" />
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <div
                      className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full"
                      style={{
                        background: "conic-gradient(#a78bfa 0deg 281deg, rgba(148,163,184,0.14) 281deg 360deg)",
                      }}
                      aria-hidden="true"
                    >
                      <div className="flex h-[52px] w-[52px] flex-col items-center justify-center rounded-full bg-[#0d1427]">
                        <span className="font-display text-sm font-bold text-white">78%</span>
                        <span className="text-[7px] text-slate-500">achieved</span>
                      </div>
                    </div>
                    <div className="min-w-0 space-y-1.5 text-[9px]">
                      <p className="flex items-center justify-between gap-2 text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" aria-hidden="true" /> Closed
                        </span>
                        <span className="font-semibold text-slate-200">$312k</span>
                      </p>
                      <p className="flex items-center justify-between gap-2 text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" /> Remaining
                        </span>
                        <span className="font-semibold text-slate-200">$88k</span>
                      </p>
                      <p className="text-[8px] text-emerald-300">On track · 12 days left</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] text-slate-400">Team activity</p>
                    <span className="rounded-full bg-violet-500/15 px-1.5 py-0.5 text-[7.5px] font-semibold text-violet-300">
                      +12 online
                    </span>
                  </div>
                  <div className="mt-2 flex items-center">
                    {[IMAGES.avatarMaya, IMAGES.avatarDaniel, IMAGES.avatarElena, IMAGES.avatarMarcus].map(
                      (src, index) => (
                        <img
                          key={src}
                          src={src}
                          alt=""
                          loading="lazy"
                          className="-ml-1.5 h-6 w-6 rounded-full border-2 border-[#0d1427] object-cover first:ml-0"
                          style={{ zIndex: 4 - index }}
                        />
                      ),
                    )}
                    <span className="-ml-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#0d1427] bg-violet-500/25 text-[8px] font-bold text-violet-200">
                      +8
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-1.5 border-t border-white/8 pt-2 text-[8.5px] text-slate-400">
                    <p className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-2.5 w-2.5 text-emerald-300" aria-hidden="true" />
                      Q3 board report published
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock className="h-2.5 w-2.5 text-violet-300" aria-hidden="true" />
                      Renewal review in 2 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="mt-2.5 rounded-xl border border-white/8 bg-white/[0.03] p-3.5 sm:p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold text-white">Activation & Cohort Funnel</p>
                  <p className="text-[8.5px] text-slate-400">Conversion from workspace signup to recurring team habit</p>
                </div>
                <span className="rounded-md bg-cyan-400/10 px-2 py-0.5 text-[8.5px] font-semibold text-cyan-300">
                  92.4% Wk 4 Retention
                </span>
              </div>
              <div className="mt-3.5 space-y-2.5">
                {[
                  { stage: "1. Workspace created", count: "12,840 teams", pct: 100 },
                  { stage: "2. Connected first data source", count: "10,914 teams", pct: 85 },
                  { stage: "3. Invited 3+ collaborators", count: "8,988 teams", pct: 70 },
                  { stage: "4. Published weekly automated digest", count: "8,320 teams", pct: 64.8 },
                ].map((step) => (
                  <div key={step.stage}>
                    <div className="flex items-center justify-between text-[9px]">
                      <span className="font-medium text-slate-200">{step.stage}</span>
                      <span className="text-slate-400">
                        {step.count} · <strong className="text-white">{step.pct}%</strong>
                      </span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/8">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                        style={{ width: `${step.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "automations" && (
            <div className="mt-2.5 rounded-xl border border-white/8 bg-white/[0.03] p-3.5 sm:p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold text-white">Active Automation Flows</p>
                  <p className="text-[8.5px] text-slate-400">2,481 executions completed this month · 0 failures</p>
                </div>
                <span className="rounded-md bg-emerald-400/10 px-2 py-0.5 text-[8.5px] font-semibold text-emerald-300">
                  All healthy
                </span>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {[
                  { name: "Enterprise trial → Slack #sales alert", runs: "842 runs", saved: "2.4h/wk" },
                  { name: "Weekly KPI digest → Executive email", runs: "512 runs", saved: "1.8h/wk" },
                  { name: "Churn risk signal → Linear issue", runs: "319 runs", saved: "1.3h/wk" },
                  { name: "New seat provisioned → Okta SCIM sync", runs: "808 runs", saved: "0.9h/wk" },
                ].map((flow) => (
                  <div
                    key={flow.name}
                    className="flex items-center justify-between gap-2 rounded-lg border border-white/8 bg-white/[0.03] p-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[9px] font-semibold text-white">{flow.name}</p>
                      <p className="mt-0.5 text-[8px] text-slate-400">{flow.runs}</p>
                    </div>
                    <span className="shrink-0 rounded bg-violet-500/20 px-1.5 py-0.5 text-[8px] font-semibold text-violet-200">
                      {flow.saved}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FloatingCard({
  children,
  className,
  delay = 0,
  ariaHidden = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  ariaHidden?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      aria-hidden={ariaHidden || undefined}
      animate={reducedMotion ? undefined : { y: [0, -10, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay }}
      className={cn(
        "pointer-events-none absolute hidden rounded-xl border border-white/12 bg-[#10182e]/92 p-3 text-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:block",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

export function HeroDashboard() {
  return (
    <div className="relative mx-auto mt-12 w-full max-w-5xl sm:mt-16">
      <div
        className="pointer-events-none absolute inset-x-6 -top-10 -bottom-10 rounded-[44px] bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.45),rgba(34,211,238,0.18)_45%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />
      <div className="relative rounded-[26px] border border-white/15 bg-white/[0.04] p-1.5 shadow-[0_45px_120px_-30px_rgba(2,6,23,0.9),0_0_80px_-30px_rgba(139,92,246,0.55)] backdrop-blur-2xl sm:rounded-[30px] sm:p-2.5">
        {/* Top specular laser rim */}
        <div
          className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/85 to-transparent"
          aria-hidden="true"
        />
        <DashboardMockup />

        <FloatingCard className="-top-8 -right-4 z-20 w-[192px] border-violet-400/30 bg-[#0d1429]/95 lg:-right-9" delay={0.4}>
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-[9.5px] font-semibold text-slate-300">
              <TrendingUp className="h-3 w-3 text-emerald-300" /> Net Growth
            </span>
            <span className="rounded-full bg-emerald-400/15 px-1.5 py-0.5 text-[8px] font-bold text-emerald-300">
              LIVE
            </span>
          </div>
          <div className="mt-1.5 flex items-baseline justify-between">
            <p className="font-display text-2xl font-extrabold tracking-tight text-white">+245%</p>
            <ArrowUpRight className="h-3.5 w-3.5 text-cyan-300" />
          </div>
          <div className="mt-2 flex h-7 items-end gap-1">
            {[35, 52, 44, 68, 56, 82, 100].map((height, index) => (
              <span
                key={index}
                className="w-full rounded-xs bg-gradient-to-t from-violet-600/45 via-violet-400 to-cyan-300"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </FloatingCard>

        <FloatingCard className="-bottom-10 -left-4 z-20 w-[214px] lg:-left-10" delay={1.2}>
          <div className="flex items-start gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-500/20 text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="text-[9px] font-semibold text-white">AI insight</p>
              <p className="mt-0.5 text-[9px] leading-4 text-slate-400">
                Activation is up 12% after the new onboarding flow.
              </p>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-white/8 pt-2 text-[8px] text-slate-500">
            <span>From 1,240 sessions</span>
            <span className="text-cyan-300">View report</span>
          </div>
        </FloatingCard>

        <FloatingCard className="top-1/2 -left-12 z-20 w-[128px] lg:-left-20" delay={2}>
          <p className="text-[8.5px] text-slate-400">Automation saved</p>
          <p className="mt-1 font-display text-base font-bold">6.4 hrs</p>
          <div className="mt-1.5 flex items-center gap-1 text-[8px] text-emerald-300">
            <Zap className="h-2.5 w-2.5" /> this week
          </div>
        </FloatingCard>
      </div>
    </div>
  );
}

/* ------------------------------- Feature previews ------------------------------- */

function PreviewShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f21] p-3 text-slate-200 shadow-[0_40px_90px_-35px_rgba(0,0,0,0.85)] sm:p-4">
      <div className="flex items-center justify-between border-b border-white/8 pb-3">
        <div>
          <p className="text-[9px] font-medium tracking-[0.14em] text-violet-300 uppercase">{subtitle}</p>
          <p className="mt-0.5 font-display text-xs font-semibold text-white">{title}</p>
        </div>
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
          <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
        </div>
      </div>
      {children}
    </div>
  );
}

export function AnalyticsPreview() {
  return (
    <PreviewShell title="Growth analytics" subtitle="Product analytics">
      <div className="mt-3 flex items-end justify-between">
        <div>
          <p className="text-[9px] text-slate-400">Weekly active teams</p>
          <p className="font-display text-2xl font-bold text-white">12,840</p>
        </div>
        <span className="flex items-center gap-1 rounded-md bg-emerald-400/10 px-2 py-1 text-[9px] font-semibold text-emerald-300">
          <TrendingUp className="h-3 w-3" /> +18.2%
        </span>
      </div>
      <div className="mt-3 grid h-28 grid-cols-12 items-end gap-1.5">
        {[28, 42, 36, 55, 44, 62, 53, 70, 64, 82, 74, 94].map((height, index) => (
          <div key={index} className="flex h-full flex-col justify-end">
            <div
              className="w-full rounded-t-[3px] bg-gradient-to-t from-violet-600/35 via-violet-500/70 to-cyan-300/90"
              style={{ height: `${height}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2 border-t border-white/8 pt-3">
        {[
          { label: "Activation", value: "64.8%" },
          { label: "Retention", value: "92.4%" },
          { label: "Expansion", value: "$28.4k" },
        ].map((item) => (
          <div key={item.label}>
            <p className="text-[8px] text-slate-500">{item.label}</p>
            <p className="mt-0.5 text-[11px] font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>
    </PreviewShell>
  );
}

export function WorkflowPreview() {
  const reducedMotion = useReducedMotion();

  return (
    <PreviewShell title="New trial follow-up" subtitle="Workflow builder">
      <div className="relative mt-4 space-y-2">
        <div
          className="absolute top-6 bottom-6 left-[15px] w-px bg-gradient-to-b from-violet-400 via-violet-500/40 to-cyan-400/40"
          aria-hidden="true"
        />
        {[
          { icon: Zap, title: "Trigger", detail: "New trial starts", color: "bg-violet-500/20 text-violet-300" },
          {
            icon: Sparkles,
            title: "Condition",
            detail: "Team size is greater than 5",
            color: "bg-cyan-500/15 text-cyan-300",
          },
          {
            icon: MessageSquare,
            title: "Action",
            detail: "Send onboarding sequence",
            color: "bg-emerald-500/15 text-emerald-300",
          },
          { icon: Check, title: "Complete", detail: "Notify #customer-success", color: "bg-white/8 text-slate-300" },
        ].map((node, index) => (
          <div
            key={node.title}
            className="relative flex items-center gap-2.5 rounded-lg border border-white/8 bg-white/[0.035] p-2"
          >
            <span className={cn("z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-md", node.color)}>
              <node.icon className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[9px] font-semibold text-white">
                {node.title} <span className="font-normal text-slate-500">· {node.detail}</span>
              </p>
            </div>
            <MoreHorizontal className="ml-auto h-3 w-3 shrink-0 text-slate-600" aria-hidden="true" />
            {index < 3 && (
              <span
                className="absolute -bottom-[7px] left-[17px] z-10 h-1.5 w-1.5 rounded-full bg-violet-400/60"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
      {!reducedMotion && (
        <motion.div
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2.6, repeat: Infinity }}
          className="mt-3 flex items-center justify-between rounded-lg border border-emerald-400/20 bg-emerald-400/8 px-2.5 py-1.5 text-[8.5px] text-emerald-300"
        >
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Running reliably
          </span>
          <span>2,481 runs this month</span>
        </motion.div>
      )}
    </PreviewShell>
  );
}

export function CollaborationPreview() {
  return (
    <PreviewShell title="Revenue review" subtitle="Shared workspace">
      <div className="mt-3 flex items-center justify-between">
        <p className="text-[9px] text-slate-400">Q3 revenue review · 6 collaborators</p>
        <div className="flex -space-x-1.5">
          {[IMAGES.avatarMaya, IMAGES.avatarDaniel, IMAGES.avatarElena].map((src) => (
            <img
              key={src}
              src={src}
              alt=""
              loading="lazy"
              className="h-5 w-5 rounded-full border border-[#0a0f21] object-cover"
            />
          ))}
        </div>
      </div>
      <div className="mt-2.5 rounded-lg border border-white/8 bg-white/[0.035] p-2.5">
        <div className="flex items-center justify-between text-[8.5px]">
          <span className="text-slate-400">Revenue vs target</span>
          <span className="text-emerald-300">+8.4% ahead</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/8">
          <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[8px] text-slate-500">$312,400 of $400,000</span>
          <span className="text-[8px] text-slate-500">78%</span>
        </div>
      </div>
      <div className="mt-2 space-y-1.5">
        <div className="flex items-start gap-2 rounded-lg bg-white/[0.03] p-2">
          <img src={IMAGES.avatarMarcus} alt="" loading="lazy" className="h-5 w-5 rounded-full object-cover" />
          <p className="text-[8.5px] leading-4 text-slate-400">
            <span className="font-semibold text-white">Marcus</span> The expansion motion is clearly working. Let&apos;s
            share this with the board.
          </p>
        </div>
        <div className="ml-5 flex items-start gap-2 rounded-lg border border-violet-400/20 bg-violet-500/8 p-2">
          <img src={IMAGES.avatarMaya} alt="" loading="lazy" className="h-5 w-5 rounded-full object-cover" />
          <p className="text-[8.5px] leading-4 text-slate-400">
            <span className="font-semibold text-white">Maya</span> Added to the report. Nice find, team. ✦
          </p>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.02] px-2 py-1.5 text-[8px] text-slate-500">
        <MessageSquare className="h-2.5 w-2.5" aria-hidden="true" /> Write a comment…
      </div>
    </PreviewShell>
  );
}

export function SecurityPreview() {
  const [sso, setSso] = useState(true);
  const [audit, setAudit] = useState(true);
  const [residency, setResidency] = useState(false);
  const settings = [
    { label: "Single sign-on (SAML)", detail: "Okta · enforced", value: sso, set: setSso },
    { label: "Audit log retention", detail: "365 days", value: audit, set: setAudit },
    { label: "EU data residency", detail: "Frankfurt region", value: residency, set: setResidency },
  ];

  return (
    <PreviewShell title="Security controls" subtitle="Admin settings">
      <div className="mt-3 flex items-center gap-3 rounded-lg border border-emerald-400/20 bg-emerald-400/8 p-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[10px] font-semibold text-white">Security score 94/100</p>
          <p className="text-[8px] text-slate-400">All critical controls are enabled.</p>
        </div>
      </div>
      <div className="mt-2.5 space-y-1.5">
        {settings.map((setting) => (
          <div
            key={setting.label}
            className="flex items-center justify-between gap-3 rounded-lg border border-white/8 bg-white/[0.03] p-2"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/6 text-slate-300">
                <Fingerprint className="h-3 w-3" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[8.5px] font-medium text-white">{setting.label}</p>
                <p className="truncate text-[8px] text-slate-500">{setting.detail}</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={setting.value}
              aria-label={`Toggle ${setting.label}`}
              onClick={() => setting.set(!setting.value)}
              className={cn(
                "relative h-4 w-7 shrink-0 rounded-full transition-colors",
                setting.value ? "bg-violet-500" : "bg-slate-700",
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all",
                  setting.value ? "left-3.5" : "left-0.5",
                )}
              />
            </button>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-1.5 text-[8px] text-slate-500">
        <Bot className="h-2.5 w-2.5" aria-hidden="true" /> Last security review: 2 hours ago
      </div>
    </PreviewShell>
  );
}

export const FEATURE_PREVIEWS = {
  analytics: <AnalyticsPreview />,
  automation: <WorkflowPreview />,
  collaboration: <CollaborationPreview />,
  security: <SecurityPreview />,
};
