import config from "@payload-config";
import { after } from "next/server";
import { getPayload, ValidationError } from "payload";
import type { Enquiry } from "@/payload-types";

/** Cloudflare Turnstile: proves a browser (not a script) sent the form. Tokens are single-use. */
async function isHuman(token: string, ip: string | null) {
  const body = new FormData();
  body.append("secret", process.env.TURNSTILE_SECRET_KEY!);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  return res.ok && ((await res.json()) as { success?: boolean }).success === true;
}

/** Tells admissions about a new enquiry via Resend. Plain text, so form input can't inject HTML. */
async function notifyAdmissions(enquiry: Enquiry, adminUrl: string) {
  const { RESEND_API_KEY, ADMISSIONS_EMAIL, EMAIL_FROM } = process.env;
  if (!RESEND_API_KEY || !ADMISSIONS_EMAIL) return console.warn("Enquiry email skipped: RESEND_API_KEY or ADMISSIONS_EMAIL not set");
  const line = (label: string, value?: string | null) => (value ? `${label}: ${value}\n` : "");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      // onboarding@resend.dev only delivers to the Resend account's own email; set EMAIL_FROM once a domain is verified.
      from: EMAIL_FROM || "Nav Bharat Gurukul <onboarding@resend.dev>",
      to: ADMISSIONS_EMAIL.split(",").map((e) => e.trim()),
      subject: `New admission enquiry: ${enquiry.student} (${enquiry.interested})`,
      text:
        line("Student", enquiry.student) + line("Parent", enquiry.parent) + line("Mobile", enquiry.mobile) +
        line("Current class", enquiry.current) + line("Interested in", enquiry.interested) + line("Programme", enquiry.programme) +
        line("Performance", enquiry.performance) + line("Residential", enquiry.residential) + line("Message", enquiry.message) +
        `\nOpen in admin: ${adminUrl}\n`,
    }),
  });
  if (!res.ok) console.error("Enquiry email failed", res.status, await res.text());
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return Response.json({ error: "Send the enquiry as JSON." }, { status: 415 });
  }

  if (Number(request.headers.get("content-length")) > 8192) {
    return Response.json({ error: "Your enquiry is too long." }, { status: 413 });
  }

  let fields: unknown;
  try {
    const body = await request.text();
    if (body.length > 8192) {
      return Response.json({ error: "Your enquiry is too long." }, { status: 413 });
    }
    fields = JSON.parse(body);
  } catch {
    return Response.json({ error: "The enquiry could not be read." }, { status: 400 });
  }

  if (!fields || typeof fields !== "object" || Array.isArray(fields)) {
    return Response.json({ error: "The enquiry could not be read." }, { status: 400 });
  }

  const input = fields as Record<string, unknown>;
  const read = (key: string) => typeof input[key] === "string" ? input[key].trim() : "";
  const data = {
    status: "new" as const,
    student: read("student"),
    parent: read("parent"),
    mobile: read("mobile"),
    // Payload rejects values outside each select's options, so these casts are checked at save time.
    current: read("current") as Enquiry["current"],
    interested: read("interested") as Enquiry["interested"],
    programme: read("programme") as Enquiry["programme"],
    performance: read("performance") || undefined,
    residential: (read("residential") || undefined) as Enquiry["residential"],
    message: read("message") || undefined,
  };

  try {
    if (!process.env.PAYLOAD_SECRET || !process.env.TURNSTILE_SECRET_KEY) {
      return Response.json({ error: "Enquiries are temporarily unavailable. Please try again later." }, { status: 503 });
    }
    if (!(await isHuman(read("cf-turnstile-response"), request.headers.get("cf-connecting-ip")))) {
      return Response.json({ error: "Please complete the security check and try again." }, { status: 403 });
    }

    const payload = await getPayload({ config });
    const enquiry = await payload.create({ collection: "enquiries", data, overrideAccess: true });
    // Runs after the response is sent; the enquiry is already saved, so a failed email loses nothing.
    after(() => notifyAdmissions(enquiry, new URL(`/admin/collections/enquiries/${enquiry.id}`, request.url).href));
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (error instanceof ValidationError) {
      return Response.json({ error: "Check the required fields and enter a valid mobile number." }, { status: 400 });
    }
    console.error("Failed to save admissions enquiry", error instanceof Error ? error.name : "Unknown error");
    return Response.json({ error: "Your enquiry could not be saved. Please try again." }, { status: 500 });
  }
}
