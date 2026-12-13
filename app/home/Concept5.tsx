import Image from "next/image";
import Link from "next/link";
import { Logo } from "../views/Logo";
import { person, profileLinks, skills, visual } from "./content";
import { ledger, type Feature, type IconLink } from "./ledger";
import { A, Archive, ConceptBar, JsonLd, OneLiner, Placeholder, SiteFooter, SiteHeader, T, isExternal } from "./shared";
import { externalLinkAttributes as external } from "../utils/link";
import h from "./Home.module.css";
import s from "./Concept5.module.css";

const FeatureBlock: React.FC<{ f: Feature }> = ({ f }) => (
  <article className={s.Feature}>
    <div className={s.Shot}>
      {f.img ? (
        <Image src={f.img} alt={f.image} sizes="(min-width: 960px) 75vw, 100vw" placeholder="blur" />
      ) : (
        <Placeholder label={`Screenshot needed: ${f.image}`} ratio="16 / 9" />
      )}
    </div>
    <div className={s.FeatureText}>
      <div>
        <p className={h.Meta}>{f.eyebrow}</p>
        <h3 className={s.FeatureName}>{f.name}</h3>
      </div>
      <p className={s.FeatureSummary}>{f.summary}</p>
      <div>
        <ul className={h.Specs}>
          {[f.stat, ...f.specs].filter(Boolean).map((spec) => (
            <li key={spec}>
              <T>{spec!}</T>
            </li>
          ))}
        </ul>
        <ul className={h.Links}>
          {f.links.map((l) => (
            <li key={l.label}>
              <A {...l} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  </article>
);

const IconTile: React.FC<{ l: IconLink }> = ({ l }) => {
  const inner = (
    <>
      <span className={s.Icon + (l.cover ? " " + s.IconCover : "")}>
        {l.icon ? (
          <Image src={l.icon} alt="" sizes="96px" />
        ) : (
          <span className={s.IconEmpty} title="Icon needed">
            {l.name[0]}
          </span>
        )}
      </span>
      <span className={s.TileText}>
        <span className={h.Meta}>{l.label}</span>
        <strong>{l.name}</strong>
        <span className={s.TileSummary}>{l.summary}</span>
        {l.stat && <span className={s.TileStat}>{l.stat}</span>}
      </span>
    </>
  );
  return isExternal(l.href) ? (
    <a href={l.href} className={s.Tile} {...external}>
      {inner}
    </a>
  ) : (
    <Link href={l.href} className={s.Tile}>
      {inner}
    </Link>
  );
};

/** Concept 5, Merge: Index content in the Capabilities layout, edge to edge, two tiers of work. */
export const Concept5: React.FC = () => (
  <div className={h.Root + " " + s.Bleed}>
    <JsonLd />
    <ConceptBar current="5" />
    <SiteHeader nav={ledger.map((g) => ({ label: g.org.replace("Pacific Northwest National Laboratory", "PNNL"), href: `#${g.id}` }))} />

    <main>
      {/* Hero: the logo animation goes here */}
      <section className={s.Hero} aria-labelledby="name">
        <div className={h.Container}>
          <Logo className={h.Logo} width={40} height={48} style={{ height: "auto" }} />
          <h1 id="name" className={s.Name}>
            <span>{person.name}</span>
            <span className={s.Headline}>{person.headline}</span>
          </h1>
          <div className={s.HeroFoot}>
            <p className={s.OneLiner}>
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
        </div>
      </section>

      <section className={s.Skills} aria-label="Skills">
        <div className={h.Container}>
          <dl className={s.SkillList}>
            {skills.map((g) => (
              <div key={g.label}>
                <dt className={h.Meta}>{g.label}</dt>
                {g.items.map((i) => (
                  <dd key={i}>{i}</dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </section>

      {ledger.map((g) => (
        <section key={g.id} className={s.Group} aria-labelledby={g.id}>
          <div className={h.Container}>
            <div className={s.GroupGrid}>
              <div className={s.GroupHead}>
                <p className={h.Meta}>{g.years}</p>
                <h2 id={g.id} className={s.Org}>
                  {g.org}
                </h2>
                <p className={s.Role}>{g.role}</p>
                <p className={s.GroupSummary}>{g.summary}</p>
              </div>
              <div className={s.GroupBody}>
                {g.features.map((f) => (
                  <FeatureBlock key={f.name} f={f} />
                ))}
                {g.links.length > 0 && (
                  <ul className={s.Tiles}>
                    {g.links.map((l) => (
                      <li key={l.name}>
                        <IconTile l={l} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className={s.Group} aria-labelledby="visual">
        <div className={h.Container}>
          <div className={s.GroupGrid}>
            <div className={s.GroupHead}>
              <h2 id="visual" className={s.Org}>
                Photography & illustration
              </h2>
            </div>
            <ul className={s.GroupBody + " " + s.Visual}>
              {visual.map((v) => (
                <li key={v.name}>
                  <Link href={v.href}>
                    <Placeholder label={v.name} ratio="4 / 5" />
                    <span className={h.Caption}>{v.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={s.Group} aria-label="Archive">
        <div className={h.Container}>
          <Archive />
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
);
