# Ethan Lu — personal website

My personal site: **[ethanlu.vercel.app](https://ethanlu.vercel.app)**

I'm a junior at NYU studying Business Technology Management, from Cebu, Philippines, and building in New York. Scrolling down the page climbs the Matterhorn: each section is a stop on the Hörnli ridge route with its altitude, from Zermatt (1,620 m) to the summit (4,478 m).

## Highlights

- **One photo, top and bottom**: the hero shows the whole mountain at sunrise; the Connect section shows the same photo cropped in on the lit summit.
- **Archivo throughout**: the wide, heavy cut for the name and headings, regular width for everything else.
- **Navy and orange**, taken from the photo's sky and the light on the summit. Dark by default; switch with the footer toggle or <kbd>D</kbd>, and the choice is remembered.
- **Details**: the nav is white over the photo and solid below it, shows where you are on the page, and Experience has Professional / Campus tabs.

The design notes and approved mockups are in [`redesign/`](redesign/).

## Built with

[Next.js](https://nextjs.org) 16 (App Router) · React 19 · TypeScript · [Tailwind CSS](https://tailwindcss.com) 4 · deployed on [Vercel](https://vercel.com)

## Editing the content

All of the site's text and links live in **[`content.ts`](content.ts)**: the Matterhorn photo, portraits, About, projects, experience, Currently, and contact links. Change that file and the page updates; the components shouldn't need touching.

| To change | Edit |
| --- | --- |
| Words, roles, projects, links | `content.ts` |
| Photos, logos, covers, project screenshots | `public/photos`, `public/logos`, `public/covers`, `public/shots` |
| Resume | replace `public/resume.pdf` |
| Colors and fonts | the tokens at the top of `app/globals.css` |

## Project structure

```
app/
  page.tsx               the page: hero, sections, and footer
  layout.tsx             fonts and metadata
  globals.css            color tokens, type roles, hero and Connect layout
  opengraph-image.tsx    the link-preview image
  icon.svg               favicon
components/
  ThemeToggle.tsx        footer Light / Dark switch and the D shortcut
  SiteNav.tsx            top bar with section links, white over the hero
  Tabs.tsx, ShowMore.tsx, OrgLogo.tsx, SocialIcon.tsx, Mark.tsx, ExternalLink.tsx
lib/
  theme.ts, theme-client.ts   theme preference and switching
  click.ts               the synthesized switch click
content.ts               all site copy and links
public/                  photos, logos, covers, and the resume
```

`AGENTS.md` and `CLAUDE.md` are notes for AI coding tools; `next dev` keeps `AGENTS.md` up to date.

## Running locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # production build
```

## Deploying

The site is hosted on Vercel as the `personal-website` project, at `ethanlu.vercel.app`. Deploy the current code with:

```bash
vercel deploy --prod
```

## Credits

Matterhorn photo by [Nicolai Krämer on Unsplash](https://unsplash.com/photos/reZbvcVASPI).
