import { recommend, type Career, type Cluster } from "./assessment.ts";
import type { Analysis } from "./analysis.ts";
import { careerDetails, type CareerDetails } from "./career-details.ts";

// Server only, like career-details.ts. Browser code may import the types.

export type ReportCareer = Career & { details?: CareerDetails; reason?: string };
export type CareerReport = {
  id: number;
  createdAt: string;
  cls: number;
  scores: Record<Cluster, number>;
  premium: boolean;
  analysis: Pick<Analysis, "summary" | "strengths" | "improve"> | null;
  careers: ReportCareer[];
  plan?: string[];
};

/** Everything this student may see. Paid parts are left out here, not hidden in the browser. */
export function buildReport(result: Pick<CareerReport, "id" | "createdAt" | "cls" | "scores">, analysis: Analysis | null, premium: boolean): CareerReport {
  const { id, createdAt, cls, scores } = result;
  return {
    id, createdAt, cls, scores, premium,
    analysis: analysis && { summary: analysis.summary, strengths: analysis.strengths, improve: analysis.improve },
    // A reason shows only beside the career it was written for, in case the career list has changed since.
    careers: recommend(scores).map((c) => (premium ? { ...c, details: careerDetails[c.title], reason: analysis?.reasons[analysis.careers?.indexOf(c.title) ?? -1] } : c)),
    ...(premium && analysis && { plan: analysis.plan }),
  };
}
