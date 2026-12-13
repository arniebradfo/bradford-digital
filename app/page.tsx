import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "./views/Logo";
import { ModeSwitch } from "./home/ModeSwitch";
import { getProjectsByTag } from "./data/projects";
import { externalLinkAttributes as external } from "./utils/link";
import {
  SITE_URL,
  archive,
  person,
  profile,
  profileLinks,
  tools,
  toolsSummary,
  visual,
  work,
  type LinkItem,
} from "./home/content";
import s from "./home/Home.module.css";

export const metadata: Metadata = {
  title: `${person.name}, ${person.title}`,
  description: `${person.name} is a ${person.title} at ${person.org}. ${person.oneLiner.join("")}`,
};

const isExternal = (href: string) => /^https?:/.test(href) || href.endsWith(".pdf");

const A: React.FC<LinkItem & { className?: string }> = ({ label, href, className }) =>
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
const T: React.FC<{ children: string }> = ({ children }) =>
  children.startsWith("TBD") ? <span className={s.Todo}>{children}</span> : <>{children}</>;

const Placeholder: React.FC<{ label: string; ratio?: string }> = ({ label, ratio = "16 / 10" }) => (
  <div className={s.Placeholder} style={{ aspectRatio: ratio }} role="img" aria-label={label}>
    <span>{label}</span>
  </div>
);

const SectionHead: React.FC<{ id: string; label: string; title: string; note?: string }> = ({
  id,
  label,
  title,
  note,
}) => (
  <div className={s.SectionHead}>
    <p className={s.Meta}>{label}</p>
    <h2 id={id} className={s.SectionTitle}>
      {title}
    </h2>
    {note && <p className={s.SectionNote}>{note}</p>}
  </div>
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.title,
  worksFor: { "@type": "Organization", name: person.org },
  url: SITE_URL,
  email: `mailto:${person.email}`,
  sameAs: profileLinks.filter((l) => isExternal(l.href) && !l.href.endsWith(".pdf")).map((l) => l.href),
  knowsAbout: [
    "Design engineering",
    "UX engineering",
    ...profile[0].items,
    ...profile[1].items,
  ],
};

export default function Home() {
  return (
    <div className={s.Root}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className={s.Header}>
        <div className={s.Container}>
          <div className={s.HeaderBar}>
            <Link href="/" className={s.HeaderName}>
              {person.name}
            </Link>
            <nav className={s.Nav} aria-label="Sections">
              <a href="#work">Work</a>
              <a href="#tools">Tools</a>
              <a href="#visual">Visual</a>
              <a href="#archive">Archive</a>
            </nav>
            <ModeSwitch />
          </div>
        </div>
      </header>

      <main>
        {/* Hero: the logo animation goes here */}
        <section className={s.Hero} aria-labelledby="name">
          <div className={s.Container}>
            <Logo className={s.Logo} width={40} height={48} style={{ height: "auto" }} />
            <h1 id="name" className={s.HeroTitle}>
              <span>{person.name}</span>
              <span className={s.HeroRole}>
                {person.title} at {person.org}
              </span>
            </h1>
            <p className={s.OneLiner}>
              {person.oneLiner[0]}
              <em>{person.oneLiner[1]}</em>
              {person.oneLiner[2]}
            </p>
            <ul className={s.Buttons}>
              {profileLinks.map((l) => (
                <li key={l.label}>
                  <A {...l} className={s.Button} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.Section} aria-labelledby="about">
          <div className={s.Container}>
            <div className={s.Grid}>
              <SectionHead id="about" label="About" title="Design engineer for AI tools" />
              <div className={s.SectionBody}>
                <p className={s.Statement}>{person.statement}</p>
                <dl className={s.Profile}>
                  {profile.map((group) => (
                    <div key={group.label}>
                      <dt className={s.Meta}>{group.label}</dt>
                      {group.items.map((item) => (
                        <dd key={item}>{item}</dd>
                      ))}
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className={s.Section} aria-labelledby="work">
          <div className={s.Container}>
            <div className={s.Grid}>
              <SectionHead id="work" label="Selected work" title="Work by employer" />
            </div>
            {work.map((group) => (
              <div key={group.id} className={s.Group}>
                <div className={s.Grid}>
                  <div className={s.SectionHead}>
                    <p className={s.Meta}>{group.years}</p>
                    <h3 className={s.GroupTitle}>{group.org}</h3>
                  </div>
                  <div className={s.SectionBody}>
                    <p className={s.GroupSummary}>{group.summary}</p>
                    <div className={s.Projects}>
                      {group.projects.map((p) => (
                        <article key={p.name} className={s.Project}>
                          <Placeholder label={p.image} />
                          <p className={s.Meta}>{p.eyebrow}</p>
                          <h4 className={s.ProjectTitle}>{p.name}</h4>
                          <p>{p.summary}</p>
                          <ul className={s.Specs}>
                            {p.specs.map((spec) => (
                              <li key={spec}>
                                <T>{spec}</T>
                              </li>
                            ))}
                          </ul>
                          <ul className={s.Links}>
                            {p.links.map((l) => (
                              <li key={l.label}>
                                <A {...l} />
                              </li>
                            ))}
                          </ul>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={s.Section} aria-labelledby="tools">
          <div className={s.Container}>
            <div className={s.Grid}>
              <SectionHead id="tools" label="Tools & plugins" title={toolsSummary} />
              <ul className={s.SectionBody + " " + s.Rows}>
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
            </div>
          </div>
        </section>

        <section className={s.Section} aria-labelledby="visual">
          <div className={s.Container}>
            <div className={s.Grid}>
              <SectionHead id="visual" label="Visual work" title="Photography & illustration" />
              <ul className={s.SectionBody + " " + s.Visual}>
                {visual.map((v) => (
                  <li key={v.name}>
                    <Link href={v.href}>
                      <Placeholder label={v.name} ratio="4 / 5" />
                      <span className={s.Caption}>{v.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={s.Section} aria-labelledby="archive">
          <div className={s.Container}>
            <details className={s.Archive}>
              <summary className={s.Button}>
                <span id="archive">Archive</span>
                <span className={s.Meta}>Earlier work, 2009 to 2017</span>
              </summary>
              {archive.map((period) => {
                const projects = getProjectsByTag(period.tag);
                return (
                  <div key={period.tag} className={s.Grid + " " + s.Period}>
                    <div className={s.SectionHead}>
                      <p className={s.Meta}>{period.years}</p>
                      <h3 className={s.GroupTitle}>{period.title}</h3>
                      <p className={s.SectionNote}>{period.summary}</p>
                    </div>
                    <ul className={s.SectionBody + " " + s.Rows}>
                      {projects.map((p) => (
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
                );
              })}
            </details>
          </div>
        </section>
      </main>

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
    </div>
  );
}
