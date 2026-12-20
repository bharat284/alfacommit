// AlfaCommit Research: sources and report metadata.
// Every number on the research pages must point at one of these sources.
// Numbers are copied from the public pages linked below (checked 20 December 2026).
// Where a figure is derived or approximate, the chart says so in its note.

export interface Source {
  id: string;
  publisher: string;
  title: string;
  date: string;
  url: string;
  sample?: string;
}

export const sources: Record<string, Source> = {
  gartnerAiReady: {
    id: "gartnerAiReady",
    publisher: "Gartner",
    title: "Lack of AI-Ready Data Puts AI Projects at Risk (press release)",
    date: "26 Feb 2025",
    url: "https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk",
    sample: "Survey of 1,203 data management leaders, July 2024",
  },
  gartnerDq: {
    id: "gartnerDq",
    publisher: "Gartner",
    title: "Data Quality: Best Practices for Accurate Insights",
    date: "2020 research, page checked Dec 2026",
    url: "https://www.gartner.com/en/data-analytics/topics/data-quality",
  },
  precisely2026: {
    id: "precisely2026",
    publisher: "Precisely and Drexel University LeBow College of Business",
    title: "2026 State of Data Integrity and AI Readiness",
    date: "Jan 2026",
    url: "https://www.lebow.drexel.edu/sites/default/files/2026-01/lebow-precisely-state-data-integrity-ai-readiness-2026.pdf",
    sample: "505 data and analytics leaders at large companies (US, UK, France, Germany), fielded H2 2025",
  },
  hbrDq: {
    id: "hbrDq",
    publisher: "Harvard Business Review (via Becker's Hospital Review)",
    title: "Only 3% of companies have data that passes quality standards tests",
    date: "2017",
    url: "https://beckershospitalreview.com/healthcare-information-technology/only-3-of-companies-have-data-that-passes-quality-standards-tests-study-finds.html",
    sample: "75 companies, last 100 records per department",
  },
  bisBcbs239: {
    id: "bisBcbs239",
    publisher: "Basel Committee on Banking Supervision (BIS)",
    title: "Progress in adopting the Principles for effective risk data aggregation and risk reporting",
    date: "28 Nov 2023",
    url: "https://www.securitiesfinancetimes.com/securitieslendingnews/regulationarticle.php?article_id=226673",
    sample: "31 global systemically important banks (G-SIBs)",
  },
  fdaWarning: {
    id: "fdaWarning",
    publisher: "Rathore et al., Journal of Pharmaceutical Innovation",
    title: "FDA Warning Letters: A Retrospective Analysis of Letters Issued to Pharmaceutical Companies from 2010–2020",
    date: "2022",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9377664",
    sample: "CDER CGMP warning letters to drug manufacturers, 2010–2020",
  },
  boeFca2024: {
    id: "boeFca2024",
    publisher: "Bank of England and FCA",
    title: "Artificial intelligence in UK financial services – 2024",
    date: "21 Nov 2024",
    url: "https://www.bankofengland.co.uk/report/2024/artificial-intelligence-in-uk-financial-services-2024",
    sample: "118 UK financial services firms",
  },
  mckinsey2025: {
    id: "mckinsey2025",
    publisher: "McKinsey & Company",
    title: "The state of AI in 2025: Agents, innovation, and transformation",
    date: "2025",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025",
    sample: "1,993 participants in 105 nations, fielded Jun–Jul 2025",
  },
  mckinsey2026: {
    id: "mckinsey2026",
    publisher: "McKinsey & Company",
    title: "The state of AI in 2026: On the road to ROI",
    date: "25 Aug 2026",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
    sample: "1,719 participants in 97 nations, fielded May–Jun 2026",
  },
  stanford2025: {
    id: "stanford2025",
    publisher: "Stanford HAI",
    title: "AI Index 2025: State of AI in 10 Charts",
    date: "Apr 2025",
    url: "https://hai.stanford.edu/news/ai-index-2025-state-of-ai-in-10-charts",
  },
  census2026: {
    id: "census2026",
    publisher: "U.S. Census Bureau",
    title: "Large Firms With at Least 20 Employees Biggest AI Users (Business Trends and Outlook Survey)",
    date: "May 2026",
    url: "https://census.gov/library/stories/2026/05/ai-use-businesses.html",
    sample: "Nationally representative U.S. business survey, reading for 3 May 2026",
  },
  mckinseyLs: {
    id: "mckinseyLs",
    publisher: "McKinsey & Company",
    title: "Scaling gen AI in the life sciences industry",
    date: "10 Jan 2025",
    url: "https://www.mckinsey.com/industries/life-sciences/our-insights/scaling-gen-ai-in-the-life-sciences-industry",
    sample: "100+ pharma and medtech leaders, late summer 2024",
  },
  deloitteLshc: {
    id: "deloitteLshc",
    publisher: "Deloitte",
    title: "State of AI in the Enterprise: Life Sciences and Health Care",
    date: "2026",
    url: "https://www.deloitte.com/content/dam/assets-shared/docs/about/2026/state-of-ai-lshc.pdf",
    sample: "378 life sciences and health care leaders (of 3,235), Aug–Sep 2025",
  },
  gartnerAgentic: {
    id: "gartnerAgentic",
    publisher: "Gartner",
    title: "Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027",
    date: "25 Jun 2025",
    url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
    sample: "Poll of 3,412 webinar attendees, Jan 2025",
  },
  gartnerGenAiPoc: {
    id: "gartnerGenAiPoc",
    publisher: "Gartner",
    title: "Gartner Predicts 30% of Generative AI Projects Will Be Abandoned After Proof of Concept By End of 2025",
    date: "29 Jul 2024",
    url: "https://www.gartner.com/en/newsroom/press-releases/2024-07-29-gartner-predicts-30-percent-of-generative-ai-projects-will-be-abandoned-after-proof-of-concept-by-end-of-2025",
  },
  gartnerProd: {
    id: "gartnerProd",
    publisher: "Gartner",
    title: "Gartner Survey Finds Generative AI Is Now the Most Frequently Deployed AI Solution in Organizations",
    date: "7 May 2024",
    url: "https://www.gartner.com/en/newsroom/press-releases/2024-05-07-gartner-survey-finds-generative-ai-is-now-the-most-frequently-deployed-ai-solution-in-organizations",
    sample: "644 organizations in the US, Germany and UK, Q4 2023",
  },
  idcLenovo: {
    id: "idcLenovo",
    publisher: "IDC with Lenovo (reported by CIO.com)",
    title: "88% of AI pilots fail to reach production — but that's not all on IT",
    date: "25 Mar 2025",
    url: "https://www.cio.com/article/3850763/88-of-ai-pilots-fail-to-reach-production-but-thats-not-all-on-it.html",
  },
  spGlobal2025: {
    id: "spGlobal2025",
    publisher: "S&P Global Market Intelligence (reported by CIO Dive)",
    title: "AI project failure rates are on the rise",
    date: "14 Mar 2025",
    url: "https://www.ciodive.com/news/AI-project-fail-data-SPGlobal/742590/",
    sample: "1,000+ respondents in North America and Europe",
  },
  mitNanda: {
    id: "mitNanda",
    publisher: "MIT NANDA, The GenAI Divide (reported by Fortune)",
    title: "MIT report: 95% of generative AI pilots at companies are failing",
    date: "18 Aug 2025",
    url: "https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/",
    sample: "150 leader interviews, 350-employee survey, 300 public deployments",
  },
};

export interface ReportMeta {
  slug: string;
  eyebrow: string;
  title: string;
  lead: string;
  headline: { value: string; label: string };
  description: string;
}

export const reports: ReportMeta[] = [
  {
    slug: "data-quality",
    eyebrow: "Report 01 · Data quality",
    title: "Clean data is still the exception, not the rule",
    lead: "Most organizations say their data is ready for AI. The same surveys show that quality, governance and measurement are still the biggest gaps.",
    headline: { value: "63%", label: "of organizations lack, or are unsure they have, AI-ready data practices (Gartner)" },
    description: "Research report with charts on data quality and data readiness for AI, with a lens on finance, banking and pharma. Every number cited to Gartner, BIS, Precisely/Drexel and peer-reviewed sources.",
  },
  {
    slug: "ai-adoption",
    eyebrow: "Report 02 · AI adoption",
    title: "AI adoption: what is real, and what is still hype",
    lead: "Nearly every large company now says it uses AI. Far fewer have scaled it, and only about 6% see a big effect on profit.",
    headline: { value: "6%", label: "of organizations are AI high performers with 5%+ of EBIT from AI (McKinsey)" },
    description: "Research report with charts comparing AI adoption claims with scaled use and financial impact, with finance and life sciences breakdowns. Sources: McKinsey, Stanford HAI, U.S. Census Bureau, Bank of England.",
  },
  {
    slug: "poc-to-production",
    eyebrow: "Report 03 · Pilot to production",
    title: "From proof of concept to production: where AI projects stall",
    lead: "Building a demo is easy. Getting it into production, and keeping it there, is where most AI work is lost.",
    headline: { value: "4 of 33", label: "AI proofs of concept reached production (IDC)" },
    description: "Research report with charts on AI proof-of-concept, pilot and MVP conversion to production. Sources: Gartner, IDC, S&P Global, MIT NANDA, Deloitte.",
  },
];
