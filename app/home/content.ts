/**
 * v6 homepage copy, kept as plain data so the same text can feed the page,
 * /llms.txt, the resume, LinkedIn, and the GitHub profile README.
 * Strings starting with "TBD" render as visible gaps in the wireframe.
 * Source notes: docs/v6/content.md
 */

export const SITE_URL = "https://bradford.digital";

export interface LinkItem {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  eyebrow: string;
  /** Headline proof number, shown where space is tight. */
  stat?: string;
  summary: string;
  specs: string[];
  links: LinkItem[];
  /** Describes the image that will go here; shown in the placeholder. */
  image: string;
}

export interface WorkGroup {
  id: string;
  org: string;
  role: string;
  years: string;
  summary: string;
  projects: Project[];
}

export interface Tool {
  name: string;
  platform: string;
  summary: string;
  stat: string;
  href: string;
}

export const person = {
  name: "James Bradford",
  title: "Senior UX Engineer",
  /** Shown big in the hero; the full title stays in metadata. */
  headline: "UX Engineer",
  org: "Microsoft",
  location: "Seattle area",
  email: "james@bradford.digital",
  /** Rendered as [before, emphasis, after]. */
  oneLiner: [
    "I build ",
    "design systems",
    " and the AI prototyping tools that use them.",
  ] as const,
  /** Short hero paragraph for the grid concepts. */
  intro:
    "Currently building design systems & AI prototyping tools at Microsoft. Before that, 20+ React apps for federal agencies at PNNL, and command software for autonomous vehicles at Autonomous Solutions.",
  statement:
    "I design and build software, from research to production code. At Microsoft I work on Replica and the CoreAI Design System, tools that let teams prototype with AI while staying true to their design system. Before that, I spent ten years turning complex domains like cybersecurity, energy, and autonomous vehicles into software people can use.",
};

export const profileLinks: LinkItem[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arniebradfo/" },
  { label: "GitHub", href: "https://github.com/arniebradfo" },
  { label: "Figma", href: "https://www.figma.com/@arniebradfo" },
  {
    label: "Resume",
    href: "/lfs-media/Resume/Resume-James-Bradford-UX-Engineer.pdf",
  },
];

export const principles: { name: string; line: string }[] = [
  {
    name: "The experience is the product",
    line: "Not the mockup or the code. What counts is the experience someone has using it.",
  },
  {
    name: "Ship early, then iterate",
    line: "Get 80% of the way there fast, put it in front of people, and keep improving.",
  },
  {
    name: "Design by subtraction",
    line: "Put a lot out there, then remove what doesn't work until only the essentials are left.",
  },
  {
    name: "Range multiplies",
    line: "Research, design & engineering each make the others better.",
  },
];

export const profile: { label: string; items: string[] }[] = [
  {
    label: "What I do",
    items: [
      "Design systems",
      "Rapid & AI prototyping",
      "Data visualization",
      "Front-end: React & TypeScript",
      "UX research",
    ],
  },
  {
    label: "Where",
    items: [
      "AI platforms",
      "Cybersecurity",
      "Geospatial & GIS",
      "Energy infrastructure",
      "Autonomous vehicles",
    ],
  },
  {
    label: "How",
    items: principles.map((p) => p.name),
  },
  {
    label: "Experience",
    items: [
      "10+ years",
      "Microsoft",
      "Pacific Northwest National Laboratory",
      "Autonomous Solutions",
      "BFA, Graphic Design",
    ],
  },
];

export const work: WorkGroup[] = [
  {
    id: "microsoft",
    org: "Microsoft",
    role: "Senior UX Engineer",
    years: "2025 to now",
    summary:
      "Rapid prototyping and design systems for Microsoft Foundry and GitHub.",
    projects: [
      {
        name: "Replica",
        eyebrow: "GitHub · Open source",
        stat: "578 GitHub stars",
        summary:
          "An open-source tool that turns ideas into working prototypes with AI, guided by your team's design system.",
        specs: ["Runs in the GitHub Copilot app", "TBD: my role"],
        links: [
          { label: "GitHub", href: "https://github.com/github/replica" },
          { label: "Intro video", href: "https://www.youtube.com/watch?v=J2Z28CwIfsA" },
        ],
        image: "Replica canvas next to a Copilot chat, prototype in progress",
      },
      {
        name: "CoreAI Design System",
        eyebrow: "Microsoft Foundry",
        summary:
          "The design system behind Microsoft Foundry and other Azure AI products, built on Fluent.",
        specs: ["Used on ai.azure.com", "TBD: my role & scale"],
        links: [
          { label: "Docs", href: "https://microsoft.github.io/coreai-design-system/" },
          { label: "Microsoft Foundry", href: "https://ai.azure.com/" },
        ],
        image: "Component overview from the CoreAI docs site",
      },
    ],
  },
  {
    id: "pnnl",
    org: "Pacific Northwest National Laboratory",
    role: "Software Engineer III, UX",
    years: "2019 to 2025",
    summary:
      "20+ React apps for federal agencies, 4 as team lead, in cybersecurity, energy, and national security.",
    projects: [
      {
        name: "RedEye",
        eyebrow: "CISA · Cybersecurity",
        stat: "2.8k GitHub stars",
        summary:
          "Visualizes red team command-and-control logs so analysts can replay an attack and plan defenses.",
        specs: ["Open source for CISA"],
        links: [
          { label: "Case study", href: "/work/RedEye" },
          { label: "GitHub", href: "https://github.com/cisagov/RedEye" },
        ],
        image: "RedEye graph view of a red team campaign",
      },
      {
        name: "Blueprint Styler & Figma library",
        eyebrow: "Design system",
        summary:
          "Custom themes for Palantir's Blueprint React library, with a matching Figma component library.",
        specs: ["Promoted across PNNL projects", "Open source"],
        links: [
          { label: "Styler", href: "https://pnnl.github.io/blueprint-styler/" },
          { label: "Figma", href: "https://www.figma.com/@pnnl" },
        ],
        image: "Blueprint components in several custom themes",
      },
      {
        name: "Hydropower eLibrary",
        eyebrow: "DOE · Energy",
        summary:
          "A searchable library of FERC-licensed hydropower projects.",
        specs: ["Public site", "TBD: one key outcome"],
        links: [
          { label: "Case study", href: "/work/Hydropower-eLibrary" },
          { label: "Live site", href: "https://hydropowerelibrary.pnnl.gov/" },
        ],
        image: "Search results with map and filters",
      },
      {
        name: "IrrigationViz",
        eyebrow: "DOE · Water & GIS",
        summary:
          "Visualize and compare upgrades across an irrigation district.",
        specs: ["Public site", "TBD: one key outcome"],
        links: [
          { label: "Case study", href: "/work/IrrigationViz" },
          { label: "Live site", href: "https://irrigationviz.pnnl.gov/" },
        ],
        image: "District map comparing two upgrade scenarios",
      },
    ],
  },
  {
    id: "asi",
    org: "Autonomous Solutions",
    role: "Senior UX Designer & UI Engineer",
    years: "2015 to 2018",
    summary:
      "Led a small UX team designing software that commands fleets of autonomous vehicles.",
    projects: [
      {
        name: "Mobius",
        eyebrow: "Autonomous vehicles",
        summary:
          "Command software for autonomous vehicle fleets in mining, agriculture, automotive, and security.",
        specs: [
          "UX audit that became a formal design system",
          "Icon system",
          "WPF desktop & Angular web apps",
        ],
        links: [{ label: "All Mobius work", href: "/ASI" }],
        image: "Mobius command view with vehicles on a mine site map",
      },
    ],
  },
];

export const tools: Tool[] = [
  {
    name: "HTML Editor Syntax Highlighter",
    platform: "WordPress",
    summary: "Code editor features for the WordPress post editor",
    stat: "60k active installs",
    href: "https://wordpress.org/plugins/html-editor-syntax-highlighter/",
  },
  {
    name: "Themer Lab",
    platform: "VS Code",
    summary: "Build a theme from a few colors with a live preview",
    stat: "New",
    href: "https://marketplace.visualstudio.com/items?itemName=arniebradfo.themer-lab",
  },
  {
    name: "Figma plugins",
    platform: "Figma",
    summary: "Style Quick Actions, Auto Constraints, Repeat As List & Select Random Layers",
    stat: "5k+ users",
    href: "https://www.figma.com/@arniebradfo",
  },
  {
    name: "AvyMap",
    platform: "Personal prototype",
    summary: "See the avalanche danger of any slope on a map",
    stat: "Live demo",
    href: "https://arniebradfo.github.io/avymap/#15.09/48.80559/-121.77503",
  },
];

export const toolsSummary = "65k+ people use my plugins";

export const visual: { name: string; href: string }[] = [
  { name: "Travel photography", href: "/work/travel-photography" },
  { name: "Illustration", href: "/work/illustration" },
  { name: "Scientific illustration", href: "/work/scientific-illustration" },
  { name: "Spirit animal vector art", href: "/work/spirit-animal-vector-art" },
];

/** Archive periods, newest first; projects come from app/data/projects.ts by tag. */
export const archive: { tag: string; title: string; years: string; summary: string }[] = [
  {
    tag: "Bestway",
    title: "Bestway",
    years: "2013 to 2015",
    summary: "Product design, packaging & product photography for 200+ items. Shanghai, Phoenix & Phuket.",
  },
  {
    tag: "College",
    title: "College",
    years: "2009 to 2013",
    summary: "BFA in Graphic Design, University of Georgia.",
  },
  {
    tag: "Freelance",
    title: "Freelance",
    years: "2010 to 2017",
    summary: "Branding, packaging & illustration for small businesses.",
  },
];

/** Every featured project with its employer, in homepage order. */
export const allProjects = work.flatMap((g) =>
  g.projects.map((p) => ({ ...p, org: g.org, years: g.years }))
);

export const findProject = (name: string) => {
  const p = allProjects.find((p) => p.name === name);
  if (!p) throw new Error(`Unknown project: ${name}`);
  return p;
};

/** Proof points: facts a recruiter can scan in a second. */
export const proof: { value: string; label: string }[] = [
  { value: "10+", label: "years designing & building software" },
  { value: "20+", label: "React apps shipped for federal agencies" },
  { value: "60k", label: "active installs of my WordPress plugin" },
  { value: "2.8k", label: "GitHub stars on RedEye" },
];

/** Work grouped by what it proves I can do, in hiring-keyword terms. */
export const capabilities: { name: string; summary: string; projects: string[] }[] = [
  {
    name: "AI prototyping",
    summary: "Tools that turn ideas into working prototypes, guided by a team's design system.",
    projects: ["Replica"],
  },
  {
    name: "Design systems",
    summary: "Component libraries, themes & Figma libraries that keep design and code in sync.",
    projects: ["CoreAI Design System", "Blueprint Styler & Figma library", "Mobius"],
  },
  {
    name: "Data-heavy apps",
    summary: "Making complex data usable: cyber operations, energy infrastructure & water.",
    projects: ["RedEye", "Hydropower eLibrary", "IrrigationViz"],
  },
];

/** Career timeline, newest first: featured employers plus earlier roles. */
export const experience: { years: string; org: string; role: string }[] = [
  ...work.map(({ years, org, role }) => ({ years, org, role })),
  { years: "2013 to 2015", org: "Bestway", role: "Product Designer" },
  { years: "2009 to 2013", org: "University of Georgia", role: "BFA, Graphic Design" },
];

/** Skill sets by kind, for the divided blocks under the hero. */
export const skills: { label: string; items: string[] }[] = [
  {
    label: "Design",
    items: ["UX research", "Interaction design", "Information architecture", "Design systems", "Prototyping"],
  },
  {
    label: "Engineering",
    items: ["React & TypeScript", "Next.js", "D3.js & Mapbox GL", "CSS & theming", "Node.js"],
  },
  {
    label: "AI",
    items: ["AI-assisted prototyping", "LLM code generation", "Design-to-code handoff", "GitHub Copilot"],
  },
  {
    label: "Domains",
    items: ["AI platforms", "Cybersecurity", "Geospatial & GIS", "Energy & water", "Autonomous vehicles"],
  },
];
