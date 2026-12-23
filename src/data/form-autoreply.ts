// Auto-reply that FormSubmit emails to a visitor after they send the contact form
// (hidden field `_autoresponse`). FormSubmit only takes plain text here, so links are
// full URLs, which mail apps turn into clickable links. Keep each line readable on its own.
const u = "https://alfacommit.com";

export const formAutoReply = [
  "Thank you for contacting AlfaCommit. We have received your message and will reply within 24 hours.",
  "",
  "While you wait, here is a quick look at what we do. AlfaCommit builds data platforms, runs them day to day and advises on data and AI for teams in finance, pharma, clinical research, trading and education.",
  "",
  "Case studies:",
  `- One platform for every study, sample and scan (solution blueprint): ${u}/case-studies/clinical-data-platform/`,
  `- 66,695 clinical trials in one Power BI report (in-house project): ${u}/case-studies/clinical-trials-report/`,
  `- Bhav Scanner, 15 food commodities in one daily market view (client prototype): ${u}/case-studies/bhav-scanner/`,
  "",
  "Worth a read from our blog:",
  `- Stop wrestling with data: how AI gives your business its time back: ${u}/blog/stop-wrestling-with-data-ai-business-innovation/`,
  `- Why validation still hurts in pharma and biotech: ${u}/blog/risk-based-validation-testing-pharma-biotech/`,
  `- Does your AI prototype actually lead anywhere?: ${u}/blog/ai-prototype-to-production-pilot-purgatory/`,
  `- All articles: ${u}/blog/`,
  "",
  "Need us sooner? Call or WhatsApp +91 70755 04734, or write to connect@alfacommit.com.",
  "",
  "AlfaCommit | Build. Run. Scale. | " + u,
].join("\n");
