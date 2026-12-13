import {
  BarChart3,
  Bell,
  Bot,
  ChartLine,
  Clock,
  FileText,
  Fingerprint,
  Gauge,
  Globe2,
  KeyRound,
  Layers,
  Plug,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type Feature = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  bullets: string[];
  accent: "violet" | "cyan" | "amber" | "emerald";
};

export const FEATURES: Feature[] = [
  {
    id: "smart-analytics",
    title: "Smart Analytics",
    description:
      "See what is moving the business without wrestling with spreadsheets. Live dashboards surface the signals that matter.",
    icon: BarChart3,
    bullets: ["Live metrics", "Custom dashboards", "Cohort analysis"],
    accent: "violet",
  },
  {
    id: "team-collaboration",
    title: "Team Collaboration",
    description:
      "Bring comments, decisions and context into one shared workspace so your team stops rewriting the same update.",
    icon: Users,
    bullets: ["Shared views", "Inline comments", "Role permissions"],
    accent: "cyan",
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation",
    description:
      "Replace repetitive handoffs with reliable automations. Build a flow once and let your team focus on higher-leverage work.",
    icon: Workflow,
    bullets: ["Visual builder", "Smart triggers", "Approval chains"],
    accent: "emerald",
  },
  {
    id: "advanced-security",
    title: "Advanced Security",
    description:
      "Protect every workspace with enterprise-grade controls, encrypted data and auditable access at every level.",
    icon: ShieldCheck,
    bullets: ["SSO & SCIM", "Audit logs", "SOC 2 controls"],
    accent: "amber",
  },
  {
    id: "real-time-reporting",
    title: "Real-Time Reporting",
    description:
      "Turn a live dataset into a board-ready narrative. Schedule reports that arrive before anyone has to ask.",
    icon: FileText,
    bullets: ["Scheduled reports", "CSV export", "Executive digests"],
    accent: "cyan",
  },
  {
    id: "custom-integrations",
    title: "Custom Integrations",
    description:
      "Connect the tools your team already loves. Sync product, revenue and customer data without writing middleware.",
    icon: Plug,
    bullets: ["150+ connectors", "Open API", "Webhooks"],
    accent: "violet",
  },
];

export type FeatureDetail = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
  points: { title: string; description: string; icon: LucideIcon }[];
  metric: { label: string; value: string; change: string };
  preview: "analytics" | "automation" | "collaboration" | "security";
};

export const FEATURE_DETAILS: FeatureDetail[] = [
  {
    id: "analytics",
    eyebrow: "Analytics",
    title: "Every signal, distilled into a decision.",
    description:
      "Go deeper than page views. SaaSFlow connects product usage, revenue and customer health into one clear picture — then tells you where to look next.",
    icon: ChartLine,
    points: [
      { title: "Live product metrics", description: "Track activation, retention and expansion as they happen.", icon: Gauge },
      { title: "Anomaly detection", description: "Get a heads-up when a core metric moves unexpectedly.", icon: Bell },
      { title: "Cohort intelligence", description: "Compare behaviours across plans, regions and segments.", icon: Layers },
    ],
    metric: { label: "Weekly active teams", value: "12,840", change: "+18.2%" },
    preview: "analytics",
  },
  {
    id: "automation",
    eyebrow: "Automation",
    title: "Let the busywork run itself.",
    description:
      "A visual workflow builder built for operators, not engineers. Trigger a flow from any event, add human approvals, and keep every action traceable.",
    icon: Bot,
    points: [
      { title: "Visual flow builder", description: "Drag, connect and launch a workflow in under five minutes.", icon: Workflow },
      { title: "Conditional logic", description: "Route work by plan, owner, score or any custom property.", icon: Target },
      { title: "Human in the loop", description: "Add approvals where judgement matters most.", icon: Users },
    ],
    metric: { label: "Hours saved each week", value: "6.4", change: "+2.1h" },
    preview: "automation",
  },
  {
    id: "collaboration",
    eyebrow: "Collaboration",
    title: "One source of truth for your whole team.",
    description:
      "Stop stitching context together across chat threads and docs. Give every teammate the same live view, with conversations attached to the work.",
    icon: Users,
    points: [
      { title: "Shared dashboards", description: "Create role-specific views your team can trust.", icon: Layers },
      { title: "Contextual comments", description: "Discuss a metric right next to its source data.", icon: Sparkles },
      { title: "Granular permissions", description: "Control access by workspace, team or individual.", icon: KeyRound },
    ],
    metric: { label: "Faster handoffs", value: "42%", change: "+8.6%" },
    preview: "collaboration",
  },
  {
    id: "security",
    eyebrow: "Security",
    title: "Built for the standards your buyers expect.",
    description:
      "Security is a product feature, not a checkbox. SaaSFlow is designed around least privilege, encrypted data and traceable access from day one.",
    icon: Fingerprint,
    points: [
      { title: "SSO & SCIM", description: "Provision and de-provision access from your identity provider.", icon: ShieldCheck },
      { title: "Full audit trail", description: "Searchable records of every sensitive event.", icon: Clock },
      { title: "Data residency", description: "Choose where your workspace data is stored.", icon: Globe2 },
    ],
    metric: { label: "Platform uptime", value: "99.99%", change: "SLA" },
    preview: "security",
  },
];

export const FEATURE_GROUPS = [
  {
    title: "Build momentum",
    description: "The essentials for teams shipping their next stage of growth.",
    icon: Rocket,
    items: ["Interactive dashboards", "Visual workflow builder", "Team workspaces", "50+ report templates"],
  },
  {
    title: "Work together",
    description: "Collaboration that keeps everyone aligned without another meeting.",
    icon: Users,
    items: ["Shared live views", "Inline comments", "Guest access", "Weekly digests"],
  },
  {
    title: "Stay in control",
    description: "The confidence and controls needed as your team scales.",
    icon: Zap,
    items: ["Role-based access", "Audit history", "Encrypted exports", "Custom retention"],
  },
];

export const REPORTING_FEATURES = [
  { label: "Custom metric builder", icon: TrendingUp },
  { label: "Scheduled exports", icon: FileText },
  { label: "Data freshness alerts", icon: Bell },
  { label: "Open REST API", icon: Globe2 },
  { label: "Unlimited dashboards", icon: Layers },
  { label: "Anomaly alerts", icon: ShieldCheck },
];
