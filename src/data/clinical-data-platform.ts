// Copy for the clinical data platform case study. The numbers on the app screens
// come from case-study-data.json (synthetic; see scripts/build-case-study-data.mjs).
import type { CaseSource } from "./case-studies";

export const sections = [
  { id: "problem", label: "The problem" },
  { id: "data", label: "Data brought together" },
  { id: "design", label: "How it fits together" },
  { id: "plan", label: "Plan to deployment" },
  { id: "walkthrough", label: "App walkthrough" },
  { id: "access", label: "Who sees what" },
  { id: "success", label: "Measuring success" },
];

export const pieces = [
  { need: "Which trials enrolled these patients", where: "Trial management system, protocol library", owner: "Clinical operations" },
  { need: "Diagnosis, stage, treatment arm", where: "Clinical database", owner: "Data management" },
  { need: "PD-L1, EGFR and ALK status", where: "Central lab files", owner: "Biomarker operations" },
  { need: "ctDNA at baseline and week 6", where: "Genomics vendor portal", owner: "Translational science" },
  { need: "Tumour measurements and scans", where: "Imaging vendor archive", owner: "Imaging group" },
  { need: "Whether any plasma is left to test", where: "LIMS and biobank", owner: "Sample management" },
  { need: "Progression dates used in the study report", where: "Statistics environment", owner: "Biostatistics" },
];

export const sources7 = [
  { name: "Studies", from: "Trial management system, protocol library", standard: "SDTM trial design datasets", key: "Study ID", trap: "The same study is filed under a protocol number, a compound code and a nickname." },
  { name: "Subjects", from: "Clinical database (EDC)", standard: "SDTM DM, ADaM ADSL", key: "Unique subject ID", trap: "A person who rolls into an extension study gets a second ID and is counted twice." },
  { name: "Indications", from: "Clinical database, medical coding", standard: "MedDRA, NCI Thesaurus", key: "Subject and diagnosis", trap: "“NSCLC” and “lung adenocarcinoma” sit at different levels, so a plain text search misses people." },
  { name: "Biomarkers", from: "Central labs, genomics vendors, pathology", standard: "SDTM LB, GF and MI; LOINC", key: "Subject, specimen, visit", trap: "Two assays report the same marker in different units, or on scales that can't be compared." },
  { name: "Images", from: "Imaging vendor, image archive", standard: "DICOM; SDTM TU, TR and RS", key: "Subject, visit, image study UID", trap: "Names and dates hide in image headers, or are burned into the picture itself." },
  { name: "LIMS and samples", from: "LIMS, biobank", standard: "SDTM BE, BS and RELSPEC", key: "Barcode to parent specimen to subject", trap: "An aliquot loses the link to its parent tube, or the remaining volume is out of date." },
  { name: "Results", from: "Statistics environment", standard: "ADaM ADSL, ADRS, ADTTE", key: "Subject and data cut", trap: "Numbers from two different data cuts end up in one chart." },
];

export const layers = [
  { name: "Received", text: "Files and feeds stored exactly as they arrived, with sender, time and checksum. Nothing is edited here." },
  { name: "Standardised", text: "Mapped to CDISC structures, units harmonised, terms coded. Rows that fail a check go to a named data steward." },
  { name: "Research model", text: "Subject, specimen, timepoint, measurement and image, joined once and tested, so nobody rebuilds the joins." },
  { name: "Workbench", text: "The web app for bioscientists, plus notebooks for statisticians. Both read the same tables under the same rules." },
];

export const decisions = [
  { title: "Join on specimen and timepoint, not only on subject", text: "“PD-L1 high” means little without knowing which biopsy it came from and when. Each biomarker value keeps its specimen, assay and collection date." },
  { title: "Index the images, leave the pixels where they are", text: "Scans are large. We index the DICOM header fields and stream the picture from the image archive through DICOMweb when someone opens it." },
  { title: "Treat permission as data", text: "Consent scope, blinding and study access are stored per subject and applied in the data layer before anything is counted. The app can't forget to check." },
  { title: "Save a cohort as a rule plus a data version", text: "A list of IDs goes stale and explains nothing. A saved rule can be rerun, compared with last month and reviewed by someone else." },
];

export interface Phase { name: string; from: number; to: number; goal: string; do: string[]; outputs: string; who: string; gate: string; example: string }
export const phases: Phase[] = [
  {
    name: "Plan", from: 1, to: 4,
    goal: "Agree which questions the platform must answer first.",
    do: ["Interview bioscientists, statisticians and data owners about real questions they could not answer last quarter.", "List every source system with its owner, format, volume and refresh.", "Decide the intended use. This one supports exploratory research and does not produce submission results, which sets how much validation it needs."],
    outputs: "Project charter, source inventory, intended use statement, first release scope",
    who: "Research sponsor, product owner, data architect, quality",
    gate: "Do we have five real questions and an owner for each source?",
    example: "First release: five completed oncology studies and one ongoing study as metadata only.",
  },
  {
    name: "Define requirements", from: 4, to: 8,
    goal: "Turn the questions into testable statements.",
    do: ["Write user requirements with the scientists, each with an acceptance test.", "Rate each one for risk to patients' privacy, data integrity and scientific conclusions.", "Read the consent forms study by study and record what future research they allow."],
    outputs: "User requirements, risk assessment, consent matrix, access policy",
    who: "Product owner, bioscientists, privacy, legal, quality",
    gate: "Can every requirement be tested, and does each high risk have a control?",
    example: "“A scientist never sees subjects whose consent does not cover future research” is rated high risk.",
  },
  {
    name: "Design", from: 7, to: 12,
    goal: "Settle the data model and the screens before building.",
    do: ["Test the subject, specimen and timepoint model by hand on two contrasting studies.", "Put clickable screens in front of scientists and watch them try to build a cohort.", "Design access, audit trail, backup and recovery with the security team."],
    outputs: "Solution design document, data model, mapping specifications, clickable prototype",
    who: "Data architect, UX designer, security, two pilot scientists",
    gate: "Can a scientist build the example cohort on the prototype without help?",
    example: "Scientists need to see the count fall after each rule, so attrition is part of the builder, not a later report.",
  },
  {
    name: "Load and clean the data", from: 10, to: 22,
    goal: "Bring in one study end to end, then the rest.",
    do: ["Take one study through all seven data types first. It shows where the joins break.", "Automate checks: orphan samples, impossible dates, unit mismatches, duplicate subjects.", "Reconcile subject counts and key results against the locked study report."],
    outputs: "Pipelines, data quality report per study, reconciliation record, data catalogue",
    who: "Data engineers, data stewards, CDISC specialist, biostatistician",
    gate: "Do our subject counts match the study report, with every difference explained?",
    example: "SYN-301 goes first because it has two arms, paired ctDNA and two sample types.",
  },
  {
    name: "Build the app", from: 12, to: 26,
    goal: "Ship working screens every two weeks.",
    do: ["Build in the order scientists work: find studies, build a cohort, check it, analyse it.", "Check each analysis against an independent calculation in R, SAS or Python.", "Demo on real loaded data to the pilot group each sprint."],
    outputs: "Working releases, automated tests, analysis verification record",
    who: "App engineers, bioinformatician, biostatistician, pilot scientists",
    gate: "Do the pilot scientists choose the app over their spreadsheets?",
    example: "The survival screen is released only after it matches the statistician's own code.",
  },
  {
    name: "Validate", from: 22, to: 31,
    goal: "Prove it is fit for its intended use, with most effort where the risk is.",
    do: ["Run scripted tests on high risk functions: consent, blinding, joins, audit trail, statistics.", "Use lighter, unscripted testing for low risk ones such as sorting and layout.", "Hold user acceptance with scientists answering the five questions from the planning phase."],
    outputs: "Test plan and results, traceability matrix, user acceptance sign-off, validation summary",
    who: "Validation lead, quality, testers, pilot scientists",
    gate: "Are all high risk tests passed and all open defects accepted in writing?",
    example: "Testers withdraw consent for three test subjects and confirm every count drops by three.",
  },
  {
    name: "Deploy", from: 31, to: 34,
    goal: "Go live in small steps with a way back.",
    do: ["Rehearse the release and the rollback in a copy of production.", "Open to the pilot group for a week, then to one department, then to everyone.", "Train people on their own question, not on a feature tour."],
    outputs: "Release and rollback plan, operating procedures, training records, go-live approval",
    who: "Release manager, operations, quality, department champions",
    gate: "Has recovery been tested, and do users know who to call?",
    example: "The pilot group works in production for five days before the second group gets access.",
  },
  {
    name: "Run and improve", from: 34, to: 38,
    goal: "Keep the data fresh, correct and trusted.",
    do: ["Watch feeds, data checks and response times every day.", "Apply consent withdrawals at the next refresh and record that it happened.", "Add studies through a repeatable onboarding checklist, under change control."],
    outputs: "Service level report, change log, periodic review, study onboarding checklist",
    who: "Application operations, data stewards, product owner",
    gate: "Each quarter: is it used, is it right, is it still fit for purpose?",
    example: "When SYN-305 is unblinded, its data opens through a planned change, not a manual switch.",
  },
];
export const planWeeks = 38;

export const trace = [
  { step: "User need", text: "A scientist never sees subjects whose consent does not cover future research." },
  { step: "Function", text: "Consent scope is checked for each subject before any count, chart, list or export." },
  { step: "Risk", text: "High. A failure would break a promise made to a patient." },
  { step: "Design", text: "The rule lives in the data layer, so the app, notebooks and the API all obey it." },
  { step: "Test", text: "Withdraw three test subjects. Every count drops by three, and a direct query returns none of them." },
  { step: "In operation", text: "A daily check compares the consent register with the platform and alerts on any difference." },
];

export const roles = [
  { role: "Bioscientist", sees: "Coded subject data in approved studies, cohort counts, charts, images", does: "Builds cohorts, runs standard analyses, requests samples", not: "Blinded arms, direct identifiers" },
  { role: "Biostatistician", sees: "The same data, plus analysis datasets in notebooks", does: "Reviews cohorts, runs custom models, approves methods", not: "Blinded arms, unless assigned to an unblinded team" },
  { role: "Sample manager", sees: "Sample inventory, storage and requests", does: "Approves and ships samples, updates volume", not: "Outcomes and biomarker results" },
  { role: "Data steward", sees: "Failed checks and source values for assigned studies", does: "Resolves mapping issues, signs off a study load", not: "Studies outside the assignment" },
  { role: "Study owner", sees: "Who uses the study and for what", does: "Approves access and new uses", not: "Other teams' unpublished cohorts" },
];

export const measures = [
  { what: "Time from question to a usable cohort", how: "Log five real requests before the build starts, then time the same kind of request each month after go-live." },
  { what: "Cohorts built without help from a data manager", how: "Share of saved cohorts with no support ticket attached." },
  { what: "Counts that agree with the study report", how: "Automated reconciliation at every data load, with differences explained in writing." },
  { what: "Analyses that can be rerun with the same answer", how: "Rerun a random sample of saved analyses each quarter and compare." },
  { what: "New assays run on samples already in the freezer", how: "Sample requests that started from a cohort in the platform." },
];

export const faq = [
  { q: "Does a platform like this need GxP validation?", a: "It depends on the intended use. A tool for exploratory research needs less than one whose results go into a submission or guide patient treatment. It still holds trial data, so privacy, access control, traceability and accurate calculations need documented testing either way. We write the intended use down in the planning phase and scale the validation to it." },
  { q: "Can data from old trials be reused for new research?", a: "Only within what the consent form, the ethics approval and local privacy law allow, and those differ by study and country. That is why the plan includes reading the consent forms early, and why consent is checked for each subject on the platform. Your privacy and legal teams make the decision; the platform enforces it." },
  { q: "What about studies that are still running and blinded?", a: "They can be listed so people know they exist, but treatment arm and outcome stay closed until formal unblinding. Even averages can reveal an arm, so we exclude blinded studies from cohort counts completely." },
  { q: "Should we buy a product or build one?", a: "Often both. Storage, image viewing and statistics libraries are well served by existing products. The joins between your studies, samples and assays are specific to you, and that is usually where building pays off. We compare the options during planning." },
  { q: "Can it start smaller?", a: "Yes. One therapeutic area and one completed study taken through all seven data types is a useful first release. It also gives you an honest estimate for the rest." },
];

export const refs: CaseSource[] = [
  { publisher: "European Medicines Agency / ICH", title: "ICH E6(R3) Guideline for good clinical practice", url: "https://www.ema.europa.eu/en/documents/scientific-guideline/ich-e6r3-guideline-good-clinical-practice-step-5_en.pdf", date: "Principles and Annex 1 effective in the EU 23 July 2025", note: "Principle 9.3: systems should be fit for purpose, for example through risk-based validation." },
  { publisher: "FDA", title: "Electronic Systems, Electronic Records, and Electronic Signatures in Clinical Investigations: Questions and Answers", url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/electronic-systems-electronic-records-and-electronic-signatures-clinical-investigations-questions", date: "October 2024" },
  { publisher: "ISPE", title: "GAMP 5 Guide, 2nd edition", url: "https://ispe.org/publications/guidance-documents/gamp-5-guide-2nd-edition", date: "July 2022", note: "Supports iterative delivery and critical thinking in choosing the approach." },
  { publisher: "Datanovia", title: "Genomics findings (GF) domain in SDTM", url: "https://www.datanovia.com/learn/pharma-clinical/02-sdtm-programming/genomics-findings-gf-domain", date: "Read December 2026", note: "Explains GF, introduced in SDTMIG 3.4, and its link to BE, BS and RELSPEC." },
  { publisher: "NEMA", title: "DICOM PS3.15 Annex E, Attribute Confidentiality Profiles", url: "https://dicom.nema.org/medical/dicom/current/output/chtml/part15/chapter_E.html", date: "Current edition", note: "Rules for removing identifiers from image headers and pixels." },
  { publisher: "DLA Piper", title: "EDPB Guidelines on scientific research", url: "https://www.dlapiper.com/en/insights/publications/2026/04/edpb-guidelines-on-scientific-research", date: "April 2026", note: "Summary of Guidelines 1/2026 on consent and further use of data for research." },
  { publisher: "PLoS Medicine", title: "Reporting Recommendations for Tumor Marker Prognostic Studies (REMARK): Explanation and Elaboration", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3362085", date: "May 2012", note: "Pre-specified cut points, patient flow and labelling exploratory findings." },
  { publisher: "Journal of Clinical Oncology", title: "Challenges of Guarantee-Time Bias", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3732313/", date: "August 2013", note: "Why survival is counted from a landmark, and the limits of that method." },
];
