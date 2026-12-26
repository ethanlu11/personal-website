"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ExternalLink, { Arrow } from "@/components/ExternalLink";
import Mark from "@/components/Mark";
import type { Project } from "@/content";

const DRAG = 6; // px: moving further than this turns a press into a drag
const SLOTS_MIN = 6; // the ring always holds at least this many cards
const TICKS = 21; // tick marks on the dial
const TICKS_PER_CARD = 3; // how far the dial's ticks move for one card
const CARD_SECONDS = 3.5; // when turning on its own: seconds per card
const RESUME_MS = 1500; // after you turn it, it waits this long before turning on its own again

// Projects: a ring of project pictures stood in a circle (after hfyj-art.com),
// with the name, a line about it and the link of the one in front shown below.
// The pictures on the far side show their backs, dark, with the EL mark. It
// turns slowly on its own while on screen, and you can turn it yourself:
// - drag the ring (or the dial under it) sideways, or swipe sideways on a trackpad;
// - click a card at the side to bring it to the front;
// - with the ring focused, the left and right arrow keys.
// On letting go it settles on the nearest card, carrying a quick flick on by a
// card or two, then carries on turning by itself a moment later. Hovering a
// card makes it pop out, as in Currently. With reduced motion it only turns
// when you turn it.
// With few projects, they repeat around the ring so it never looks bare.
export default function ProjectCylinder({ items }: { items: Project[] }) {
  const n = items.length;
  const slots = n >= SLOTS_MIN ? n : Math.ceil(SLOTS_MIN / n) * n;
  const ring = useRef<HTMLDivElement>(null);
  const ticks = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0); // slot at the front

  // Motion state, outside React so turning never re-renders more than the
  // front card changing does.
  const m = useRef({
    angle: 0, // in cards; 1 = one card along
    target: 0,
    vel: 0, // cards per second
    raf: 0,
    last: 0,
    shown: 0,
    still: false,
    settling: false, // springing to a card you picked
    resumeAt: 0, // when turning on its own may start again
    onScreen: false,
  });
  const press = useRef<{
    x: number;
    from: number;
    perCard: number; // px of drag per card
    drag: boolean;
    id: number;
    el: HTMLElement;
    samples: { x: number; t: number }[];
  } | null>(null);

  useEffect(() => {
    const st = m.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => (st.still = mq.matches);
    motion();
    mq.addEventListener("change", motion);
    draw();
    // Turn on its own only while it's on screen.
    const io = new IntersectionObserver(([e]) => {
      st.onScreen = e.isIntersecting;
      if (st.onScreen) wake();
    });
    if (ring.current?.parentElement) io.observe(ring.current.parentElement);
    return () => {
      mq.removeEventListener("change", motion);
      io.disconnect();
      cancelAnimationFrame(st.raf);
    };
    // draw only reads refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function draw() {
    const st = m.current;
    const el = ring.current;
    if (el) {
      // The transform itself, not a custom property, so the cards inside don't
      // need restyling every frame.
      el.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${((-st.angle * 360) / slots).toFixed(3)}deg)`;
    }
    if (ticks.current) {
      const frac = st.angle * TICKS_PER_CARD;
      ticks.current.style.transform = `translateX(${(-(frac - Math.round(frac)) * 8).toFixed(2)}px)`;
    }
    const f = ((Math.round(st.angle) % slots) + slots) % slots;
    if (f !== st.shown) {
      st.shown = f;
      setFront(f);
    }
  }

  function step(t: number) {
    const st = m.current;
    const dt = Math.min(0.032, st.last ? (t - st.last) / 1000 : 0.016);
    st.last = t;
    const dragging = !!press.current?.drag;
    if (dragging) {
      // The pointer moves it (onPointerMove).
    } else if (st.settling) {
      if (st.still) {
        st.angle = st.target;
        st.vel = 0;
      } else {
        const force = 120 * (st.target - st.angle) - 20 * st.vel;
        st.vel += force * dt;
        st.angle += st.vel * dt;
      }
      if (Math.abs(st.target - st.angle) < 0.0005 && Math.abs(st.vel) < 0.01) {
        st.angle = st.target;
        st.vel = 0;
        st.settling = false;
        st.resumeAt = t + RESUME_MS;
      }
    } else if (!st.still && st.onScreen && t >= st.resumeAt) {
      // Turning on its own.
      st.angle += dt / CARD_SECONDS;
      st.target = st.angle;
    }
    const moving = dragging || st.settling || (!st.still && st.onScreen);
    draw();
    st.raf = moving ? requestAnimationFrame(step) : 0;
    if (!st.raf) st.last = 0;
  }

  const wake = () => {
    const st = m.current;
    if (!st.raf) st.raf = requestAnimationFrame(step);
  };

  const turnTo = (target: number) => {
    m.current.target = target;
    m.current.settling = true;
    wake();
  };
  const turnBy = (d: number) => turnTo(Math.round(m.current.target) + d);

  // Bring a card to the front the short way round.
  const bringUp = (slot: number) => {
    const cur = Math.round(m.current.target);
    let d = (((slot - cur) % slots) + slots) % slots;
    if (d > slots / 2) d -= slots;
    if (d) turnBy(d);
  };

  const cardWidth = () => (ring.current?.offsetWidth ?? 300) as number;

  const startPress = (e: React.PointerEvent, perCard: number) => {
    if (e.button !== 0) return;
    const st = m.current;
    press.current = {
      x: e.clientX,
      from: st.angle,
      perCard,
      drag: false,
      id: e.pointerId,
      el: e.currentTarget as HTMLElement,
      samples: [{ x: e.clientX, t: e.timeStamp }],
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const p = press.current;
    if (!p || e.pointerId !== p.id) return;
    const dx = e.clientX - p.x;
    if (!p.drag) {
      if (Math.abs(dx) < DRAG) return;
      // Only now capture the pointer, so a plain click still reaches the link.
      p.drag = true;
      p.el.setPointerCapture(p.id);
      p.el.classList.add("is-dragging");
      m.current.vel = 0;
      wake();
    }
    const st = m.current;
    const prev = st.angle;
    st.angle = st.target = p.from - dx / p.perCard;
    p.samples.push({ x: e.clientX, t: e.timeStamp });
    if (p.samples.length > 5) p.samples.shift();
    const a = p.samples[0];
    const dtS = Math.max(0.008, (e.timeStamp - a.t) / 1000);
    st.vel = -(e.clientX - a.x) / p.perCard / dtS;
    if (prev === st.angle) st.vel = 0;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const p = press.current;
    if (!p || e.pointerId !== p.id) return;
    press.current = null;
    p.el.classList.remove("is-dragging");
    const st = m.current;
    if (p.drag) {
      // Carry a flick on (up to two cards), then settle on a card. A real drag
      // never springs back to where it began.
      const throwTo = st.angle + Math.max(-2, Math.min(2, st.vel * 0.18));
      let to = Math.round(throwTo);
      if (to === Math.round(p.from) && Math.abs(e.clientX - p.x) > p.perCard * 0.12)
        to += e.clientX < p.x ? 1 : -1;
      turnTo(to);
      return;
    }
    // A click: on a card at the side, bring it to the front.
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-slot]");
    if (card && !(e.target as HTMLElement).closest("a")) {
      const slot = Number(card.dataset.slot);
      if (slot !== m.current.shown) bringUp(slot);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") turnBy(1);
    else if (e.key === "ArrowLeft") turnBy(-1);
    else return;
    e.preventDefault();
  };

  // Sideways trackpad swipes turn it a card at a time; up-and-down scrolling is
  // left to the page.
  useEffect(() => {
    const el = ring.current?.parentElement;
    if (!el) return;
    let acc = 0;
    let quietUntil = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (e.timeStamp < quietUntil) return;
      acc += e.deltaX;
      if (Math.abs(acc) > 60) {
        turnBy(Math.sign(acc));
        acc = 0;
        quietUntil = e.timeStamp + 380;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
    // turnBy only reads refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const slotItems = Array.from({ length: slots }, (_, i) => items[i % n]);
  const current = items[front % n];

  return (
    <div className="cyl" style={{ "--slots": slots } as React.CSSProperties}>
      <div
        className="cyl-view"
        role="region"
        aria-roledescription="carousel"
        aria-label={`Projects. ${current.title} is in front; use the left and right arrow keys to turn.`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => startPress(e, cardWidth() * 1.1)}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onContextMenu={(e) => press.current?.drag && e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      >
        <div ref={ring} className="cyl-ring">
          {slotItems.map((it, i) => {
            return (
              <div key={i} data-slot={i} className="cyl-card" style={{ "--i": i } as React.CSSProperties}>
                <div className="cyl-shadow" aria-hidden="true" />
                <div className="cyl-face" aria-hidden="true">
                  <Image src={it.shot} alt="" fill sizes="(max-width: 800px) 54vw, 290px" draggable={false} />
                </div>
                <div className="cyl-back" aria-hidden="true">
                  <span className="cyl-back-frame">
                    <Mark size={52} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* The dial: its ticks run past as the ring turns. Drag it, or tap either end. */}
      <div
        className="cyl-dial"
        aria-hidden="true"
        onPointerDown={(e) => startPress(e, 8 * TICKS_PER_CARD * 2)}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => {
          const p = press.current;
          if (p && !p.drag) {
            const r = e.currentTarget.getBoundingClientRect();
            press.current = null;
            turnBy(e.clientX < r.left + r.width / 2 ? -1 : 1);
            return;
          }
          onPointerUp(e);
        }}
        onPointerCancel={onPointerUp}
      >
        <div ref={ticks} className="cyl-ticks">
          {Array.from({ length: TICKS + 4 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <span className="cyl-needle" />
      </div>

      {/* Only the project at the front is shown. All sit in one grid cell, so
          the space below doesn't jump as they swap. */}
      <div className="proj-captions">
        {items.map((it, i) => {
          const on = i === front % n;
          return (
            <div key={it.title} className="proj-caption" aria-hidden={!on} inert={!on}>
              <h3 className="text-[21px] leading-tight font-bold">{it.title}</h3>
              {(it.role || it.year) && (
                <p className="mt-1 text-sm font-medium">{[it.role, it.year].filter(Boolean).join(", ")}</p>
              )}
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{it.description}</p>
              <ExternalLink
                href={it.href}
                aria-label={`${it.cta}: ${it.title} (opens in a new tab)`}
                className="mt-3 inline-flex items-center gap-1 text-[15px] font-medium text-accent hover:underline hover:underline-offset-4"
              >
                {it.cta}
                <Arrow />
              </ExternalLink>
            </div>
          );
        })}
      </div>
    </div>
  );
}
