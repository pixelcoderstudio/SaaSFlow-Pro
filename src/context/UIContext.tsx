import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type AuthMode = "signin" | "signup";

type AuthState = { open: boolean; mode: AuthMode; plan?: string };
type ToastVariant = "success" | "info" | "error";
type Toast = { id: number; message: string; variant: ToastVariant };

type UIContextValue = {
  auth: AuthState;
  commandOpen: boolean;
  openCommand: () => void;
  closeCommand: () => void;
  toggleCommand: () => void;
  tourOpen: boolean;
  openTour: () => void;
  closeTour: () => void;
  customizerOpen: boolean;
  openCustomizer: () => void;
  closeCustomizer: () => void;
  toggleCustomizer: () => void;
  openAuth: (mode?: AuthMode, plan?: string) => void;
  closeAuth: () => void;
  showToast: (message: string, variant?: ToastVariant) => void;
};

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>({ open: false, mode: "signup" });
  const [commandOpen, setCommandOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);

  const openCommand = useCallback(() => setCommandOpen(true), []);
  const closeCommand = useCallback(() => setCommandOpen(false), []);
  const toggleCommand = useCallback(() => setCommandOpen((current) => !current), []);
  const openTour = useCallback(() => {
    setCommandOpen(false);
    setTourOpen(true);
  }, []);
  const closeTour = useCallback(() => setTourOpen(false), []);
  const openCustomizer = useCallback(() => {
    setCommandOpen(false);
    setCustomizerOpen(true);
  }, []);
  const closeCustomizer = useCallback(() => setCustomizerOpen(false), []);
  const toggleCustomizer = useCallback(() => setCustomizerOpen((current) => !current), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((current) => !current);
        return;
      }

      if (event.key === "/" && !isTyping && !auth.open) {
        event.preventDefault();
        setCommandOpen(true);
        return;
      }

      if (event.key === "Escape") setCommandOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [auth.open]);

  const showToast = useCallback((message: string, variant: ToastVariant = "success") => {
    const id = nextId.current++;
    setToasts((current) => [...current.slice(-2), { id, message, variant }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 4200);
  }, []);

  const dismissToast = (id: number) => setToasts((current) => current.filter((toast) => toast.id !== id));

  const openAuth = useCallback((mode: AuthMode = "signup", plan?: string) => {
    setCommandOpen(false);
    setAuth({ open: true, mode, plan });
  }, []);

  const closeAuth = useCallback(() => setAuth((current) => ({ ...current, open: false })), []);

  const value = useMemo(
    () => ({
      auth,
      commandOpen,
      openCommand,
      closeCommand,
      toggleCommand,
      tourOpen,
      openTour,
      closeTour,
      customizerOpen,
      openCustomizer,
      closeCustomizer,
      toggleCustomizer,
      openAuth,
      closeAuth,
      showToast,
    }),
    [
      auth,
      commandOpen,
      openCommand,
      closeCommand,
      toggleCommand,
      tourOpen,
      openTour,
      closeTour,
      customizerOpen,
      openCustomizer,
      closeCustomizer,
      toggleCustomizer,
      openAuth,
      closeAuth,
      showToast,
    ],
  );

  return (
    <UIContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed inset-x-0 bottom-5 z-[90] flex flex-col items-center gap-2 px-4 sm:bottom-7"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-xl border border-line bg-elevated px-4 py-3 text-sm text-ink shadow-[0_20px_50px_-20px_rgba(2,6,23,0.7)] backdrop-blur-xl"
              role="status"
            >
              <CheckCircle2
                className={
                  toast.variant === "error"
                    ? "mt-0.5 h-4 w-4 shrink-0 text-danger"
                    : toast.variant === "info"
                      ? "mt-0.5 h-4 w-4 shrink-0 text-cyan"
                      : "mt-0.5 h-4 w-4 shrink-0 text-success"
                }
                aria-hidden="true"
              />
              <span className="flex-1 leading-relaxed">{toast.message}</span>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="rounded-md p-0.5 text-muted transition-colors hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </UIContext.Provider>
  );
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) throw new Error("useUI must be used inside UIProvider");
  return context;
}
