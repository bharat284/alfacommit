// One entry per case study. The index page, the shared layout and llms.txt read this list.
export interface CaseStudy {
  slug: string; // page lives at src/pages/case-studies/<slug>.astro
  domain: string;
  /** Says honestly what the piece is, e.g. "Solution blueprint" or "Industry case study". */
  type: string;
  title: string;
  /** Lead paragraph under the title. */
  lead: string;
  /** Card text and meta description, under 160 characters. */
  summary: string;
  /** What is real and what is not. Shown at the top of the page. */
  notice: string;
  /** ISO date. */
  updated: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "clinical-data-platform",
    domain: "Pharma and clinical",
    type: "Solution blueprint",
    title: "One platform for every study, sample and scan.",
    lead: "How we would take a pharma company from scattered clinical data to one place where bioscientists build a cohort and run their analysis, from the first planning workshop to live operation.",
    summary: "A blueprint for a clinical research data platform: the plan from discovery to deployment, and a screen by screen walkthrough of cohort building and analysis.",
    notice: "This is a solution blueprint, not a client story. The sponsor is invented, and every study, subject and result on the screens is synthetic. Timings are planning assumptions.",
    updated: "2026-12-22",
  },
  {
    slug: "hyderabad-real-estate-ai",
    domain: "Real estate",
    type: "Industry case study",
    title: "Hyderabad is selling homes. Can AI help it sell them better?",
    lead: "How AI can improve marketing, sales, pricing decisions and customer satisfaction for Hyderabad's developers, what the evidence supports so far, and where to start.",
    summary: "How AI can improve marketing, sales, pricing and customer satisfaction in Hyderabad real estate, with cited 2026 market data and a 90-day starting plan.",
    notice: "This is an industry case study, not a client story. Market figures come from the public sources listed below. The buyer journey and the calculator are illustrative and say so.",
    updated: "2026-12-22",
  },
];

/** A public source cited on a case study page. */
export interface CaseSource { publisher: string; title: string; url: string; date: string; note?: string }
