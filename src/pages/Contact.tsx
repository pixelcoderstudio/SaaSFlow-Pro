import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
import { BUSINESS_HOURS, CONTACT_CHANNELS, SITE } from "@/data/site";
import { CONTACT_FAQS } from "@/data/testimonials";
import { IMAGES } from "@/data/images";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { cn } from "@/utils/cn";

type FormState = { name: string; email: string; subject: string; message: string };
type FormErrors = Partial<Record<keyof FormState, string>>;

const fieldOrder: (keyof FormState)[] = ["name", "email", "subject", "message"];

const QUICK_TOPICS = [
  {
    label: "Product walkthrough",
    subject: "Requesting a guided product walkthrough",
    message:
      "We are evaluating SaaSFlow for our product and operations team and would love a 20-minute walkthrough of analytics and workflow automation.",
  },
  {
    label: "Enterprise & SSO",
    subject: "Enterprise plan & security review enquiry",
    message:
      "We would like to learn more about Enterprise SAML SSO, SCIM provisioning, EU data residency, and volume seat pricing.",
  },
  {
    label: "Billing & plans",
    subject: "Question about annual billing & seat limits",
    message:
      "Could you clarify how workspace seats are billed when we add seasonal collaborators mid-quarter?",
  },
  {
    label: "Partnership",
    subject: "Integration & agency partnership opportunity",
    message:
      "We help SaaS companies implement analytics stacks and would love to explore a partner arrangement with SaaSFlow.",
  },
] as const;

export function Contact() {
  usePageMeta(
    "Contact",
    "Get in touch with the SaaSFlow team. This contact form is a frontend-only demo with validation and a clear demo confirmation — no message is sent.",
  );

  const [searchParams] = useSearchParams();
  const plan = searchParams.get("plan") ?? searchParams.get("topic");
  const isEnterprise = plan === "enterprise";

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: isEnterprise ? "Enterprise plan enquiry" : plan === "careers" ? "Careers at SaaSFlow" : "",
    message: isEnterprise
      ? "We would like to learn more about Enterprise security, onboarding and volume pricing for our team."
      : "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (form.subject.trim().length < 3) next.subject = "Please add a short subject.";
    if (form.message.trim().length < 20) next.message = "Please add at least 20 characters so we can help properly.";
    return next;
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = fieldOrder.find((field) => nextErrors[field]);
      if (firstInvalid) document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setErrors({});
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={
          <>
            Let&apos;s start a
            <br />
            <span className="gradient-text">good conversation.</span>
          </>
        }
        description="Questions about the product, plans or this template? Tell us what you are working on. We read every thoughtful note — even in a demo."
      >
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[11px] text-muted">
          <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
            <Mail className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" /> {SITE.email}
          </a>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" /> Replies within one business day
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" /> Demo form · no data sent
          </span>
        </div>
      </PageHero>

      <section className="shell pb-14 sm:pb-20">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          {/* Information */}
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              {CONTACT_CHANNELS.map((channel, index) => (
                <Reveal key={channel.title} delay={index * 0.04}>
                  <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10 text-brand-light">
                      <channel.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 font-display text-[12.5px] font-bold text-ink">{channel.title}</h2>
                    <p className="mt-1.5 whitespace-pre-line text-[11.5px] font-medium leading-5 text-ink/85">{channel.value}</p>
                    <p className="mt-1 text-[9.5px] leading-4 text-muted">{channel.helper}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan/10 text-cyan-700 dark:text-cyan-300">
                    <Clock3 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2 className="font-display text-[13px] font-bold text-ink">Business hours</h2>
                </div>
                <dl className="mt-3.5 divide-y divide-line">
                  {BUSINESS_HOURS.map((item) => (
                    <div key={item.day} className="flex items-center justify-between gap-3 py-2 text-[10.5px]">
                      <dt className="text-muted">{item.day}</dt>
                      <dd className="text-right font-medium text-ink">{item.hours}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 text-[9.5px] leading-4 text-muted">Times shown in Pacific Time. Demo schedule for preview.</p>
              </div>
            </Reveal>

            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-line">
                <ImageWithFallback
                  src={IMAGES.openOffice}
                  alt="The bright, open SaaSFlow studio in San Francisco — demo office photo"
                  className="aspect-[16/9] w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050812]/85 via-[#050812]/15 to-transparent" aria-hidden="true" />
                <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg border border-white/15 bg-[#080b18]/55 px-2.5 py-1.5 text-white backdrop-blur-md">
                  <MapPin className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  <span className="text-[9.5px] font-medium">San Francisco HQ · demo photo</span>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="flex items-start gap-2.5 rounded-xl border border-brand/20 bg-brand/6 p-4">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden="true" />
                <p className="text-[10.5px] leading-5 text-muted">
                  <span className="font-semibold text-ink">Frontend-only template.</span> Contact details, hours and the
                  form are demo content. Connect your own form provider, email service or CRM when you deploy.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-[22px] border border-line bg-surface p-5 shadow-[0_30px_70px_-45px_rgba(2,6,23,0.5)] sm:p-7">
              <div className="pointer-events-none absolute -top-20 -right-10 h-48 w-48 rounded-full bg-brand/15 blur-[60px]" aria-hidden="true" />

              {submitted ? (
                <div className="relative flex min-h-[520px] flex-col items-center justify-center py-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-success/30 bg-success/10 text-success">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-[10px] font-bold tracking-[0.16em] text-success uppercase">Demo confirmation</p>
                  <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.035em] text-ink">
                    Your message looks great.
                  </h2>
                  <p className="mx-auto mt-3 max-w-sm text-[12.5px] leading-6 text-muted">
                    But it was <span className="font-semibold text-ink">not actually sent</span> — this template has no
                    backend, database or email service. A developer can connect this validated form to any form endpoint.
                  </p>
                  <div className="mt-5 w-full max-w-sm rounded-xl border border-line bg-surface-2 p-4 text-left">
                    <p className="text-[9px] font-bold tracking-[0.12em] text-muted uppercase">Demo summary</p>
                    <dl className="mt-2 space-y-1.5 text-[11px]">
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted">From</dt>
                        <dd className="text-right font-medium text-ink">{form.name}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted">Email</dt>
                        <dd className="truncate text-right font-medium text-ink">{form.email}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted">Subject</dt>
                        <dd className="text-right font-medium text-ink">{form.subject}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="mt-5 flex w-full max-w-sm flex-col gap-2">
                    <Button variant="secondary" fullWidth onClick={resetForm}>
                      Send another demo message
                    </Button>
                    <Button to="/features" fullWidth icon={ArrowRight}>
                      Explore the product
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-xl font-extrabold tracking-[-0.03em] text-ink">Send us a message</h2>
                      <p className="mt-1 text-[11.5px] leading-5 text-muted">
                        Tell us what you need. All fields are required.
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-light">
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-4">
                    <p className="text-[10px] font-bold tracking-[0.12em] text-muted uppercase">
                      Quick inquiry templates
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Quick inquiry templates">
                      {QUICK_TOPICS.map((topic) => {
                        const active = form.subject === topic.subject;
                        return (
                          <button
                            key={topic.label}
                            type="button"
                            aria-pressed={active}
                            onClick={() => {
                              setForm((curr) => ({
                                ...curr,
                                subject: topic.subject,
                                message: topic.message,
                              }));
                              setErrors((curr) => ({ ...curr, subject: undefined, message: undefined }));
                            }}
                            className={cn(
                              "rounded-lg border px-2.5 py-1 text-[10.5px] font-semibold transition-all",
                              active
                                ? "border-brand/45 bg-brand/12 text-ink"
                                : "border-line bg-surface-2 text-muted hover:border-brand/30 hover:text-ink",
                            )}
                          >
                            {topic.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {isEnterprise && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg border border-brand/20 bg-brand/8 px-3 py-2 text-[10.5px] text-muted">
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-brand-light" aria-hidden="true" />
                      Enterprise plan selected — we&apos;ve prefilled a starting note.
                    </div>
                  )}

                  {errorCount > 0 && (
                    <div role="alert" className="mt-4 flex items-start gap-2.5 rounded-xl border border-danger/25 bg-danger/8 px-3.5 py-3">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
                      <div>
                        <p className="text-[11.5px] font-semibold text-ink">
                          Please fix {errorCount} {errorCount === 1 ? "field" : "fields"} below.
                        </p>
                        <p className="mt-0.5 text-[10px] leading-4 text-muted">Your message has not been submitted.</p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="mb-1.5 block text-[11px] font-semibold text-ink">
                          Your name <span className="text-brand-light">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(event) => updateField("name", event.target.value)}
                          placeholder="Alex Morgan"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          aria-required="true"
                          className="field"
                        />
                        {errors.name && (
                          <p id="contact-name-error" className="mt-1.5 flex items-center gap-1 text-[10px] text-danger" role="alert">
                            <AlertCircle className="h-3 w-3" aria-hidden="true" /> {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="mb-1.5 block text-[11px] font-semibold text-ink">
                          Email address <span className="text-brand-light">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(event) => updateField("email", event.target.value)}
                          placeholder="you@company.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "contact-email-error" : undefined}
                          aria-required="true"
                          className="field"
                        />
                        {errors.email && (
                          <p id="contact-email-error" className="mt-1.5 flex items-center gap-1 text-[10px] text-danger" role="alert">
                            <AlertCircle className="h-3 w-3" aria-hidden="true" /> {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="mb-1.5 block text-[11px] font-semibold text-ink">
                        Subject <span className="text-brand-light">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={(event) => updateField("subject", event.target.value)}
                        placeholder="How can we help?"
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                        aria-required="true"
                        className="field"
                      />
                      {errors.subject && (
                        <p id="contact-subject-error" className="mt-1.5 flex items-center gap-1 text-[10px] text-danger" role="alert">
                          <AlertCircle className="h-3 w-3" aria-hidden="true" /> {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="mb-1.5 flex items-center justify-between gap-3">
                        <label htmlFor="contact-message" className="block text-[11px] font-semibold text-ink">
                          Message <span className="text-brand-light">*</span>
                        </label>
                        <span className={cn("text-[9.5px]", form.message.trim().length < 20 ? "text-muted" : "text-success")}>
                          {form.message.length} chars
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={(event) => updateField("message", event.target.value)}
                        placeholder="A little context helps us give you a useful answer…"
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"}
                        aria-required="true"
                        className="field resize-y"
                      />
                      {errors.message && (
                        <p id="contact-message-error" className="mt-1.5 flex items-center gap-1 text-[10px] text-danger" role="alert">
                          <AlertCircle className="h-3 w-3" aria-hidden="true" /> {errors.message}
                        </p>
                      )}
                      <p id="contact-message-hint" className="mt-1.5 text-[9.5px] text-muted">
                        Minimum 20 characters. Please do not include sensitive personal data.
                      </p>
                    </div>

                    <div className="rounded-xl border border-line bg-surface-2 px-3.5 py-3">
                      <p className="flex items-start gap-2 text-[9.5px] leading-4 text-muted">
                        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                        This is a demo form. Submitting validates your input and shows a confirmation, but no message is
                        transmitted or stored anywhere. Connect a backend or form service before launch.
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(110deg,#7c3aed,#8b5cf6,#a855f7)] px-5 py-3.5 text-[13px] font-semibold text-white shadow-[0_12px_34px_-14px_rgba(139,92,246,0.85)] transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
                    >
                      Send demo message
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                    <p className="flex items-center justify-center gap-1.5 text-center text-[9.5px] text-muted">
                      <CheckCircle2 className="h-3 w-3 text-success" aria-hidden="true" /> No account needed · no email sent
                    </p>
                  </form>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <FAQSection
        id="faq"
        eyebrow="Contact questions"
        title="Before you hit send."
        description="A few helpful notes about this form, response times and the frontend-only nature of the template."
        items={CONTACT_FAQS}
      />
      <CTASection
        title="Prefer to explore on your own?"
        description="Take the product for a spin with a free trial, or browse the full feature set at your own pace. No sales call required."
        secondaryLabel="Explore features"
        secondaryTo="/features"
      />
    </>
  );
}
