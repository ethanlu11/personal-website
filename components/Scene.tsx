"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { mountain } from "@/content";

// Clear over the hero so the mountain shows, deep enough for text by the time the
// first section arrives, and a little deeper still by the end of the page.
const TOP = 0.08;
const AFTER_HERO = 0.8;
const BOTTOM = 0.88;

// The one mountain behind the whole page, fixed to the window, with one overlay
// that deepens as you scroll. Styles: .scene* in globals.css.
export default function Scene() {
  const overlay = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const rest = Math.max(1, document.documentElement.scrollHeight - vh - vh * 0.75);
      // Eased over the first three quarters of a screen, then a slow rise over the rest.
      const reach = vh * 0.75;
      const t = Math.min(1, y / reach);
      const first = TOP + (AFTER_HERO - TOP) * t * t * (3 - 2 * t);
      const depth = y <= reach ? first : AFTER_HERO + (BOTTOM - AFTER_HERO) * Math.min(1, (y - reach) / rest);
      overlay.current?.style.setProperty("--depth", depth.toFixed(3));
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
      <Image src={mountain.src} alt={mountain.alt} fill quality={90} sizes="100vw" preload className="scene-photo" />
      <div ref={overlay} className="scene-overlay" aria-hidden="true" />
    </div>
  );
}
