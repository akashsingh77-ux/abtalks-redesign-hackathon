"use client";

import { useEffect, useRef, useState } from "react";
import { Sun, Moon, MoonStar, Check } from "lucide-react";

export type ThemeMode = "light" | "dark" | "oled";
const STORAGE_KEY = "abtalks-theme";

const modes: { key: ThemeMode; label: string; icon: typeof Sun }[] = [
  { key: "light", label: "Light", icon: Sun },
  { key: "dark", label: "Dark", icon: Moon },
  { key: "oled", label: "OLED Midnight", icon: MoonStar },
];

function applyTheme(theme: ThemeMode) {
  document.documentElement.setAttribute("data-theme", theme);
}

/**
 * Compact theme control (Light / Dark / OLED Midnight). Persists the
 * choice to localStorage and applies it immediately via [data-theme] on
 * <html> — the same attribute the anti-flash script in layout.tsx sets
 * on first load, so there's no mismatch between the two.
 */
export default function ThemeToggle() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const current = (document.documentElement.getAttribute("data-theme") as ThemeMode) || "dark";
    setTheme(current);
    setMounted(true);
  }, []);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function selectTheme(next: ThemeMode) {
    setTheme(next);
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // localStorage unavailable — theme still applies for this session
    }
    setOpen(false);
  }

  if (!mounted) {
    // Static placeholder avoids layout shift; real icon swaps in on mount.
    return <div className="h-9 w-9 rounded-lg border border-border bg-surface" aria-hidden="true" />;
  }

  const ActiveIcon = modes.find((m) => m.key === theme)?.icon ?? Moon;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Change appearance"
        aria-expanded={open}
        className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:text-foreground"
      >
        <ActiveIcon size={16} />
      </button>

      {open && (
        <div
          role="menu"
          className="animate-scale-in absolute right-0 top-11 z-50 w-44 origin-top-right rounded-xl border border-border bg-surface p-1.5 shadow-lg"
        >
          <p className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
            Appearance
          </p>
          {modes.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              role="menuitem"
              onClick={() => selectTheme(key)}
              className="focus-ring flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-foreground transition-colors hover:bg-surface-hover"
            >
              <Icon size={15} className="text-muted" />
              <span className="flex-1">{label}</span>
              {theme === key && <Check size={14} className="text-accent" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
