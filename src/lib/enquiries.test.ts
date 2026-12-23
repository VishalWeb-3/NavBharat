import assert from "node:assert/strict";
import test from "node:test";
import { repeatEnquiry } from "./enquiries.ts";

const now = Date.parse("2026-12-23T00:00:00Z");
const sent = (student: string, createdAt = "2026-12-20T00:00:00Z") => ({ student, createdAt });

test("the same student can't be sent twice, however the name is typed", () => {
  assert.match(repeatEnquiry([sent("Asha Rao")], " asha  RAO", now)!, /already have/);
});
test("brothers and sisters can share a number, up to 3", () => {
  assert.equal(repeatEnquiry([sent("A"), sent("B")], "C", now), undefined);
  assert.match(repeatEnquiry([sent("A"), sent("B"), sent("C")], "D", now)!, /3 enquiries/);
});
test("enquiries older than 30 days don't count", () => {
  assert.equal(repeatEnquiry([sent("Asha Rao", "2026-11-01T00:00:00Z")], "Asha Rao", now), undefined);
});
