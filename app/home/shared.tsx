import Link from "next/link";
import { ModeSwitch } from "./ModeSwitch";
import { externalLinkAttributes as external } from "../utils/link";
import { getProjectsByTag } from "../data/projects";
import { SITE_URL, archive, person, profile, profileLinks, tools, type LinkItem } from "./content";
import s from "./Home.module.css";

export const isExternal = (href: string) => /^https?:/.test(href) || href.endsWith(".pdf");

export const A: React.FC<LinkItem & { className?: string }> = ({ label, href, className }) =>
  isExternal(href) ? (
    <a href={href} className={className} {...external}>
      {label}
      <span aria-hidden> ↗</span>
    </a>
  ) : (
    <Link href={href} className={className}>
      {label}
      <span aria-hidden> →</span>
    </Link>
  );

/** "TBD…" strings are visible gaps in the wireframe. */
export const T: React.FC<{ children: string }> = ({ children }) =>
  children.startsWith("TBD") ? <span className={s.Todo}>{children}</span> : <>{children}</>;

export const Placeholder: React.FC<{ label: string; ratio?: string; className?: string }> = ({
  label,
  ratio = "16 / 10",
  className,
}) => (
  <div
    className={s.Placeholder + (className ? " " + className : "")}
    style={{ aspectRatio: ratio }}
    role="img"
    aria-label={label}
  >
    <span>{label}</span>
  </div>
);

export const OneLiner: React.FC = () => (
  <>
    {person.oneLiner[0]}
    <em>{person.oneLiner[1]}</em>
    {person.oneLiner[2]}
  </>
);

export const JsonLd: React.FC = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: person.name,
        jobTitle: person.title,
        worksFor: { "@type": "Organization", name: person.org },
        url: SITE_URL,
        email: `mailto:${person.email}`,
        sameAs: profileLinks.filter((l) => /^https?:/.test(l.href)).map((l) => l.href),
        knowsAbout: ["Design engineering", "UX engineering", ...profile[0].items, ...profile[1].items],
      }),
    }}
  />
);

export const concepts = [
  {
    id: "1",
    name: "Index",
    pov: "A structured document. Who I am, then the work by employer, like a well-set resume.",
  },
  {
    id: "2",
    name: "Showcase",
    pov: "The work is the hero. Big app screenshots first, ordered by impact; words come after.",
  },
  {
    id: "3",
    name: "Readout",
    pov: "Engineer's spec sheet. Proof numbers and every project on one dense, scannable screen.",
  },
  {
    id: "4",
    name: "Capabilities",
    pov: "Lead with how I work, then group the work by what it proves I can do.",
  },
  {
    id: "5",
    name: "Merge",
    pov: "Index content in the Capabilities layout. Edge to edge; screenshots for case studies, icons for links.",
  },
  {
    id: "a",
    name: "Grid A",
    pov: "Three even columns. Full-width employer headers stick as you scroll; screenshot across two cells, text in the third.",
  },
  {
    id: "b",
    name: "Grid B",
    pov: "A label column on the left holds section names and project text, which stick beside their screenshots.",
  },
  {
    id: "c1",
    name: "Grid C · Index rail",
    pov: "Narrow left rail as in-page navigation: every section listed, the current one highlighted as you scroll.",
  },
  {
    id: "c2",
    name: "Grid C · Pinned labels",
    pov: "Each section's label sits in the rail and pins while you're in that section, then hands off to the next.",
  },
  {
    id: "c3",
    name: "Grid C · Vertical rail",
    pov: "Section names run vertically down the rail with a scroll-progress line, like a book's spine.",
  },
] as const;

export const conceptHref = (id: string) => (id === "1" ? "/" : `/concept/${id}`);

/** Wireframe-only bar for flipping between concepts; not part of any design. */
export const ConceptBar: React.FC<{ current: string }> = ({ current }) => {
  const concept = concepts.find((c) => c.id === current)!;
  return (
    <div className={s.ConceptBar}>
      <div className={s.Container}>
        <div className={s.ConceptBarInner}>
          <span className={s.ConceptLabel}>Concept</span>
          <nav aria-label="Concepts" className={s.ConceptTabs}>
            {concepts.map((c) => (
              <Link
                key={c.id}
                href={conceptHref(c.id)}
                aria-current={c.id === current ? "page" : undefined}
              >
                {c.id}
                <span className={s.ConceptName}> {c.name}</span>
              </Link>
            ))}
          </nav>
          <p className={s.ConceptPov}>
            <strong>{concept.name}.</strong> {concept.pov}
          </p>
        </div>
      </div>
    </div>
  );
};

export const SiteHeader: React.FC<{ nav?: { label: string; href: string }[] }> = ({ nav = [] }) => (
  <header className={s.Header}>
    <div className={s.Container}>
      <div className={s.HeaderBar}>
        <Link href="/" className={s.HeaderName}>
          {person.name}
        </Link>
        {nav.length > 0 && (
          <nav className={s.Nav} aria-label="Sections">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
        )}
        <ModeSwitch />
      </div>
    </div>
  </header>
);

export const SiteFooter: React.FC = () => (
  <footer className={s.Footer}>
    <div className={s.Container}>
      <div className={s.FooterBar}>
        <a href={`mailto:${person.email}`}>{person.email}</a>
        <span className={s.Meta}>{person.location}</span>
        <span className={s.Meta}>
          v6 wireframe · <Link href="/v5">see v5</Link>
        </span>
      </div>
    </div>
  </footer>
);

export const ToolRows: React.FC<{ className?: string }> = ({ className }) => (
  <ul className={s.Rows + (className ? " " + className : "")}>
    {tools.map((t) => (
      <li key={t.name}>
        <a href={t.href} className={s.Row} {...external}>
          <span className={s.RowName}>
            <strong>{t.name}</strong>
            <span>{t.summary}</span>
          </span>
          <span className={s.Meta}>{t.platform}</span>
          <span className={s.RowStat}>{t.stat}</span>
          <span aria-hidden className={s.RowArrow}>
            ↗
          </span>
        </a>
      </li>
    ))}
  </ul>
);

/** Small, quiet entry point to older work, grouped by period of life. */
export const Archive: React.FC = () => (
  <details className={s.Archive}>
    <summary className={s.Button}>
      <span id="archive">Archive</span>
      <span className={s.Meta}>Earlier work, 2009 to 2017</span>
    </summary>
    {archive.map((period) => (
      <div key={period.tag} className={s.Grid + " " + s.Period}>
        <div className={s.SectionHead}>
          <p className={s.Meta}>{period.years}</p>
          <h3 className={s.GroupTitle}>{period.title}</h3>
          <p className={s.SectionNote}>{period.summary}</p>
        </div>
        <ul className={s.SectionBody + " " + s.Rows}>
          {getProjectsByTag(period.tag).map((p) => (
            <li key={p.slug}>
              <Link href={p.href} className={s.Row}>
                <span className={s.RowName}>
                  <strong>{p.title}</strong>
                </span>
                <span className={s.Meta}>{p.date.slice(0, 4)}</span>
                <span aria-hidden className={s.RowArrow}>
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </details>
);
