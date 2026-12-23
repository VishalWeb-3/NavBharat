import assert from "node:assert/strict";
import test from "node:test";
import { isPublicPage } from "./page-cache.ts";

const page = (path: string, { method = "GET", cookie = null as string | null, host = "navbharatgurukul.com" } = {}) => isPublicPage(method, new URL(`https://${host}${path}`), cookie);

test("only pages that are the same for everyone are saved", () => {
  for (const path of ["/", "/about", "/academics/class-ix", "/career/dashboard", "/login", "/administration"]) assert.equal(page(path), true, path);
  for (const path of ["/admin", "/admin/login", "/api/student/students/me", "/_next/image", "/sitemap.xml", "/logo.webp"]) assert.equal(page(path), false, path);
  assert.equal(page("/about", { method: "POST" }), false);
  assert.equal(page("/about", { host: "www.navbharatgurukul.com" }), false);
});

test("a logged-in student's login page is never saved or served from a copy", () => {
  assert.equal(page("/login", { cookie: "a=b; student-token=x" }), false);
  assert.equal(page("/register", { cookie: "student-token=x" }), false);
  assert.equal(page("/about", { cookie: "student-token=x" }), true);
});
