import {
  about,
  campusInvolvement,
  contact,
  currently,
  experience,
  mountain,
  night,
  portrait,
  ringItems,
  site,
  type Role,
} from "@/content";
import Image from "next/image";
import ExternalLink, { Arrow } from "@/components/ExternalLink";
import OrgLogo from "@/components/OrgLogo";
import SocialIcon from "@/components/SocialIcon";
import SiteNav from "@/components/SiteNav";
import ProjectCylinder from "@/components/ProjectCylinder";
import Scene from "@/components/Scene";
import ShowMore from "@/components/ShowMore";
import Tabs from "@/components/Tabs";
import ThemeToggle from "@/components/ThemeToggle";

function Section({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-label`} className="sec shell">
      <div className="sec-head">
        <h2 id={`${id}-label`} className="t-section">
          {label}
        </h2>
      </div>
      {children}
    </section>
  );
}

// Dates, then the logo, then the org over the role, with a short description below.
// On phones the date sits above the org. A ", prev. X" role adds a quieter
// "Prev. X" line for the earlier role. Only the first three roles show at first;
// "Show more" reveals the rest.
function RoleList({ roles }: { roles: Role[] }) {
  return (
    <ol>
      <ShowMore initial={3}>
        {roles.map((r) => {
          const [role, prev] = r.role.split(", prev. ");
          return (
            <li
              key={`${r.org}-${r.role}`}
              className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-4 gap-y-1 border-b border-line py-5 min-[701px]:grid-cols-[150px_44px_minmax(0,1fr)] min-[701px]:gap-x-5"
            >
              <p className="col-start-2 row-start-1 text-sm text-muted min-[701px]:col-start-1 min-[701px]:pt-0.5">{r.dates}</p>
              <div className="col-start-1 row-span-2 row-start-1 min-[701px]:col-start-2 min-[701px]:row-span-1">
                <OrgLogo logo={r.logo} size={44} />
              </div>
              <div className="col-start-2 row-start-2 min-w-0 min-[701px]:col-start-3 min-[701px]:row-start-1">
                <h3 className="text-[18px] leading-tight font-bold">{r.org}</h3>
                <p className="mt-1 text-[15px] font-medium">{role}</p>
                {prev && <p className="text-sm text-muted">Prev. {prev}</p>}
                <p className="mt-2 max-w-[72ch] text-base leading-relaxed text-muted">{r.description}</p>
              </div>
            </li>
          );
        })}
      </ShowMore>
    </ol>
  );
}

// An icon link from contact.links, icon only unless showLabel. Email opens in
// place; the rest open in a new tab.
function IconLink({
  link,
  size,
  showLabel = false,
  labelClassName = "font-medium",
}: {
  link: (typeof contact.links)[number];
  size?: number;
  showLabel?: boolean;
  labelClassName?: string;
}) {
  const props = {
    href: link.href,
    title: link.label,
    className: "-m-2 flex items-center gap-2.5 rounded-md p-2 text-fg transition-colors hover:text-accent",
  };
  const body = (
    <>
      <SocialIcon name={link.icon} size={size} />
      <span className={showLabel ? labelClassName : "sr-only"}>{link.label}</span>
    </>
  );
  return link.href.startsWith("mailto:") ? <a {...props}>{body}</a> : <ExternalLink {...props}>{body}</ExternalLink>;
}

// A glossy button (see .gloss in globals.css): dark green for the main action, navy
// or pale gray otherwise. Email and on-page links open in place; the rest in a
// new tab.
function PhotoButton({ href, filled, children }: { href: string; filled?: boolean; children: React.ReactNode }) {
  const className = `gloss ${filled ? "gloss-accent" : "gloss-neutral"}`;
  return href.startsWith("mailto:") || href.startsWith("#") ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <ExternalLink href={href} className={className}>
      {children}
    </ExternalLink>
  );
}

function ArrowDown() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12l7 7 7-7" />
    </svg>
  );
}

// Every section, in page order: feeds the top nav.
const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "currently", label: "Currently" },
  { id: "contact", label: "Connect" },
];

// The About sign-off lists profiles as icons, then the email address, then the resume.
const findMe = contact.links.filter((l) => l.icon !== "resume" && l.icon !== "email");
const email = contact.links.find((l) => l.icon === "email");
const resume = contact.links.find((l) => l.icon === "resume");
const resumeHref = resume?.href ?? "/resume.pdf";
// The Connect buttons, Email first.
const connectLinks = [...contact.links].sort((a, b) => Number(b.icon === "email") - Number(a.icon === "email"));

export default function Home() {
  return (
    <>
      <Scene />
      <SiteNav sections={sections} resume={resumeHref} name={site.name} />

      <main id="top">
        {/* The mountain itself is the fixed scene behind the page (components/Scene.tsx). */}
        <div id="hero" className="hero">
          <div className="hero-overlay" aria-hidden="true" />
          <h1 className="hero-name t-name">
            <span className="block">Ethan</span> <span className="block">Lu</span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-line">{mountain.line}</p>
            <div className="photo-btns">
              <PhotoButton href="#projects" filled>
                <ArrowDown />
                See projects
              </PhotoButton>
              <PhotoButton href={resumeHref}>
                <SocialIcon name="resume" size={16} />
                Resume
              </PhotoButton>
            </div>
          </div>
        </div>

        <Section id="about" label="About">
          <div className="grid gap-14 min-[1001px]:grid-cols-[minmax(0,1fr)_300px]">
            <div className="space-y-6">
              {about.map((p, i) => (
                <p key={p.slice(0, 24)} className={i === 0 ? "text-[23px] leading-[1.45]" : "text-muted"}>
                  {p}
                </p>
              ))}
              {/* Places to find me: profile icons, then the email address spelled out. */}
              <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <span>Find me on</span>
                {findMe.map((l) => (
                  <IconLink key={l.href} link={l} size={22} />
                ))}
                {email && (
                  <span>
                    or email{" "}
                    <a
                      href={email.href}
                      className="underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {email.href.replace("mailto:", "")}
                    </a>
                  </span>
                )}
              </p>
              {resume && (
                <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span>Feel free to take a look at my</span>
                  <IconLink link={resume} size={22} showLabel />
                </p>
              )}
            </div>
            <div className="relative aspect-[4/5] w-full max-w-[300px] self-start overflow-hidden rounded-[20px]">
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                sizes="300px"
                className="object-cover"
                style={{ objectPosition: portrait.position }}
              />
            </div>
          </div>
        </Section>

        <Section id="projects" label="Projects">
          <ProjectCylinder items={ringItems} />
        </Section>

        <Section id="experience" label="Experience">
          <Tabs
            tabs={[
              { label: "Professional", content: <RoleList roles={experience} /> },
              { label: "Campus involvement", content: <RoleList roles={campusInvolvement} /> },
            ]}
          />
        </Section>

        <Section id="currently" label="Currently">
          <ul className="grid gap-8 min-[801px]:grid-cols-2">
            {currently.map((item) => (
              <li key={item.org}>
                <ExternalLink
                  href={item.links[0].href}
                  aria-label={`${item.org}: ${item.links[0].label} (opens in a new tab)`}
                  className="cover-pop aspect-video"
                  style={{ background: item.cover.bg }}
                >
                  <Image
                    src={item.cover.src}
                    alt={item.org === "NY Startup Week" ? "New York Startup Week website" : `${item.org} logo`}
                    fill
                    sizes="(min-width: 801px) 520px, 92vw"
                    className="cover-pop-art object-cover"
                  />
                </ExternalLink>
                <h3 className="t-company mt-5">{item.org}</h3>
                <p className="mt-1 text-base font-medium">{item.role}</p>
                <p className="mt-2 text-muted">{item.description}</p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {item.links.map((l) => (
                    <li key={l.href}>
                      <ExternalLink
                        href={l.href}
                        aria-label={`${item.org}: ${l.label} (opens in a new tab)`}
                        className="inline-flex items-center gap-1 text-base font-medium text-accent hover:underline hover:underline-offset-4"
                      >
                        {l.label}
                        <Arrow />
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>

        {/* The summit at night: the same mountain under the stars, closing the climb. */}
        <section id="contact" aria-labelledby="contact-label" className="night">
          <Image src={night.src} alt="" fill quality={80} sizes="100vw" className="night-photo" />
          <div className="night-overlay" aria-hidden="true" />
          <div className="shell">
            <h2 id="contact-label" className="t-connect max-w-[9ch]">
              {contact.heading}
            </h2>
            <p className="mt-5 max-w-[34ch] text-[19px] font-medium">{contact.body}</p>
          </div>
          <div className="shell photo-btns">
            {connectLinks.map((l) => (
              <PhotoButton key={l.href} href={l.href} filled={l.icon === "email"}>
                <SocialIcon name={l.icon} size={16} />
                {l.label}
              </PhotoButton>
            ))}
          </div>
        </section>
      </main>

      <footer className="foot shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-base">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ThemeToggle />
      </footer>
    </>
  );
}
