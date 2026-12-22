# Portfolio redesign: Matterhorn

This is the final, approved design for my live portfolio (ethanlu.vercel.app), a Next.js + Tailwind single page that currently has an airplane theme. I designed it in a separate Claude chat that you can't see.

Read `redesign/CONTEXT.md` next. It covers what is on the site now and why each choice was made. Then look at the mockups: `mockup-1-hero.jpg`, `mockup-2-about-projects.jpg`, `mockup-3-experience-currently.jpg`, `mockup-4-connect.jpg` and `mockup-5-phone.jpg`. `mockup-full.png` is the same page in one picture, so skip it.

If a mockup and this file disagree, this file wins. The mockups shorten some copy; the site keeps all of its current copy.

## Working rules (keep token use low)
- Work from `main` on a new branch, `matterhorn-photo`. If there are uncommitted changes outside `redesign/`, stop and ask me. Don't commit to main, push or deploy.
- Find files with one search for: `BOARDING PASS`, `PULL THE CORD`, `SEAT 1A`, `--name-shadow`, `scroll-mt-16`, `Space_Mono`. Read only the matching files, once each.
- Make targeted edits. No refactoring, reformatting or new packages.
- Don't write a plan or narrate. If something is unclear, stay close to the mockup and mention it at the end.

## Keep
All body copy, dates, numbers, links, section ids, SEO metadata, `/resume.pdf`, the LE logo shape, sticky nav with active state, the Professional / Campus tabs, Show more, the light/dark toggle in the footer, the D shortcut.

## Remove
The globe and its controls, plane window frames, seat captions, boarding pass cards, tail fins, plane icons, barcodes, the hanging theme cord and its footer hint, the grid background (`.chart`), the large name in the footer. Delete component files nothing imports afterwards.

## 1. Images
```
mkdir -p public/photos public/shots
mv redesign/be1space.jpg redesign/ledgerline.jpg public/shots/
curl -L "https://images.unsplash.com/photo-1535224206242-487f7090b5bb?w=3840&q=85&fm=jpg" -o public/photos/matterhorn.jpg
```
Confirm it is a JPEG, 3840px wide. Use the same file for the hero and the closing section, with `next/image`: `fill`, `quality={90}`, `sizes="100vw"` in the hero and `sizes="155vw"` in the closing section. `priority` on the hero only. If this Next version restricts qualities, add `images: { qualities: [75, 90] }`.

Hero alt text: "The Matterhorn at sunrise with its summit lit orange". The closing photo is decorative: `alt=""`.

## 2. Font
Replace Space Mono and Space Grotesk everywhere with
`Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" })`

| Use | font-stretch | Weight | Size / line height / tracking |
|---|---|---|---|
| Name | 125% | 800 | clamp(2.875rem, 9.2vw, 10rem) / 0.9 / -0.035em |
| Connect heading | 125% | 800 | clamp(2.375rem, 4.6vw, 5rem) / 1 / -0.03em |
| Project names | 125% | 800 | clamp(1.9rem, 3vw, 2.75rem) / 1 / -0.03em |
| Section headings | 115% | 700 | 26px / 1.2 |
| Company names | 100% | 700 | 22px / 1.2 |
| Body | 100% | 400 | 18px / 1.55 |
| Nav, links, dates | 100% | 500 | 16px |

No monospace and no all-caps text. "01 / About" becomes "About".

## 3. Colors
Put these in the existing variables. Point hardcoded blues at `var(--accent)`. Dark is now the default theme, as in the mockup; the toggle and D still switch to light, and a saved choice still wins.

| Variable | Dark (default) | Light |
|---|---|---|
| --bg, --page | #0b1428 | #f5f7fb |
| --fg | #eef1f8 | #141a33 |
| --muted | #a3aec8 | #535b78 |
| --line | #233154 | #d6dcea |
| --surface | #121d38 | #ffffff |
| --tray | #1a2747 | #e6eaf3 |
| --tray-active | #2f4170 | #ffffff |
| --accent | #ff9d57 | #a3440c |

Set `--name-shadow: transparent`.

## 4. Hero
Full width, outside the page container, identical in light and dark mode. `position:relative; height:100svh; min-height:600px; overflow:hidden; color:#fff`. Photo is `object-fit:cover`. Layer order: photo, overlay, content.

| | Above 700px | 700px and below |
|---|---|---|
| Photo object-position | 50% 20% | 19% 20% |
| Name, text-align right | right 4%, top 10.5% | right 5%, top 11% |

Overlay: `linear-gradient(to bottom, rgb(13 16 32/.4), transparent 22%, transparent 62%, rgb(13 16 32/.75)), radial-gradient(60% 55% at 100% 12%, rgb(13 22 52/.75), transparent)`

- Name: `<h1>` on two lines, "Ethan" then "Lu", read as "Ethan Lu" by screen readers. Don't move it lower, because white text disappears against the bright clouds.
- Bottom row (left and right 4%, bottom 5%, space-between, aligned to the end). Left: "I grew up in Cebu, and now I'm building products in New York City." weight 500, clamp(1.19rem, 1.75vw, 1.6rem), line height 1.3, max 30ch. Right: "See projects" (white fill, #12152b text, to #projects) and "Resume" (1.5px white outline, to /resume.pdf). Buttons: 4px radius, 12px 22px padding, weight 600, 12px gap. At 700px and below, stack the text above the buttons.
- Nav sits over the photo with white text, logo and no background. After the hero it uses `var(--bg)`, `var(--fg)` and a bottom line. Reuse existing scroll logic or one IntersectionObserver. Keep the current mobile nav behavior.

## 5. Sections
Two columns, 270px and minmax(0,1fr), 40px gap, 84px vertical and 4% side padding, 1px `var(--line)` on top. One column at 800px and below. Under each heading, one line in `var(--accent)`, weight 600, 16px:

About: Zermatt, 1,620 m. Projects: Schwarzsee, 2,583 m. Experience: Hörnli Hut, 3,260 m. Currently: Solvay Hut, 4,003 m. Connect: Summit, 4,478 m.

- **About:** text left (first paragraph 23px, second 18px in `var(--muted)`, existing links after it), my two portraits right, side by side, 4:5, 4px radius, no frames or captions. 440px wide, 56px gap; stacks at 1000px and below.
- **Projects:** two equal columns, 48px gap, stacking at 800px and below. Each: screenshot (`/shots/be1space.jpg`, `/shots/ledgerline.jpg`, 16:10, cover, aligned to top, 4px radius, 1px line border), name, full description in `var(--muted)`, role and year where they exist, then "Visit site" with an arrow in `var(--accent)`.
- **Experience:** same content and behavior. Rows are date (170px), 56px logo, details, split by 1px lines; on phones the date goes above the title. Logos use `object-fit:contain` on black with 6px radius. The active tab is `var(--accent)` with a 2px underline.
- **Currently:** two equal columns, cover image 270px tall, then title, text and existing links. Keep the NYSW logo centered over its map cover.

## 6. Connect
Full width, 100svh, min-height 600px, overflow hidden, white text, identical in light and dark mode. Same photo as the hero, cropped closer.

- Photo: object-position 50% 20%, `transform: scale(1.55)`, `transform-origin: 12% 6%`
- Text: left 56%, top 12%
- Overlay: `linear-gradient(to bottom, transparent 60%, rgb(11 20 40/.75)), linear-gradient(to left, rgb(11 20 40/.8), rgb(11 20 40/.55) 38%, transparent 60%)`

Order: altitude line in white, "Let's build it together!" (max 9ch), the existing sentence (weight 500, 19px, max 34ch). Email, LinkedIn, GitHub and Resume are buttons in the hero style at left 4%, bottom 5%, Email filled white.

At 700px and below: no scale, object-position 14% 20%, and the text sits directly above the buttons at the bottom (left and right 5%) so it doesn't cover the summit. Overlay: `linear-gradient(to bottom, rgb(13 16 32/.4), transparent 22%, transparent 45%, rgb(13 16 32/.85) 75%)`.

## 7. Footer
One slim row: © 2026 Ethan Lu, photo credit in `var(--muted)`, theme toggle.
Credit text: "Photo by Nicolai Krämer on Unsplash", linked to https://unsplash.com/photos/reZbvcVASPI

## Avoid
Parallax, scroll animation, snow, glass effects, glow, text shadows, extra gradients, drop-shadow cards, pills, climbing jokes in the copy.

## Check once at the end
1. Build and lint pass.
2. No visible text contains: boarding, flight, seat, gate, passenger, cord.
3. If you can take screenshots: 1440px dark, 1440px light, 390px dark. Check for no sideways scroll, a readable name clear of the summit, and readable nav over and below the hero. Fix what's broken, then stop.
4. Create or extend `CLAUDE.md` in the project root with this block, leaving anything already there alone:

```
## Site design
Portfolio for Ethan Lu. Matterhorn theme: one sunrise photo in the hero and closing section, Archivo font, navy with orange accent, dark by default.
Before changing the design, read redesign/CONTEXT.md. Exact values are in redesign/PROMPT.md.
```
Keep the `redesign` folder. It is reference for later chats.

Finish with the list of changed files and any choice you made, in under 100 words.
