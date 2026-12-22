// All site copy and links live here. Edit this file to update the site;
// components read from it and shouldn't need to change.

import type { SocialIconName } from "@/components/SocialIcon";

export type Link = { label: string; href: string };

// A square org logo, LinkedIn-style. Images live in /public/logos.
// `bg` fills the tile behind the image; `cover` fills the tile edge to edge
// (for square artwork). With no `src`, the tile shows `initials` instead.
export type Logo = { src?: string; bg?: string; cover?: boolean; initials?: string };

const logos = {
  ey: { src: "/logos/ey-parthenon-square.png", bg: "#2e2e38", cover: true },
  nysw: { src: "/logos/nysw.png", bg: "#000000" },
  be1space: { src: "/logos/be1space.png", bg: "#000000" },
  jollibee: { src: "/logos/jollibee.png", bg: "#ffffff", cover: true },
  nyuHsrn: { src: "/logos/nyu-hsrn.png", bg: "#ffffff", cover: true },
  nyuPmc: { src: "/logos/nyu-pmc.jpg", bg: "#222222", cover: true },
  techAtNyu: { src: "/logos/tech-at-nyu.jpg", bg: "#000000", cover: true },
  eze: { src: "/logos/ezetracking.png", bg: "#f3f2ee", cover: true },
} satisfies Record<string, Logo>;

export const site = {
  name: "Ethan Lu",
  title: "Ethan Lu",
  description:
    "Junior at NYU studying Business Technology Management. Builder from Cebu, Philippines, based in New York.",
  // Used for absolute Open Graph URLs. Update once you have a custom domain.
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
};

// The Matterhorn photo in the hero and the Connect section (credit in the footer).
export const mountain = {
  src: "/photos/matterhorn.jpg",
  alt: "The Matterhorn at sunrise with its summit lit orange",
  line: "I grew up in Cebu, and now I'm building products in New York City.",
  credit: { label: "Photo by Nicolai Krämer on Unsplash", href: "https://unsplash.com/photos/reZbvcVASPI" },
};

// The two portraits beside the About text, in /public/photos. `position` picks the
// crop and `zoom` (optional) moves in on that spot, for shots taken from farther back.
export const portraits = [
  { src: "/photos/ethan-park.jpg", alt: "Ethan Lu in a navy polo under the trees in a park", position: "50% 12%" },
  { src: "/photos/ethan-suit.jpg", alt: "Ethan Lu in a black suit by floor-to-ceiling windows", position: "50% 42%", zoom: 1.3 },
];

export const about = [
  "Hi, I'm Ethan, a junior at NYU studying Business Technology Management, with minors in Math and Financial Risk Engineering. I grew up in Cebu, Philippines, and am now building in New York City.",
  "I like figuring out the problems people actually have and turning them into products that are worth using. I'm especially interested in talking to users, digging into the why behind a problem, and working from there to figure out what to build. If you have a problem you've been thinking about or an idea you want to explore, feel free to reach out. I'd love to figure it out and build something together!",
];

// Big cover panel above each Currently card: an image filling the panel.
export type Cover = { src: string; bg: string };

export const currently: {
  role: string;
  org: string;
  cover: Cover;
  description: string;
  links: Link[];
}[] = [
  {
    role: "Director & Host",
    org: "Grab a Slice",
    cover: { src: "/covers/grab-a-slice.png", bg: "#f6f1e7" },
    description:
      "Street-style content and a New York Startup Week podcast about the people shaping the IRL economy.",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/grabaslice_nyc/" },
    ],
  },
  {
    role: "Launching",
    org: "NY Startup Week",
    cover: { src: "/covers/nysw-hero.jpg", bg: "#000000" },
    description:
      "A decentralized, citywide event series connecting NYC startups, VCs, founders, and universities. Launching in the spring of 2027.",
    links: [
      { label: "nysw.org", href: "https://nysw.org" },
      { label: "Instagram", href: "https://www.instagram.com/nystartupweek/" },
    ],
  },
];

// Roles from the resume (Oct 2026). Each gets a 1-2 sentence description.
export type Role = {
  org: string;
  logo: Logo;
  role: string;
  dates: string;
  description: string;
};

export const experience: Role[] = [
  {
    org: "EY-Parthenon",
    logo: logos.ey,
    role: "Strategy Intern",
    dates: "Jun – Aug 2026",
    description:
      "Designed the onboarding and identity-verification flow that moved 12M+ users onto a single app after a $280B digital wallet's acquisition of a retail bank, cutting onboarding drop-off by 23%. Also benchmarked 6 digital banks and led 8 build-vs-buy decisions for core banking, lending, and wallet systems.",
  },
  {
    org: "New York Startup Week",
    logo: logos.nysw,
    role: "Co-Founder",
    dates: "May 2026 – Present",
    description:
      "Leading a 12-person team launching a decentralized event series connecting NYC startups, VCs, founders, and universities. Secured 40+ startup and VC partners and $350K+ in sponsorships toward a $1M goal.",
  },
  {
    org: "Be1Space",
    logo: logos.be1space,
    role: "Product Manager",
    dates: "Jan – May 2026",
    description:
      "Led product for a multi-campus study space finder web application, shipping an MVP in 8 weeks from 20+ student interviews across NYU, Columbia, and Fordham. University-specific filters grew monthly active usage 35% over 5 months.",
  },
  {
    org: "NYU High Speed Research Network",
    logo: logos.nyuHsrn,
    role: "Business Analyst",
    dates: "Dec 2025 – Present",
    description:
      "Built a centralized database of 1,000+ alumni and member records and piloted 4 tools that cut recruitment screening time from 3 days to 1 across 6 research departments.",
  },
  {
    org: "Jollibee Group",
    logo: logos.jollibee,
    role: "Product and Systems Optimization Intern",
    dates: "Jun – Aug 2025",
    description:
      "Built an internal demand forecasting tool that replaced manual inventory tracking, improving forecast accuracy 28% and cutting dinner stockouts 19%. Owned pricing and promotions for 24 high-margin SKUs, lifting gross margin 6.2%.",
  },
  {
    org: "EZETracking",
    logo: logos.eze,
    role: "Product Developer",
    dates: "May – Aug 2025",
    description:
      "Launched a job-tracking web app that reached ~100 users in its first 4 months. Redesigned onboarding to cut time-to-first-tracked-application 42% and lift account creation from 17% to 54%.",
  },
];

export const campusInvolvement: Role[] = [
  {
    org: "Tech@NYU",
    logo: logos.techAtNyu,
    role: "Startup Week Lead, prev. Product Manager",
    dates: "Jan 2026 – Present",
    description:
      "Started as a Product Manager, then led NYU Startup Week. Saw a gap beyond campus, which led to launching NY Startup Week, targeting the whole NYC and East Coast startup ecosystem.",
  },
  {
    org: "NYU Product Management Club",
    logo: logos.nyuPmc,
    role: "Director of Outreach, prev. Director of Mentorship",
    dates: "Dec 2025 – Present",
    description:
      "Secured 35+ speakers for weekly panels, growing attendance 103% across 14 events and club membership 32%. Before that, built the mentorship program from scratch, pairing 18 PM mentors with mentees.",
  },
];

// Projects show with a screenshot of the site (`shot`, in /public/shots, 1276px
// wide; replace it when the project changes). `role` and `year` are optional.
// Each description is a list of paragraphs.
export type Project = {
  title: string;
  shot: string;
  description: string[];
  href: string;
  kind: string;
  role?: string;
  year?: string;
};

export const projects: Project[] = [
  {
    title: "Be1Space",
    shot: "/shots/be1space.jpg",
    description: [
      "Find your perfect space. A study space finder for students that surfaces cafes, libraries, coworking spots, and lounges near NYU.",
      "Filter by WiFi, quiet, price, NYU discounts, and whether laptops are OK.",
    ],
    href: "https://be1space.vercel.app/",
    kind: "Web app",
    role: "Product Manager",
    year: "2026",
  },
  {
    title: "LedgerLine",
    shot: "/shots/ledgerline.jpg",
    description: [
      "Company spend by team, by person, by subscription. Tracks spend per employee and flags departed employees who are still being billed, with what each one costs every month and the total wasted so far.",
      "A review queue handles unassigned charges on shared cards, with a best guess at who owns each one.",
    ],
    href: "https://ledgerline-spend.vercel.app/",
    kind: "Web app",
  },
];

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

// The Connect buttons (Email first) and the About links. Icons available: x, github,
// linkedin, medium, substack, resume, email (see components/SocialIcon.tsx).
// Email links open in place; everything else opens in a new tab.
export const contact: {
  heading: string;
  body: string;
  links: { label: string; href: string; icon: SocialIconName }[];
} = {
  heading: "Let's build it together!",
  body: "Feel free to reach out by email or LinkedIn, or grab my resume.",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/robertethanlu/", icon: "linkedin" },
    { label: "GitHub", href: "https://github.com/ethanlu11", icon: "github" },
    { label: "Resume", href: "/resume.pdf", icon: "resume" },
    { label: "Email", href: "mailto:ethan.lu@nyu.edu", icon: "email" },
  ],
};
