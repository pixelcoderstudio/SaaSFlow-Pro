import { ArrowRight, CheckCircle2, Mail, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { FOOTER_GROUPS, LEGAL_LINKS, SITE, SOCIALS } from "@/data/site";
import { useUI } from "@/context/UIContext";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const { showToast } = useUI();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
    showToast("You're on the demo list. No email was actually sent.", "success");
  };

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line bg-surface-2/40">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[780px] -translate-x-1/2 rounded-full bg-brand/10 blur-[100px]"
        aria-hidden="true"
      />
      <div className="shell relative py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" aria-label="SaaSFlow home" className="inline-block rounded-lg">
              <Logo size="md" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-muted">
              A calmer operating layer for ambitious teams. Understand your product, automate the busywork and grow with
              confidence.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${social.label} (demo external link)`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand-light"
                >
                  <social.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>

            <div className="mt-8 max-w-sm">
              <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                <Sparkles className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" />
                The monthly product letter
              </p>
              <p className="mt-1.5 text-xs leading-5 text-muted">
                One thoughtful email a month. No noise, no growth hacks.
              </p>
              {subscribed ? (
                <div
                  className="mt-3 flex items-start gap-2.5 rounded-xl border border-success/25 bg-success/10 px-3.5 py-3 text-xs leading-5 text-ink"
                  role="status"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  <span>
                    Demo signup complete. This frontend-only template sends no email — connect your preferred newsletter
                    service when you deploy.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="mt-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address for newsletter
                  </label>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                      aria-hidden="true"
                    />
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (error) setError("");
                      }}
                      placeholder="you@company.com"
                      className="field pr-12 pl-10 text-[13px]"
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? "newsletter-error" : "newsletter-note"}
                      autoComplete="email"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to the demo newsletter"
                      className="absolute top-1/2 right-1.5 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg bg-[linear-gradient(110deg,#7c3aed,#a855f7)] text-white transition-transform hover:scale-105"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  {error && (
                    <p id="newsletter-error" className="mt-2 text-xs text-danger" role="alert">
                      {error}
                    </p>
                  )}
                  <p id="newsletter-note" className="mt-2 text-[11px] leading-5 text-muted">
                    Demo form only. No messages are sent.
                  </p>
                </form>
              )}
            </div>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={`${group.title} links`}>
              <h3 className="font-display text-[13px] font-bold tracking-[0.12em] text-ink uppercase">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center text-[13.5px] text-muted transition-colors hover:text-ink"
                    >
                      <span className="mr-0 h-px w-0 bg-brand-light transition-all duration-200 group-hover:mr-2 group-hover:w-3" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
            <span>
              © {new Date().getFullYear()} {SITE.name}. Demo template.
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-line-strong sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-success shadow-[0_0_8px_rgba(52,211,153,0.8)]" aria-hidden="true" />
              All systems operational
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
            {LEGAL_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className="transition-colors hover:text-ink">
                {link.label}
              </Link>
            ))}
            <span aria-hidden="true" className="hidden h-3 w-px bg-line-strong sm:block" />
            <span>
              Crafted by{" "}
              <a
                href="https://pixelcoderstudio.com"
                target="_blank"
                rel="noreferrer noopener"
                className="font-semibold text-ink transition-colors hover:text-brand-light"
              >
                PixelCoderStudio
              </a>
            </span>
          </div>
        </div>
        <p className="mt-4 max-w-4xl text-[11px] leading-5 text-muted/80">{SITE.demoNote}</p>
      </div>
    </footer>
  );
}
