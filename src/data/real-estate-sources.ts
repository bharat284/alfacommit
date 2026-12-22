// Sources for the Hyderabad real estate AI case study. Checked 22 December 2026.
// Every market number on the page must point at one of these.
import type { CaseSource } from "./case-studies";

export const realEstateSources = {
  kfH1: {
    publisher: "Knight Frank India",
    title: "India Real Estate: Office and Residential Market, H1 2026",
    date: "July 2026",
    url: "https://www.knightfrank.co.in/site-assets/india-real-estate-office-and-residential-market-h1-2026-12927.pdf",
    note: "City summary tables.",
  },
  creMatrix: {
    publisher: "CRE Matrix, Housing Report H1 2026 (reported by AptLok)",
    title: "Hyderabad unsold housing stock rises 21 percent",
    date: "12 October 2026",
    url: "https://aptlok.com/newsroom/hyderabad/hyderabad-unsold-housing-stock-rises-21-percent-h1-2026-cre-matrix",
  },
  kf9m: {
    publisher: "Knight Frank India (reported by The Hans India)",
    title: "Hyderabad housing market logs best 9 months since 2018",
    date: "2026",
    url: "https://www.thehansindia.com/business/market-compass/hyderabad-housing-market-logs-best-9-months-since-2018-knight-frank-1129351",
  },
  anarockQ3: {
    publisher: "Anarock (reported by AptLok)",
    title: "Hyderabad Q3 2026: home sales up 15%, launches up 120%",
    date: "2026",
    url: "https://aptlok.com/newsroom/hyderabad/hyderabad-home-sales-rise-15-percent-q3-2026-anarock-launches-surge-120",
  },
  kpmgCx: {
    publisher: "KPMG in India",
    title: "India CX Report 2025: Residential real estate",
    date: "March 2025",
    url: "https://kpmg.com/in/en/insights/2025/03/india-cx-report-2025/real-estate/residential-real-estate.html",
    note: "National figures. Sample size is not stated on the page.",
  },
  hbrLeads: {
    publisher: "Oldroyd, McElheran and Elkington, Harvard Business Review, 2011 (reported by SmartCompany)",
    title: "Are you letting online leads go cold?",
    date: "4 July 2011",
    url: "https://www.smartcompany.com.au/marketing/20110704-are-you-letting-online-leads-go-cold/",
    note: "US companies across industries: 2,241 firms tested, and a separate set of 1.25 million leads.",
  },
  rera: {
    publisher: "ConstroFacilitator, citing the RERA implementation status report",
    title: "Telangana RERA has over 1,000 pending homebuyer complaints",
    date: "13 August 2026",
    url: "https://constrofacilitator.com/telangana-rera-has-over-1000-pending-homebuyer-complaints/",
  },
  anarockSurvey: {
    publisher: "Anarock",
    title: "Homebuyer Sentiment Survey, H1 2026",
    date: "2026",
    url: "https://websitemedia.anarock.com/media/Homebuyer_Sentiment_Survey_H1_2026_f9d723c6e5.pdf",
    note: "About 8,320 online respondents in 14 cities, January to June 2026.",
  },
  anarockAi: {
    publisher: "Storyboard18",
    title: "AI demand spurs real estate advertising to get 'search-ready'",
    date: "28 November 2025",
    url: "https://www.storyboard18.com/brand-marketing/ai-demand-spurs-real-estate-advertising-to-get-search-ready-84940.htm",
  },
  asbl: {
    publisher: "ASBL, sponsored press release (Business Standard / ANI)",
    title: "AI in real estate: ASBL sponsors Python Conference Hyderabad 2026",
    date: "7 April 2026",
    url: "https://www.business-standard.com/content/press-releases-ani/ai-in-real-estate-asbl-sponsors-python-conference-hyderabad-2026-126040700704_1.html",
  },
  eyCredai: {
    publisher: "EY-Parthenon and CREDAI",
    title: "GenAI could deliver up to 50% higher sales velocity for India's real estate sector",
    date: "June 2026",
    url: "https://www.ey.com/en_in/newsroom/2026/06/genai-could-deliver-up-to-50-percent-higher-sales-velocity-and-faster-launches-for-india-s-real-estate-sector-ey-parthenon-credai-report",
  },
  jll: {
    publisher: "JLL",
    title: "Ambition meets reality: navigating India's AI revolution in corporate real estate",
    date: "25 February 2026",
    url: "https://www.jll.com/en-in/insights/ambition-meets-reality-navigating-indias-ai-revolution-in-corporate-real-estate",
    note: "Global Real Estate Technology Survey 2025, over 1,000 decision-makers in 16 markets. Covers corporate real estate, not home sales.",
  },
  zillow: {
    publisher: "Zillow Group, filing with the US SEC",
    title: "Third quarter 2021 results and plan to wind down Zillow Offers",
    date: "2 November 2021",
    url: "https://www.sec.gov/Archives/edgar/data/1617640/000161764021000085/q32021991.htm",
  },
  pib: {
    publisher: "Press Information Bureau, Government of India",
    title: "Digital Personal Data Protection Rules, 2025: backgrounder",
    date: "17 November 2025",
    url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2190655",
  },
  consent: {
    publisher: "eGov Magazine (Elets)",
    title: "TRAI rules and DPDP Act set dual consent bars for marketing",
    date: "November 2026",
    url: "https://egov.eletsonline.com/2026/11/trai-rules-and-dpdp-act-set-dual-consent-bars-for-marketing/",
  },
  ksk: {
    publisher: "King Stubb & Kasiva",
    title: "Telangana RERA steps up enforcement on delays, misleading ads and unregistered projects",
    date: "11 June 2025",
    url: "https://ksandk.com/newsletter/telangana-rera-steps-delays-misleading-ads/",
  },
} satisfies Record<string, CaseSource>;

export type RealEstateSourceId = keyof typeof realEstateSources;
