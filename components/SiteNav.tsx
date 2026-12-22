"use client";

import { useEffect, useState } from "react";
import Mark from "@/components/Mark";

export type NavSection = { id: string; label: string };

// The fixed top nav: logo on the left, every section on the right, ending in a
// straight-to-PDF resume link. Plain text throughout, with no bar: white over the
// hero photo, the page's text colors past it (see .nav in globals.css).
export default function SiteNav({
  sections,
  resume,
  name,
}: {
  sections: NavSection[];
  resume: string;
  name: string;
}) {
  const [current, setCurrent] = useState<string | null>(null);
  const [overHero, setOverHero] = useState(true);

  // The section crossing the middle of the viewport is the current one.
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((el) => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setCurrent(e.target.id);
          else setCurrent((c) => (c === e.target.id ? null : c));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  // Over the hero until its bottom edge passes under the bar (20px down, 56px tall).
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setOverHero(e.isIntersecting), {
      rootMargin: "-76px 0px 0px 0px",
    });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  const link = "rounded-sm transition-colors";
  const idle = overHero ? "text-white/85 hover:text-white" : "text-muted hover:text-fg";

  return (
    <header
      className={`nav ${overHero ? "" : "is-solid"}`}
    >
      <a href="#top" className="-m-1 shrink-0 rounded-md p-1">
        <Mark size={36} />
        <span className="sr-only">{name}, back to top</span>
      </a>
      <nav aria-label="Sections" className="flex min-w-0 flex-1 items-center justify-end gap-5 text-base font-medium">
        <ul className="nav-links -my-2 flex min-w-0 items-center gap-5 overflow-x-auto py-2 [scrollbar-width:none] md:gap-7">
          {sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={s.id === current ? "location" : undefined}
                className={`${link} ${s.id === current ? (overHero ? "text-white" : "text-fg") : idle}`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        {/* Outside the scrolling list so it stays in view on narrow screens. */}
        <a
          href={resume}
          target="_blank"
          rel="noopener noreferrer"
          className={`${link} shrink-0 ${overHero ? "text-white" : "text-fg hover:text-accent"}`}
        >
          Resume
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </nav>
    </header>
  );
}
