import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Theme = "dark" | "light";
export type AccentId = "violet" | "cyan" | "emerald" | "rose" | "amber";

export type AccentPreset = {
  id: AccentId;
  name: string;
  tagline: string;
  brand: string;
  brandLight: string;
  brandInkLight: string;
  violet: string;
  cyan: string;
  gradientDark: string;
  gradientLight: string;
};

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: "violet",
    name: "Electric Violet",
    tagline: "Default SaaSFlow signature",
    brand: "#8b5cf6",
    brandLight: "#a78bfa",
    brandInkLight: "#6d28d9",
    violet: "#a855f7",
    cyan: "#22d3ee",
    gradientDark: "linear-gradient(100deg, #c4b5fd 0%, #a855f7 38%, #818cf8 68%, #22d3ee 100%)",
    gradientLight: "linear-gradient(100deg, #7c3aed 0%, #9333ea 45%, #4f46e5 72%, #0891b2 100%)",
  },
  {
    id: "cyan",
    name: "Oceanic Cyan",
    tagline: "Crisp cloud & infrastructure",
    brand: "#06b6d4",
    brandLight: "#38bdf8",
    brandInkLight: "#0369a1",
    violet: "#3b82f6",
    cyan: "#a855f7",
    gradientDark: "linear-gradient(100deg, #67e8f9 0%, #38bdf8 40%, #60a5fa 72%, #a855f7 100%)",
    gradientLight: "linear-gradient(100deg, #0284c7 0%, #2563eb 50%, #4f46e5 80%, #7c3aed 100%)",
  },
  {
    id: "emerald",
    name: "Emerald Pulse",
    tagline: "Fintech & growth analytics",
    brand: "#10b981",
    brandLight: "#34d399",
    brandInkLight: "#047857",
    violet: "#14b8a6",
    cyan: "#38bdf8",
    gradientDark: "linear-gradient(100deg, #6ee7b7 0%, #34d399 40%, #2dd4bf 70%, #38bdf8 100%)",
    gradientLight: "linear-gradient(100deg, #059669 0%, #0d9488 50%, #0284c7 100%)",
  },
  {
    id: "rose",
    name: "Cosmic Rose",
    tagline: "Creative studio & AI product",
    brand: "#f43f5e",
    brandLight: "#fb7185",
    brandInkLight: "#be123c",
    violet: "#ec4899",
    cyan: "#a855f7",
    gradientDark: "linear-gradient(100deg, #fda4af 0%, #fb7185 38%, #f472b6 70%, #c084fc 100%)",
    gradientLight: "linear-gradient(100deg, #e11d48 0%, #db2777 50%, #9333ea 100%)",
  },
  {
    id: "amber",
    name: "Solar Amber",
    tagline: "High-energy operations",
    brand: "#f59e0b",
    brandLight: "#fbbf24",
    brandInkLight: "#b45309",
    violet: "#ea580c",
    cyan: "#38bdf8",
    gradientDark: "linear-gradient(100deg, #fde68a 0%, #fbbf24 38%, #fb923c 72%, #38bdf8 100%)",
    gradientLight: "linear-gradient(100deg, #d97706 0%, #ea580c 55%, #0284c7 100%)",
  },
];

type ThemeContextValue = {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  accent: AccentId;
  activePreset: AccentPreset;
  setAccent: (accent: AccentId) => void;
  resetAppearance: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = "saasflow-theme";
const ACCENT_STORAGE_KEY = "saasflow-accent";

function readInitialTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  if (document.documentElement.classList.contains("dark")) return "dark";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    /* localStorage can be unavailable in private mode */
  }
  return "dark";
}

function readInitialAccent(): AccentId {
  if (typeof window === "undefined") return "violet";
  try {
    const stored = localStorage.getItem(ACCENT_STORAGE_KEY) as AccentId | null;
    if (stored && ACCENT_PRESETS.some((p) => p.id === stored)) return stored;
  } catch {
    /* ignore */
  }
  return "violet";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme);
  const [accent, setAccentState] = useState<AccentId>(readInitialAccent);

  const activePreset = useMemo(
    () => ACCENT_PRESETS.find((p) => p.id === accent) ?? ACCENT_PRESETS[0],
    [accent],
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", theme === "dark" ? "#080B18" : "#F6F7FC");
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* preference persistence is optional */
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--brand", activePreset.brand);
    root.style.setProperty("--brand-light", activePreset.brandLight);
    root.style.setProperty("--brand-ink-light", activePreset.brandInkLight);
    root.style.setProperty("--violet", activePreset.violet);
    root.style.setProperty("--cyan", activePreset.cyan);
    root.style.setProperty("--gradient-text-dark", activePreset.gradientDark);
    root.style.setProperty("--gradient-text-light", activePreset.gradientLight);
    try {
      localStorage.setItem(ACCENT_STORAGE_KEY, accent);
    } catch {
      /* optional */
    }
  }, [accent, activePreset]);

  const setTheme = useCallback((next: Theme) => setThemeState(next), []);
  const toggleTheme = useCallback(() => setThemeState((current) => (current === "dark" ? "light" : "dark")), []);
  const setAccent = useCallback((next: AccentId) => setAccentState(next), []);
  const resetAppearance = useCallback(() => {
    setThemeState("dark");
    setAccentState("violet");
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === "dark",
      toggleTheme,
      setTheme,
      accent,
      activePreset,
      setAccent,
      resetAppearance,
    }),
    [theme, toggleTheme, setTheme, accent, activePreset, setAccent, resetAppearance],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
}
