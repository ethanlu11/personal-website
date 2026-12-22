# Portfolio v2: one continuous page, turning project ring

Builds on the Matterhorn version already in this repo (branch `matterhorn-photo`). Keep its photo, Archivo font, colors and copy. This changes the layout, the Projects section, the Currently covers and the corners.

Everything hard is already written and tested. Your job is to wire it in, not to redesign it.

| File in `redesign-v2/` | Use |
|---|---|
| `ProjectRing.tsx` | Finished component. Copy as is. Passes tsc and this repo's ESLint config |
| `v2.css` | Finished styles. Paste as is |
| `nysw-hero.jpg` | New NY Startup Week hero, for its Currently cover |
| `nysw-og.jpg` | NYSW logo over the skyline, for its ring card |
| `mockup-desktop.jpg`, `mockup-ring.jpg`, `mockup-hover.jpg`, `mockup-phone.jpg` | The target |

The mockups shorten some Experience rows and leave out some About and Currently links. The site keeps all of its current content. If a mockup and this file disagree, this file wins. This file also overrides `redesign/PROMPT.md` and `redesign/CONTEXT.md`, including their rules against drop shadows, pills and scroll-driven motion, for the items below only.

## Working rules (keep token use low)
- The v1 redesign is uncommitted. First commit it as is: `git add -A -- . ':!redesign-v2' && git commit -m "Matterhorn redesign"`. Then branch: `git switch -c matterhorn-v2`. Don't push, deploy or touch main.
- Read only: this file, `v2.css`, `ProjectRing.tsx`, `app/page.tsx`, `app/globals.css`, `content.ts`, `components/SiteNav.tsx`, `components/OrgLogo.tsx`, and `mockup-desktop.jpg`.
- No new packages, no refactoring, no plan, no narration. Don't rewrite the ring in another way.

## What the result should feel like
One page you scroll through, not a stack of screens. Every section sits in the same centered column on the same background. No lines between sections, no left-hand label column, no full-screen bands. The hero stops short of the window bottom so the next section shows.

## 1. Files
```
mkdir -p public/covers
cp redesign-v2/ProjectRing.tsx components/ProjectRing.tsx
cp redesign-v2/nysw-hero.jpg redesign-v2/nysw-og.jpg public/covers/
```

## 2. `app/globals.css`
- Delete the existing `.hero { … }` and `.connect { … }` blocks (the containers only). Keep `.hero-photo`, `.hero-overlay`, `.hero-name`, `.hero-bottom`, `.hero-line` and all `.connect-*` rules.
- Append all of `v2.css` at the end of the file.
- `.hero-name`: `top: 14%`. In the 700px media query: `top: 15%`. This clears the nav in the shorter hero.
- `.photo-btn`: `border-radius: 999px`, `padding: 12px 24px`.
- `:focus-visible`: remove its `border-radius` line. It would square off rounded cards on focus.

## 3. `content.ts`
Add this type and list after `projects`. It reuses the project copy, so there is one place to edit it.

```ts
// Cards on the turning ring in Projects, in order. Add an entry to add a card.
export type RingItem = {
  title: string;
  image: string; // about 16:10
  href: string;
  description: string[];
  meta?: string; // role and year
  cta?: string; // link text, "Visit site" by default
};

const fromProject = (p: Project): RingItem => ({
  title: p.title,
  image: p.shot,
  href: p.href,
  description: p.description,
  meta: [p.role, p.year].filter(Boolean).join(", ") || undefined,
});

export const ringItems: RingItem[] = [
  fromProject(projects[0]),
  {
    title: "NY Startup Week",
    image: "/covers/nysw-og.jpg",
    href: "https://nysw.org",
    meta: "Co-Founder",
    description: ["Founder, investor and builder events across New York City."],
  },
  fromProject(projects[1]),
  {
    title: "Grab a Slice",
    image: "/covers/grab-a-slice.png",
    href: "https://www.instagram.com/grabaslice_nyc/",
    meta: "Director & Host",
    description: ["Street-style content about the people shaping the IRL economy."],
    cta: "Instagram",
  },
];
```

In `currently`, change the NY Startup Week cover to `{ src: "/covers/nysw-hero.jpg", bg: "#000000" }` with no `logo`, because the image already contains the name. Then delete `public/covers/nysw-map.jpg`, the `logo` field on `Cover`, and the code in `page.tsx` that draws it.

## 4. `app/page.tsx`
**Section.** Replace the two-column grid with a single column:

```tsx
<section id={id} aria-labelledby={`${id}-label`} className="sec shell">
  <div className="sec-head">
    <h2 id={`${id}-label`} className="t-section">{label}</h2>
    <p className="text-base font-semibold text-accent">{altitude[id]}</p>
  </div>
  {children}
</section>
```

**About.** Same content. Grid is `minmax(0,1fr) 400px`. Portraits: replace `rounded` with `rounded-[20px]`.

**Projects.** Replace the whole `<ul>` with `<ProjectRing items={ringItems} />`. Remove imports that are now unused.

**Experience.** Same tabs, rows and Show more. Keep the thin lines between rows. In `OrgLogo`, change `rounded-[6px]` to `rounded-[14px]`. In `ShowMore`, change the button's `rounded` to `rounded-full`.

**Currently.** Two columns with a 32px gap, one column at 800px and below. The cover link becomes `className="cover-pop aspect-video"` and its image `className="cover-pop-art object-cover"`. Drop the fixed 270px height, flex and `rounded` classes. Alt text: `${item.org} logo` for Grab a Slice, `New York Startup Week website` for NYSW. Title, role, text and links stay as they are.

This brings back the hover from the old site: the panel lifts 6px and grows 3%, its shadow deepens, and the artwork inside grows 8%, so it moves toward you. Keyboard focus does the same.

**Connect.** Markup stays. `v2.css` turns it into a rounded card.

**Footer.** Remove the top border and the 4% padding. Use `className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pt-5 pb-7 text-base text-muted"`.

## 5. `components/SiteNav.tsx`
Over the hero: white text, no background, lined up with the hero text. Past the hero: a rounded bar as wide as the column. Replace the `<header>` className with:

```tsx
className={`nav ${overHero ? "" : "is-solid"}`}
```

Keep everything inside it, including the sideways-scrolling list on phones. Section links should land with the heading just below the bar. `.sec` handles this; remove `scroll-mt-16` from the Connect section.

## How the ring behaves (already in the component)
- Cards stand on a circle. It turns one card every 4.5 seconds, holding each at the front.
- It stops while the mouse is over the cards or caption, while something in it has keyboard focus, while dragging, and when scrolled out of view.
- Drag or swipe turns it. Clicking a side card brings it to the front. Clicking the front card opens the link.
- Previous, pause and next buttons sit below. With reduced motion on, it starts paused.
- Fewer than 7 items are repeated to fill the circle. That's why 4 items show 8 cards. Not a bug.
- The class is `ring-spin`, not `ring`, because Tailwind already owns `ring`.

## Corners
Hero and Connect 28px. Cards, covers and portraits 20px. Org logos 14px. Buttons and nav fully round. Nothing on the page keeps a 4px corner.

## Don't add
Glass or blur, parallax, fade-in on scroll, gradients, new copy, or a second hover style.

## Check once at the end
1. `npm run lint` and `npm run build` pass.
2. If you can take screenshots, at 1440px dark, 1440px light and 390px dark: no sideways scroll, the ring caption clear of the front card, the name clear of the summit, the nav readable over and below the hero.
3. Hover both Currently covers: both pop, and nothing gets cut off.
4. In `CLAUDE.md`, replace the "Before changing the design" line with: `Before changing the design, read redesign-v2/PROMPT.md, then redesign/CONTEXT.md. Where they disagree, v2 wins.`

Fix what's broken, commit to `matterhorn-v2`, and stop. Finish with the changed files and any choice you made, in under 100 words.
