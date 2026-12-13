import Link from "next/link";
import {
  capabilities,
  experience,
  findProject,
  person,
  principles,
  profileLinks,
  toolsSummary,
  visual,
} from "./content";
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
import h from "./Home.module.css";
import s from "./Concept4.module.css";

/** Concept 4, Capabilities: how I work first, then the work grouped by what it proves. */
export const Concept4: React.FC = () => (
  <div className={h.Root}>
    <JsonLd />
    <ConceptBar current="4" />
    <SiteHeader
      nav={[
        ...capabilities.map((c, i) => ({ label: c.name, href: `#cap-${i}` })),
        { label: "Tools", href: "#tools" },
      ]}
    />

    <main>
      <section className={s.Hero} aria-labelledby="statement">
        <div className={h.Container}>
          <p className={h.Meta}>
            {person.name} · {person.title} at {person.org}
          </p>
          <h1 id="statement" className={s.Statement}>
            <OneLiner />
          </h1>
          <ul className={h.Buttons}>
            {profileLinks.map((l) => (
              <li key={l.label}>
                <A {...l} className={h.Button} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.Principles} aria-label="How I work">
        <div className={h.Container}>
          <ol className={s.PrincipleList}>
            {principles.map((p, i) => (
              <li key={p.name}>
                <span className={h.Meta}>{String(i + 1).padStart(2, "0")}</span>
                <h2 className={s.PrincipleName}>{p.name}</h2>
                <p>{p.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {capabilities.map((c, i) => (
        <section key={c.name} className={s.Capability} aria-labelledby={`cap-${i}`}>
          <div className={h.Container}>
            <div className={s.CapGrid}>
              <div className={s.CapHead}>
                <p className={h.Meta}>Capability {String(i + 1).padStart(2, "0")}</p>
                <h2 id={`cap-${i}`} className={s.CapName}>
                  {c.name}
                </h2>
                <p className={s.CapSummary}>{c.summary}</p>
              </div>
              <div className={s.CapProjects}>
                {c.projects.map(findProject).map((p) => (
                  <article key={p.name} className={s.Project}>
                    <Placeholder label={p.image} />
                    <div className={s.ProjectText}>
                      <p className={h.Meta}>
                        {p.org.replace("Pacific Northwest National Laboratory", "PNNL")} · {p.eyebrow}
                      </p>
                      <h3 className={s.ProjectName}>{p.name}</h3>
                      <p>{p.summary}</p>
                      <ul className={h.Specs}>
                        {[p.stat, ...p.specs].filter(Boolean).map((spec) => (
                          <li key={spec}>
                            <T>{spec!}</T>
                          </li>
                        ))}
                      </ul>
                      <ul className={h.Links}>
                        {p.links.map((l) => (
                          <li key={l.label}>
                            <A {...l} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className={s.Capability} aria-labelledby="tools">
        <div className={h.Container}>
          <div className={s.CapGrid}>
            <div className={s.CapHead}>
              <p className={h.Meta}>Capability {String(capabilities.length + 1).padStart(2, "0")}</p>
              <h2 id="tools" className={s.CapName}>
                Tools for designers & developers
              </h2>
              <p className={s.CapSummary}>{toolsSummary}.</p>
            </div>
            <ToolRows className={s.CapProjects} />
          </div>
        </div>
      </section>

      <section className={s.Capability} aria-labelledby="experience">
        <div className={h.Container}>
          <div className={s.CapGrid}>
            <div className={s.CapHead}>
              <h2 id="experience" className={s.CapName}>
                Experience
              </h2>
            </div>
            <ol className={s.CapProjects + " " + s.Timeline}>
              {experience.map((e) => (
                <li key={e.org}>
                  <span className={h.Meta}>{e.years}</span>
                  <strong>{e.org}</strong>
                  <span>{e.role}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={s.Capability} aria-label="Visual work & archive">
        <div className={h.Container}>
          <ul className={s.Visual}>
            {visual.map((v) => (
              <li key={v.name}>
                <Link href={v.href}>
                  <Placeholder label={v.name} ratio="1 / 1" />
                  <span className={h.Caption}>{v.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className={s.ArchiveWrap}>
            <Archive />
          </div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
);
