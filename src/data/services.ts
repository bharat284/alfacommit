import { specialistServices, type SpecialistService as Service } from "./specialist";

// Core services at /services/<slug>/. `allServices` also includes the specialist services.
export type { Service };

export const coreServices: Service[] = [
  {
    slug: "data-platform-engineering",
    eyebrow: "Build · Data platforms",
    name: "Data platforms",
    need: "Your data sits in many systems and nobody fully trusts the numbers.",
    title: "Data platforms your teams can trust.",
    seoTitle: "Data Platform Engineering: Pipelines, Warehouses and Lakehouses | AlfaCommit",
    description:
      "Data platform engineering: pipelines, integration, warehouses and lakehouses on AWS, Azure, Google Cloud, Databricks and Snowflake, with quality checks and lineage built in.",
    intro:
      "We bring scattered data into one governed place, with quality checks and lineage built in, so reports, analysts and AI all start from the same numbers.",
    highlights: ["Data engineering, pipelines and integration", "Warehouses, lakehouses and cloud platforms", "Data quality, lineage and access control"],
    problems: [
      { title: "Every team has its own version", text: "Sales, finance and operations report different numbers for the same question, and meetings are spent arguing about which is right." },
      { title: "Pipelines break quietly", text: "A source changes, a job half-finishes, and the first person to notice is the one reading the report." },
      { title: "Preparing data takes the time", text: "Analysts collect and clean files by hand each week, and have little time left to analyse." },
      { title: "The platform isn't ready for AI", text: "Data without owners, definitions or history is hard to reuse and risky to feed to a model." },
    ],
    offers: [
      { title: "Platform design", text: "Target architecture, tool choice, environments and cost controls sized to your workload." },
      { title: "Pipelines and integration", text: "Batch and streaming pipelines from applications, files, APIs and devices." },
      { title: "Warehouse and lakehouse", text: "Layered data models with shared definitions that business users recognise." },
      { title: "Data quality", text: "Automated checks at each step, with alerts that reach the right person before the report goes out." },
      { title: "Governance and access", text: "Lineage, a data catalogue, role-based access and retention rules." },
      { title: "Migration", text: "Move from older databases and scripts in stages, with old and new results reconciled." },
    ],
    approach: [
      { title: "Discover", text: "Agree the decisions the data must support, and map sources, owners and gaps." },
      { title: "Design", text: "Choose the architecture and define the first data product to deliver." },
      { title: "Build", text: "Deliver one useful slice end to end, then add sources in order of value." },
      { title: "Prove", text: "Reconcile against source systems and have business users confirm the numbers." },
      { title: "Run", text: "Monitor jobs, quality and cost, and hand over or keep running it with you." },
    ],
    deliverables: ["Architecture and data model", "Pipelines as version-controlled code", "Automated data quality checks", "Data catalogue and lineage", "Monitoring and cost dashboards", "Runbook and handover sessions"],
    standards: ["AWS", "Microsoft Azure", "Google Cloud", "Databricks", "Snowflake", "PostgreSQL", "Apache Spark", "Airflow", "dbt", "Kafka"],
    standardsTitle: "Tools we work with",
    faq: [
      { q: "Do we need a data warehouse or a lakehouse?", a: "A warehouse suits structured data and reporting. A lakehouse also handles files, images and machine learning on the same platform. The right choice depends on your data types, team skills and budget, so we compare both against your real workload." },
      { q: "Can you work with the cloud we already use?", a: "Yes. We work on AWS, Microsoft Azure and Google Cloud, and start from the services you already pay for before we suggest anything new." },
      { q: "Do we have to replace everything at once?", a: "No. We deliver one useful data product first and run it beside the existing system. The rest moves in stages once the numbers match." },
    ],
    relatedTerms: ["data foundations", "data governance", "data operations"],
    models: ["fixed-scope", "dedicated-team"],
    related: ["analytics-business-intelligence", "application-management"],
    caseStudies: ["clinical-data-platform"],
    ctaText: "Tell us which numbers you need to trust and where the data lives today.",
  },
  {
    slug: "analytics-business-intelligence",
    eyebrow: "Build · Analytics",
    name: "Analytics and BI",
    need: "Leaders wait days for reports, or have too many dashboards and no answers.",
    title: "Dashboards that answer the question you asked.",
    seoTitle: "Analytics and Business Intelligence: Power BI and Tableau | AlfaCommit",
    description:
      "Analytics and BI services: Power BI and Tableau dashboards, KPI definitions, semantic models and automated reporting for finance, pharma, clinical, trading and education teams.",
    intro:
      "We start from the decision, not the chart. You get a small set of reports people open every week, built on definitions everyone has agreed.",
    highlights: ["Power BI, Tableau and enterprise analytics", "KPI definitions and semantic models", "Automated management reporting"],
    problems: [
      { title: "Reports are built by hand", text: "The same spreadsheet is rebuilt every month, and one wrong formula can go unnoticed for a long time." },
      { title: "Many dashboards, few users", text: "Reports pile up, but people still ask an analyst because they can't find or trust the answer." },
      { title: "One KPI, several meanings", text: "Teams calculate the same measure differently, so comparisons between them don't hold." },
      { title: "Slow reports", text: "Pages take so long to load that people export to a spreadsheet and work there instead." },
    ],
    offers: [
      { title: "KPI and metric design", text: "Agreed definitions, owners and targets for the measures that matter." },
      { title: "Dashboards and reports", text: "Clear Power BI and Tableau reports for leadership, managers and daily operations." },
      { title: "Semantic models", text: "One shared layer of measures, so every report gives the same answer." },
      { title: "Report automation", text: "Scheduled refresh, distribution and alerts in place of manual reporting." },
      { title: "Performance tuning", text: "Faster models and pages for reports that people have stopped using." },
      { title: "Training and adoption", text: "Short sessions that help teams read, use and extend their own reports." },
    ],
    approach: [
      { title: "Ask", text: "List the decisions each audience makes and what they need to see to make them." },
      { title: "Define", text: "Agree measures, sources and owners in plain language." },
      { title: "Sketch", text: "Review a simple mock-up with users before any report is built." },
      { title: "Build", text: "Model the data, build the report and check it against known figures." },
      { title: "Adopt", text: "Train users, watch what gets used and retire what doesn't." },
    ],
    deliverables: ["KPI dictionary", "Report mock-ups", "Dashboards and reports", "Shared semantic model", "Refresh and access set-up", "User guide and training"],
    standards: ["Power BI", "Tableau", "Grafana", "Snowflake", "Databricks", "PostgreSQL", "Python"],
    standardsTitle: "Tools we work with",
    faq: [
      { q: "Should we use Power BI or Tableau?", a: "Both are strong. Power BI often suits companies already on Microsoft 365 and Azure. Tableau suits teams that explore data visually and use mixed platforms. We look at your licences, skills and data sources before recommending one." },
      { q: "Can you improve the reports we already have?", a: "Yes. We review usage, speed and definitions, then fix, merge or retire reports before we build new ones." },
      { q: "Do we need a data warehouse first?", a: "Not always. A few reports can start from existing sources. When several teams share measures or the data volume grows, a warehouse makes reports faster and more consistent." },
    ],
    relatedTerms: ["analytics"],
    models: ["fixed-scope", "dedicated-team", "managed-service"],
    related: ["data-platform-engineering", "data-ai-consulting"],
    caseStudies: ["clinical-trials-report", "bhav-scanner"],
    ctaText: "Send us the question your reports can't answer today. We'll show you how we would approach it.",
  },
  {
    slug: "application-development",
    eyebrow: "Build · Applications",
    name: "Application development",
    need: "A key process runs on spreadsheets and email, or you have a product idea to launch.",
    title: "Applications built with the people who use them.",
    seoTitle: "Custom Application Development: Web Apps, APIs and Automation | AlfaCommit",
    description:
      "Custom software product development: web applications, APIs and workflow automation, from product ownership and UX design to testing, release and support.",
    intro:
      "From first idea to live product, one team covers product ownership, design, development, testing and release. Your users see working software early and shape what comes next.",
    highlights: ["Web applications and APIs", "Workflow automation", "Product ownership, UX and agile delivery"],
    problems: [
      { title: "The process lives in spreadsheets", text: "Work is tracked in files and inboxes, so status is unclear and steps get missed." },
      { title: "Business and IT talk past each other", text: "Requirements are written once, read differently, and the gap shows up at the end." },
      { title: "Systems don't talk to each other", text: "People copy data from one screen to another, which is slow and causes errors." },
      { title: "The idea is stuck at prototype", text: "A demo impressed everyone, but security, data and support were never worked out." },
    ],
    offers: [
      { title: "Product discovery", text: "Users, goals and a first release small enough to ship and useful enough to matter." },
      { title: "UX and UI design", text: "Clickable designs tested with real users before development starts." },
      { title: "Web application development", text: "Secure, responsive applications built on proven, widely used technology." },
      { title: "APIs and integration", text: "Connect your applications, data platform and partner systems." },
      { title: "Workflow automation", text: "Replace manual hand-offs with approvals, reminders and a clear history." },
      { title: "AI features", text: "Search, summaries and assistants, with evaluation and human review where it counts." },
    ],
    approach: [
      { title: "Discover", text: "Watch how the work is done today and agree what the first release must change." },
      { title: "Design", text: "Turn it into screens and a technical design, and test both early." },
      { title: "Build", text: "Deliver in short cycles, with a working demo at the end of each one." },
      { title: "Launch", text: "Test, train users, migrate data and release with a way back if needed." },
      { title: "Improve", text: "Use feedback and usage data to decide what to build next." },
    ],
    deliverables: ["Product backlog and roadmap", "Clickable design", "Working application and source code", "Automated tests", "Release pipeline", "User and support documentation"],
    standards: ["React", "Python", "FastAPI", "PostgreSQL", "Docker", "Kubernetes", "Figma", "Jira"],
    standardsTitle: "Tools we work with",
    faq: [
      { q: "Can you take over an application someone else built?", a: "Yes. We start with a short review of the code, infrastructure and known problems. You then get a clear view of the risks and the first fixes before we take on any change." },
      { q: "Should we build custom software or buy a product?", a: "Buy when a standard product fits most of the process. Build when the process is what sets you apart, or when connecting several products would cost more. We compare both before recommending a build." },
      { q: "How are our people involved?", a: "Your users review designs and working software in every cycle, and one person on your side makes the priority decisions." },
    ],
    relatedTerms: ["prototype", "proof of concept", "use cases"],
    models: ["dedicated-team", "fixed-scope"],
    related: ["application-management", "testing-as-a-service"],
    caseStudies: ["bhav-scanner", "clinical-data-platform"],
    ctaText: "Describe the process or product you have in mind. We'll suggest a sensible first release.",
  },
  {
    slug: "application-management",
    eyebrow: "Operations · Application run management",
    name: "Application management",
    need: "A live system needs dependable daily care, and your team is always firefighting.",
    title: "Keep business-critical applications running.",
    seoTitle: "Application Management Services: Support, Monitoring and SLAs | AlfaCommit",
    description:
      "Application run management: support, monitoring, incident, problem and change management, releases and continual improvement for applications and data platforms.",
    intro:
      "We look after your applications and data platforms day to day: watching, fixing, releasing and improving, to service levels we agree with you.",
    highlights: ["Application support and service management", "Monitoring, SLA and performance management", "Release, enhancement and upgrade management"],
    problems: [
      { title: "The same incidents come back", text: "Each outage is fixed quickly, but nobody has time to find the cause." },
      { title: "Developers do the support", text: "Your best builders spend their week on tickets, and the roadmap slips." },
      { title: "Users report problems first", text: "Without monitoring, the team learns about a failure from an angry email." },
      { title: "Knowledge sits with one person", text: "When that person is on leave, a small problem becomes a long outage." },
    ],
    offers: [
      { title: "Application support", text: "A clear way to raise, prioritise, resolve and report on user issues." },
      { title: "Monitoring and alerting", text: "Health, performance and job checks that warn us before users notice." },
      { title: "Incident and problem management", text: "Fast recovery first, then root-cause analysis so it doesn't return." },
      { title: "Change and release management", text: "Planned, tested releases and upgrades with a record of every change." },
      { title: "Data pipeline operations", text: "Daily loads and reports watched, rerun and reconciled." },
      { title: "Continual improvement", text: "A ranked list of fixes for reliability, speed and cloud cost." },
    ],
    approach: [
      { title: "Assess", text: "Review the system, open issues, documents and what the business needs from it." },
      { title: "Transition", text: "Learn from your team, write the runbooks and set up monitoring." },
      { title: "Shadow", text: "Work alongside the current team until both sides are confident." },
      { title: "Run", text: "Take over daily operation and report against the agreed service levels." },
      { title: "Improve", text: "Remove repeat incidents and agree the next improvements at each review." },
    ],
    deliverables: ["Service definition and service levels", "Runbooks and knowledge base", "Monitoring dashboards", "Service performance reports", "Root-cause reports", "Improvement plan"],
    standards: ["Incident management", "Problem management", "Change management", "Service level reporting", "Runbooks", "Root-cause analysis"],
    standardsTitle: "Practices we follow",
    faq: [
      { q: "What is application run management?", a: "Application run management is the day-to-day care of a live application: monitoring, user support, incident and problem handling, releases and small improvements, delivered to agreed service levels." },
      { q: "Can you support an application you didn't build?", a: "Yes. We begin with an assessment and a transition period, in which we learn the system from your team or current provider and write down how it runs." },
      { q: "Which support hours do you offer?", a: "Support hours and response targets are agreed for each system, based on how critical it is and when your users work." },
    ],
    relatedTerms: ["operations", "operating model"],
    models: ["managed-service", "dedicated-team"],
    related: ["testing-as-a-service", "data-platform-engineering"],
    caseStudies: ["clinical-data-platform"],
    ctaText: "Tell us which system you need looked after and what goes wrong most often.",
  },
  {
    slug: "data-ai-consulting",
    eyebrow: "Consulting · Data and AI",
    name: "Data and AI consulting",
    need: "You need an independent view before you commit a budget.",
    title: "Clear advice before you invest.",
    seoTitle: "Data and AI Consulting: Strategy, Architecture and Governance | AlfaCommit",
    description:
      "Short, fixed-scope data and AI consulting: strategy and roadmap, architecture review, platform health check, and governance and compliance for regulated industries.",
    intro:
      "Short engagements led by senior people who have built and run data platforms. You finish with a decision and a plan, whether or not we do the work that follows.",
    highlights: ["Data and AI strategy", "Architecture review and platform health check", "Governance and compliance"],
    problems: [
      { title: "Many ideas, no order", text: "Every department has an AI idea, and there is no shared way to choose which comes first." },
      { title: "Advice comes from the seller", text: "Tool recommendations arrive from the people who sell the tools." },
      { title: "Costs grow, value doesn't", text: "Cloud bills rise each quarter, and nobody can say which part is worth it." },
      { title: "Pilots never reach production", text: "Proofs of concept end with a presentation, because data, ownership and risk were left for later." },
    ],
    offers: [
      { title: "Data and AI strategy", text: "A 12 to 18 month roadmap: where data creates value, what to build first, the team and the budget. 3 to 4 weeks." },
      { title: "Architecture review", text: "An independent review of platform design, cloud set-up and tool choices against your goals. 2 weeks." },
      { title: "Platform health check", text: "A study of jobs, failures and cloud costs, with fixes ranked by impact. 2 weeks." },
      { title: "Governance and compliance", text: "Lineage, access control and audit trails for regulated work. 3 to 6 weeks." },
      { title: "Advisory retainer", text: "Regular time with a senior consultant for reviews, decisions and second opinions." },
      { title: "Embedded expert", text: "An architect or product owner who works as part of your team." },
    ],
    approach: [
      { title: "Call", text: "A free 30-minute discovery call to understand your goals and constraints." },
      { title: "Assess", text: "Interviews and a review of systems and data, with quick wins noted along the way." },
      { title: "Weigh", text: "Compare the options on value, effort, risk and cost." },
      { title: "Recommend", text: "Present a clear recommendation with the reasons and the assumptions behind it." },
      { title: "Plan", text: "Leave a roadmap you can act on with your own team or with ours." },
    ],
    deliverables: ["Findings report", "Prioritised roadmap", "Business case", "Target architecture", "Risk list", "Controls design"],
    standards: ["Fixed-scope assessment", "Advisory retainer", "Embedded architect", "Embedded product owner"],
    standardsTitle: "Ways to take our advice",
    faq: [
      { q: "How long does a data and AI strategy take?", a: "About 3 to 4 weeks. It ends with a 12 to 18 month roadmap, a business case and a list of priorities." },
      { q: "Do we have to use AlfaCommit to build what you recommend?", a: "No. The plan is written so that your own team or another partner can carry it out." },
      { q: "What do you need from us?", a: "Time with the people who own the decisions and the systems, access to existing documents, and one contact who can answer questions quickly." },
    ],
    relatedTerms: ["ai strategy", "ai readiness", "ai adoption"],
    models: ["fixed-scope", "dedicated-team"],
    related: ["data-platform-engineering", "gxp-computer-system-validation"],
    caseStudies: ["clinical-data-platform"],
    ctaText: "Tell us about the decision you need to make and when you need to make it.",
  },
];

export const allServices: Service[] = [...coreServices, ...specialistServices];
export const serviceBySlug = (slug: string): Service => {
  const s = allServices.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
};
