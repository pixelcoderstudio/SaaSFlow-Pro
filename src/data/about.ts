import { Compass, HeartHandshake, Lightbulb, ShieldCheck, Sparkles, Target, Users } from "lucide-react";
import { IMAGES } from "./images";

export const TEAM = [
  {
    name: "Maya Chen",
    role: "Co-founder & CEO",
    bio: "Product leader turned founder. Maya is obsessed with turning complex data into calm, confident decisions.",
    image: IMAGES.avatarMaya,
    department: "Leadership",
  },
  {
    name: "Daniel Foster",
    role: "Co-founder & CTO",
    bio: "Engineer at heart. Daniel leads platform architecture, security and the occasional Friday demo.",
    image: IMAGES.avatarDaniel,
    department: "Engineering",
  },
  {
    name: "Elena Rossi",
    role: "VP of Design",
    bio: "Design systems thinker with a soft spot for micro-interactions that make software feel human.",
    image: IMAGES.avatarElena,
    department: "Design",
  },
  {
    name: "Marcus Reed",
    role: "Head of Customer Success",
    bio: "Marcus helps teams turn first-week curiosity into lasting habits, one thoughtful onboarding at a time.",
    image: IMAGES.avatarMarcus,
    department: "Customer",
  },
];

export const VALUES = [
  {
    title: "Clarity over noise",
    description:
      "We earn attention by making difficult things feel simple. Every screen should answer a question, not add another one.",
    icon: Compass,
  },
  {
    title: "Build in the open",
    description:
      "We share early, invite feedback and treat our roadmap as a conversation with the people who use the product.",
    icon: Users,
  },
  {
    title: "Sweat the details",
    description:
      "Craft is a form of respect. We care about the last five percent because that is where trust is usually built.",
    icon: Sparkles,
  },
  {
    title: "Earn trust daily",
    description:
      "Security, privacy and honest pricing are not features we add later. They are the foundation we build on.",
    icon: ShieldCheck,
  },
];

export const MILESTONES = [
  {
    year: "2019",
    title: "A spreadsheet and an idea",
    description:
      "Maya and Daniel prototype a clearer way to review product metrics after one too many crowded spreadsheets.",
  },
  {
    year: "2020",
    title: "First 50 teams",
    description:
      "SaaSFlow opens to early design partners. The little feedback loop becomes the product's north star.",
  },
  {
    year: "2021",
    title: "Automation arrives",
    description:
      "The visual workflow builder launches, helping teams replace repetitive reporting rituals with reliable flows.",
  },
  {
    year: "2023",
    title: "Built for scale",
    description:
      "SSO, audit logs and granular permissions ship alongside our first enterprise customers and a growing remote team.",
  },
  {
    year: "2025",
    title: "Ten thousand strong",
    description:
      "The community crosses 10,000 active users. We celebrate by asking them what we should build next.",
  },
  {
    year: "2026",
    title: "The next chapter",
    description:
      "SaaSFlow becomes a complete operating layer for modern teams — still small enough to care about every workspace.",
  },
];

export const MISSION_VISION = [
  {
    label: "Our mission",
    title: "Make clarity a default, not a luxury.",
    description:
      "We build software that helps teams understand what is happening, decide what matters and move forward with confidence.",
    icon: Target,
    points: ["Thoughtful by default", "Transparent pricing", "Human support"],
  },
  {
    label: "Our vision",
    title: "A calmer way to run ambitious teams.",
    description:
      "We imagine a working world where data is approachable, progress is visible and teams spend less energy proving they are busy.",
    icon: Lightbulb,
    points: ["Connected workspaces", "Responsible AI", "Global by design"],
  },
];

export const ABOUT_STATS = [
  { value: 10, suffix: "K+", label: "Active users" },
  { value: 500, suffix: "+", label: "Customers" },
  { value: 99.9, suffix: "%", label: "Platform uptime", decimals: 1 },
  { value: 24, suffix: "/7", label: "Support coverage" },
];

export const CULTURE_POINTS = [
  { label: "Remote-first", detail: "A distributed team across 12 time zones", icon: HeartHandshake },
  { label: "Learning budget", detail: "$2k per person, every year", icon: Lightbulb },
  { label: "Deep work", detail: "No-meeting Wednesdays, by design", icon: Target },
];
