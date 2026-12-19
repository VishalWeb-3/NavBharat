// Payload keeps every login in one cookie, so a student and a staff login in the same browser would replace each other.
// Students therefore get a cookie of their own. It is renamed to Payload's on the way in and back again on the way out.
const PAYLOAD = "payload-token=";
const STUDENT = "student-token=";

/** The same headers with the student's login as the only one. Staff logins are left out. */
export function studentHeaders(from: Headers): Headers {
  const headers = new Headers(from);
  const cookies = (from.get("cookie") ?? "").split(/; */).filter((c) => c && !c.startsWith(PAYLOAD));
  headers.set("cookie", cookies.map((c) => (c.startsWith(STUDENT) ? PAYLOAD + c.slice(STUDENT.length) : c)).join("; "));
  return headers;
}

/** The same response, with any login cookie it sets or clears renamed to the student's. */
export function studentResponse(from: Response): Response {
  const response = new Response(from.body, from);
  response.headers.delete("set-cookie");
  for (const c of from.headers.getSetCookie()) response.headers.append("set-cookie", c.startsWith(PAYLOAD) ? STUDENT + c.slice(PAYLOAD.length) : c);
  return response;
}
