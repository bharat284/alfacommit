// One place for company details used across the site.
// Leave a value empty ("") to hide it on the site until it is confirmed.
export const site = {
  name: "AlfaCommit",
  url: "https://alfacommit.com",
  tagline: "Build. Run. Scale.",
  description:
    "AlfaCommit designs, builds, runs and modernizes data products and applications for pharma, clinical, finance, trading and education.",
  email: "connect@alfacommit.com",
  consultingEmail: "", // falls back to `email`
  phone: "+91 70755 04734",
  city: "Hyderabad, India",
  responseTime: "24 hours",
  legalLine: "", // e.g. "AlfaCommit Private Limited · CIN U00000TG2027PTC000000"
  // Contact form endpoint (e.g. Formspree, Netlify Forms, a serverless function).
  phoneHref: "tel:+917075504734",
  // Contact form service URL. Empty = show a contact card (email, call, WhatsApp) instead of a form.
  // FormSubmit was removed on 2026-12-23 because its activation kept failing.
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || "",
};
