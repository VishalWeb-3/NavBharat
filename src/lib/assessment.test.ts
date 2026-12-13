// Run: node --test src/lib/assessment.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { questionsFor, recommend, score, type Answers } from "./assessment.ts";

test("all-engineering answers rank engineering first", () => {
  const qs = questionsFor("senior");
  const answers: Answers = {};
  for (const q of qs) {
    if (q.kind === "rating") answers[q.id] = q.cluster.engineering ? 5 : 1;
    else answers[q.id] = Math.max(0, q.options.findIndex((o) => o.points.engineering));
  }
  const s = score(qs, answers);
  assert.equal(recommend(s)[0].cluster, "engineering");
  assert.ok(Object.values(s).every((v) => v >= 0 && v <= 100));
});

test("no answers score zero everywhere", () => {
  const s = score(questionsFor("junior"), {});
  assert.ok(Object.values(s).every((v) => v === 0));
});

test("stage filtering", () => {
  assert.ok(questionsFor("junior").every((q) => q.stage !== "senior"));
  assert.ok(questionsFor("senior").some((q) => q.id === "sen1"));
});
