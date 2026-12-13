import {
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Code2,
  Cpu,
  Globe2,
  Layers,
  LayoutGrid,
  type LucideIcon,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  UsersRound,
  Workflow,
  Zap,
} from "lucide-react";

export const SITE = {
  name: "SaaSFlow",
  product: "SaaSFlow Pro",
  studio: "PixelCoderStudio",
  tagline: "Build smarter. Grow faster.",
  email: "hello@saasflow.com",
  phone: "+1 (415) 555-0138",
  address: "548 Market Street, Suite 42, San Francisco, CA 94104",
  demoNote:
    "SaaSFlow Pro is a frontend-only template. All names, companies and metrics are illustrative demo content.",
};

export const NAV_LINKS: { label: string; to: string }[] = [
  { label: "Home", to: "/" },
  { label: "Features", to: "/features" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export type NavLink = (typeof NAV_LINKS)[number];

export const FOOTER_GROUPS: {
  title: string;
  links: { label: string; to: string }[];
}[] = [
  {
    title: "Product",
    links: [
      { label: "Overview", to: "/features" },
      { label: "Pricing", to: "/pricing" },
      { label: "Integrations", to: "/features#integrations" },
      { label: "Security", to: "/features#security" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", to: "/about" },
      { label: "Blog", to: "/blog" },
      { label: "Contact", to: "/contact" },
      { label: "Careers", to: "/about#careers" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help center", to: "/contact#faq" },
      { label: "Product tour", to: "/features#showcase" },
      { label: "Pricing FAQ", to: "/pricing#faq" },
      { label: "Article library", to: "/blog" },
    ],
  },
];

export const LEGAL_LINKS = [
  { label: "Privacy", to: "/legal/privacy" },
  { label: "Terms", to: "/legal/terms" },
  { label: "Licenses", to: "/legal/licenses" },
];

export const SOCIALS: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "X (Twitter)", href: "https://x.com", icon: MessageCircle },
  { label: "LinkedIn", href: "https://linkedin.com", icon: UsersRound },
  { label: "GitHub", href: "https://github.com", icon: Code2 },
];

export const TRUSTED_COMPANIES = [
  { name: "Northstar", icon: Sparkles },
  { name: "Lumina", icon: Layers },
  { name: "Vertexa", icon: Cpu },
  { name: "Cobalt", icon: LayoutGrid },
  { name: "Arcadia", icon: Globe2 },
  { name: "Nimbus", icon: Zap },
];

export const HERO_STATS = [
  { value: 10, suffix: "K+", label: "Active users" },
  { value: 99.9, suffix: "%", label: "Uptime", decimals: 1 },
  { value: 4.9, suffix: "/5", label: "Customer rating", decimals: 1 },
  { value: 150, suffix: "+", label: "Integrations" },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Create your account",
    description:
      "Start with a company email and an empty canvas. No credit card, no complex setup call, no waiting for approval.",
    icon: Users,
    points: ["Free 14-day Pro trial", "Guided onboarding"],
  },
  {
    step: "02",
    title: "Configure your workspace",
    description:
      "Connect your tools, invite teammates and shape dashboards around the metrics your team actually follows.",
    icon: Workflow,
    points: ["150+ integrations", "Role-based permissions"],
  },
  {
    step: "03",
    title: "Track your progress",
    description:
      "Turn live signals into clear decisions with automated insights, scheduled reports and goal tracking.",
    icon: BarChart3,
    points: ["Live analytics", "Automated reports"],
  },
];

export const INTEGRATIONS = [
  { name: "Slack", category: "Communication", letter: "S" },
  { name: "Notion", category: "Knowledge", letter: "N" },
  { name: "GitHub", category: "Engineering", letter: "G" },
  { name: "Figma", category: "Design", letter: "F" },
  { name: "Stripe", category: "Billing", letter: "St" },
  { name: "HubSpot", category: "CRM", letter: "H" },
  { name: "Linear", category: "Planning", letter: "L" },
  { name: "Google Drive", category: "Storage", letter: "D" },
  { name: "Zapier", category: "Automation", letter: "Z" },
  { name: "Intercom", category: "Support", letter: "I" },
  { name: "Loom", category: "Video", letter: "L" },
  { name: "Snowflake", category: "Data", letter: "S" },
];

export const CONTACT_CHANNELS = [
  {
    title: "Visit our studio",
    value: "548 Market Street, Suite 42\nSan Francisco, CA 94104",
    helper: "Demo address for template preview.",
    icon: MapPin,
  },
  {
    title: "Email us",
    value: SITE.email,
    helper: "Typical reply within one business day.",
    icon: Mail,
  },
  {
    title: "Call us",
    value: SITE.phone,
    helper: "Demo phone number for template preview.",
    icon: Phone,
  },
  {
    title: "Talk to sales",
    value: "Enterprise & custom plans",
    helper: "Let's map SaaSFlow to your workflow.",
    icon: Briefcase,
  },
];

export const BUSINESS_HOURS = [
  { day: "Monday — Friday", hours: "9:00 AM — 6:00 PM PT" },
  { day: "Saturday", hours: "10:00 AM — 2:00 PM PT" },
  { day: "Sunday", hours: "Closed" },
  { day: "Priority support", hours: "24/7 on Enterprise" },
];

export const PLATFORM_BADGES = [
  { label: "Built with React", icon: Code2 },
  { label: "Tailwind CSS", icon: Layers },
  { label: "Responsive", icon: LayoutGrid },
  { label: "No database", icon: ShieldCheck },
  { label: "SEO ready", icon: Building2 },
  { label: "Documented", icon: BookOpen },
];
