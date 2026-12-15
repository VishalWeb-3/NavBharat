import assert from "node:assert/strict";
import { test } from "node:test";
import { questionsFor, stageFor } from "./assessment.ts";
import { cleanAnswers } from "./results.ts";

const full = (cls: number) => Object.fromEntries(questionsFor(stageFor(cls)).map((q) => [q.id, q.kind === "rating" ? 3 : 0]));

test("accepts a complete answer set and drops unknown keys", () => {
  const out = cleanAnswers(9, { ...full(9), extra: 99 });
  assert.deepEqual(out, full(9));
});

test("rejects missing, out-of-range and non-integer answers", () => {
  const qs = questionsFor(stageFor(11));
  const rating = qs.find((q) => q.kind === "rating")!;
  const choice = qs.find((q) => q.kind !== "rating")!;
  assert.throws(() => cleanAnswers(11, {}));
  assert.throws(() => cleanAnswers(11, { ...full(11), [rating.id]: 6 }));
  assert.throws(() => cleanAnswers(11, { ...full(11), [choice.id]: 999 }));
  assert.throws(() => cleanAnswers(11, { ...full(11), [rating.id]: 2.5 }));
  assert.throws(() => cleanAnswers(11, null));
});
