import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getPayload, ValidationError } from "payload";
import { createPayloadConfig } from "@/payload.config";

declare global {
  interface CloudflareEnv {
    D1?: Parameters<typeof createPayloadConfig>[0];
    PAYLOAD_SECRET?: string;
  }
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
    student: read("student"),
    parent: read("parent"),
    mobile: read("mobile"),
    current: read("current"),
    interested: read("interested"),
    programme: read("programme"),
    performance: read("performance") || undefined,
    residential: read("residential") || undefined,
    message: read("message") || undefined,
  };

  try {
    const { env } = getCloudflareContext();
    if (!env.D1 || !env.PAYLOAD_SECRET) {
      return Response.json({ error: "Enquiries are temporarily unavailable. Please try again later." }, { status: 503 });
    }

    const payload = await getPayload({ config: createPayloadConfig(env.D1, env.PAYLOAD_SECRET) });
    await payload.create({ collection: "enquiries", data, overrideAccess: true });
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (error instanceof ValidationError) {
      return Response.json({ error: "Check the required fields and enter a valid mobile number." }, { status: 400 });
    }
    console.error("Failed to save admissions enquiry", error instanceof Error ? error.name : "Unknown error");
    return Response.json({ error: "Your enquiry could not be saved. Please try again." }, { status: 500 });
  }
}
