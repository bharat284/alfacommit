// Service catalog for the cost calculator (/pricing/).
//
// EVERY PRICE BELOW IS A GUESS (2026-12-20) and must be confirmed by AlfaCommit
// before the page goes live. Prices are in US dollars; INR is shown with `inrRate`.
// To change a price, edit `price` here: the page and the portal read only this file.

export type Billing = "one-time" | "monthly";

export interface ServiceItem {
  id: string;
  name: string;
  detail: string;
  /** What one unit is, e.g. "per pipeline". */
  unit: string;
  price: number;
  billing: Billing;
  /** Highest quantity the calculator allows. 1 = on/off toggle. */
  max: number;
  /** Options for tiered items (the visitor picks one). */
  tiers?: { id: string; name: string; detail: string; price: number }[];
}

export interface ServiceGroup {
  id: "build" | "operations" | "consulting";
  name: string;
  blurb: string;
  color: string;
  items: ServiceItem[];
}

export const catalog: ServiceGroup[] = [
  {
    id: "build",
    name: "Build",
    blurb: "Design and build data products and applications from scratch.",
    color: "#5680E9",
    items: [
      { id: "discovery", name: "Discovery and requirements", detail: "Workshops, project charter and BRD.", unit: "fixed", price: 3000, billing: "one-time", max: 1 },
      { id: "design", name: "Solution design", detail: "Architecture, design document, security and data model.", unit: "fixed", price: 4500, billing: "one-time", max: 1 },
      { id: "pipeline", name: "Data pipeline", detail: "Ingest, clean and load one source with tests and monitoring.", unit: "per pipeline", price: 2800, billing: "one-time", max: 30 },
      { id: "dashboard", name: "Dashboard or report", detail: "Power BI, Tableau or web dashboard on your data.", unit: "per dashboard", price: 1800, billing: "one-time", max: 30 },
      { id: "app-module", name: "Web application module", detail: "One feature area: screens, API and database.", unit: "per module", price: 6000, billing: "one-time", max: 20 },
      { id: "ai-prototype", name: "AI or LLM prototype", detail: "A working prototype with an evaluation set.", unit: "fixed", price: 8000, billing: "one-time", max: 1 },
      { id: "dev-days", name: "Extra engineering time", detail: "Senior engineer days for anything else.", unit: "per day", price: 480, billing: "one-time", max: 200 },
    ],
  },
  {
    id: "operations",
    name: "Operations",
    blurb: "Keep applications and data platforms running, monitored and improving.",
    color: "#5AB9EA",
    items: [
      {
        id: "run", name: "Application run management", detail: "Monitoring, incidents, patching and monthly reports.", unit: "per month", price: 0, billing: "monthly", max: 1,
        tiers: [
          { id: "starter", name: "Starter", detail: "1 application, business hours", price: 1500 },
          { id: "standard", name: "Standard", detail: "Up to 3 applications, 16x5", price: 3500 },
          { id: "premium", name: "Premium", detail: "Up to 8 applications, 24x7", price: 7500 },
        ],
      },
      { id: "pipeline-ops", name: "Pipeline monitoring", detail: "Data quality checks, alerts and reruns.", unit: "per pipeline / month", price: 150, billing: "monthly", max: 50 },
      { id: "cloud-cost", name: "Cloud cost optimisation", detail: "Monthly cost review and savings actions.", unit: "per month", price: 900, billing: "monthly", max: 1 },
    ],
  },
  {
    id: "consulting",
    name: "Consulting",
    blurb: "Standard solutions and expert advice, without a full build.",
    color: "#8860D0",
    items: [
      { id: "ai-readiness", name: "AI readiness assessment", detail: "Data, people and process review with a roadmap.", unit: "fixed", price: 5000, billing: "one-time", max: 1 },
      { id: "data-strategy", name: "Data strategy roadmap", detail: "Target architecture and a 12 month plan.", unit: "fixed", price: 7500, billing: "one-time", max: 1 },
      { id: "compliance", name: "Compliance review", detail: "GxP, 21 CFR Part 11 or SEBI data controls.", unit: "fixed", price: 6000, billing: "one-time", max: 1 },
      { id: "advisory", name: "Advisory hours", detail: "Expert time for questions and reviews.", unit: "per hour", price: 120, billing: "one-time", max: 200 },
    ],
  },
];

/** Fees and adjustments applied on top of the services (all GUESSES). */
export const fees = {
  /** Project management fee, as a share of one-time Build work. */
  projectManagementRate: 0.1,
  /** Discount on monthly services when the client commits to 12 months. */
  annualCommitDiscount: 0.1,
  /** GST for clients billed in India. */
  gstRate: 0.18,
  /** US dollar to rupee rate used for the INR view. */
  inrRate: 84,
};

export type Selection = Record<string, { qty: number; tier?: string }>;

export interface EstimateLine { id: string; name: string; qty: number; unitPrice: number; billing: Billing; total: number }
export interface Estimate {
  lines: EstimateLine[];
  oneTime: number;
  pmFee: number;
  monthly: number;
  commitDiscount: number;
  gst: number;
  firstYear: number;
  options: { annualCommit: boolean; gst: boolean };
}

export function findItem(id: string): ServiceItem | undefined {
  for (const g of catalog) for (const i of g.items) if (i.id === id) return i;
  return undefined;
}

export function calculate(selection: Selection, options: { annualCommit: boolean; gst: boolean }): Estimate {
  const lines: EstimateLine[] = [];
  for (const g of catalog) {
    for (const item of g.items) {
      const sel = selection[item.id];
      if (!sel || sel.qty <= 0) continue;
      const tier = item.tiers?.find((t) => t.id === sel.tier) ?? item.tiers?.[0];
      const unitPrice = tier ? tier.price : item.price;
      const qty = Math.min(sel.qty, item.max);
      lines.push({ id: item.id, name: tier ? `${item.name} (${tier.name})` : item.name, qty, unitPrice, billing: item.billing, total: qty * unitPrice });
    }
  }
  const sum = (b: Billing) => lines.filter((l) => l.billing === b).reduce((s, l) => s + l.total, 0);
  const buildIds = new Set(catalog.find((g) => g.id === "build")!.items.map((i) => i.id));
  const buildTotal = lines.filter((l) => buildIds.has(l.id)).reduce((s, l) => s + l.total, 0);
  const oneTime = sum("one-time");
  const pmFee = Math.round(buildTotal * fees.projectManagementRate);
  const monthlyGross = sum("monthly");
  const commitDiscount = options.annualCommit ? Math.round(monthlyGross * fees.annualCommitDiscount) : 0;
  const monthly = monthlyGross - commitDiscount;
  const preTaxYear = oneTime + pmFee + monthly * 12;
  const gst = options.gst ? Math.round(preTaxYear * fees.gstRate) : 0;
  return { lines, oneTime, pmFee, monthly, commitDiscount, gst, firstYear: preTaxYear + gst, options };
}

export function money(usd: number, currency: "USD" | "INR" = "USD"): string {
  const value = currency === "INR" ? usd * fees.inrRate : usd;
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);
}
