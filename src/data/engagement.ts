// The three ways to work with AlfaCommit. Used on /engagement-models/, the home page and the service pages.
export type ModelId = "fixed-scope" | "dedicated-team" | "managed-service";

export interface EngagementModel {
  id: ModelId;
  name: string;
  short: string;
  bestFor: string;
  goodFit: string[];
  /** Rows of the comparison table. */
  compare: { scope: string; payment: string; change: string; yourPart: string; ends: string };
  /** What makes the price go up or down. */
  priceDrivers: string[];
  /** Confirmed starting price, e.g. "From ₹X". Empty = not shown. */
  startingPrice: string;
}

export const compareRows: { key: keyof EngagementModel["compare"]; label: string }[] = [
  { key: "scope", label: "What we agree first" },
  { key: "payment", label: "How you pay" },
  { key: "change", label: "When things change" },
  { key: "yourPart", label: "Your part" },
  { key: "ends", label: "How it ends" },
];

export const engagementModels: EngagementModel[] = [
  {
    id: "fixed-scope",
    name: "Fixed scope",
    short: "A defined result for an agreed price and date.",
    bestFor: "You know what you need, and it has a clear finish line.",
    goodFit: [
      "An assessment, architecture review or roadmap",
      "A first release with known requirements",
      "A migration, a validation package or a set of reports",
    ],
    compare: {
      scope: "Deliverables, acceptance criteria, timeline and price",
      payment: "An agreed price, split across milestones",
      change: "A written change request, priced before work starts",
      yourPart: "A decision maker, and quick answers during reviews",
      ends: "You accept the deliverables and we hand over",
    },
    priceDrivers: ["Number and complexity of deliverables", "Systems and data sources involved", "Compliance and validation needs", "Delivery date"],
    startingPrice: "",
  },
  {
    id: "dedicated-team",
    name: "Dedicated team",
    short: "A team that works only on your product, to your priorities.",
    bestFor: "The work is ongoing and priorities will move as you learn.",
    goodFit: [
      "A product with a growing backlog",
      "Extra data, development or testing capacity",
      "An embedded architect or product owner",
    ],
    compare: {
      scope: "Roles, team size, working rhythm and goals",
      payment: "A monthly fee based on the roles in the team",
      change: "You reorder the backlog at each planning session",
      yourPart: "A product owner on your side, or one of ours",
      ends: "Planned handover of code, documents and knowledge",
    },
    priceDrivers: ["Roles and seniority", "Team size", "Length of the engagement", "Overlap with your working hours"],
    startingPrice: "",
  },
  {
    id: "managed-service",
    name: "Managed service",
    short: "We run your applications or data platform to agreed service levels.",
    bestFor: "The system is live and the business depends on it every day.",
    goodFit: [
      "Application support and monitoring",
      "Data pipelines and reports that must arrive on time",
      "Release cycles, upgrades and regression testing",
    ],
    compare: {
      scope: "Systems covered, support hours and service levels",
      payment: "A monthly fee based on what we cover",
      change: "Small enhancements are planned; larger ones are scoped separately",
      yourPart: "Access, a service owner and a regular review",
      ends: "Planned transition to your team or another provider",
    },
    priceDrivers: ["Number and criticality of systems", "Support hours", "Response and resolution targets", "Volume of incidents and changes"],
    startingPrice: "",
  },
];

/** What happens from first contact to live work. */
export const startSteps: { title: string; text: string }[] = [
  { title: "Discovery call", text: "A free 30-minute call with a senior consultant about your goals, systems and constraints." },
  { title: "Scope", text: "We look at the need in more detail and recommend a model. If a short assessment should come first, we say so." },
  { title: "Proposal", text: "A written proposal with scope, team, timeline, assumptions and price, so you can compare it fairly." },
  { title: "Kick-off", text: "We agree people, access, meetings and how progress is reported, then start with the first priority." },
  { title: "Review", text: "Regular demos or service reviews show what is done, what is next and what needs your decision." },
];

export const engagementFaq: { q: string; a: string }[] = [
  {
    q: "How much does a project cost?",
    a: "It depends on the scope, the systems involved, the team and any compliance needs. After the discovery call we give you a written proposal with the price and the assumptions behind it.",
  },
  {
    q: "Which engagement model should I choose?",
    a: "Choose fixed scope when the result is clear, a dedicated team when priorities will keep moving, and a managed service when a live system needs reliable daily care. If you are not sure, a short fixed-scope assessment is a sensible first step.",
  },
  {
    q: "Can we move from one model to another?",
    a: "Yes. A common path is a fixed-scope assessment, then a dedicated team to build, then a managed service once the system is live. Each step is agreed separately.",
  },
  {
    q: "How long does a consulting engagement take?",
    a: "An architecture review or platform health check takes about 2 weeks, a data and AI strategy 3 to 4 weeks, and governance and compliance work 3 to 6 weeks.",
  },
];
