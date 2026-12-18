import { clusterNames, ranked, recommend, type Answers, type Cluster } from "./assessment.ts";
import { questions } from "./questions.ts";

// The AI layer: it explains a student's scores in plain words. Scores, careers, exams and colleges never come from it.

export type Analysis = { summary: string; strengths: string[]; improve: string[]; reasons: string[]; plan: string[]; careers?: string[] };

// Free for about 500 reports a day on Cloudflare's daily allowance.
export const AI_MODEL = "@cf/google/gemma-4-26b-a4b-it";

const list = (n: number) => ({ type: "array", items: { type: "string" }, minItems: n, maxItems: n });
const schema = {
  type: "object",
  properties: { summary: { type: "string" }, strengths: list(3), improve: list(3), reasons: list(3), plan: list(5) },
  required: ["summary", "strengths", "improve", "reasons", "plan"],
  additionalProperties: false,
};

const system = `You are a careful career counsellor for Indian school students in Classes 8 to 12. You explain the result of an interest questionnaire to the student.
Rules:
- Speak to the student as "you", in warm, simple English. Short sentences. No headings or markdown.
- Use only the answers and scores given. Refer to what the student actually answered. Never guess their marks, family, money, gender or health.
- This shows interests, not ability or personality. Never diagnose, never promise success, and never say a career is impossible for them.
- Do not mention colleges, exams, fees, salaries, cut-offs or percentages. The report lists those separately.
Reply with JSON only:
- summary: 3 or 4 sentences on what interests them most and how their answers fit together.
- strengths: exactly 3, one sentence each, each tied to an answer.
- improve: exactly 3 kind suggestions of areas to explore or grow, one sentence each.
- reasons: exactly 3, two sentences each: why each suggested career fits, in the order the careers are given.
- plan: exactly 5 small steps for the next three months that a student of this class can do at school or home, one sentence each.`;

const ratings = ["not at all", "a little", "somewhat", "mostly", "totally"];

/** What the AI is given: class, answers and scores. No name, school or contact details. */
export function aiInput(cls: number, answers: Answers, scores: Record<Cluster, number>) {
  const answered = questions.filter((q) => q.id in answers).map((q) => `- ${q.text} → ${q.kind === "rating" ? ratings[answers[q.id] - 1] : q.options[answers[q.id]]?.label}`);
  const user = [
    `Class: ${cls}`,
    `Answers:\n${answered.join("\n")}`,
    `Interest scores out of 100:\n${ranked(scores).map(([c, v]) => `- ${clusterNames[c]}: ${v}`).join("\n")}`,
    `Suggested careers, in order: ${recommend(scores).map((c) => c.title).join("; ")}`,
  ].join("\n\n");
  return {
    messages: [{ role: "system", content: system }, { role: "user", content: user }],
    response_format: { type: "json_schema", json_schema: { name: "analysis", strict: true, schema } },
    max_tokens: 2000,
    chat_template_kwargs: { enable_thinking: false },
  };
}

/** The AI's reply as an Analysis, or null when any part is missing or odd. */
export function readAnalysis(reply: unknown): Analysis | null {
  const r = reply as { response?: unknown; choices?: { message?: { content?: unknown } }[] } | null;
  let value = r?.response ?? r?.choices?.[0]?.message?.content;
  if (typeof value === "string") {
    try {
      value = JSON.parse(value.slice(value.indexOf("{"), value.lastIndexOf("}") + 1));
    } catch {
      return null;
    }
  }
  const a = value as Analysis | null | undefined;
  const text = (v: unknown, max: number) => typeof v === "string" && v.trim().length > 10 && v.length <= max;
  const texts = (v: unknown, n: number) => Array.isArray(v) && v.length === n && v.every((x) => text(x, 600));
  if (!a || !text(a.summary, 1500) || !texts(a.strengths, 3) || !texts(a.improve, 3) || !texts(a.reasons, 3) || !texts(a.plan, 5)) return null;
  return { summary: a.summary, strengths: a.strengths, improve: a.improve, reasons: a.reasons, plan: a.plan };
}
