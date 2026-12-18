import assert from "node:assert/strict";
import { test } from "node:test";
import { classWindow } from "./class-time.ts";
import { classRole, isMeetLink, liveClasses } from "./live-classes.ts";
import { students } from "./students.ts";

const cls = { teacher: 5, batch: 2 };
const staff = (id: number, role: string) => ({ collection: "users", id, role });
const student = (batch: unknown) => ({ collection: "students", id: 5, batch });
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- only req.user matters to these rules
const as = (user: object | null) => ({ req: { user } }) as any;

test("only the batch, its teacher and administrators may enter", () => {
  assert.equal(classRole(staff(5, "teacher"), cls), "teacher");
  assert.equal(classRole(staff(9, "administrator"), cls), "teacher");
  assert.equal(classRole(student(2), cls), "student");
  assert.equal(classRole(student({ id: 2 }), { teacher: { id: 5 }, batch: { id: 2 } }), "student");
  for (const user of [null, staff(6, "teacher"), staff(5, "counsellor"), staff(5, "content-manager"), student(3), student(null), student(undefined)]) assert.equal(classRole(user, cls), null);
  assert.equal(classRole(student(null), { teacher: 5, batch: null }), null);
});

test("people see only their own classes, and students can't choose their batch", () => {
  const read = liveClasses.access!.read!;
  assert.deepEqual(read(as(student(2))), { batch: { equals: 2 } });
  assert.deepEqual(read(as(staff(5, "teacher"))), { teacher: { equals: 5 } });
  for (const user of [null, student(null), staff(1, "content-manager")]) assert.equal(read(as(user)), false);
  const batch = students.fields.find((f) => "name" in f && f.name === "batch") as { access: { update: (a: unknown) => boolean } };
  assert.equal(batch.access.update(as(student(null))), false);
});

test("class times", () => {
  const w = classWindow("2027-01-10T10:00:00.000Z", 45);
  assert.deepEqual([w.opens, w.ends].map((t) => new Date(t).toISOString().slice(11, 16)), ["09:50", "10:45"]);
});

test("only Google Meet links are accepted, and students can't read them", () => {
  for (const good of ["https://meet.google.com/abc-defg-hij", "https://meet.google.com/abc-defg-hij?authuser=0"]) assert.ok(isMeetLink(good), good);
  for (const bad of [null, "", "javascript:alert(1)", "http://meet.google.com/abc-defg-hij", "https://meet.google.com.evil.test/abc-defg-hij", "https://evil.test/https://meet.google.com/abc-defg-hij", "https://meet.google.com/new"]) assert.ok(!isMeetLink(bad), String(bad));
  const link = liveClasses.fields.find((f) => "name" in f && f.name === "link") as { access: { read: (a: unknown) => boolean } };
  assert.equal(link.access.read(as(student(2))), false);
  assert.equal(link.access.read(as(staff(5, "teacher"))), true);
});
