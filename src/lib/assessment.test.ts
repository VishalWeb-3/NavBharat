import { test } from "node:test";
import assert from "node:assert/strict";
import { careers, clusterNames, questionsFor, ranked, recommend, score, type Answers, type Cluster, type Question } from "./assessment.ts";
import { questions } from "./questions.ts";

const classes = [8, 9, 10, 11, 12], tracks = [0, 1, 2, 3];
const clusters = Object.keys(clusterNames) as Cluster[];
const ids = (qs: Question[]) => qs.map((q) => q.id).join();
/** Someone who always goes for one interest. */
const devoted = (qs: Question[], c: Cluster): Answers =>
  Object.fromEntries(qs.map((q) => {
    if (q.kind === "rating") return [q.id, q.cluster[c] ? 5 : 1];
    const points = q.options.map((o) => o.points[c] ?? 0);
    return [q.id, points.indexOf(Math.max(...points))];
  }));

test("ids are unique and every choice has four different, filled-in options", () => {
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  for (const q of questions) if (q.kind !== "rating") assert.ok(q.options.length === 4 && q.options.every((o) => o.label) && new Set(q.options.map((o) => o.label)).size === 4, q.id);
});

test("everyone gets a full set that suits their class and track", () => {
  for (const cls of classes) for (const track of tracks) {
    const qs = questionsFor(cls, track, 5, 0);
    assert.equal(qs.length, 18);
    assert.ok(qs.every((q) => cls >= q.classes[0] && cls <= q.classes[1] && (q.track === undefined || q.track === track)));
    assert.ok(qs.some((q) => q.classes[0] === cls && q.classes[1] === cls), "one question for exactly this class");
  }
});

test("a whole class of classmates with the same profile all get different sets", () => {
  for (const cls of classes) assert.equal(new Set(Array.from({ length: 60 }, (_, i) => ids(questionsFor(cls, 0, 100 + i, 0)))).size, 60);
});

test("a retake changes every question except the profile one, and reloading changes none", () => {
  const first = questionsFor(11, 0, 7, 0), second = questionsFor(11, 0, 7, 1);
  assert.deepEqual(first.filter((q, i) => q.id === second[i].id).map((q) => q.id), ["sen1"]);
  assert.equal(ids(first), ids(questionsFor(11, 0, 7, 0)));
});

test("different questions, same marks: every set scores the same answers alike", () => {
  const random = (n: number, seed: number) => Math.abs(Math.imul(seed + 1, 48271)) % n;
  for (const cls of classes) for (const track of tracks) {
    const of = (student: number) => {
      const qs = questionsFor(cls, track, student, 0);
      return score(qs, Object.fromEntries(qs.map((q, i) => [q.id, i ? (q.kind === "rating" ? 1 + random(5, i) : random(4, i)) : track])));
    };
    for (let student = 1; student < 30; student++) assert.deepEqual(of(student), of(0));
  }
});

test("a clear interest comes out on top in every class", () => {
  for (const cls of classes) for (const c of clusters) for (let student = 0; student < 10; student++) {
    // The track they would pick themselves, as the first answer.
    const track = devoted(questionsFor(cls, 0, student, 0).slice(0, 1), c);
    const qs = questionsFor(cls, Object.values(track)[0], student, 0);
    assert.equal(ranked(score(qs, devoted(qs, c)))[0][0], c, `Class ${cls}`);
  }
});

test("random answers don't favour any interest by much, and every career can be suggested", () => {
  const top: Partial<Record<Cluster, number>> = {}, seen = new Set<string>();
  let seed = 7;
  const random = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
  for (let i = 0; i < 20_000; i++) {
    const track = random(4), qs = questionsFor(classes[i % 5], track, i, 0);
    const s = score(qs, Object.fromEntries(qs.map((q, n) => [q.id, n ? (q.kind === "rating" ? 1 + random(5) : random(4)) : track])));
    const three = recommend(s);
    assert.equal(new Set(three.map((c) => c.title)).size, 3);
    three.forEach((c) => seen.add(c.title));
    top[ranked(s)[0][0]] = (top[ranked(s)[0][0]] ?? 0) + 1;
  }
  console.log("top interest from random answers, %:", Object.fromEntries(clusters.map((c) => [c, Math.round((top[c] ?? 0) / 200)])));
  assert.deepEqual(careers.filter((c) => !seen.has(c.title)).map((c) => c.title), []);
  for (const c of clusters) assert.ok((top[c] ?? 0) > 20_000 * 0.05 && (top[c] ?? 0) < 20_000 * 0.25, c);
});

test("no answers score zero everywhere", () => {
  assert.ok(Object.values(score(questionsFor(8, 0, 1, 0), {})).every((v) => v === 0));
});
