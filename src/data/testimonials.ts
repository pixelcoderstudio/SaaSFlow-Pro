import { IMAGES } from "./images";

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
  metric: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Maya Chen",
    role: "VP of Growth",
    company: "Northstar Labs",
    quote:
      "SaaSFlow replaced three tools and a Monday spreadsheet ritual. Our leadership meeting now starts with the same numbers everyone trusts.",
    avatar: IMAGES.avatarMaya,
    rating: 5,
    metric: "3 tools consolidated",
  },
  {
    name: "Daniel Foster",
    role: "Co-founder & CTO",
    company: "Lumina",
    quote:
      "We shipped our first automation in an afternoon. The workflow builder is genuinely intuitive, and the audit trail makes security reviews painless.",
    avatar: IMAGES.avatarDaniel,
    rating: 5,
    metric: "6.4 hrs saved weekly",
  },
  {
    name: "Elena Rossi",
    role: "Head of Product",
    company: "Vertexa",
    quote:
      "The dashboards are beautiful, but the real win is clarity. I can answer a customer-health question in seconds instead of asking an analyst.",
    avatar: IMAGES.avatarElena,
    rating: 5,
    metric: "+42% faster handoffs",
  },
  {
    name: "Marcus Reed",
    role: "Director of Operations",
    company: "Cobalt & Co.",
    quote:
      "Onboarding took less than a day. The team actually uses it, which is the only product metric that has ever mattered to me.",
    avatar: IMAGES.avatarMarcus,
    rating: 5,
    metric: "92% team adoption",
  },
];

export const HOME_FAQS = [
  {
    question: "What exactly is SaaSFlow?",
    answer:
      "SaaSFlow is an analytics and workflow workspace for modern teams. It brings product signals, reporting and automation into one calm place. In this template, all product functionality is represented by demo UI and sample data.",
  },
  {
    question: "Is this template connected to a real backend?",
    answer:
      "No. SaaSFlow Pro is intentionally frontend-only. Forms show clear demo confirmations, and there is no database, authentication service or server-side API included.",
  },
  {
    question: "Can I use the template for a commercial project?",
    answer:
      "The template is designed for commercial projects sold by PixelCoderStudio. Check the license included with your purchase. Demo names, metrics and testimonials should be replaced with your own content.",
  },
  {
    question: "Does SaaSFlow support dark and light mode?",
    answer:
      "Yes. The entire template ships with a carefully tuned dark theme and a complete light theme. The choice is stored in localStorage and falls back to your operating system preference.",
  },
  {
    question: "How do I change the brand colors?",
    answer:
      "All core colors are defined as CSS custom properties in src/index.css and semantic Tailwind tokens. Update the variables once and every page, button, chart accent and gradient follows.",
  },
  {
    question: "Is the site accessible and responsive?",
    answer:
      "The layout is built mobile-first with semantic landmarks, visible focus states, keyboard-friendly controls and reduced-motion support. Tables can be scrolled horizontally on smaller screens.",
  },
  {
    question: "Do you offer migrations from another tool?",
    answer:
      "The Enterprise path includes a guided migration. This is illustrative template copy — connect the sales CTA to your real workflow when you deploy your own product.",
  },
  {
    question: "Where can I get help with customization?",
    answer:
      "Start with the README at the project root. It covers folder structure, brand tokens, navigation, pricing, blog data, images, deployment and how the frontend-only demo interactions work.",
  },
];

export const CONTACT_FAQS = [
  {
    question: "Is the contact form connected to email?",
    answer:
      "Not yet — and that is intentional. This template has no backend. The form validates your input and shows a demo confirmation. A developer can connect it to any form service of their choice.",
  },
  {
    question: "How quickly will I hear back?",
    answer:
      "This is a template preview, so no message is actually sent. A real deployment of SaaSFlow typically replies within one business day, with priority support available on Enterprise.",
  },
  {
    question: "Can I book a product walkthrough?",
    answer:
      "Use the subject field to describe what you need. In a live deployment, that form submission would flow into your CRM and trigger a scheduling link. Here, it demonstrates the complete front-end experience.",
  },
  {
    question: "Do you support international teams?",
    answer:
      "Yes. The template is content-ready for international messaging, with flexible data centers and multiple currencies expected in an Enterprise engagement. Sample contact details are fictional.",
  },
  {
    question: "I found a bug in the template. Where do I report it?",
    answer:
      "This preview does not include a support desk. For a purchased template, use the support channel provided by PixelCoderStudio and include your browser, route and reproduction steps.",
  },
];
