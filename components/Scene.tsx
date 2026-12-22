"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { mountain } from "@/content";

// Clear over the hero so the mountain shows, deep enough for text by the time
// the first section arrives (three quarters of a screen down). Keep these in step
// with @keyframes scene-deepen in globals.css.
const TOP = 0.08;
const AFTER_HERO = 0.82;

// The one mountain behind the whole page, fixed to the window, with one overlay
// that deepens as you scroll. Styles: .scene* in globals.css.
// Browsers with scroll-driven animations do the deepening in CSS, off the main
// thread, so scrolling stays smooth. This script only runs in the others.
export default function Scene() {
  const overlay = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (CSS.supports("animation-timeline: scroll()")) return;
    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const reach = window.innerHeight * 0.75;
      const t = Math.min(1, window.scrollY / reach);
      const depth = Math.round((TOP + (AFTER_HERO - TOP) * t * t * (3 - 2 * t)) * 100) / 100;
      if (depth === last) return; // past the hero nothing changes
      last = depth;
      if (overlay.current) overlay.current.style.opacity = String(depth);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="scene">
      <Image src={mountain.src} alt={mountain.alt} fill quality={80} sizes="100vw" preload className="scene-photo" />
      <div ref={overlay} className="scene-overlay" aria-hidden="true" />
    </div>
  );
}
