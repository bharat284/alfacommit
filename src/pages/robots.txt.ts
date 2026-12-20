import type { APIContext } from "astro";

export function GET(context: APIContext) {
  // Only the production build (master -> alfacommit.com) should be indexed.
  // Cloudflare Pages sets CF_PAGES_BRANCH; DEPLOY_ENV=production also works elsewhere.
  const allow = process.env.DEPLOY_ENV === "production" || process.env.CF_PAGES_BRANCH === "master";
  const body = allow
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap-index.xml", context.site).href}\n`
    : "User-agent: *\nDisallow: /\n";
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}
