"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import ExternalLink, { Arrow } from "@/components/ExternalLink";
import type { RingItem } from "@/content";

const HOLD = 4500; // ms each card stays in front
const REDUCED = "(prefers-reduced-motion: reduce)";
const watchReduced = (cb: () => void) => {
  const m = window.matchMedia(REDUCED);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const mod = (a: number, b: number) => ((a % b) + b) % b;

// Projects as cards on a turning circle. It moves one card at a time, stops while
// you hover, focus or drag it, and can be paused. With fewer than 7 items the list
// is repeated so the circle looks full; the repeats are hidden from screen readers.
export default function ProjectRing({ items }: { items: RingItem[] }) {
  const count = items.length;
  const cards = count >= 7 ? items : [...items, ...items];
  const n = cards.length;

  const [turn, setTurn] = useState(0); // keeps counting up or down, so it never spins back
  const [choice, setChoice] = useState<boolean | null>(null); // the pause button; null until used
  const [held, setHeld] = useState(false); // hover or keyboard focus
  const [visible, setVisible] = useState(false);
  const [dragging, setDragging] = useState(false);
  const reduced = useSyncExternalStore(watchReduced, () => window.matchMedia(REDUCED).matches, () => false);
  const paused = choice ?? reduced;
  const root = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const drag = useRef({ on: false, moved: false, x: 0, from: 0, at: 0 });

  const front = mod(turn, n);
  const frontItem = front % count;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || held || dragging || !visible) return;
    const t = setTimeout(() => setTurn((v) => v + 1), HOLD);
    return () => clearTimeout(t);
  }, [paused, held, dragging, visible, turn]);

  // Turn to a card by the shorter way round.
  const goTo = useCallback(
    (i: number) =>
      setTurn((v) => {
        let d = mod(i - v, n);
        if (d > n / 2) d -= n;
        return v + d;
      }),
    [n],
  );

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { on: true, moved: false, x: e.clientX, from: turn, at: turn };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.on || !ring.current) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 6) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
    }
    // One card width of drag is one card of turn. Written straight to the
    // element so dragging doesn't re-render React.
    d.at = d.from - dx / ring.current.offsetWidth;
    ring.current.style.setProperty("--turn", String(d.at));
  };
  const endDrag = () => {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    if (!d.moved) return;
    const flick = d.at - d.from;
    const next = Math.abs(flick) > 0.15 && Math.abs(flick) < 0.5 ? d.from + Math.sign(flick) : Math.round(d.at);
    setDragging(false);
    setTurn(next);
    ring.current?.style.setProperty("--turn", String(next));
  };

  // On the cards and captions only, not the empty space beside them.
  const hover = {
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setHeld(true),
    onPointerLeave: () => setHeld(false),
  };

  // A drag never counts as a click; a click on a side card brings it to the front.
  const onCardClick = (e: React.MouseEvent, i: number) => {
    if (drag.current.moved) {
      e.preventDefault();
      drag.current.moved = false;
    } else if (i !== front) {
      e.preventDefault();
      goTo(i);
    }
  };

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label="Projects"
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div
        className={`ring-view ${dragging ? "is-dragging" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          ref={ring}
          className="ring-spin"
          style={{ "--n": n, "--turn": turn } as React.CSSProperties}
          {...hover}
        >
          {cards.map((item, i) => (
            <div
              key={i}
              className={`ring-card ${i === front ? "is-front" : ""}`}
              style={{ "--i": i } as React.CSSProperties}
              aria-hidden={i !== front}
            >
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                tabIndex={i === front ? 0 : -1}
                aria-label={`${item.title} (opens in a new tab)`}
                className="ring-face"
                onClick={(e) => onCardClick(e, i)}
              >
                <Image src={item.image} alt="" fill sizes="(max-width: 700px) 66vw, 400px" draggable={false} />
              </a>
              <div className="ring-back" />
            </div>
          ))}
        </div>
      </div>

      <div className="ring-captions" {...hover}>
        {items.map((item, i) => (
          <div key={item.title} className={`ring-caption ${i === frontItem ? "is-front" : ""}`}>
            <h3 className="t-project">{item.title}</h3>
            {item.meta && <p className="mt-2 text-base font-medium">{item.meta}</p>}
            {item.description.map((d) => (
              <p key={d.slice(0, 24)} className="mt-3 text-muted">
                {d}
              </p>
            ))}
            <ExternalLink
              href={item.href}
              aria-label={`Visit ${item.title} (opens in a new tab)`}
              className="mt-4 inline-flex items-center gap-1 text-base font-medium text-accent hover:underline hover:underline-offset-4"
            >
              {item.cta ?? "Visit site"}
              <Arrow />
            </ExternalLink>
          </div>
        ))}
      </div>

      <div className="ring-controls">
        <button type="button" className="ring-btn" aria-label="Previous project" onClick={() => setTurn((v) => v - 1)}>
          <Icon d="M15 5l-7 7 7 7" />
        </button>
        <button
          type="button"
          className="ring-btn"
          aria-label={paused ? "Start turning" : "Stop turning"}
          onClick={() => setChoice(!paused)}
        >
          <Icon d={paused ? "M8 5l11 7-11 7z" : "M9 5v14M15 5v14"} />
        </button>
        <button type="button" className="ring-btn" aria-label="Next project" onClick={() => setTurn((v) => v + 1)}>
          <Icon d="M9 5l7 7-7 7" />
        </button>
      </div>
    </div>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}
