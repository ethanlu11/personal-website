"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import ExternalLink, { Arrow } from "@/components/ExternalLink";
import type { RingItem } from "@/content";

const TAP = 300; // ms: a press shorter than this (without dragging) is a tap
const DRAG = 6; // px: moving further than this turns a press into a drag
const SWIPE = 40; // px: a drag this long always brings in the next card that way
const TURN_MS = 700; // ms: how long settling on a card or picking a project takes

// Projects: hero cards standing on a cylinder in the middle that turns slowly
// and steadily on its own (after newa.sh), and below it the description and
// link of whichever project is at the front.
// - Drag the cylinder sideways to turn it by hand; on letting go it settles on
//   a card (a swipe always brings in the next one that way) and carries on.
// - Press and hold to stop it while held; tap to pause or restart it.
// Speed is --loop in globals.css (.cyl). With reduced motion the cards lie flat.
export default function ProjectCylinder({ items }: { items: RingItem[] }) {
  const n = items.length;
  const ring = useRef<HTMLDivElement>(null);
  const tween = useRef(0);
  // The current press: where and when it started, the spin's time then, and
  // whether it has become a drag.
  const press = useRef<{ x: number; at: number; time: number; drag: boolean; dx: number } | null>(null);
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false); // a tap
  const [held, setHeld] = useState(false); // pressed and held, or dragging
  const [dragging, setDragging] = useState(false);
  // With reduced motion the cards lie flat and still, so every caption shows.
  const still = useSyncExternalStore(onMotionChange, prefersStill, () => false);

  // The CSS spin, looked up once: getAnimations() makes the browser recalculate
  // styles, so calling it every frame made scrolling stutter.
  const spin = useRef<Animation | null>(null);
  const anim = () => (spin.current ??= ring.current?.getAnimations()[0] ?? null);
  const duration = () => Number(anim()?.effect?.getTiming().duration) || 0;
  const [onScreen, setOnScreen] = useState(false);
  const shown = useRef(0);

  // Only turn while the cylinder is on screen.
  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // While on screen, check which card faces front ten times a second (the
  // animation itself runs in CSS, off the main thread) and re-render only when
  // it changes.
  useEffect(() => {
    if (!onScreen) return;
    const check = () => {
      const a = anim();
      const dur = Number(a?.effect?.getTiming().duration) || 0;
      if (!a || !dur) return;
      const i = Math.round((wrap(Number(a.currentTime) || 0, dur) / dur) * n) % n;
      if (i !== shown.current) {
        shown.current = i;
        setFront(i);
      }
    };
    check();
    const id = setInterval(check, 100);
    return () => clearInterval(id);
  }, [onScreen, n]);

  // Run or hold the spin: held, paused, or off screen stops it. Reduced motion
  // leaves it alone (CSS stops it).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = anim();
    if (!a || tween.current) return;
    if (paused || held || !onScreen) a.pause();
    else a.play();
  }, [paused, held, onScreen]);

  // Ease the cylinder to a new spot, then carry on as before.
  const ease = (pick: (from: number, slot: number, dur: number) => number) => {
    const a = anim();
    const dur = duration();
    if (!a || !dur) return;
    cancelAnimationFrame(tween.current);
    a.pause();
    const from = Number(a.currentTime) || 0;
    const to = pick(from, dur / n, dur);
    let start = 0;
    const run = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / TURN_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      a.currentTime = wrap(from + (to - from) * eased, dur);
      if (t < 1) tween.current = requestAnimationFrame(run);
      else {
        tween.current = 0;
        if (!paused && !press.current && onScreen) a.play();
      }
    };
    tween.current = requestAnimationFrame(run);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const a = anim();
    if (e.button !== 0 || !a) return;
    cancelAnimationFrame(tween.current);
    tween.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
    press.current = { x: e.clientX, at: e.timeStamp, time: Number(a.currentTime) || 0, drag: false, dx: 0 };
    setHeld(true);
  };

  // Dragging right carries the cards right. Moving the pointer sideways turns
  // the cylinder by the same arc length, so the front card follows the pointer.
  const onPointerMove = (e: React.PointerEvent) => {
    const p = press.current;
    const a = anim();
    const dur = duration();
    if (!p || !a || !dur) return;
    const dx = (p.dx = e.clientX - p.x);
    if (!p.drag && Math.abs(dx) < DRAG) return;
    if (!p.drag) {
      p.drag = true;
      setDragging(true);
    }
    const card = ring.current?.firstElementChild as HTMLElement | null;
    const radius = ((card?.offsetWidth ?? 300) * 0.62) / Math.tan(Math.PI / Math.max(n, 4));
    a.pause();
    a.currentTime = wrap(p.time - (dx / radius / (2 * Math.PI)) * dur, dur);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const p = press.current;
    if (!p) return;
    press.current = null;
    setHeld(false);
    setDragging(false);
    // Settle on the nearest card, but a real swipe never springs back to where
    // it started: it brings in the next card on the side dragged from.
    if (p.drag)
      ease((from, slot, dur) => {
        let to = Math.round(from / slot) * slot;
        const back = Math.round(p.time / slot) * slot;
        if (Math.abs(p.dx) > SWIPE && wrap(to - back, dur) === 0) {
          const dir = p.dx > 0 ? -1 : 1;
          to += dir * slot;
          if (Math.abs(to - from) > dur / 2) to -= Math.sign(to - from) * dur;
        }
        return to;
      });
    else if (e.timeStamp - p.at < TAP) setPaused((v) => !v);
  };

  return (
    <div>
      <div className="cyl" role="region" aria-roledescription="carousel" aria-label="Project previews">
        <div
          className={`cyl-view ${dragging ? "is-dragging" : ""}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            ref={ring}
            className="cyl-ring"
            style={{ "--n": n, "--slots": Math.max(n, 4) } as React.CSSProperties}
          >
            {items.map((it, i) => (
              <div key={it.title} className="cyl-card" style={{ "--i": i } as React.CSSProperties}>
                <div className="cyl-face" aria-hidden="true">
                  <Image src={it.image} alt="" fill sizes="(max-width: 800px) 56vw, 340px" draggable={false} />
                </div>
                <div className="cyl-back" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Only the project at the front is shown. All sit in one grid cell, so
          the space below the cylinder doesn't jump as they swap. */}
      <div className={`proj-captions ${still ? "is-still" : ""}`}>
        {items.map((it, i) => (
          <div
            key={it.title}
            className="proj-caption"
            aria-hidden={!still && i !== front}
            inert={!still && i !== front}
          >
            <h3 className="t-company">{it.title}</h3>
            {it.meta && <p className="mt-1 text-base font-medium">{it.meta}</p>}
            <p className="mt-2 text-base text-muted">{it.description[0]}</p>
            <ExternalLink
              href={it.href}
              aria-label={`${it.cta ?? "Visit site"}: ${it.title} (opens in a new tab)`}
              className="mt-3 inline-flex items-center gap-1 text-base font-medium text-accent hover:underline hover:underline-offset-4"
            >
              {it.cta ?? "Visit site"}
              <Arrow />
            </ExternalLink>
          </div>
        ))}
      </div>
    </div>
  );
}

function wrap(t: number, dur: number) {
  return ((t % dur) + dur) % dur;
}

const MOTION = "(prefers-reduced-motion: reduce)";
function prefersStill() {
  return window.matchMedia(MOTION).matches;
}
function onMotionChange(cb: () => void) {
  const mq = window.matchMedia(MOTION);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
