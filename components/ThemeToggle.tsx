"use client";

import { useEffect, useSyncExternalStore } from "react";
import { playClick } from "@/lib/click";
import type { ThemePref } from "@/lib/theme";
import { cycleTheme, readPref, setPref, subscribeTheme } from "@/lib/theme-client";

const options: { value: ThemePref; label: string; text: string }[] = [
  { value: "light", label: "Use the light theme", text: "Light" },
  { value: "gray", label: "Use the dark theme", text: "Dark" },
];

// Footer Light / Dark switch, plus the "D" shortcut, which toggles between them.
export default function ThemeToggle() {
  // null on the server; the active state is painted by CSS from <html data-theme-pref>.
  const pref = useSyncExternalStore(subscribeTheme, readPref, () => null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "d" && e.key !== "D") return;
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName ?? "")) return;
      playClick();
      cycleTheme();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div role="group" aria-label="Color theme (press D to switch)" className="flex items-center gap-1.5">
      {options.map((o, i) => (
        <span key={o.value} className="flex items-center gap-1.5">
          {i > 0 && <span aria-hidden="true">/</span>}
          <button
            type="button"
            data-theme-option={o.value}
            aria-label={o.label}
            aria-pressed={pref === o.value}
            title={o.label}
            onClick={() => {
              playClick();
              setPref(o.value);
            }}
            className="cursor-pointer rounded-sm text-muted transition-colors hover:text-fg"
          >
            {o.text}
          </button>
        </span>
      ))}
    </div>
  );
}
