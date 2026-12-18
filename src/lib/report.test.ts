import assert from "node:assert/strict";
import { test } from "node:test";
import { aiInput, readAnalysis } from "./analysis.ts";
import { careers, questionsFor, recommend, score, stageFor } from "./assessment.ts";
import { careerDetails } from "./career-details.ts";
import { buildReport } from "./report.ts";

const line = (n: number, word: string) => Array.from({ length: n }, (_, i) => `${word} sentence number ${i}.`);
const good = { summary: "You enjoy building things.", strengths: line(3, "Strong"), improve: line(3, "Improve"), reasons: line(3, "SECRETREASON"), plan: line(5, "SECRETPLAN") };
const answers = Object.fromEntries(questionsFor(stageFor(9)).map((q) => [q.id, q.kind === "rating" ? 4 : 0]));
const result = { id: 1, createdAt: "2026-12-18T00:00:00Z", cls: 9, scores: score(questionsFor(stageFor(9)), answers) };

test("every career has its paid details", () => {
  for (const c of careers) assert.ok(careerDetails[c.title], c.title);
});

test("every career can be suggested, and the three always differ", () => {
  const seen = new Set<string>();
  let seed = 7;
  const random = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
  for (let i = 0; i < 20_000; i++) {
    const cls = i % 2 ? 9 : 11;
    const qs = questionsFor(stageFor(cls));
    const top = recommend(score(qs, Object.fromEntries(qs.map((q) => [q.id, q.kind === "rating" ? 1 + random(5) : random(q.options.length)]))));
    assert.equal(new Set(top.map((c) => c.title)).size, 3);
    top.forEach((c) => seen.add(c.title));
  }
  assert.deepEqual(careers.filter((c) => !seen.has(c.title)).map((c) => c.title), []);
});

test("an AI reason never shows beside another career", () => {
  const moved = buildReport(result, { ...good, careers: ["Old Career", "Older Career", "Oldest Career"] }, true);
  assert.ok(moved.careers.every((c) => c.reason === undefined));
});

test("a free report contains nothing that is paid for", () => {
  const free = buildReport(result, good, false);
  const sent = JSON.stringify(free);
  assert.ok(!sent.includes("SECRET") && free.careers.every((c) => !("details" in c)));
  assert.equal(free.analysis?.summary, good.summary);
  const paid = buildReport(result, { ...good, careers: recommend(result.scores).map((c) => c.title) }, true);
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
