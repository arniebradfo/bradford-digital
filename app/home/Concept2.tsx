import Link from "next/link";
import { findProject, person, profile, profileLinks, tools, visual } from "./content";
import { A, Archive, ConceptBar, JsonLd, OneLiner, Placeholder, SiteFooter, SiteHeader, T } from "./shared";
import { externalLinkAttributes as external } from "../utils/link";
import h from "./Home.module.css";
import s from "./Concept2.module.css";

/** Ordered by impact, not employer: the strongest proof comes first. */
const showcase = [
  "Replica",
  "RedEye",
  "CoreAI Design System",
  "Hydropower eLibrary",
  "Blueprint Styler & Figma library",
  "IrrigationViz",
  "Mobius",
].map(findProject);

const pad = (n: number) => String(n).padStart(2, "0");

/** Concept 2, Showcase: big app screenshots first, words after. */
export const Concept2: React.FC = () => (
  <div className={h.Root}>
    <JsonLd />
    <ConceptBar current="2" />
    <SiteHeader />

    <main>
      <section className={s.Intro} aria-labelledby="name">
        <div className={h.Container}>
          <div className={s.IntroGrid}>
            <h1 id="name" className={s.IntroName}>
              {person.name}
              <span className={s.IntroRole}>
                {person.title} at {person.org}
              </span>
            </h1>
            <p className={s.IntroLine}>
              <OneLiner />
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Selected work">
        {showcase.map((p, i) => (
          <article key={p.name} className={s.Slab}>
            <div className={h.Container}>
              <Placeholder label={p.image} ratio="2 / 1" className={s.SlabImage} />
              <div className={s.SlabSpec}>
                <div>
                  <p className={h.Meta}>
                    {pad(i + 1)} / {pad(showcase.length)} · {p.org}
                  </p>
                  <h2 className={s.SlabTitle}>{p.name}</h2>
                </div>
                <p className={s.SlabSummary}>{p.summary}</p>
                <div>
                  <ul className={h.Specs}>
                    {[p.stat, p.eyebrow, ...p.specs].filter(Boolean).map((spec) => (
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
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className={s.Band} aria-label="Tools & plugins">
        <div className={h.Container}>
          <p className={h.Meta}>Tools & plugins</p>
          <ul className={s.ToolStrip}>
            {tools.map((t) => (
              <li key={t.name}>
                <a href={t.href} {...external}>
                  <span className={s.ToolStat}>{t.stat}</span>
                  <span className={s.ToolName}>{t.name}</span>
                  <span className={h.Meta}>{t.platform}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.Band} aria-labelledby="about">
        <div className={h.Container}>
          <div className={s.About}>
            <div>
              <p className={h.Meta} id="about">
                About
              </p>
              <p className={s.Statement}>{person.statement}</p>
              <ul className={h.Buttons}>
                {profileLinks.map((l) => (
                  <li key={l.label}>
                    <A {...l} className={h.Button} />
                  </li>
                ))}
              </ul>
            </div>
            <dl className={s.Profile}>
              {profile.map((g) => (
                <div key={g.label}>
                  <dt className={h.Meta}>{g.label}</dt>
                  <dd>{g.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className={s.Band} aria-label="Visual work">
        <div className={h.Container}>
          <p className={h.Meta}>Photography & illustration</p>
        </div>
        <ul className={s.Film}>
          {visual.map((v) => (
            <li key={v.name}>
              <Link href={v.href}>
                <Placeholder label={v.name} ratio="3 / 4" />
                <span className={h.Caption}>{v.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.Band} aria-label="Archive">
        <div className={h.Container}>
          <Archive />
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
);
