import Image from "next/image";
import Link from "next/link";
import { Logo } from "../../views/Logo";
import { externalLinkAttributes as external } from "../../utils/link";
import { person, profileLinks, skills } from "../content";
import type { Feature, IconLink, LedgerGroup } from "../ledger";
import { A, Placeholder, T, isExternal } from "../shared";
import g from "./Grid.module.css";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

/** Link that works for internal and external hrefs. */
const Go: React.FC<
  { href: string; className?: string; children: React.ReactNode; label?: string } & Pick<
    React.ComponentProps<"a">,
    "tabIndex" | "aria-hidden"
  >
> = ({ href, className, children, label, ...rest }) =>
  isExternal(href) ? (
    <a href={href} className={className} aria-label={label} {...rest} {...external}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className} aria-label={label} {...rest}>
      {children}
    </Link>
  );

/** Stand-in for a logo or graphic that doesn't exist yet. */
export const Graphic: React.FC<{ className?: string }> = ({ className }) => (
  <span className={cx(g.Graphic, className)} aria-hidden>
    <svg viewBox="0 0 24 24">
      <path d="M12 5 20 19H4Z" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  </span>
);

const Icon: React.FC<{ src?: Feature["icon"]; cover?: boolean; small?: boolean }> = ({ src, cover, small }) => (
  <span className={cx(g.Icon, small && g.IconSmall, cover && g.IconCover)}>
    {src ? <Image src={src} alt="" sizes="96px" /> : <Graphic />}
  </span>
);

/** Row of cells on the concept's column grid. */
export const Row: React.FC<React.ComponentProps<"div">> = ({ className, ...p }) => (
  <div className={cx(g.Row, className)} {...p} />
);

/** One grid cell; span is in columns at desktop widths. */
export const Cell: React.FC<React.ComponentProps<"div"> & { span?: 1 | 2 | 3 | 4 | 5; start?: number }> = ({
  span = 1,
  start,
  className,
  style,
  ...p
}) => (
  <div
    className={cx(g.Cell, g[`S${span}`], className)}
    style={start ? { ...style, ["--start" as string]: start } : style}
    data-start={start ? "" : undefined}
    {...p}
  />
);

export const Hero: React.FC<{ links?: boolean; logo?: boolean }> = ({ links, logo = true }) => (
  <div className={g.Pad}>
    {logo && <Logo className={g.Logo} width={28} height={34} style={{ height: "auto" }} />}
    <h1 className={g.Name}>
      {person.name} <span>{person.headline}</span>
    </h1>
    <p className={g.Intro}>{person.intro}</p>
    {links && (
      <p className={g.HeroLinks}>
        {profileLinks.map((l, i) => (
          <span key={l.label}>
            {i > 0 && <span className={g.Slash}> / </span>}
            <A {...l} />
          </span>
        ))}
      </p>
    )}
  </div>
);

export const Label: React.FC<{ title: string; meta?: string; id?: string; className?: string }> = ({
  title,
  meta,
  id,
  className,
}) => (
  <div className={cx(g.Pad, g.Label, className)}>
    <h2 id={id}>{title}</h2>
    {meta && <p className={g.Meta}>{meta}</p>}
  </div>
);

export const groupMeta = (grp: LedgerGroup) => `${grp.years} · ${grp.role}`;

/** Small tier: logo, name, one line, meta. The whole cell is the link. */
export const Tile: React.FC<{ l: IconLink }> = ({ l }) => (
  <Go href={l.href} className={cx(g.Item, g.Tile)}>
    <Icon src={l.icon} cover={l.cover} />
    <span className={g.TileText}>
      <strong>{l.name}</strong>
      <span className={g.Summary}>{l.summary}</span>
      <span className={g.Meta}>{[l.label, l.stat].filter(Boolean).join(" / ")}</span>
    </span>
  </Go>
);

/**
 * Big tier, image half. Put it with FeatureText inside a .Card: the card tints on hover,
 * and the name's link stretches over it. The image link is a duplicate for pointer users only.
 */
export const Shot: React.FC<{ f: Feature }> = ({ f }) => (
  <Go href={f.links[0].href} className={cx(g.ShotLink, g.Shot)} tabIndex={-1} aria-hidden>
    {f.img ? (
      <Image src={f.img} alt={f.image} sizes="(min-width: 960px) 66vw, 100vw" placeholder="blur" />
    ) : (
      <Placeholder label={`Screenshot needed: ${f.image}`} ratio="16 / 9" />
    )}
  </Go>
);

/** Big tier, text half. */
export const FeatureText: React.FC<{ f: Feature; className?: string; split?: boolean }> = ({
  f,
  className,
  split,
}) => (
  <div className={cx(g.Pad, g.FeatureText, split && g.FeatureSplit, className)}>
    <div className={g.FeatureHead}>
      <Icon src={f.icon} small />
      <h3>
        <Go href={f.links[0].href} className={g.Stretch}>
          {f.name}
        </Go>
      </h3>
      <p className={g.Summary}>{f.summary}</p>
    </div>
    <div className={g.FeatureMeta}>
      <p className={g.Meta}>
        {[f.eyebrow, f.stat, ...f.specs].filter(Boolean).map((s, i) => (
          <span key={s}>
            {i > 0 && " / "}
            <T>{s!}</T>
          </span>
        ))}
      </p>
      <p className={g.Links}>
        {f.links.map((l) => (
          <A key={l.label} {...l} />
        ))}
      </p>
    </div>
  </div>
);

export const SkillBlock: React.FC<{ s: (typeof skills)[number] }> = ({ s }) => (
  <div className={g.Pad}>
    <Graphic className={g.SkillGraphic} />
    <h3 className={g.SkillName}>{s.label}</h3>
    <ul className={g.Bullets}>
      {s.items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  </div>
);
