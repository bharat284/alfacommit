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
    slug: "clinical-trials-report",
    domain: "Pharma and clinical",
    type: "Sample report",
    title: "66,695 clinical trials in one Power BI report.",
    lead: "What is being tested, where, by whom and how often it stops early. Built on the public ClinicalTrials.gov registry.",
    summary: "A sample Power BI report on Phase 1 to 4 clinical trials since 2021: therapy areas, countries, sponsors, completion and a page on India.",
    notice: "This is a web version of our Power BI report, redrawn from the same data. Registry data as of 22 December 2026.",
    updated: "2026-12-22",
  },
];

/** A public source cited on a case study page. */
export interface CaseSource { publisher: string; title: string; url: string; date: string; note?: string }
