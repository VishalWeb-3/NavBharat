import assert from "node:assert/strict";
import { test } from "node:test";
import { questionsFor } from "./assessment.ts";
import { scoreAnswers } from "./results.ts";

const full = (cls: number) => Object.fromEntries(questionsFor(cls, 0, 3, 0).map((q) => [q.id, q.kind === "rating" ? 3 : 0]));

test("accepts any student's complete set and drops everything else", () => {
  for (const cls of [8, 9, 10, 11, 12]) assert.deepEqual(scoreAnswers(cls, { ...full(cls), extra: 99, "tb-s3a": 1 }).answers, full(cls));
});

test("rejects missing, out-of-range and non-integer answers", () => {
  const qs = questionsFor(11, 0, 3, 0);
  const rating = qs.find((q) => q.kind === "rating")!;
  const choice = qs.find((q) => q.kind !== "rating")!;
  assert.throws(() => scoreAnswers(11, {}));
  assert.throws(() => scoreAnswers(11, { ...full(11), [rating.id]: 6 }));
  assert.throws(() => scoreAnswers(11, { ...full(11), [choice.id]: 999 }));
  assert.throws(() => scoreAnswers(11, { ...full(11), [rating.id]: 2.5 }));
  assert.throws(() => scoreAnswers(11, null));
});

test("rejects another class's questions, and questions for another stream", () => {
  assert.throws(() => scoreAnswers(11, full(9)));
  assert.throws(() => scoreAnswers(12, full(11)));
  assert.throws(() => scoreAnswers(11, { ...full(11), sen1: 2 }));
});
