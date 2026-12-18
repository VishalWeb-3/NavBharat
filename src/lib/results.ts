import { APIError, type CollectionConfig, type FieldAccess } from "payload";
import { answeredQuestions, clusterNames, ranked, score, type Answers, type Cluster } from "./assessment.ts";
import { hasRole } from "./users.ts";

const isStaff = hasRole("administrator", "counsellor");

/** Scores the answers on the server. Keeps one valid answer per slot, and throws if any is missing. */
export function scoreAnswers(cls: number, input: unknown): { answers: Answers; scores: Record<Cluster, number> } {
  const raw = (input && typeof input === "object" ? input : {}) as Answers;
  const qs = answeredQuestions(cls, raw);
  if (!qs) throw new APIError("Answer every question before submitting.", 400, null, true);
  const answers = Object.fromEntries(qs.map((q) => [q.id, raw[q.id]]));
  return { answers, scores: score(qs, answers) };
}

// One row per completed assessment. The browser sends only answers; the server scores them, so results can't be faked.
export const results: CollectionConfig = {
  slug: "assessment-results",
  lockDocuments: false,
  labels: { singular: "Assessment result", plural: "Assessment results" },
  admin: { useAsTitle: "top", defaultColumns: ["student", "cls", "top", "createdAt"] },
  access: {
    create: ({ req }) => req.user?.collection === "students",
    read: (args) => isStaff(args) || (args.req.user?.collection === "students" ? { student: { equals: args.req.user.id } } : false),
    update: () => false, // results are a record of what happened
    delete: hasRole("administrator"),
  },
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        if (operation !== "create" || req.user?.collection !== "students") return data;
        const cls = req.user.cls as number;
        const { answers, scores } = scoreAnswers(cls, data.answers);
        return { student: req.user.id, cls, answers, scores, top: ranked(scores)[0][0] };
      },
    ],
  },
  fields: [
    { name: "student", type: "relationship", relationTo: "students", required: true, index: true },
    { name: "cls", label: "Class", type: "number", required: true },
    { name: "top", label: "Top interest", type: "select", required: true, index: true, options: (Object.keys(clusterNames) as Cluster[]).map((c) => ({ label: clusterNames[c], value: c })) },
    { name: "scores", type: "json", required: true },
    { name: "answers", type: "json", required: true, admin: { readOnly: true } },
    // Holds paid text, so students get theirs only through /api/career-report.
    { name: "analysis", label: "AI analysis", type: "json", access: { read: isStaff as FieldAccess }, admin: { readOnly: true } },
  ],
};
