import { APIError, type CollectionConfig, type FieldAccess } from "payload";
import { clusterNames, questionsFor, ranked, score, stageFor, type Answers, type Cluster } from "./assessment.ts";
import { hasRole } from "./users.ts";

const isStaff = hasRole("administrator", "counsellor");

/** Keeps only answers to this stage's questions, and throws unless every question has a valid answer. */
export function cleanAnswers(cls: number, input: unknown): Answers {
  const qs = questionsFor(stageFor(cls));
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const out: Answers = {};
  for (const q of qs) {
    const v = raw[q.id];
    const ok = Number.isInteger(v) && (q.kind === "rating" ? (v as number) >= 1 && (v as number) <= 5 : (v as number) >= 0 && (v as number) < q.options.length);
    if (!ok) throw new APIError("Answer every question before submitting.", 400, null, true);
    out[q.id] = v as number;
  }
  return out;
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
        const answers = cleanAnswers(cls, data.answers);
        const scores = score(questionsFor(stageFor(cls)), answers);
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
