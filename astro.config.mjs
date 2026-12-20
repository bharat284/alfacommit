// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site } from "./src/site.config";

export default defineConfig({
  site: process.env.SITE_URL || site.url,
  trailingSlash: "always",
  integrations: [sitemap({ filter: (page) => !page.includes("/portal/") })],
});
