import { ModeSwitch } from "../ModeSwitch";
import { person } from "../content";
import { employers, plugins, sideProjects, type LedgerGroup } from "../ledger";
import { Archive, ConceptBar, JsonLd } from "../shared";
import { Cell, FeatureText, Hero, Label, Row, Shot, Tile, groupMeta } from "./GridParts";
import h from "../Home.module.css";
import g from "./Grid.module.css";

const Group: React.FC<{ grp: Pick<LedgerGroup, "id" | "org" | "features" | "links">; meta: string }> = ({
  grp,
  meta,
}) => (
  <section aria-labelledby={grp.id}>
    <Row className={g.StickyHead}>
      <Cell span={3}>
        <Label id={grp.id} title={grp.org} meta={meta} />
      </Cell>
    </Row>
    {grp.features.map((f) => (
      <Row key={f.name} className={g.Card}>
        <Cell span={2}>
          <Shot f={f} />
        </Cell>
        <Cell>
          <FeatureText f={f} />
        </Cell>
      </Row>
    ))}
    {grp.links.length > 0 && (
      <Row className={g.TwoUp}>
        {grp.links.map((l) => (
          <Cell key={l.name}>
            <Tile l={l} />
          </Cell>
        ))}
      </Row>
    )}
  </section>
);

/** Grid A: three even columns, sticky full-width employer headers. */
export const ConceptA: React.FC = () => (
  <div className={`${h.Root} ${g.Page} ${g.A}`}>
    <JsonLd />
    <ConceptBar current="a" />
    <main>
      <Row style={{ borderTop: 0 }}>
        <Cell span={2}>
          <Hero links />
        </Cell>
        <Cell className={g.Pad} style={{ justifySelf: "end" }}>
          <ModeSwitch />
        </Cell>
      </Row>

      <section aria-labelledby="plugins">
        <Row>
          <Cell span={3}>
            <Label id="plugins" title="Plugins" meta="65k+ people use them" />
          </Cell>
        </Row>
        <Row className={g.TwoUp}>
          {plugins.map((l) => (
            <Cell key={l.name}>
              <Tile l={l} />
            </Cell>
          ))}
        </Row>
      </section>

      {employers.map((grp) => (
        <Group key={grp.id} grp={grp} meta={groupMeta(grp)} />
      ))}
      <Group grp={{ id: "side", org: "Side projects", features: sideProjects, links: [] }} meta="Personal" />

      <Row>
        <Cell span={3} className={g.Quiet}>
          <Archive />
        </Cell>
      </Row>
      <Row>
        <Cell span={3}>
          <div className={g.Foot}>
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <span className={g.Meta}>v6 wireframe</span>
          </div>
        </Cell>
      </Row>
    </main>
  </div>
);
