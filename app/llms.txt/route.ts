import { SITE_URL, person, profile, profileLinks, tools, work } from "../home/content";

export const dynamic = "force-static";

const abs = (href: string) => (href.startsWith("/") ? SITE_URL + href : href);
const done = (s: string) => !s.startsWith("TBD");

/** Agent-readable summary of the site (https://llmstxt.org), generated from the homepage content. */
export function GET() {
  const lines = [
    `# ${person.name}`,
    "",
    `> ${person.title} at ${person.org}. ${person.oneLiner.join("")}`,
    "",
    person.statement,
    "",
    ...profile.map((g) => `- ${g.label}: ${g.items.join(", ")}`),
    "",
    ...work.flatMap((g) => [
      `## ${g.org} (${g.years})`,
      "",
      g.summary,
      "",
      ...g.projects.map((p) => {
        const specs = p.specs.filter(done);
        const link = p.links[0];
        return `- [${p.name}](${abs(link.href)}): ${p.summary}${specs.length ? ` ${specs.join(". ")}.` : ""}`;
      }),
      "",
    ]),
    "## Tools & plugins",
    "",
    ...tools.map((t) => `- [${t.name}](${t.href}): ${t.platform}. ${t.summary}. ${t.stat}.`),
    "",
    "## Links",
    "",
    ...profileLinks.map((l) => `- [${l.label}](${abs(l.href)})`),
    `- [Email](mailto:${person.email})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
