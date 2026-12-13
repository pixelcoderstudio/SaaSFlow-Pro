export type Plan = {
  id: "starter" | "professional" | "enterprise";
  name: string;
  tagline: string;
  monthly: number;
  yearly: number;
  featured?: boolean;
  cta: string;
  ctaType: "signup" | "sales";
  features: string[];
};

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For individuals and small teams validating an idea.",
    monthly: 0,
    yearly: 0,
    cta: "Get started",
    ctaType: "signup",
    features: [
      "Up to 5 projects",
      "Core analytics dashboard",
      "2 workspace seats",
      "10 automations / month",
      "Community support",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    tagline: "For growing teams that need a reliable source of truth.",
    monthly: 29,
    yearly: 23,
    featured: true,
    cta: "Start 14-day trial",
    ctaType: "signup",
    features: [
      "Unlimited projects",
      "Advanced analytics & goals",
      "Up to 20 workspace seats",
      "Unlimited automations",
      "150+ integrations",
      "Priority email support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For teams with advanced security and scale requirements.",
    monthly: 79,
    yearly: 63,
    cta: "Talk to sales",
    ctaType: "sales",
    features: [
      "Everything in Professional",
      "Unlimited seats & workspaces",
      "SSO, SCIM & audit logs",
      "Custom data retention",
      "Dedicated success manager",
      "99.9% uptime SLA",
    ],
  },
];

export const PLAN_INCLUDES = [
  "14-day Pro trial",
  "No credit card required",
  "Cancel anytime",
  "Secure by default",
];

export type ComparisonValue = boolean | string;

export type ComparisonRow = {
  label: string;
  starter: ComparisonValue;
  professional: ComparisonValue;
  enterprise: ComparisonValue;
  section?: boolean;
};

export const PRICING_COMPARISON: ComparisonRow[] = [
  { label: "Workspace & projects", starter: "", professional: "", enterprise: "", section: true },
  { label: "Projects", starter: "5", professional: "Unlimited", enterprise: "Unlimited" },
  { label: "Workspace seats", starter: "2", professional: "20", enterprise: "Unlimited" },
  { label: "Dashboards", starter: "3", professional: "Unlimited", enterprise: "Unlimited" },
  { label: "Data history", starter: "30 days", professional: "12 months", enterprise: "Custom" },
  { label: "Analytics & automation", starter: "", professional: "", enterprise: "", section: true },
  { label: "Advanced analytics", starter: false, professional: true, enterprise: true },
  { label: "Workflow automations", starter: "10 / mo", professional: "Unlimited", enterprise: "Unlimited" },
  { label: "Custom reports", starter: false, professional: true, enterprise: true },
  { label: "Anomaly alerts", starter: false, professional: true, enterprise: true },
  { label: "Integrations", starter: "10", professional: "150+", enterprise: "150+ & API" },
  { label: "Security & support", starter: "", professional: "", enterprise: "", section: true },
  { label: "SSO & SCIM", starter: false, professional: false, enterprise: true },
  { label: "Audit logs", starter: false, professional: false, enterprise: true },
  { label: "Support", starter: "Community", professional: "Priority email", enterprise: "Dedicated CSM" },
  { label: "Uptime SLA", starter: false, professional: false, enterprise: "99.9%" },
];

export const PRICING_FAQS = [
  {
    question: "Is there really a free plan?",
    answer:
      "Yes. Starter is free forever for up to two seats and five projects. It is a great way to evaluate the workspace before upgrading. This template's plan data is illustrative and can be edited in one data file.",
  },
  {
    question: "How does the annual discount work?",
    answer:
      "Choosing yearly billing applies a 20% discount and charges the annual amount once. For example, Professional is $29 per month on monthly billing or $23 per month when billed yearly ($276 per year).",
  },
  {
    question: "Can I change plans later?",
    answer:
      "Absolutely. Upgrades take effect immediately and can be prorated. Downgrades take effect at the end of your current billing cycle. In this template, plan selection is demo UI only.",
  },
  {
    question: "What happens after my trial ends?",
    answer:
      "The Professional trial lasts 14 days and requires no card. If you do not upgrade, your workspace moves to the Starter plan and your data remains available on the free tier.",
  },
  {
    question: "Do you offer team or education discounts?",
    answer:
      "The template includes a sales contact path you can connect to your own process. A real SaaSFlow deployment could offer discounts for registered nonprofits, students and early-stage teams.",
  },
  {
    question: "What is included with Enterprise?",
    answer:
      "Enterprise includes unlimited seats, SSO and SCIM, audit logs, custom retention, a 99.9% uptime SLA and a dedicated success manager. Contact sales from the enterprise card to start that conversation.",
  },
];
