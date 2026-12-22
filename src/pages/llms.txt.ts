import type { APIContext } from "astro";
import { getPosts } from "../lib/posts";
import { caseStudies } from "../data/case-studies";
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
    `- [Build](${base}/#build): data platforms, data products, applications and analytics.`,
    `- [Operations](${base}/#run): application run management, monitoring and support for data platforms.`,
    `- [Validation for pharma and biotech](${base}/services/gxp-computer-system-validation/): risk-based computer system validation (GAMP 5, CSA, 21 CFR Part 11, EU Annex 11), data integrity and AI validation.`,
    `- [Testing as a service](${base}/services/testing-as-a-service/): test strategy, automation, data and ETL testing, performance and GxP test execution.`,
    `- [Consulting](${base}/#consulting): data and AI strategy, readiness assessments and architecture.`,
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
