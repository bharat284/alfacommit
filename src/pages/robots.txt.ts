import type { APIContext } from "astro";

export function GET(context: APIContext) {
  // Only the production build (master) should be indexed.
  const allow = process.env.DEPLOY_ENV === "production";
  const body = allow
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap-index.xml", context.site).href}\n`
    : "User-agent: *\nDisallow: /\n";
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}
