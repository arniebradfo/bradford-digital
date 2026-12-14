import type { StaticImageData } from "next/image";
import * as Src from "../media";
import { ALL_PROJECTS } from "../data/projects";
import { linkContent } from "../views/linkContent";
import { findProject, toolsSummary, tools, work, type LinkItem } from "./content";

/**
 * Concept 5's two-tier view of the work: big screenshot features (case studies)
 * and small icon links (tools, libraries, related products), grouped by employer.
 * Kept apart from content.ts because it imports images.
 */

export interface Feature {
  name: string;
  eyebrow: string;
  summary: string;
  stat?: string;
  specs: string[];
  links: LinkItem[];
  /** Screenshot; without one, a placeholder describes the image needed. */
  img?: StaticImageData;
  icon?: StaticImageData;
  image: string;
}

export interface IconLink {
  name: string;
  label: string;
  summary: string;
  stat?: string;
  href: string;
  icon?: StaticImageData;
  /** Thumbnail cropped from a wide image rather than a square icon. */
  cover?: boolean;
}

export interface LedgerGroup {
  id: string;
  org: string;
  years: string;
  role: string;
  summary: string;
  features: Feature[];
  links: IconLink[];
}

const feature = (name: string, img?: StaticImageData, icon?: StaticImageData): Feature => ({
  ...findProject(name),
  img,
  icon,
});

const group = (id: string) => {
  const g = work.find((w) => w.id === id)!;
  return { id: g.id, org: g.org, years: g.years, role: g.role, summary: g.summary };
};

const fromLinkContent = (
  l: { label: string; header: string; description: string; href: string; imgSrc: StaticImageData },
  stat?: string
): IconLink => ({ name: l.header, label: l.label, summary: l.description, href: l.href, icon: l.imgSrc, stat });

const fromArchive = (slug: string, label: string): IconLink => {
  const p = ALL_PROJECTS.find((p) => p.slug === slug)!;
  return {
    name: p.title,
    label,
    summary: p.description,
    href: p.href,
    icon: typeof p.headerImage === "object" && p.headerImage ? p.headerImage : undefined,
    cover: true,
  };
};

const replica = findProject("Replica");
const stat = (name: string) => tools.find((t) => t.name === name)?.stat;

export const ledger: LedgerGroup[] = [
  {
    ...group("microsoft"),
    features: [feature("CoreAI Design System")],
    links: [
      {
        name: "Microsoft Foundry",
        label: "Azure AI",
        summary: "Azure's platform for building AI apps & agents, where the CoreAI Design System ships",
        href: "https://ai.azure.com/",
      },
      {
        name: replica.name,
        label: replica.eyebrow,
        summary: replica.summary,
        stat: replica.stat,
        href: replica.links[0].href,
      },
    ],
  },
  {
    ...group("pnnl"),
    features: [
      feature("RedEye", Src.media_lfsmedia_RedEye_RedEyeheaderpng, linkContent.projectRedeye.imgSrc),
      feature(
        "Hydropower eLibrary",
        Src.media_lfsmedia_HydroELibrary_HydroeLibraryheaderpng,
        linkContent.projectHydropowerELibrary.imgSrc
      ),
      feature(
        "IrrigationViz",
        Src.media_lfsmedia_IrrigationViz_IrrigationVizheaderpng,
        linkContent.projectIrrigationViz.imgSrc
      ),
    ],
    links: [fromLinkContent(linkContent.blueprintStyler), fromLinkContent(linkContent.blueprintComponents)],
  },
  {
    ...group("asi"),
    features: [feature("Mobius", Src.media_lfsmedia_mobiusuxaudit_Mobiusv8headerpng)],
    links: [
      fromArchive("mobius-design-system", "Design system"),
      fromArchive("mobius-icon-system", "Icons"),
      fromArchive("mobius-ux-audit", "UX research"),
    ],
  },
  {
    id: "personal",
    org: "Personal projects",
    years: "Open source",
    role: "Plugins & prototypes",
    summary: `${toolsSummary}.`,
    features: [
      {
        name: "AvyMap",
        eyebrow: "Personal prototype · GIS",
        summary: "See the avalanche danger of any slope on a map, shaded by terrain and slope angle.",
        specs: ["Prototype app"],
        links: [
          { label: "Case study", href: "/work/avymap-avalanche-safety-mobile-app" },
          { label: "Live demo", href: "https://arniebradfo.github.io/avymap/#15.09/48.80559/-121.77503" },
        ],
        img: Src.media_lfsmedia_AvyMap_AvyMapheader2png,
        icon: linkContent.projectAvyMap.imgSrc,
        image: "AvyMap slope danger map",
      },
    ],
    links: [
      fromLinkContent(linkContent.pluginWordpress, stat("HTML Editor Syntax Highlighter")),
      {
        name: "Themer Lab",
        label: "VS Code",
        summary: "Build a theme from a few colors with a live preview",
        stat: "New",
        href: "https://marketplace.visualstudio.com/items?itemName=arniebradfo.themer-lab",
      },
      fromLinkContent(linkContent.pluginFigmaStyleQuickActions),
      fromLinkContent(linkContent.pluginFigmaAutoConstraints),
      fromLinkContent(linkContent.pluginFigmaRepeatList),
      fromLinkContent(linkContent.pluginFigmaSelectRandom),
    ],
  },
];

/** Grid concepts split the personal group: plugins sit near the top, side projects at the end. */
const personal = ledger.find((g) => g.id === "personal")!;
export const plugins = personal.links;
export const sideProjects = personal.features;
export const employers = ledger.filter((g) => g.id !== "personal");
