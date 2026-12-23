import config from "@payload-config";
import { after } from "next/server";
import { getPayload } from "payload";
import type { Enquiry } from "@/payload-types";
import { repeatEnquiry } from "@/lib/enquiries";
import { emailFamily, notifyAdmissions } from "@/lib/notify";
import { isHuman, readFields, text } from "@/lib/request";

export async function POST(request: Request) {
  const input = await readFields(request);
  if (input instanceof Response) return input;
  const read = (key: string) => text(input, key);
  const data = {
    status: "new" as const,
    student: read("student"),
    parent: read("parent"),
    mobile: read("mobile"),
    email: read("email") || undefined,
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
    const earlier = await payload.find({ collection: "enquiries", where: { mobile: { equals: data.mobile } }, sort: "-createdAt", limit: 20, depth: 0 });
    const repeat = repeatEnquiry(earlier.docs, data.student);
    if (repeat) return Response.json({ error: repeat }, { status: 409 });
    const enquiry = await payload.create({ collection: "enquiries", data, overrideAccess: true });
    // Runs after the response is sent; the enquiry is already saved, so a failed email loses nothing.
    after(() =>
      notifyAdmissions(
        `New admission enquiry: ${enquiry.student} (${enquiry.interested})`,
        [
          ["Student", enquiry.student], ["Parent", enquiry.parent], ["Mobile", enquiry.mobile], ["Email", enquiry.email],
          ["Current class", enquiry.current], ["Interested in", enquiry.interested], ["Programme", enquiry.programme],
          ["Performance", enquiry.performance], ["Residential", enquiry.residential], ["Message", enquiry.message],
        ],
        new URL(`/admin/collections/enquiries/${enquiry.id}`, request.url).href,
      ),
    );
    if (enquiry.email) {
      const { email, parent, student, interested, programme } = enquiry;
      after(() =>
        emailFamily(
          email,
          "We received your admission enquiry",
          `Dear ${parent},\n\nThank you for your enquiry for ${student} (${interested}, ${programme}). Our admissions team will contact you within 24 hours.\n\nNav Bharat Gurukul\n${new URL("/", request.url).href}`,
        ),
      );
    }
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    // By name, as in /api/register: instanceof misses in the production build.
    if (error instanceof Error && error.name === "ValidationError") {
      return Response.json({ error: "Check the required fields and enter a valid mobile number and email." }, { status: 400 });
    }
    console.error("Failed to save admissions enquiry", error instanceof Error ? error.name : "Unknown error");
    return Response.json({ error: "Your enquiry could not be saved. Please try again." }, { status: 500 });
  }
}
