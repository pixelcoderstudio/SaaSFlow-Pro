import { ArrowRight, FileText, ShieldCheck } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
import { LEGAL_LINKS } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils/cn";

type LegalDocument = {
  title: string;
  eyebrow: string;
  description: string;
  updated: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const DOCUMENTS: Record<string, LegalDocument> = {
  privacy: {
    title: "Privacy policy",
    eyebrow: "Legal · privacy",
    description:
      "A plain-language sample privacy policy for the SaaSFlow template. Replace it with your own reviewed policy before launch.",
    updated: "Last updated: February 2026 · sample template copy",
    sections: [
      {
        heading: "A quick, important note",
        paragraphs: [
          "This is illustrative legal copy included for layout purposes. It is not legal advice and it does not describe a live service. SaaSFlow Pro is a frontend-only template with no backend, database or analytics service connected.",
          "Before using this template commercially, ask a qualified professional to prepare a privacy policy that reflects your actual data practices, jurisdiction and third-party tools.",
        ],
      },
      {
        heading: "Information this demo does not collect",
        paragraphs: [
          "The template does not transmit, store or process the information entered into its demo forms. Contact, newsletter and authentication forms validate input in the browser and show a demo confirmation only.",
          "The only browser-side storage used is a theme preference in localStorage, keyed as “saasflow-theme”. It never leaves your browser.",
        ],
      },
      {
        heading: "Cookies and analytics",
        paragraphs: [
          "No analytics, advertising or tracking scripts are included by default. If you add a provider such as Plausible, Fathom or Google Analytics, update this section and add the appropriate consent flow for your audience.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Sample contact details are provided for demonstration only. Replace the address, email and phone number in src/data/site.ts with your own details before publishing.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of use",
    eyebrow: "Legal · terms",
    description:
      "Sample terms for the SaaSFlow website template. Authored as a starting point rather than a finished legal agreement.",
    updated: "Last updated: February 2026 · sample template copy",
    sections: [
      {
        heading: "Using this template",
        paragraphs: [
          "SaaSFlow Pro is a website template sold by PixelCoderStudio. Your rights to use, modify and distribute it depend on the license you received with your purchase. This page is sample copy and is not the license itself.",
          "All company names, team members, customer stories, metrics, articles and contact details in the demo are fictional and provided as replaceable sample content.",
        ],
      },
      {
        heading: "Demo functionality",
        paragraphs: [
          "Forms are frontend demonstrations. No authentication, payments, email delivery, CRM sync or data storage is included. The template’s authentication dialogs intentionally explain that no account is created.",
          "You are responsible for connecting and securing any third-party service you add to the template, including compliance with applicable privacy and consumer laws.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The template code is provided for use under the applicable PixelCoderStudio license. Demo photography is sourced from Pexels under the Pexels license. Open-source dependencies retain their own licenses.",
        ],
      },
      {
        heading: "No warranty",
        paragraphs: [
          "The template is provided as-is for evaluation and customization. Replace the illustrative content and obtain professional review before relying on it in production.",
        ],
      },
    ],
  },
  licenses: {
    title: "Licenses & credits",
    eyebrow: "Legal · licenses",
    description:
      "A transparent list of the third-party libraries, icons and photography used to build SaaSFlow Pro.",
    updated: "Last updated: February 2026",
    sections: [
      {
        heading: "Open-source dependencies",
        paragraphs: [
          "React and React DOM are licensed under the MIT License. React Router DOM, Tailwind CSS, Framer Motion, Recharts and Lucide React are used under their respective open-source licenses. No paid or proprietary runtime dependency is required.",
        ],
      },
      {
        heading: "Photography",
        paragraphs: [
          "Demo photography is supplied by Pexels contributors under the Pexels license, which allows free commercial use without attribution. For a commercial product, we still recommend replacing demo imagery with your own brand photography or a licensed library that matches your brand.",
          "Images are loaded from Pexels and are accompanied by a branded gradient fallback if a request fails. All image URLs are centralized in src/data/images.ts.",
        ],
      },
      {
        heading: "Icons and typography",
        paragraphs: [
          "Icons are provided by Lucide under the ISC License. Inter and Manrope are loaded from Google Fonts under the SIL Open Font License. You may self-host these fonts for improved privacy and performance.",
        ],
      },
      {
        heading: "Demo content",
        paragraphs: [
          "Company names, people, testimonials, pricing, metrics and articles are fictional. They are included solely to demonstrate the template’s layout and interactions, and should be replaced before launch.",
        ],
      },
    ],
  },
};

export function Legal() {
  const { type } = useParams();
  const document = DOCUMENTS[type ?? "privacy"] ?? DOCUMENTS.privacy;

  usePageMeta(document.title, document.description);

  return (
    <>
      <PageHero eyebrow={document.eyebrow} title={document.title} description={document.description}>
        <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[10px] text-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" />
          {document.updated}
        </div>
      </PageHero>

      <section className="shell pb-20">
        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <p className="text-[10px] font-bold tracking-[0.14em] text-muted uppercase">Legal pages</p>
            <nav aria-label="Legal pages" className="mt-3 space-y-1">
              {LEGAL_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] font-medium transition-colors",
                    link.to.endsWith(type ?? "privacy")
                      ? "bg-brand/10 text-ink"
                      : "text-muted hover:bg-surface-2 hover:text-ink",
                  )}
                  aria-current={link.to.endsWith(type ?? "privacy") ? "page" : undefined}
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" /> {link.label}
                </Link>
              ))}
            </nav>
            <Button to="/contact" size="sm" variant="secondary" className="mt-4" icon={ArrowRight} fullWidth>
              Ask a question
            </Button>
          </aside>

          <div className="max-w-3xl rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-brand/20 bg-brand/6 px-4 py-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden="true" />
              <p className="text-[10.5px] leading-5 text-muted">
                Sample document. Replace with your own legally reviewed policy before launching a commercial site.
              </p>
            </div>
            <div className="prose-flow">
              {document.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </section>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-line pt-5 sm:flex-row sm:items-center">
              <p className="text-[10px] text-muted">Questions about this sample? Start with the README.</p>
              <Button to="/contact" size="sm" variant="secondary" icon={ArrowRight}>
                Contact us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
