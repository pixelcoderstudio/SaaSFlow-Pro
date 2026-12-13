import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, LogIn, Menu, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { NAV_LINKS } from "@/data/site";
import { useUI } from "@/context/UIContext";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/utils/cn";

function isLinkActive(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { openAuth, openCommand } = useUI();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const handleAuth = (mode: "signin" | "signup") => {
    setOpen(false);
    openAuth(mode);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="shell">
        <div
          className={cn(
            "mt-3 flex h-[62px] items-center justify-between gap-3 rounded-2xl border px-3 transition-all duration-300 sm:px-4",
            scrolled || open
              ? "border-line bg-page/85 shadow-[0_18px_50px_-30px_rgba(2,6,23,0.65)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <Link
            to="/"
            aria-label="SaaSFlow home"
            className="rounded-lg py-1 focus-visible:outline-offset-4"
            onClick={() => setOpen(false)}
          >
            <Logo />
          </Link>

          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 rounded-xl border border-line bg-surface/65 p-1 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(location.pathname, link.to);
                return (
                  <li key={link.to} className="relative">
                    <NavLink
                      to={link.to}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative z-10 block rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200",
                        active ? "text-ink" : "text-muted hover:text-ink",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="navbar-active-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-lg border border-brand/30 bg-brand/14 shadow-[0_2px_12px_-4px_rgba(139,92,246,0.45)]"
                          aria-hidden="true"
                        />
                      )}
                      {link.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={openCommand}
              aria-label="Open quick search (Command or Control plus K)"
              title="Quick search · ⌘K"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-line bg-surface/60 px-2 text-muted transition-all hover:border-brand/40 hover:text-ink sm:px-2.5"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden text-[11px] font-medium lg:inline">Quick search</span>
              <kbd className="hidden rounded border border-line bg-surface-2 px-1.5 py-0.5 font-sans text-[9px] text-muted lg:inline">
                ⌘K
              </kbd>
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => handleAuth("signin")}
              className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold text-muted transition-colors hover:text-ink sm:inline-flex"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Login
            </button>
            <Button
              size="sm"
              className="hidden sm:inline-flex"
              icon={ArrowRight}
              onClick={() => handleAuth("signup")}
            >
              Get Started
            </Button>
            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface/60 text-ink transition-colors hover:border-brand/40 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="shell absolute inset-x-0 top-[76px] lg:hidden"
          >
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="max-h-[calc(100vh-96px)] overflow-y-auto rounded-2xl border border-line bg-page/95 p-3 shadow-[0_30px_70px_-30px_rgba(2,6,23,0.8)] backdrop-blur-2xl"
            >
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => {
                  const active = isLinkActive(location.pathname, link.to);
                  return (
                    <li key={link.to}>
                      <NavLink
                        to={link.to}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-medium transition-colors",
                          active ? "bg-brand/12 text-ink" : "text-muted hover:bg-surface-2 hover:text-ink",
                        )}
                      >
                        {link.label}
                        {active && <span className="h-1.5 w-1.5 rounded-full bg-brand-light" aria-hidden="true" />}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 space-y-2 border-t border-line pt-3">
                <button
                  type="button"
                  onClick={() => handleAuth("signin")}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-line py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-2"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  Login
                </button>
                <Button fullWidth icon={ArrowRight} onClick={() => handleAuth("signup")}>
                  Get Started Free
                </Button>
              </div>
              <p className="mt-3 px-2 pb-1 text-center text-[11px] leading-5 text-muted">
                Demo template · no account is created
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
