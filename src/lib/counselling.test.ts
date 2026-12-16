import assert from "node:assert/strict";
import { test } from "node:test";
import { counsellingRequests } from "./counselling.ts";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- only req.user matters to these rules
const as = (user: object | null) => ({ req: { user } }) as any;
const student = as({ collection: "students", id: 7 });
const counsellor = as({ collection: "users", id: 7, role: "counsellor" });
const { access, fields } = counsellingRequests;

test("students read only their own requests and can't change them", () => {
  assert.deepEqual(access!.read!(student), { student: { equals: 7 } });
  assert.equal(access!.update!(student), false);
  assert.equal(access!.read!(as(null)), false);
  assert.equal(access!.read!(counsellor), true);
});

test("remarks are hidden from students", () => {
  const remarks = fields.find((f) => "name" in f && f.name === "remarks") as { access: { read: (a: unknown) => boolean } };
  assert.equal(remarks.access.read(student), false);
  assert.equal(remarks.access.read(counsellor), true);
});
