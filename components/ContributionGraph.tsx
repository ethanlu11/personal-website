"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import ExternalLink, { Arrow } from "@/components/ExternalLink";

export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const CELL = 7; // px in the SVG's own units
const PITCH = 9; // cell plus gap
const TOP = 14; // room for the month names
const TIP_GAP = 18; // px between the pointer and the pill below it
const EDGE = 8; // px the pill keeps from the window's edges

// The map itself: a column per week (Sunday at the top), shaded by how much
// happened that day. Hovering a day grows it a little and a small pill with its
// count glides along under the pointer (after newa.sh). With the map focused,
// the arrow keys move between days and the pill sits under the chosen one.
export default function ContributionGraph({ days, user }: { days: Day[]; user: string }) {
  const [picked, setPicked] = useState<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const map = useRef<SVGSVGElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  // Where the pill is and where it's heading, kept outside React so following
  // the pointer never re-renders.
  const glide = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0, shown: false, still: false });

  useEffect(() => {
    const g = glide.current;
    g.still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // On narrow screens the map scrolls sideways; start at the latest weeks.
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
    return () => cancelAnimationFrame(g.raf);
  }, []);

  // x is the point the pill centers on and y its top; the width is read here,
  // after its text has rendered, so it's centered right from the first frame.
  const place = () => {
    const g = glide.current;
    const el = tip.current;
    if (!el) return;
    const w = el.offsetWidth;
    const left = Math.min(Math.max(g.x - w / 2, EDGE), window.innerWidth - w - EDGE);
    el.style.transform = `translate3d(${left.toFixed(1)}px, ${g.y.toFixed(1)}px, 0)`;
  };

  // Ease toward the target a little each frame, so the pill trails the pointer
  // smoothly instead of snapping from cell to cell.
  const step = () => {
    const g = glide.current;
    g.x += (g.tx - g.x) * 0.28;
    g.y += (g.ty - g.y) * 0.28;
    const done = Math.abs(g.tx - g.x) < 0.3 && Math.abs(g.ty - g.y) < 0.3;
    if (done) {
      g.x = g.tx;
      g.y = g.ty;
    }
    place();
    g.raf = done ? 0 : requestAnimationFrame(step);
  };

  // The text changes width from day to day: re-center as soon as it's drawn.
  useLayoutEffect(() => {
    if (glide.current.shown) place();
  }, [picked]);

  // Aim the pill: centered under (x, y), kept inside the window.
  const aim = (x: number, y: number) => {
    const g = glide.current;
    const h = tip.current?.offsetHeight ?? 34;
    g.tx = x;
    g.ty = Math.min(y + TIP_GAP, window.innerHeight - h - EDGE);
    if (!g.shown || g.still) {
      // First appearance: start right there rather than flying in.
      g.x = g.tx;
      g.y = g.ty;
      g.shown = true;
      place();
      return;
    }
    if (!g.raf) g.raf = requestAnimationFrame(step);
  };

  const hide = () => {
    glide.current.shown = false;
    setPicked(null);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    if (picked !== null) aim(e.clientX, e.clientY);
  };

  // With the keyboard, the pill sits just under the chosen day.
  const aimAtDay = (i: number) => {
    const cell = map.current?.querySelector<SVGRectElement>(`[data-i="${i}"]`);
    if (!cell) return;
    const r = cell.getBoundingClientRect();
    aim(r.left + r.width / 2, r.bottom - TIP_GAP + 10);
  };

  const pick = (i: number) => {
    setPicked(i);
    requestAnimationFrame(() => aimAtDay(i));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const move = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (move === undefined) return;
    e.preventDefault();
    pick(Math.max(0, Math.min(days.length - 1, (picked ?? days.length - 1) + move)));
  };

  const lead = utcDay(days[0].date); // weekday of the first day, 0 = Sunday
  const weeks = Math.ceil((lead + days.length) / 7);
  const width = weeks * PITCH - (PITCH - CELL);
  const height = TOP + 7 * PITCH - (PITCH - CELL);

  // A month's name sits over the first week that starts in it.
  const months: { x: number; label: string }[] = [];
  days.forEach((d, i) => {
    const col = Math.floor((lead + i) / 7);
    const [, m, day] = d.date.split("-").map(Number);
    if (day <= 7 && (lead + i) % 7 === 0 && col < weeks - 2) months.push({ x: col * PITCH, label: MONTHS[m - 1] });
  });

  const day = picked === null ? null : days[picked];
  const label = day && (
    <>
      <span className="gh-tip-count">
        {day.count} contribution{day.count === 1 ? "" : "s"}
      </span>
      <span className="gh-tip-date">on {formatDate(day.date)}</span>
    </>
  );

  return (
    <div className="gh">
      <div className="gh-head">
        <ExternalLink
          href={`https://github.com/${user}`}
          className="inline-flex items-center gap-1 font-medium text-accent hover:underline hover:underline-offset-4"
        >
          @{user}
          <Arrow />
        </ExternalLink>
      </div>
      <div ref={scroller} className="gh-scroll">
        <svg
          ref={map}
          viewBox={`0 0 ${width} ${height}`}
          className="gh-map"
          role="img"
          aria-label="GitHub contributions over the last year. Focus and use the arrow keys to read each day."
          tabIndex={0}
          onKeyDown={onKeyDown}
          onFocus={(e) => {
            if (e.target === e.currentTarget && picked === null && e.currentTarget.matches(":focus-visible"))
              pick(days.length - 1);
          }}
          onBlur={hide}
          onPointerMove={onPointerMove}
          onPointerLeave={hide}
        >
          {months.map((m) => (
            <text key={`${m.label}-${m.x}`} x={m.x} y={8} className="gh-month">
              {m.label}
            </text>
          ))}
          {days.map((d, i) => {
            const at = lead + i;
            return (
              <rect
                key={d.date}
                data-i={i}
                x={Math.floor(at / 7) * PITCH}
                y={TOP + (at % 7) * PITCH}
                width={CELL}
                height={CELL}
                rx={1.75}
                className={`gh-cell gh-l${d.level} ${i === picked ? "is-picked" : ""}`}
                onPointerEnter={(e) => {
                  if (e.pointerType === "touch") return;
                  setPicked(i);
                  aim(e.clientX, e.clientY);
                }}
                onClick={() => pick(i)}
              />
            );
          })}
        </svg>
      </div>
      {/* The pill that follows the pointer. Screen readers get the same words
          from the live region instead. */}
      <div ref={tip} className={`gh-tip ${day ? "is-on" : ""}`} aria-hidden="true">
        {label}
      </div>
      <p className="sr-only" aria-live="polite">
        {day && `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`}
      </p>
    </div>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function utcDay(iso: string) {
  return new Date(`${iso}T00:00:00Z`).getUTCDay();
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}
