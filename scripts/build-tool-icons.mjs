// Writes the tool logos used in the "Tools we work with" section to public/tools/.
// Source: Iconify "logos" set (@iconify-json/logos, MIT/CC0 per icon). Run: npm run icons
import { writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const set = require("@iconify-json/logos/icons.json");

const icons = [
  "aws", "microsoft-azure", "google-cloud", "databricks-icon", "snowflake-icon", "postgresql",
  "python", "apache-spark", "airflow-icon", "dbt-icon", "kafka-icon", "microsoft-power-bi",
  "tableau-icon", "grafana", "salesforce", "react", "fastapi-icon", "figma", "jira",
  "docker-icon", "kubernetes",
];

mkdirSync("public/tools", { recursive: true });
for (const name of icons) {
  let icon = set.icons[name];
  if (!icon && set.aliases?.[name]) icon = set.icons[set.aliases[name].parent];
  if (!icon) throw new Error(`Icon not found: ${name}`);
  const w = icon.width ?? set.width ?? 16;
  const h = icon.height ?? set.height ?? 16;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${icon.left ?? 0} ${icon.top ?? 0} ${w} ${h}">${icon.body}</svg>\n`;
  writeFileSync(`public/tools/${name}.svg`, svg);
}
console.log(`Wrote ${icons.length} tool icons to public/tools/`);
