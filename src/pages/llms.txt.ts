import type { APIContext } from "astro";
import { getPosts } from "../lib/posts";
import { caseStudies } from "../data/case-studies";
import { allServices } from "../data/services";
import { company } from "../data/company";
import { site } from "../site.config";

// Short site summary for AI assistants and crawlers: https://llmstxt.org
export async function GET(context: APIContext) {
  const posts = await getPosts();
  const base = context.site!.href.replace(/\/$/, "");
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Services",
    "",
    ...allServices.map((x) => `- [${x.name}](${base}/services/${x.slug}/): ${x.description}`),
    "",
    "## Company",
    "",
    `- [About ${site.name}](${base}/about/): ${company.intro}`,
    `- [Engagement models](${base}/engagement-models/): fixed scope, dedicated team and managed service, how each is priced and how to start.`,
    "",
    "## Case studies",
    "",
    ...caseStudies.map((c) => `- [${c.title}](${base}/case-studies/${c.slug}/): ${c.type}. ${c.summary}`),
    "",
    "## Insights",
    "",
    ...posts.map((p) => `- [${p.data.title}](${base}/blog/${p.id}/): ${p.data.summary}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
