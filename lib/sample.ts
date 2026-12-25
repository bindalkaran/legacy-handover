import { compute, ASSESSMENT_VERSION, type Answers } from './assessment';
import type { StoredScore } from './report';
import { DEFAULT_WEIGHTS } from '@/db/seed.mjs';

// Illustrative answers for an invented distributor. The sample report and the home page card run
// these through the real scoring engine, so the numbers always match the published weights.
const ANSWERS: Answers = {
  age: 2, timeline: 2, future: 1, exitType: 2, discussed: 1,
  industry: 1, years: 2, employees: 2, revenue: 2, margin: 3, recurring: 2, debt: 0,
  structure: 3, owners: 1, agreement: 1,
  hasSucc: 1, succWho: 0, succInterest: 0, succReady: 1,
  d_sales: 0, d_suppliers: 1, d_banking: 1, d_ops: 1, d_people: 2, d_pricing: 0, d_strategy: 0,
  topCust: 3, top3: 3, contracts: 1, topSupp: 1,
  managers: 2, secondLine: 1, sops: 2, retention: 2,
  r_fin: 0, r_tax: 0, r_contracts: 1, r_emp: 0, r_legal: 0, r_ip: 1
};

const r = compute(ANSWERS, DEFAULT_WEIGHTS as Record<string, number>);

export const SAMPLE: StoredScore = {
  transferability: r.t, readiness: r.r, independence: r.ind, dependency: r.dep,
  components: r.components, value_low: r.value?.[0] ?? null, value_high: r.value?.[1] ?? null,
  revenue_mid: r.revenue, profit: r.profit, data_quality: r.quality, inputs: r.answers, labels: r.labels,
  score_version: 'score-v1.0', assessment_version: ASSESSMENT_VERSION
};
