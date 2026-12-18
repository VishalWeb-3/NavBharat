import assert from "node:assert/strict";
import { test } from "node:test";
import { aiInput, readAnalysis } from "./analysis.ts";
import { careers, questionsFor, score, stageFor } from "./assessment.ts";
import { careerDetails } from "./career-details.ts";
import { buildReport } from "./report.ts";

const line = (n: number, word: string) => Array.from({ length: n }, (_, i) => `${word} sentence number ${i}.`);
const good = { summary: "You enjoy building things.", strengths: line(3, "Strong"), improve: line(3, "Improve"), reasons: line(3, "SECRETREASON"), plan: line(5, "SECRETPLAN") };
const answers = Object.fromEntries(questionsFor(stageFor(9)).map((q) => [q.id, q.kind === "rating" ? 4 : 0]));
const result = { id: 1, createdAt: "2026-12-18T00:00:00Z", cls: 9, scores: score(questionsFor(stageFor(9)), answers) };

test("every career has its paid details", () => {
  for (const c of careers) assert.ok(careerDetails[c.title], c.title);
});

test("a free report contains nothing that is paid for", () => {
  const free = buildReport(result, good, false);
  const sent = JSON.stringify(free);
  assert.ok(!sent.includes("SECRET") && free.careers.every((c) => !("details" in c)));
  assert.equal(free.analysis?.summary, good.summary);
  const paid = buildReport(result, good, true);
  assert.equal(paid.plan?.length, 5);
  assert.ok(paid.careers.every((c) => c.details && c.reason));
});

test("reads both reply shapes and refuses incomplete ones", () => {
  assert.deepEqual(readAnalysis({ response: good }), good);
  assert.deepEqual(readAnalysis({ choices: [{ message: { content: `\`\`\`json\n${JSON.stringify(good)}\n\`\`\`` } }] }), good);
  assert.equal(readAnalysis({ response: { ...good, reasons: line(2, "Too few") } }), null);
  assert.equal(readAnalysis({ response: "not json" }), null);
  assert.equal(readAnalysis(null), null);
});

test("the AI is told every answer", () => {
  const sent = aiInput(9, answers, result.scores).messages[1].content;
  assert.ok(!sent.includes("undefined") && questionsFor(stageFor(9)).every((q) => sent.includes(q.text)));
});
