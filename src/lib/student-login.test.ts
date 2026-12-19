import assert from "node:assert/strict";
import { test } from "node:test";
import { studentHeaders, studentResponse } from "./student-login.ts";

const cookie = (value: string) => studentHeaders(new Headers({ cookie: value, origin: "https://school.test" }));

test("only the student's login is used, whatever the order", () => {
  assert.equal(cookie("payload-token=STAFF; _ga=1; student-token=KID").get("cookie"), "_ga=1; payload-token=KID");
  assert.equal(cookie("student-token=KID; payload-token=STAFF").get("cookie"), "payload-token=KID");
  assert.equal(cookie("x=1").get("origin"), "https://school.test");
});

test("a staff login alone never counts as a student's", () => {
  assert.equal(cookie("payload-token=STAFF").get("cookie"), "");
  assert.equal(studentHeaders(new Headers()).get("cookie"), "");
});

test("logging in or out touches only the student's cookie", async () => {
  const from = new Response("ok", { status: 201 });
  from.headers.append("set-cookie", "payload-token=KID; Path=/; HttpOnly=true");
  from.headers.append("set-cookie", "other=1; Path=/");
  const to = studentResponse(from);
  assert.deepEqual(to.headers.getSetCookie(), ["student-token=KID; Path=/; HttpOnly=true", "other=1; Path=/"]);
  assert.equal(to.status, 201);
  assert.equal(await to.text(), "ok");
});
