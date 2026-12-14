import { ModeSwitch } from "../ModeSwitch";
import { person, skills } from "../content";
import { employers, plugins, sideProjects, type LedgerGroup } from "../ledger";
import { Archive, ConceptBar, JsonLd } from "../shared";
import { Cell, FeatureText, Hero, Label, Row, Shot, SkillBlock, Tile, groupMeta } from "./GridParts";
import h from "../Home.module.css";
import g from "./Grid.module.css";

const linkLabels: Record<string, string> = {
  microsoft: "Related",
  pnnl: "PNNL design system",
  asi: "More Mobius work",
};

const Group: React.FC<{ grp: Pick<LedgerGroup, "id" | "org" | "features" | "links">; meta: string }> = ({
  grp,
  meta,
}) => (
  <section aria-labelledby={grp.id}>
    <Row className={g.StickyHead}>
      <Cell span={5}>
        <Label id={grp.id} title={grp.org} meta={meta} />
      </Cell>
    </Row>
    {grp.features.map((f) => (
      <Row key={f.name} className={g.Card}>
        <Cell className={g.StickyCell}>
          <FeatureText f={f} />
        </Cell>
        <Cell span={3}>
          <Shot f={f} />
        </Cell>
      </Row>
    ))}
    {grp.links.length > 0 && (
      <Row>
        <Cell>
          <Label title={linkLabels[grp.id] ?? "Related"} />
        </Cell>
        <Cell span={4} className={g.Sub2}>
          {grp.links.map((l) => (
            <Tile key={l.name} l={l} />
          ))}
        </Cell>
      </Row>
    )}
  </section>
);

/** Grid B: a label column on the left; project text sticks beside its screenshot. */
export const ConceptB: React.FC = () => (
  <div className={`${h.Root} ${g.Page} ${g.B}`}>
    <JsonLd />
    <ConceptBar current="b" />
    <main>
      <Row style={{ borderTop: 0 }}>
        <Cell span={4}>
          <Hero links />
        </Cell>
        <Cell className={g.Pad} style={{ justifySelf: "end" }}>
          <ModeSwitch />
        </Cell>
      </Row>

      <Row>
        <Cell>
          <Label id="skills" title="Skills" />
        </Cell>
        <Cell span={4} className={g.Sub4}>
          {skills.map((s) => (
            <SkillBlock key={s.label} s={s} />
          ))}
        </Cell>
      </Row>

      <Row>
        <Cell>
          <Label id="plugins" title="Plugins" meta="65k+ people use them" />
        </Cell>
        <Cell span={4} className={g.Sub2}>
          {plugins.map((l) => (
            <Tile key={l.name} l={l} />
          ))}
        </Cell>
      </Row>

      {employers.map((grp) => (
        <Group key={grp.id} grp={grp} meta={groupMeta(grp)} />
      ))}
      <Group grp={{ id: "side", org: "Side projects", features: sideProjects, links: [] }} meta="Personal" />

      <Row>
        <Cell span={5} className={g.Quiet}>
          <Archive />
        </Cell>
      </Row>
      <Row>
        <Cell span={5}>
          <div className={g.Foot}>
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <span className={g.Meta}>v6 wireframe</span>
          </div>
        </Cell>
      </Row>
    </main>
  </div>
);
