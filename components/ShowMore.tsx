"use client";

import { Children, useState } from "react";

// Shows the first `initial` children, then a "Show 2 more roles" button that
// reveals the rest (and "Show less" to fold them back). The button is a
// centered green glossy button, so it reads as a next step. With `initial` or fewer children it
// renders them all and no button.
export default function ShowMore({ initial, children }: { initial: number; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const items = Children.toArray(children);
  const hidden = items.length - initial;

  return (
    <>
      {open ? items : items.slice(0, initial)}
      {hidden > 0 && (
        <li className="show-more">
          <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={`gloss ${open ? "gloss-neutral" : "gloss-accent"}`}>
            {open ? "Show less" : `Show ${hidden} more ${hidden === 1 ? "role" : "roles"}`}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-transform ${open ? "rotate-180" : ""}`}
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </button>
        </li>
      )}
    </>
  );
}
