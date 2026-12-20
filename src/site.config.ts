// One place for company details used across the site.
// Values in [BRACKETS] are placeholders still to be confirmed.
export const site = {
  name: "AlfaCommit",
  url: "https://alfacommit.com", // GUESS: domain planned, not yet registered
  tagline: "Build. Run. Scale.",
  description:
    "AlfaCommit designs, builds, runs and modernizes data products and applications for pharma, clinical, finance, trading and education.",
  email: "[hello@alfacommit.com]",
  consultingEmail: "[consulting@alfacommit.com]",
  phone: "[+91 PHONE NUMBER]",
  city: "[CITY, INDIA]",
  responseTime: "[RESPONSE TIME]",
  legalLine: "[REGISTERED COMPANY NAME · CIN]",
  // Contact form endpoint (e.g. Formspree, Netlify Forms, a serverless function).
  // Empty = the form opens the visitor's mail app addressed to `email`.
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? "",
};
