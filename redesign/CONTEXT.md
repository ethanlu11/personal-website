# Context: Ethan Lu's portfolio redesign

Background from the design chat. The build instructions are in `PROMPT.md`.

## Who and what
- Ethan Lu: junior at NYU studying Business Technology Management, minors in Math and Financial Risk Engineering. From Cebu, Philippines, now in New York City.
- The site presents him as a product builder to people who might hire or work with him. The most useful actions are seeing projects, opening the resume and getting in touch.
- He prefers plain, direct language. Don't add marketing copy.

## The live site before the redesign
Observed from the deployed page, not the source code.
- Next.js on Vercel, Tailwind, one page. Space Mono for the name and labels, Space Grotesk for the rest.
- Colors are CSS variables on `:root` and `.dark`: `--bg --fg --muted --line --surface --tray --tray-active --accent --page --name-shadow --window-1 --window-2 --shade-1 --shade-2`. Accent was #1e3fae light, #5b7ef0 dark. The window and shade variables belong to the plane windows, so they can go once unused.
- Sections are `<section>` elements with ids `about`, `projects`, `experience`, `currently`, `contact`. `main` has id `top`.
- Theme switches three ways: hanging cord, D key, footer toggle. Only the cord goes.
- The globe is a canvas with speed and pause controls.

| Section | Content |
|---|---|
| About | Two paragraphs, links to LinkedIn, GitHub, email, resume |
| Projects | Be1Space (be1space.vercel.app, Product Manager, 2026) and LedgerLine (ledgerline-spend.vercel.app) |
| Experience, Professional | EY-Parthenon, New York Startup Week, Be1Space |
| Experience, Campus involvement | Includes Tech@NYU and NYU Product Management Club |
| Currently | Grab a Slice (Instagram), NY Startup Week (nysw.org, Instagram) |
| Connect | LinkedIn, GitHub, resume, email |

Existing images: `/photos/ethan-park.jpg`, `/photos/ethan-suit.jpg`, `/logos/ey-parthenon-square.png`, `/logos/nysw.png`, `/logos/be1space.png`, `/logos/tech-at-nyu.jpg`, `/logos/nyu-pmc.jpg`, `/covers/grab-a-slice.png`, `/covers/nysw-map.jpg`. The NYSW and Be1Space logos are white on transparent, so they need a dark background. They also get cut off with `object-fit: cover`.

## The idea
Scrolling down the page climbs the Matterhorn. Each section names a real stop on the Hörnli ridge route with its altitude, from Zermatt (1,620 m) to the summit (4,478 m). That one small line per section is the whole device. Don't add more mountain references to the copy.

The hero shows the full mountain at sunrise. The closing section shows the same photo cropped closer on the lit summit, so the page ends nearer the top than it began.

## Decisions
| Choice | Why |
|---|---|
| Real photo | He asked for a high-resolution photo instead of an illustration or animation |
| Same photo at top and bottom | He wants one mountain per page, not a mix of photos |
| Name at the upper right | Opposite the peak, over dark cloud. Lower down, white text vanishes against bright sky |
| Archivo, wide and heavy for the name | He wanted to move off the old fonts. The wide letters contrast with the steep peak, and one family covers everything |
| Navy and orange | Taken from the photo's sky and the light on the summit |
| Dark by default | Matches the approved mockup |
| Project screenshots | Shows the actual work, replacing the boarding pass cards |
| Portraits in About as plain photos | The plane windows are gone |

## Already ruled out
The airplane theme in any form, illustrated or animated mountains, the globe, a drawn climbing route, the hanging cord, Space Mono, and the other photos tried (headlamps at dusk, gold face, pink dawn, blue day, pale day, stars).

## Known risks
- Light mode colors pass on paper but were never mocked up. Check them.
- The mockups were tested at 1440px and 390px wide. In-between widths, mainly 700 to 1100px, need a look: the name could reach the peak, and the Connect text could reach the summit.
- `mockup-5-phone.jpg` leaves out the nav, the hero line and the hero buttons. They still belong there.
- The project screenshots are 1276px wide. Replace them if the projects change.

## Files here
- `PROMPT.md`: exact build instructions
- `mockup-1` to `mockup-5`: approved design, by section, plus phone
- `mockup-full.png`: the whole page in one picture
- `be1space.jpg`, `ledgerline.jpg`: project screenshots (the build moves these to `public/shots`)
