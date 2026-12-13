import Link from "next/link";
import { Logo } from "../views/Logo";
import { person, profile, profileLinks, toolsSummary, visual, work } from "./content";
import {
  A,
  Archive,
  ConceptBar,
  JsonLd,
  OneLiner,
  Placeholder,
  SiteFooter,
  SiteHeader,
  T,
  ToolRows,
} from "./shared";
import s from "./Home.module.css";

const SectionHead: React.FC<{ id: string; label: string; title: string }> = ({ id, label, title }) => (
  <div className={s.SectionHead}>
    <p className={s.Meta}>{label}</p>
    <h2 id={id} className={s.SectionTitle}>
      {title}
    </h2>
  </div>
);

/** Concept 1, Index: a structured document, work grouped by employer. */
export const Concept1: React.FC = () => (
  <div className={s.Root}>
    <JsonLd />
    <ConceptBar current="1" />
    <SiteHeader
      nav={[
        { label: "Work", href: "#work" },
        { label: "Tools", href: "#tools" },
        { label: "Visual", href: "#visual" },
        { label: "Archive", href: "#archive" },
      ]}
    />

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
            <OneLiner />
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
                          {[p.stat, ...p.specs].filter(Boolean).map((spec) => (
                            <li key={spec}>
                              <T>{spec!}</T>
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
            <ToolRows className={s.SectionBody} />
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

      <section className={s.Section} aria-label="Archive">
        <div className={s.Container}>
          <Archive />
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
);
