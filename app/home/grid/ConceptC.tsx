import { Logo } from "../../views/Logo";
import { ModeSwitch } from "../ModeSwitch";
import { person, skills } from "../content";
import { employers, plugins, sideProjects, type Feature, type IconLink } from "../ledger";
import { Archive, ConceptBar, JsonLd } from "../shared";
import { Cell, FeatureText, Hero, Label, Row, Shot, SkillBlock, Tile, groupMeta } from "./GridParts";
import { RailNav, type RailSection } from "./RailNav";
import h from "../Home.module.css";
import g from "./Grid.module.css";

type Rail = "index" | "labels" | "vertical";

const short = (org: string) =>
  org.replace("Pacific Northwest National Laboratory", "PNNL").replace("Autonomous Solutions", "ASI");

const groups = [
  ...employers.map((grp) => ({ ...grp, label: short(grp.org), meta: grp.years, fullMeta: groupMeta(grp) })),
  {
    id: "side",
    org: "Side projects",
    label: "Side projects",
    meta: "Personal",
    fullMeta: "Personal",
    features: sideProjects,
    links: [] as IconLink[],
  },
];

const sections: RailSection[] = [
  { id: "skills", label: "Skills" },
  { id: "plugins", label: "Plugins", meta: "65k+ users" },
  ...groups.map(({ id, label, meta }) => ({ id, label, meta })),
  { id: "archive", label: "Archive", meta: "2009 to 2017" },
];

/** Work for one employer: lead screenshot with a caption row, others two-up, then icon links. */
const GroupRows: React.FC<{ features: Feature[]; links: IconLink[] }> = ({ features: [lead, ...rest], links }) => (
  <>
    {lead && (
      <Row>
        <Cell span={3} className={g.Card}>
          <Shot f={lead} />
          <FeatureText f={lead} split />
        </Cell>
      </Row>
    )}
    {rest.length > 0 && (
      <Row className={g.TwoUp}>
        {rest.map((f) => (
          <Cell key={f.name} span={2} className={g.Card}>
            <Shot f={f} />
            <FeatureText f={f} />
          </Cell>
        ))}
      </Row>
    )}
    {links.length > 0 && (
      <Row className={g.TwoUp}>
        {links.map((l) => (
          <Cell key={l.name} span={2}>
            <Tile l={l} />
          </Cell>
        ))}
      </Row>
    )}
  </>
);

/**
 * One page section. With the "labels" rail its label pins in the rail column;
 * with the other rails the page-level RailNav does the labelling.
 */
const Section: React.FC<{
  id: string;
  rail: Rail;
  title?: string;
  meta?: string;
  railContent?: React.ReactNode;
  children: React.ReactNode;
}> = ({ id, rail, title, meta, railContent, children }) =>
  rail === "labels" ? (
    <section id={id} className={g.Section} aria-label={title}>
      <div className={g.RailCell}>
        {railContent ??
          (title && (
            <a href={`#${id}`} className={g.PinnedLabel}>
              <Label title={title} meta={meta} className={g.NoPad} />
            </a>
          ))}
      </div>
      <div className={g.Rows}>{children}</div>
    </section>
  ) : (
    <section id={id} className={g.Plain} aria-label={title}>
      {children}
    </section>
  );

/** Grid C: a narrow left rail as in-page navigation, four content columns. */
export const ConceptC: React.FC<{ rail: Rail; current: string }> = ({ rail, current }) => {
  const content = (
    <>
      <Section
        id="top"
        rail={rail}
        title="Intro"
        railContent={
          <div className={g.Pad}>
            <Logo className={g.RailLogo} width={22} height={27} style={{ height: "auto" }} />
          </div>
        }
      >
        <Row style={{ borderTop: 0 }}>
          <Cell span={3}>
            <Hero links logo={false} />
          </Cell>
          <Cell className={g.Pad} style={{ justifySelf: "end" }}>
            <ModeSwitch />
          </Cell>
        </Row>
      </Section>

      <Section id="skills" rail={rail} title="Skills">
        <Row style={{ borderTop: 0 }} className={g.TwoUp}>
          {skills.map((s) => (
            <Cell key={s.label}>
              <SkillBlock s={s} />
            </Cell>
          ))}
        </Row>
      </Section>

      <Section id="plugins" rail={rail} title="Plugins" meta="65k+ users">
        <Row style={{ borderTop: 0 }} className={g.TwoUp}>
          {plugins.map((l) => (
            <Cell key={l.name}>
              <Tile l={l} />
            </Cell>
          ))}
        </Row>
      </Section>

      {groups.map((grp) => (
        <Section key={grp.id} id={grp.id} rail={rail} title={grp.label} meta={grp.fullMeta}>
          <GroupRows features={grp.features} links={grp.links} />
        </Section>
      ))}

      <Section id="archive-section" rail={rail} title="Archive" meta="2009 to 2017">
        <Row style={{ borderTop: 0 }}>
          <Cell span={4} className={g.Quiet}>
            <Archive />
          </Cell>
        </Row>
      </Section>

      <Section id="contact" rail={rail}>
        <Row style={{ borderTop: 0 }}>
          <Cell span={4}>
            <div className={g.Foot}>
              <a href={`mailto:${person.email}`}>{person.email}</a>
              <span className={g.Meta}>v6 wireframe</span>
            </div>
          </Cell>
        </Row>
      </Section>
    </>
  );

  return (
    <div className={`${h.Root} ${g.Page} ${g.C}`}>
      <JsonLd />
      <ConceptBar current={current} />
      {rail === "labels" ? (
        <main>{content}</main>
      ) : (
        <div className={g.Shell}>
          <RailNav sections={sections} variant={rail} />
          <main className={g.Main}>{content}</main>
        </div>
      )}
    </div>
  );
};
