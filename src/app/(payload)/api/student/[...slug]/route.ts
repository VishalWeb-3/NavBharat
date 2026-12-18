import config from "@payload-config";
import { REST_GET, REST_POST } from "@payloadcms/next/routes";
import { studentHeaders, studentResponse } from "@/lib/student-login";

// Payload's API as the logged-in student: /api/student/students/me is /api/students/me with the student's own login cookie.
type Handler = ReturnType<typeof REST_GET>;
const asStudent =
  (handler: Handler): Handler =>
  async (request, args) => {
    // Built from the URL: on Cloudflare, Request can't copy the object Next.js passes in.
    const body = request.method === "POST" ? await request.text() : undefined;
    return studentResponse(await handler(new Request(request.url, { method: request.method, headers: studentHeaders(request.headers), body }), args));
  };

export const GET = asStudent(REST_GET(config));
export const POST = asStudent(REST_POST(config));
