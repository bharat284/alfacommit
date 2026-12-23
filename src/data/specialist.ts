import type { ModelId } from "./engagement";

// Specialist services shown on the home page and at /services/<slug>/.
// The core services (Build, Operations, Consulting) are in services.ts and use the same shape.
export interface SpecialistService {
  slug: string;
  eyebrow: string;
  name: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  highlights: string[];
  problems: { title: string; text: string }[];
  offers: { title: string; text: string }[];
  approach: { title: string; text: string }[];
  deliverables: string[];
  standards: string[];
  faq: { q: string; a: string }[];
  /** Blog posts whose tags or keywords contain one of these words are linked from the page. */
  relatedTerms: string[];
  /** One line for the card on /services/: the situation in which a visitor needs this service. */
  need: string;
  /** Engagement models that usually fit, best fit first. */
  models: ModelId[];
  /** Slugs of other services to link to. */
  related: string[];
  /** Slugs of case studies that show this kind of work. */
  caseStudies: string[];
  /** Heading above `standards`. */
  standardsTitle: string;
  /** Text of the closing call to action. */
  ctaText: string;
}

export const specialistServices: SpecialistService[] = [
  {
    slug: "gxp-computer-system-validation",
    eyebrow: "Pharma & biotech validation",
    name: "Validation",
    title: "Risk-based validation for pharma and biotech systems.",
    seoTitle: "Risk-Based Computer System Validation (CSV/CSA) for Pharma & Biotech | AlfaCommit",
    description:
      "Risk-based computer system validation for pharma and biotech: GAMP 5, CSA, 21 CFR Part 11 and EU Annex 11. Validate GxP, data and AI systems faster, with less paperwork and audit-ready evidence.",
    intro:
      "Validation should prove a system is fit for its intended use, not bury your team in documents. We focus effort where the risk to patients, product quality and data integrity is highest, and keep the rest lean.",
    highlights: [
      "Risk-based CSV and CSA approach (GAMP 5 Second Edition)",
      "21 CFR Part 11 and EU Annex 11 compliance",
      "GxP data platforms, analytics, cloud and SaaS",
      "Validation of AI and machine learning in GxP use",
      "Data integrity (ALCOA+) and audit readiness",
    ],
    problems: [
      { title: "Validation slows every release", text: "Document-heavy, test-everything validation turns small changes into months of work and keeps teams on old versions." },
      { title: "Effort is spread evenly, not by risk", text: "Low-risk features get the same scripted testing as critical GxP functions, so cost rises without making patients any safer." },
      { title: "Cloud, SaaS and AI don't fit old templates", text: "Vendor releases arrive every quarter and AI models change with data. Traditional one-off validation can't keep up." },
      { title: "Audit findings on data integrity", text: "Gaps in audit trails, access control and record retention surface during inspections, when they are most expensive to fix." },
    ],
    offers: [
      { title: "Validation strategy and planning", text: "Validation master plan, system inventory, GxP impact assessment and risk-based approach agreed with QA." },
      { title: "Risk assessment", text: "Function-level risk assessment that decides what needs scripted testing, unscripted testing or vendor evidence." },
      { title: "Requirements and traceability", text: "User and functional requirements written to be testable, with a live traceability matrix." },
      { title: "Qualification and testing", text: "IQ, OQ and PQ protocols, test execution, deviation handling and summary reports." },
      { title: "Part 11 and Annex 11 assessment", text: "Audit trail, e-signature, access, backup and record-retention checks with a remediation plan." },
      { title: "Periodic review and change control", text: "Keep systems in a validated state through upgrades, patches and vendor releases." },
    ],
    approach: [
      { title: "Assess", text: "Understand intended use, GxP impact and the critical functions that affect patient safety, product quality and data integrity." },
      { title: "Plan", text: "Agree a risk-based strategy with QA: what to test, how deeply, and what supplier evidence to reuse." },
      { title: "Verify", text: "Test critical functions rigorously, use lighter unscripted testing for the rest, and capture evidence as you go." },
      { title: "Release", text: "Summarise results, close deviations and hand over a system that is ready for inspection." },
      { title: "Maintain", text: "Change control, periodic review and regression packs keep the system validated release after release." },
    ],
    deliverables: [
      "Validation plan and risk assessment",
      "User and functional requirements",
      "Traceability matrix",
      "IQ / OQ / PQ protocols and reports",
      "Part 11 / Annex 11 assessment",
      "Validation summary report",
    ],
    standards: ["GAMP 5 (2nd ed.)", "FDA CSA", "21 CFR Part 11", "EU GMP Annex 11", "ICH E6(R3) GCP", "ALCOA+"],
    faq: [
      {
        q: "What is risk-based computer system validation?",
        a: "Risk-based validation scales the depth of testing and documentation to the risk a system function poses to patient safety, product quality and data integrity. Critical functions get rigorous scripted testing; low-risk functions rely on lighter testing and supplier evidence.",
      },
      {
        q: "What is the difference between CSV and CSA?",
        a: "Computer System Validation (CSV) is the established practice of proving a system is fit for its intended use. Computer Software Assurance (CSA), described in FDA guidance finalised in September 2025, applies the same goal with more emphasis on critical thinking, risk and unscripted testing, and less on documentation for its own sake.",
      },
      {
        q: "Can cloud and SaaS systems be validated?",
        a: "Yes. Validation covers the intended use in your environment: supplier assessment, configuration, critical workflows and a change-control process for vendor releases, so frequent updates do not mean full revalidation each time.",
      },
      {
        q: "Do AI and machine learning systems need validation in GxP?",
        a: "When AI influences GxP decisions or records, it needs a fit-for-purpose assurance approach: defined intended use, representative test data, performance criteria, human oversight and monitoring for drift once it is in use.",
      },
    ],
    relatedTerms: ["validation", "gxp", "csv", "csa", "gamp"],
    need: "A GxP system must be proven fit for use, without months of paperwork.",
    models: ["fixed-scope", "managed-service"],
    related: ["testing-as-a-service", "data-ai-consulting"],
    caseStudies: ["clinical-data-platform"],
    standardsTitle: "Standards we work to",
    ctaText: "Tell us about the system and your timeline. We reply with a short, risk-based plan.",
  },
  {
    slug: "testing-as-a-service",
    eyebrow: "Testing as a service",
    name: "Testing",
    title: "Testing as a service, from data pipelines to applications.",
    seoTitle: "Testing as a Service: Test Automation, Data and Regression Testing | AlfaCommit",
    description:
      "On-demand testing as a service for data platforms and business applications: test strategy, automation, regression, data and ETL testing, performance and GxP validation testing.",
    intro:
      "A dedicated test team when you need it, without hiring one. We plan, automate and run testing for data platforms and applications, and give you clear evidence of what works before every release.",
    highlights: [
      "Test strategy, planning and test management",
      "Automated regression for web apps and APIs",
      "Data, ETL and report testing",
      "Performance and reliability testing",
      "Validation test execution for GxP systems",
    ],
    problems: [
      { title: "Releases wait for manual testing", text: "Every release needs the same manual checks, so delivery slows down and testers burn out." },
      { title: "Data errors reach the business", text: "Pipelines and reports change without tests, and wrong numbers are found by users, not by the team." },
      { title: "No test team for peak periods", text: "Upgrades, migrations and go-lives need many testers for a few weeks, not a permanent hire." },
      { title: "Little evidence for auditors", text: "Results live in spreadsheets and screenshots, which is slow to review and hard to defend." },
    ],
    offers: [
      { title: "Test strategy and planning", text: "Risk-based test strategy, coverage targets, environments and test data plan." },
      { title: "Test automation", text: "Automated UI and API regression suites that run in your CI pipeline on every change." },
      { title: "Data and ETL testing", text: "Source-to-target reconciliation, data quality rules and report validation for warehouses and lakehouses." },
      { title: "Performance testing", text: "Load, stress and soak tests with clear limits before your users find them." },
      { title: "UAT and release support", text: "UAT planning, business tester coordination, defect triage and go/no-go evidence." },
      { title: "Validation test execution", text: "Scripted and unscripted GxP testing with good documentation practice and full traceability." },
    ],
    approach: [
      { title: "Assess", text: "Review the system, current testing, release cadence and biggest risks." },
      { title: "Plan", text: "Agree scope, priorities, tools and how results are reported." },
      { title: "Automate", text: "Build regression packs for the stable, high-value paths first." },
      { title: "Run", text: "Execute each release cycle, triage defects and report clearly." },
      { title: "Improve", text: "Grow coverage, remove flaky tests and shorten the time to release." },
    ],
    deliverables: [
      "Test strategy and plan",
      "Automated regression suites",
      "Data reconciliation checks",
      "Test execution reports",
      "Defect and risk dashboard",
      "Release sign-off evidence",
    ],
    standards: ["Risk-based testing", "ISO/IEC/IEEE 29119 principles", "CI/CD integration", "GxP test evidence"],
    faq: [
      {
        q: "What is testing as a service?",
        a: "Testing as a service means an external team plans, automates and runs your testing on demand, with agreed scope and reporting. You get testing capacity and expertise when you need it without building a permanent in-house team.",
      },
      {
        q: "Can you test data pipelines and reports, not just applications?",
        a: "Yes. Data testing covers source-to-target reconciliation, transformation rules, data quality checks and validating the numbers in reports and dashboards.",
      },
      {
        q: "Does testing as a service work for regulated pharma and biotech systems?",
        a: "Yes. For GxP systems, testing follows the validation plan, uses good documentation practice and produces traceable, reviewable evidence that QA can approve.",
      },
    ],
    relatedTerms: ["testing", "test automation", "qa"],
    need: "Releases wait for manual testing, or wrong numbers reach your users.",
    models: ["managed-service", "dedicated-team", "fixed-scope"],
    related: ["gxp-computer-system-validation", "application-development"],
    caseStudies: [],
    standardsTitle: "Standards we work to",
    ctaText: "Tell us about the system and your timeline. We reply with a short, risk-based plan.",
  },
];
