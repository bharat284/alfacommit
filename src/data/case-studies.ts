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
  /** Optional picture for the card on the index page, in public/. */
  image?: { src: string; width: number; height: number; alt: string };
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
    type: "In-house project",
    title: "66,695 clinical trials in one Power BI report.",
    lead: "What is being tested, where, by whom and how often it stops early. Built on the public ClinicalTrials.gov registry.",
    summary: "An in-house Power BI report on Phase 1 to 4 clinical trials since 2021: therapy areas, countries, sponsors, completion and a page on India.",
    notice: "This is our own project, not client work. The report and mock-ups on this page are a web version of the Power BI design, with real registry data as of 22 December 2026.",
    updated: "2026-12-23",
    image: { src: "/case-studies/clinical-trials/devices.webp", width: 1600, height: 1000, alt: "Mock-up of the clinical trials report on a laptop and a phone" },
  },
  {
    slug: "bhav-scanner",
    domain: "Trading",
    type: "Client prototype",
    title: "15 food commodities, one daily market view.",
    lead: "Bhav Scanner scores spices, grains, pulses and vegetables, compares prices across Indian mandis, and helps sellers and buyers plan the next six months.",
    summary: "A client prototype covering Indian food commodities: daily scores, state and mandi prices, six-month forecasts and sell-or-hold planning.",
    notice: "We made this prototype for an agri-trade client. It is not a live service. Benchmark prices for 8 of the 15 commodities follow published reports from August to October 2026. All other prices, histories and forecasts on the screens are illustrative.",
    updated: "2026-12-23",
    image: { src: "/case-studies/bhav-scanner/devices.webp", width: 1600, height: 1000, alt: "Mock-up of the Bhav Scanner dashboard on a laptop and its forecast page on a phone" },
  },
];

/** A public source cited on a case study page. */
export interface CaseSource { publisher: string; title: string; url: string; date: string; note?: string }
