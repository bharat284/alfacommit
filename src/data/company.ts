// Company facts for the About page and the home page introduction.
// Lists left empty stay hidden on the site. Only add people, quotes and results that are confirmed and approved.
import type { ModelId } from "./engagement";

export const company = {
  heading: "Consultants who build software and run it.",
  intro:
    "AlfaCommit is a team of consultants experienced in software product development and operations. We are software engineers bringing 15 years of experience across education, search engines, pharmaceuticals, finance, design and build, and sports.",
  vision:
    "Our vision is to give companies world-class solutions, built with quality.",
  coCreate:
    "We create solutions and products with the business, not only for it. In the era of AI, business and technology teams can work side by side and grow together, with no gap in understanding between them.",
  process: "People and process push the progress. We agree who decides, how we work and how progress is reported before the building starts.",
};

/** Roles on the team. */
export const roles: { name: string; text: string }[] = [
  { name: "Product owners", text: "Turn business goals into a clear, ordered backlog." },
  { name: "Architects", text: "Choose a design that fits your scale, risk and budget." },
  { name: "UI/UX designers", text: "Shape screens around how people do their work." },
  { name: "Software developers", text: "Build the applications, APIs and automation." },
  { name: "Data engineers", text: "Build the pipelines, models and data platforms." },
  { name: "Analysts", text: "Connect the data and the requirements to decisions." },
  { name: "Testing specialists", text: "Prove that it works before your users rely on it." },
  { name: "DevOps engineers", text: "Automate releases and keep the service healthy." },
];

export const experienceDomains = ["Pharmaceutical", "Finance", "Education", "Search engines", "Design and build", "Sports"];

/** Team profiles: name and specialty only. List only people who have agreed. `photo` is a path in public/ (the Gaja mascot, one pose per role); without it, initials are shown. */
export interface Leader { name: string; role: string; bio?: string; photo?: string; linkedin?: string; /** Shown first, as the minds behind the company. */ lead?: boolean }
export const leaders: Leader[] = [
  { name: "Heena Jain", role: "Partner, mobile app development specialist", photo: "/team/gaja-role-mobile.svg", lead: true },
  { name: "Bharat Das", role: "Founder and Partner", photo: "/team/gaja-role-founder.svg", lead: true },
  { name: "Srinivas Kadakanchi", role: "Architect", photo: "/team/gaja-role-architect.svg" },
  { name: "Velpula Achyuth Yadav", role: "UI/UX designer and product planner", photo: "/team/gaja-role-uiux.svg" },
  { name: "Gaurav Chouhan", role: "Full stack developer", photo: "/team/gaja-role-fullstack.svg" },
  { name: "Abhishek Das", role: "Data engineer", photo: "/team/gaja-role-dataengineer.svg" },
  { name: "Vidhya Lahari", role: "Data analyst", photo: "/team/gaja-role-dataanalyst.svg" },
  { name: "Biswajit Jayasingh", role: "Testing and validation specialist", photo: "/team/gaja-role-testing.svg" },
  { name: "Raseswari Pati", role: "ServiceNow consultant", photo: "/team/gaja-role-servicenow.svg" },
];

/** Approved client quotes only. The section appears when the first quote is added. */
export interface Testimonial { quote: string; name: string; role: string; company?: string }
export const testimonials: Testimonial[] = [];

/** Delivered projects with a measured outcome. The section appears when the first one is added. */
export interface Delivery { client: string; domain: string; work: string; outcome: string; model?: ModelId }
export const deliveries: Delivery[] = [];
