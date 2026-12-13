import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, LockKeyhole, Mail, Sparkles, UserRound, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useUI } from "@/context/UIContext";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

type Errors = { name?: string; email?: string; password?: string };

export function DemoDialog() {
  const { auth, closeAuth, openAuth, showToast } = useUI();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstNameRef = useRef<HTMLInputElement>(null);

  const isSignUp = auth.mode === "signup";

  useEffect(() => {
    if (!auth.open) return;
    setSuccess(false);
    setErrors({});
    setPassword("");
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => firstNameRef.current?.focus(), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAuth();
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [auth.open, auth.mode, closeAuth]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Errors = {};
    if (isSignUp && name.trim().length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) nextErrors.email = "Enter a valid work email.";
    if (password.length < 6) nextErrors.password = "Use at least 6 characters.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSuccess(true);
    showToast("Demo only — no account was created.", "success");
  };

  const switchMode = () => {
    openAuth(isSignUp ? "signin" : "signup", auth.plan);
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <AnimatePresence>
      {auth.open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center overflow-y-auto p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close dialog"
            onClick={closeAuth}
            className="fixed inset-0 cursor-default bg-[#05070f]/80 backdrop-blur-md"
            tabIndex={-1}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-dialog-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative my-auto w-full max-w-md overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)]"
          >
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-brand/25 blur-[70px]"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={closeAuth}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface/70 text-muted transition-colors hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative px-6 pt-7 pb-6 sm:px-8">
              <Logo size="sm" />

              {success ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-success/30 bg-success/10 text-success">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h2 id="auth-dialog-title" className="mt-5 text-2xl font-bold text-ink">
                    {isSignUp ? "You're all set (almost)." : "Welcome back (demo)."}
                  </h2>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted">
                    This is a frontend-only template preview. No account, session or personal data was created or sent
                    anywhere.
                  </p>
                  {auth.plan && (
                    <p className="mt-3 inline-flex rounded-full border border-brand/25 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand-light">
                      Selected plan: {auth.plan}
                    </p>
                  )}
                  <div className="mt-6 flex flex-col gap-2">
                    <Button to="/features" icon={ArrowRight} onClick={closeAuth}>
                      Explore the product
                    </Button>
                    <Button variant="secondary" onClick={closeAuth}>
                      Back to the site
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <h2 id="auth-dialog-title" className="mt-5 text-2xl font-bold text-ink">
                    {isSignUp ? "Start your free trial" : "Welcome back"}
                  </h2>
                  <p className="mt-1.5 text-sm leading-6 text-muted">
                    {isSignUp
                      ? "14 days of Professional. No credit card, no setup call."
                      : "Sign in to your demo workspace to explore the template."}
                  </p>
                  {auth.plan && isSignUp && (
                    <p className="mt-3 inline-flex rounded-full border border-brand/25 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand-light">
                      Plan selected: {auth.plan}
                    </p>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                    {isSignUp && (
                      <div>
                        <label htmlFor="demo-name" className="mb-1.5 block text-xs font-semibold text-ink">
                          Full name
                        </label>
                        <div className="relative">
                          <UserRound
                            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                            aria-hidden="true"
                          />
                          <input
                            ref={firstNameRef}
                            id="demo-name"
                            type="text"
                            value={name}
                            autoComplete="name"
                            onChange={(event) => setName(event.target.value)}
                            placeholder="Alex Morgan"
                            className="field pl-10"
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? "demo-name-error" : undefined}
                          />
                        </div>
                        {errors.name && (
                          <p id="demo-name-error" role="alert" className="mt-1.5 text-xs text-danger">
                            {errors.name}
                          </p>
                        )}
                      </div>
                    )}
                    <div>
                      <label htmlFor="demo-email" className="mb-1.5 block text-xs font-semibold text-ink">
                        Work email
                      </label>
                      <div className="relative">
                        <Mail
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                          aria-hidden="true"
                        />
                        <input
                          ref={isSignUp ? undefined : firstNameRef}
                          id="demo-email"
                          type="email"
                          value={email}
                          autoComplete="email"
                          onChange={(event) => setEmail(event.target.value)}
                          placeholder="you@company.com"
                          className="field pl-10"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "demo-email-error" : undefined}
                        />
                      </div>
                      {errors.email && (
                        <p id="demo-email-error" role="alert" className="mt-1.5 text-xs text-danger">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <div className="mb-1.5 flex items-center justify-between gap-3">
                        <label htmlFor="demo-password" className="block text-xs font-semibold text-ink">
                          Password
                        </label>
                        <button
                          type="button"
                          onClick={() => showToast("Password reset is a demo-only action.", "info")}
                          className="text-[11px] font-medium text-brand-light hover:underline"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <div className="relative">
                        <LockKeyhole
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                          aria-hidden="true"
                        />
                        <input
                          id="demo-password"
                          type="password"
                          value={password}
                          autoComplete={isSignUp ? "new-password" : "current-password"}
                          onChange={(event) => setPassword(event.target.value)}
                          placeholder="At least 6 characters"
                          className="field pl-10"
                          aria-invalid={Boolean(errors.password)}
                          aria-describedby={errors.password ? "demo-password-error" : "demo-password-hint"}
                        />
                      </div>
                      {errors.password && (
                        <p id="demo-password-error" role="alert" className="mt-1.5 text-xs text-danger">
                          {errors.password}
                        </p>
                      )}
                      <p id="demo-password-hint" className="mt-1.5 text-[11px] text-muted">
                        Demo only — any 6+ characters will work. Nothing is stored.
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="group mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(110deg,#7c3aed,#8b5cf6,#a855f7)] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_34px_-14px_rgba(139,92,246,0.85)] transition-all hover:brightness-110"
                    >
                      {isSignUp ? "Create demo account" : "Sign in to demo"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </form>

                  <div className="mt-5 flex items-start gap-2 rounded-xl border border-brand/20 bg-brand/8 px-3 py-2.5">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-light" aria-hidden="true" />
                    <p className="text-[11px] leading-5 text-muted">
                      Frontend demo only. No authentication service or database is connected.
                    </p>
                  </div>

                  <p className="mt-4 text-center text-xs text-muted">
                    {isSignUp ? "Already exploring SaaSFlow?" : "New to SaaSFlow?"}{" "}
                    <button type="button" onClick={switchMode} className="font-semibold text-brand-light hover:underline">
                      {isSignUp ? "Sign in" : "Create an account"}
                    </button>
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
