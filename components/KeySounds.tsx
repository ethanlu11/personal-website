"use client";

import { useEffect } from "react";
import { playKey, warmClick } from "@/lib/click";

// The page's buttons make a soft mechanical-keyboard sound (lib/click.ts):
// a thock as they go down and a light tick as they come back up. One listener
// covers them all. The light switch and the footer's theme buttons keep their
// own click instead.
const KEYS = ".gloss, .cyl-dial, button:not(.cord-hit):not([data-theme-option])";

export default function KeySounds() {
  useEffect(() => {
    let held: Element | null = null;
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const key = (e.target as Element | null)?.closest(KEYS);
      if (!key) return;
      held = key;
      playKey("down");
    };
    const up = () => {
      if (!held) return;
      held = null;
      playKey("up");
    };
    // Enter or Space on a focused button presses it too.
    const keydown = (e: KeyboardEvent) => {
      if (e.repeat || (e.key !== "Enter" && e.key !== " ")) return;
      if ((e.target as Element | null)?.closest(KEYS)) playKey("down");
    };
    const keyup = (e: KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      if ((e.target as Element | null)?.closest(KEYS)) playKey("up");
    };
    // Browsers only allow sound after the first interaction; get ready then.
    const warm = () => warmClick();
    document.addEventListener("pointerdown", down);
    document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", up);
    document.addEventListener("keydown", keydown);
    document.addEventListener("keyup", keyup);
    document.addEventListener("pointerdown", warm, { once: true });
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", up);
      document.removeEventListener("keydown", keydown);
      document.removeEventListener("keyup", keyup);
      document.removeEventListener("pointerdown", warm);
    };
  }, []);
  return null;
}
