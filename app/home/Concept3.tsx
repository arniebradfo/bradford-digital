import Link from "next/link";
import { allProjects, experience, person, profile, profileLinks, proof, tools, visual } from "./content";
import { A, Archive, ConceptBar, JsonLd, OneLiner, SiteHeader, T } from "./shared";
import { externalLinkAttributes as external } from "../utils/link";
import h from "./Home.module.css";
import s from "./Concept3.module.css";

/** Concept 3, Readout: proof numbers and every project on one dense, scannable screen. */
export const Concept3: React.FC = () => (
  <div className={h.Root}>
    <JsonLd />
    <ConceptBar current="3" />
    <SiteHeader />

    <main className={h.Container}>
      {/* Identity + proof: the 1-second read */}
      <section className={s.Cells + " " + s.Top} aria-labelledby="name">
        <div className={s.Cell + " " + s.Identity}>
          <p className={h.Meta}>{person.location}</p>
          <h1 id="name" className={s.Name}>
            {person.name}
          </h1>
          <p className={s.Role}>
            {person.title} at {person.org}
          </p>
          <p className={s.Line}>
            <OneLiner />
          </p>
          <ul className={h.Buttons}>
            {profileLinks.map((l) => (
              <li key={l.label}>
                <A {...l} className={h.Button} />
              </li>
            ))}
          </ul>
        </div>
        {proof.map((p) => (
          <div key={p.label} className={s.Cell + " " + s.Proof}>
            <span className={s.ProofValue}>{p.value}</span>
            <span className={h.Meta}>{p.label}</span>
          </div>
        ))}
      </section>

      <section className={s.Cells + " " + s.Three} aria-label="Profile">
        {profile.slice(0, 3).map((g) => (
          <div key={g.label} className={s.Cell}>
            <p className={h.Meta}>{g.label}</p>
            <ul className={s.List}>
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className={s.Block} aria-labelledby="index">
        <div className={s.BlockHead}>
          <h2 id="index" className={h.Meta}>
            Work index
          </h2>
          <span className={h.Meta}>{allProjects.length} projects</span>
        </div>
        <table className={s.Table}>
          <thead>
            <tr>
              <th className={s.Num}>#</th>
              <th>Project</th>
              <th className={s.Wide}>Org</th>
              <th className={s.Wide}>Domain</th>
              <th>Proof</th>
              <th className={s.Wide}>Links</th>
            </tr>
          </thead>
          <tbody>
            {allProjects.map((p, i) => (
              <tr key={p.name}>
                <td className={s.Num}>{String(i + 1).padStart(2, "0")}</td>
                <td>
                  <strong>{p.name}</strong>
                  <span className={s.Summary}>{p.summary}</span>
                </td>
                <td className={s.Wide}>{p.org.replace("Pacific Northwest National Laboratory", "PNNL")}</td>
                <td className={s.Wide}>{p.eyebrow}</td>
                <td>
                  <T>{p.stat ?? p.specs[0]}</T>
                </td>
                <td className={s.Wide}>
                  <ul className={s.TableLinks}>
                    {p.links.map((l) => (
                      <li key={l.label}>
                        <A {...l} />
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className={s.Split}>
        <section className={s.Block} aria-labelledby="experience">
          <div className={s.BlockHead}>
            <h2 id="experience" className={h.Meta}>
              Experience
            </h2>
          </div>
          <ol className={s.Log}>
            {experience.map((e) => (
              <li key={e.org}>
                <span className={h.Meta}>{e.years}</span>
                <span>
                  <strong>{e.org}</strong>
                  <span className={s.Summary}>{e.role}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className={s.Block} aria-labelledby="tools">
          <div className={s.BlockHead}>
            <h2 id="tools" className={h.Meta}>
              Tools & plugins
            </h2>
          </div>
          <ol className={s.Log}>
            {tools.map((t) => (
              <li key={t.name}>
                <span className={h.Meta}>{t.platform}</span>
                <a href={t.href} {...external}>
                  <strong>{t.name}</strong>
                  <span className={s.Summary}>{t.stat}</span>
                </a>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className={s.Block} aria-labelledby="visual">
        <div className={s.BlockHead}>
          <h2 id="visual" className={h.Meta}>
            Visual work
          </h2>
        </div>
        <ul className={s.Inline}>
          {visual.map((v) => (
            <li key={v.name}>
              <Link href={v.href}>{v.name}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.Block} aria-label="Archive">
        <Archive />
      </section>

      <footer className={s.Block + " " + s.Foot}>
        <a href={`mailto:${person.email}`}>{person.email}</a>
        <span className={h.Meta}>
          v6 wireframe · <Link href="/v5">see v5</Link>
        </span>
      </footer>
    </main>
  </div>
);
