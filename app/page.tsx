import {
  about,
  campusInvolvement,
  contact,
  currently,
  experience,
  mountain,
  portraits,
  projects,
  site,
  type Role,
} from "@/content";
import Image from "next/image";
import ExternalLink, { Arrow } from "@/components/ExternalLink";
import OrgLogo from "@/components/OrgLogo";
import SocialIcon from "@/components/SocialIcon";
import SiteNav from "@/components/SiteNav";
import ShowMore from "@/components/ShowMore";
import Tabs from "@/components/Tabs";
import ThemeToggle from "@/components/ThemeToggle";

// Scrolling down climbs the Matterhorn's Hörnli ridge: each section names a stop
// on the route and its altitude, ending at the summit in Connect.
const altitude = {
  about: "Zermatt, 1,620 m",
  projects: "Schwarzsee, 2,583 m",
  experience: "Hörnli Hut, 3,260 m",
  currently: "Solvay Hut, 4,003 m",
  contact: "Summit, 4,478 m",
};

function Section({
  id,
  label,
  children,
}: {
  id: keyof typeof altitude;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-label`}
      className="grid scroll-mt-16 gap-x-10 gap-y-8 border-t border-line px-[4%] py-[84px] min-[801px]:grid-cols-[270px_minmax(0,1fr)]"
    >
      <div>
        <h2 id={`${id}-label`} className="t-section">
          {label}
        </h2>
        <p className="mt-1 text-base font-semibold text-accent">{altitude[id]}</p>
      </div>
      <div className="min-w-0">{children}</div>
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
              className="grid grid-cols-[56px_minmax(0,1fr)] gap-x-5 gap-y-1 border-b border-line py-7 min-[701px]:grid-cols-[170px_56px_minmax(0,1fr)] min-[701px]:gap-x-6"
            >
              <p className="col-start-2 row-start-1 text-base text-muted min-[701px]:col-start-1">{r.dates}</p>
              <div className="col-start-1 row-span-2 row-start-1 min-[701px]:col-start-2 min-[701px]:row-span-1">
                <OrgLogo logo={r.logo} size={56} />
              </div>
              <div className="col-start-2 row-start-2 min-w-0 min-[701px]:col-start-3 min-[701px]:row-start-1">
                <h3 className="t-company">{r.org}</h3>
                <p className="mt-1 text-base font-medium">{role}</p>
                {prev && <p className="text-base text-muted">Prev. {prev}</p>}
                <p className="mt-3 max-w-[70ch] text-muted">{r.description}</p>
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

// A white button over the photos. Email and on-page links open in place; the rest in a new tab.
function PhotoButton({ href, filled, children }: { href: string; filled?: boolean; children: React.ReactNode }) {
  const className = `photo-btn ${filled ? "photo-btn-fill" : ""}`;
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
      <SiteNav sections={sections} resume={resumeHref} name={site.name} />

      <main id="top">
        <div id="hero" className="hero">
          <Image
            src={mountain.src}
            alt={mountain.alt}
            fill
            quality={90}
            sizes="100vw"
            preload
            className="hero-photo"
          />
          <div className="hero-overlay" aria-hidden="true" />
          <h1 className="hero-name t-name">
            <span className="block">Ethan</span> <span className="block">Lu</span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-line">{mountain.line}</p>
            <div className="photo-btns">
              <PhotoButton href="#projects" filled>
                See projects
              </PhotoButton>
              <PhotoButton href={resumeHref}>Resume</PhotoButton>
            </div>
          </div>
        </div>

        <Section id="about" label="About">
          <div className="grid gap-14 min-[1001px]:grid-cols-[minmax(0,1fr)_440px]">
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
            <div className="grid max-w-[440px] grid-cols-2 gap-3 self-start">
              {portraits.map((photo) => (
                <div key={photo.src} className="relative aspect-[4/5] overflow-hidden rounded">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1001px) 220px, 46vw"
                    className="object-cover"
                    style={{
                      objectPosition: photo.position,
                      transform: photo.zoom ? `scale(${photo.zoom})` : undefined,
                      transformOrigin: photo.position,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="projects" label="Projects">
          <ul className="grid gap-12 min-[801px]:grid-cols-2">
            {projects.map((p) => (
              <li key={p.href}>
                <ExternalLink
                  href={p.href}
                  aria-label={`${p.title} site`}
                  className="relative block aspect-[16/10] overflow-hidden rounded border border-line"
                >
                  <Image
                    src={p.shot}
                    alt={`Screenshot of ${p.title}`}
                    fill
                    sizes="(min-width: 801px) 44vw, 92vw"
                    className="object-cover object-top"
                  />
                </ExternalLink>
                <h3 className="t-project mt-6">{p.title}</h3>
                {(p.role || p.year) && (
                  <p className="mt-3 text-base font-medium">{[p.role, p.year].filter(Boolean).join(", ")}</p>
                )}
                <div className="mt-3 space-y-3 text-muted">
                  {p.description.map((d) => (
                    <p key={d.slice(0, 24)}>{d}</p>
                  ))}
                </div>
                <ExternalLink
                  href={p.href}
                  aria-label={`Visit the ${p.title} site`}
                  className="mt-4 inline-flex items-center gap-1 text-base font-medium text-accent hover:underline hover:underline-offset-4"
                >
                  Visit site
                  <Arrow />
                </ExternalLink>
              </li>
            ))}
          </ul>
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
          <ul className="grid gap-12 min-[801px]:grid-cols-2">
            {currently.map((item) => (
              <li key={item.org}>
                <ExternalLink
                  href={item.links[0].href}
                  aria-label={`${item.org} on ${item.links[0].label}`}
                  className="relative flex h-[270px] items-center justify-center overflow-hidden rounded"
                  style={{ background: item.cover.bg }}
                >
                  <Image
                    src={item.cover.src}
                    alt={item.cover.logo ? "" : `${item.org} logo`}
                    fill
                    sizes="(min-width: 801px) 44vw, 92vw"
                    className="object-cover"
                  />
                  {item.cover.logo && (
                    <Image
                      src={item.cover.logo}
                      alt={`${item.org} logo`}
                      width={480}
                      height={84}
                      className="relative w-1/2 object-contain"
                    />
                  )}
                </ExternalLink>
                <h3 className="t-company mt-5">{item.org}</h3>
                <p className="mt-1 text-base font-medium">{item.role}</p>
                <p className="mt-2 text-muted">{item.description}</p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {item.links.map((l) => (
                    <li key={l.href}>
                      <ExternalLink
                        href={l.href}
                        aria-label={`${item.org} on ${l.label} (opens in a new tab)`}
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

        {/* The same photo as the hero, cropped closer on the lit summit. */}
        <section id="contact" aria-labelledby="contact-label" className="connect scroll-mt-16">
          <Image src={mountain.src} alt="" fill quality={90} sizes="155vw" className="connect-photo" />
          <div className="connect-overlay" aria-hidden="true" />
          <div className="connect-body">
            <div className="connect-text">
              <p className="text-base font-semibold">{altitude.contact}</p>
              <h2 id="contact-label" className="t-connect mt-3 max-w-[9ch]">
                {contact.heading}
              </h2>
              <p className="mt-5 max-w-[34ch] text-[19px] font-medium">{contact.body}</p>
            </div>
            <div className="connect-btns photo-btns">
              {connectLinks.map((l) => (
                <PhotoButton key={l.href} href={l.href} filled={l.icon === "email"}>
                  {l.label}
                </PhotoButton>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line px-[4%] py-6 text-base text-muted">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ExternalLink href={mountain.credit.href} className="transition-colors hover:text-fg">
          {mountain.credit.label}
        </ExternalLink>
        <ThemeToggle />
      </footer>
    </>
  );
}
