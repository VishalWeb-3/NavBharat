import assert from "node:assert/strict";
import { test } from "node:test";
import { counsellingRequests, isMeetLink } from "./counselling.ts";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- only req.user matters to these rules
const as = (user: object | null) => ({ req: { user } }) as any;
const student = as({ collection: "students", id: 7 });
const counsellor = as({ collection: "users", id: 7, role: "counsellor" });
const mentor = as({ collection: "users", id: 7, role: "mentor" });
const { access, fields } = counsellingRequests;
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- fields have many shapes
const field = (name: string) => fields.find((f) => "name" in f && f.name === name) as any;

test("students read only their own sessions and can't change them", () => {
  assert.deepEqual(access!.read!(student), { student: { equals: 7 } });
  assert.equal(access!.update!(student), false);
  assert.equal(access!.read!(as(null)), false);
  assert.equal(access!.read!(counsellor), true);
});

test("a mentor reaches only their own sessions and can't hand them over", () => {
  assert.deepEqual(access!.read!(mentor), { mentor: { equals: 7 } });
  assert.deepEqual(access!.update!(mentor), { mentor: { equals: 7 } });
  assert.equal(field("mentor").access.update(mentor), false);
  assert.equal(access!.read!(as({ collection: "users", id: 7, role: "content-manager" })), false);
});

test("remarks are hidden from students", () => {
  assert.equal(field("remarks").access.read(student), false);
  assert.equal(field("remarks").access.read(counsellor), true);
  assert.equal(field("remarks").access.read(mentor), true);
});

test("a scheduled session needs a mentor, a time and a link", () => {
  for (const name of ["mentor", "scheduledAt", "link"]) {
    assert.equal(typeof field(name).validate(null, { siblingData: { status: "scheduled" } }), "string", name);
    assert.equal(field(name).validate(null, { siblingData: { status: "new" } }), true, name);
  }
  assert.equal(typeof field("link").validate("https://evil.test", { siblingData: { status: "new" } }), "string");
});

test("only Google Meet links are accepted", () => {
  for (const good of ["https://meet.google.com/abc-defg-hij", "https://meet.google.com/abc-defg-hij?authuser=0"]) assert.ok(isMeetLink(good), good);
  for (const bad of [null, "", "javascript:alert(1)", "http://meet.google.com/abc-defg-hij", "https://meet.google.com.evil.test/abc-defg-hij", "https://evil.test/https://meet.google.com/abc-defg-hij", "https://meet.google.com/new"]) assert.ok(!isMeetLink(bad), String(bad));
});
