import type { APIContext } from "astro";
import { getPosts } from "../lib/posts";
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
    `- [Consulting](${base}/#consulting): data and AI strategy, readiness assessments and architecture.`,
    "",
    "## Insights",
    "",
    ...posts.map((p) => `- [${p.data.title}](${base}/blog/${p.id}/): ${p.data.summary}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
