import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

type FAQSectionProps = {
  items: AccordionItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
  id?: string;
  showContact?: boolean;
};

export function FAQSection({
  items,
  eyebrow = "Answers, not fine print",
  title = "Frequently asked questions",
  description = "Everything you need to know before you get started. Still curious? Our team is one message away.",
  id = "faq",
  showContact = true,
}: FAQSectionProps) {
  return (
    <section id={id} className="shell scroll-mt-28 py-16 sm:py-20">
      <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            align="left"
            className="max-w-md"
          />
          {showContact && (
            <div className="mt-7 rounded-2xl border border-line bg-surface p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand/12 text-brand-light">
                <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm font-semibold text-ink">Still have a question?</p>
              <p className="mt-1 text-xs leading-5 text-muted">
                Talk to a real human — no ticket maze, no chatbot loops.
              </p>
              <Button variant="secondary" size="sm" className="mt-4" to="/contact" icon={ArrowRight}>
                Contact the team
              </Button>
            </div>
          )}
        </Reveal>

        <Reveal delay={0.08}>
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
