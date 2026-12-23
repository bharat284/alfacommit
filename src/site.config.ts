// One place for company details used across the site.
// Leave a value empty ("") to hide it on the site until it is confirmed.
// Inbox the contact form posts to through FormSubmit (activated there); enquiries are also copied to `email`.
const formInbox = "prapatti284@gmail.com";

export const site = {
  name: "AlfaCommit",
  url: "https://alfacommit.com", // GUESS: domain planned, not yet registered
  tagline: "Build. Run. Scale.",
  description:
    "AlfaCommit designs, builds, runs and modernizes data products and applications for pharma, clinical, finance, trading and education.",
  email: "connect@alfacommit.com",
  formInbox,
  consultingEmail: "", // falls back to `email`
  phone: "+91 70755 04734",
  city: "Hyderabad, India",
  responseTime: "24 hours",
  legalLine: "", // e.g. "AlfaCommit Private Limited · CIN U00000TG2027PTC000000"
  // Contact form endpoint (e.g. Formspree, Netlify Forms, a serverless function).
  // Empty = the form opens the visitor's mail app addressed to `email`;
  // with no email either, the form is replaced by a call-us card.
  phoneHref: "tel:+917075504734",
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || `https://formsubmit.co/${formInbox}`,
};
