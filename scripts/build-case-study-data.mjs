// Generates the synthetic study data behind the clinical data platform case study.
// Nothing here comes from real people or real trials. A fixed seed keeps every
// number on the page consistent: counts, attrition, survival curves and samples
// are all calculated from the same made-up subjects.
// Run: npm run case-study-data
import { writeFileSync } from "node:fs";

let seed = 20261222;
const rnd = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const normal = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
const chance = (p) => rnd() < p;
const round = (x, d = 0) => Number(x.toFixed(d));

const LANDMARK = 42 / 30.4375; // week 6, in months
const studies = [
  { id: "SYN-101", phase: "1b", indication: "Solid tumours", design: "PD-1 inhibitor, dose expansion", n: 142, nsclc: 0.42, status: "Completed", open: true, anti: 1, chemoOnly: 0 },
  { id: "SYN-204", phase: "2", indication: "NSCLC, first line", design: "PD-1 inhibitor + chemotherapy, single arm", n: 210, nsclc: 1, status: "Completed", open: true, anti: 1, chemoOnly: 0 },
  { id: "SYN-207", phase: "2", indication: "Melanoma", design: "PD-1 inhibitor, single arm", n: 168, nsclc: 0, status: "Completed", open: true, anti: 1, chemoOnly: 0 },
  { id: "SYN-212", phase: "2", indication: "Urothelial carcinoma", design: "PD-1 inhibitor + chemotherapy, single arm", n: 184, nsclc: 0, status: "Completed", open: true, anti: 1, chemoOnly: 0 },
  { id: "SYN-301", phase: "3", indication: "NSCLC, first line", design: "PD-1 inhibitor + chemotherapy vs chemotherapy", n: 612, nsclc: 1, status: "Completed", open: true, anti: 0.5, chemoOnly: 0.5 },
  { id: "SYN-305", phase: "3", indication: "NSCLC, second line", design: "Randomised, double blind", n: 496, nsclc: 1, status: "Ongoing, blinded", open: false, anti: 0.5, chemoOnly: 0.5 },
];

const subjects = [];
for (const s of studies) {
  for (let i = 1; i <= s.n; i++) {
    const nsclc = chance(s.nsclc);
    const ecog = chance(0.42) ? 0 : 1;
    const tps = chance(0.34) ? 0 : Math.min(100, Math.max(1, Math.round(100 * rnd() ** 1.5)));
    const driver = nsclc && chance(0.13);
    const pd1 = chance(s.anti);
    const paired = chance(s.id === "SYN-101" ? 0.55 : 0.76);
    const responder = chance(0.36 + (pd1 ? 0.14 : 0) + (tps >= 50 ? 0.1 : 0) - (ecog ? 0.08 : 0));
    const rate = 0.108 * (responder ? 0.56 : 1) * (ecog ? 1.18 : 0.88) * (tps >= 50 ? 0.88 : 1) * (pd1 ? 1 : 1.35);
    const event = (-Math.log(1 - rnd()) / rate) ** (1 / 1.05);
    const censor = Math.min(6 + 24 * rnd(), -Math.log(1 - rnd()) / 0.012);
    subjects.push({
      study: s.id, open: s.open, id: `${s.id}-${String(i).padStart(4, "0")}`,
      metNsclc: nsclc && chance(0.91), age: Math.round(Math.min(86, Math.max(31, 64 + 9.5 * normal()))),
      female: chance(0.39), ecog, tps, driver, pd1, paired, responder,
      scans: chance(0.94), pfs: Math.min(event, censor), evt: event <= censor,
      consent: chance(0.9), plasma: Math.max(0, round(2.1 + 1.1 * normal(), 1)), slides: Math.max(0, Math.round(5 + 3.4 * normal())),
    });
  }
}

// Cohort builder: the first two rules are always on, the other six can be switched.
const tests = [
  (p) => p.pd1, (p) => p.tps >= 1, (p) => !p.driver, (p) => p.paired, (p) => p.scans, (p) => p.pfs > LANDMARK,
];
const open = subjects.filter((p) => p.open);
const consented = open.filter((p) => p.consent);
const base = consented.filter((p) => p.metNsclc);
const counts = Array.from({ length: 64 }, (_, m) => base.filter((p) => tests.every((t, i) => !(m & (1 << i)) || t(p))).length);
const cohort = base.filter((p) => tests.every((t) => t(p)));
const A = cohort.filter((p) => p.responder), B = cohort.filter((p) => !p.responder);

// Kaplan-Meier from the week 6 landmark
const km = (g) => {
  const d = g.map((p) => ({ t: p.pfs - LANDMARK, e: p.evt })).sort((a, b) => a.t - b.t);
  let s = 1, n = d.length, median = null;
  const steps = [[0, 1]], cens = [];
  for (const { t, e } of d) {
    if (e) { s *= (n - 1) / n; steps.push([round(t, 2), round(s, 4)]); if (median === null && s <= 0.5) median = round(t, 1); }
    else cens.push([round(t, 2), round(s, 4)]);
    n--;
  }
  return { n: g.length, events: d.filter((x) => x.e).length, median, steps, cens, risk: [0, 6, 12, 18, 24].map((m) => d.filter((x) => x.t >= m).length) };
};
// Cox model by Newton-Raphson, stratified by study (no tied event times here).
// Returns the hazard ratio of the first covariate, adjusted for the rest.
const solve = (M, v) => {
  const a = M.map((r, i) => [...r, v[i]]), n = v.length;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (j !== i) {
    const f = a[j][i] / a[i][i];
    for (let k = i; k <= n; k++) a[j][k] -= f * a[i][k];
  }
  return a.map((r, i) => r[n] / r[i]);
};
const cox = (...covs) => {
  const strata = Object.values(Object.groupBy(cohort, (p) => p.study));
  const K = covs.length, x = (p) => covs.map((f) => +f(p));
  let beta = Array(K).fill(0), I;
  for (let it = 0; it < 30; it++) {
    const U = Array(K).fill(0);
    I = Array.from({ length: K }, () => Array(K).fill(0));
    for (const g of strata) for (const p of g.filter((q) => q.evt)) {
      let s0 = 0; const s1 = Array(K).fill(0), s2 = I.map((r) => r.map(() => 0));
      for (const q of g) if (q.pfs >= p.pfs) {
        const z = x(q), w = Math.exp(z.reduce((t, v, i) => t + v * beta[i], 0));
        s0 += w;
        for (let i = 0; i < K; i++) { s1[i] += w * z[i]; for (let j = 0; j < K; j++) s2[i][j] += w * z[i] * z[j]; }
      }
      x(p).forEach((v, i) => { U[i] += v - s1[i] / s0; for (let j = 0; j < K; j++) I[i][j] += s2[i][j] / s0 - (s1[i] * s1[j]) / s0 ** 2; });
    }
    const step = solve(I, U);
    beta = beta.map((v, i) => v + step[i]);
    if (Math.max(...step.map(Math.abs)) < 1e-10) break;
  }
  const se = Math.sqrt(solve(I, I.map((_, i) => +(i === 0)))[0]);
  return { hr: round(Math.exp(beta[0]), 2), lo: round(Math.exp(beta[0] - 1.96 * se), 2), hi: round(Math.exp(beta[0] + 1.96 * se), 2) };
};
const mean = (g, f) => g.reduce((a, p) => a + f(p), 0) / g.length;
const sd = (g, f) => { const m = mean(g, f); return Math.sqrt(g.reduce((a, p) => a + (f(p) - m) ** 2, 0) / (g.length - 1)); };
const pctRow = (label, f) => {
  const a = mean(A, f), b = mean(B, f);
  return { label, a: `${Math.round(a * 100)}%`, b: `${Math.round(b * 100)}%`, smd: round(Math.abs(a - b) / Math.sqrt((a * (1 - a) + b * (1 - b)) / 2), 2) };
};
const age = (p) => p.age;
const balance = [
  { label: "Age, mean (SD)", a: `${mean(A, age).toFixed(1)} (${sd(A, age).toFixed(1)})`, b: `${mean(B, age).toFixed(1)} (${sd(B, age).toFixed(1)})`, smd: round(Math.abs(mean(A, age) - mean(B, age)) / Math.sqrt((sd(A, age) ** 2 + sd(B, age) ** 2) / 2), 2) },
  pctRow("Female", (p) => +p.female), pctRow("ECOG 1", (p) => p.ecog), pctRow("PD-L1 TPS 50% or higher", (p) => +(p.tps >= 50)),
];
const tpsBins = [[1, 9], [10, 24], [25, 49], [50, 74], [75, 100]].map(([a, b]) => ({ label: `${a} to ${b}`, n: cohort.filter((p) => p.tps >= a && p.tps <= b).length }));
const byStudy = Object.entries(Object.groupBy(cohort, (p) => p.study)).map(([id, g]) => ({ id, n: g.length }));
const plasmaOk = cohort.filter((p) => p.plasma >= 1), slidesOk = cohort.filter((p) => p.slides >= 2);
const example = A.find((p) => p.study === "SYN-301" && p.evt && p.pfs > 10 && p.pfs < 11 && p.tps >= 50 && p.plasma >= 1 && p.slides >= 2);

const out = {
  studies: studies.map(({ id, phase, indication, design, n, status, open }) => ({ id, phase, indication, design, n, status, open })),
  totals: { studies: studies.length, subjects: subjects.length, openStudies: studies.filter((s) => s.open).length, open: open.length, consented: consented.length, base: base.length },
  counts, cohort: { n: cohort.length, byStudy, responders: A.length, others: B.length, balance, tpsBins },
  samples: { plasmaOk: plasmaOk.length, slidesOk: slidesOk.length, both: plasmaOk.filter((p) => p.slides >= 2).length },
  km: { a: km(A), b: km(B), crude: cox((p) => p.responder), adjusted: cox((p) => p.responder, (p) => p.tps >= 50, (p) => p.ecog) },
  example: { ...example, pfs: round(example.pfs, 1) },
};
writeFileSync(new URL("../src/data/case-study-data.json", import.meta.url), JSON.stringify(out) + "\n");
if (process.argv.includes("--csv")) console.log(["t,e,r,s,h,g", ...cohort.map((p) => [p.pfs - LANDMARK, +p.evt, +p.responder, p.study, +(p.tps >= 50), p.ecog].join(","))].join("\n"));
else console.log(JSON.stringify({ ...out, counts: [counts[0], counts[1], counts[3], counts[7], counts[15], counts[31], counts[63]], km: { ...out.km, a: { ...out.km.a, steps: 0, cens: 0 }, b: { ...out.km.b, steps: 0, cens: 0 } } }, null, 1));
