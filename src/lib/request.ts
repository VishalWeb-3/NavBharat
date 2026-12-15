// Shared by the public form routes (/api/enquire, /api/register).

/** Cloudflare Turnstile: proves a browser (not a script) sent the form. Tokens are single-use. */
export async function isHuman(token: string, ip: string | null) {
  const body = new FormData();
  body.append("secret", process.env.TURNSTILE_SECRET_KEY!);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  return res.ok && ((await res.json()) as { success?: boolean }).success === true;
}

/** Reads a small JSON object body. Returns an error Response instead when the body is not one. */
export async function readFields(request: Request): Promise<Record<string, unknown> | Response> {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return Response.json({ error: "Send the form as JSON." }, { status: 415 });
  }
  if (Number(request.headers.get("content-length")) > 8192) {
    return Response.json({ error: "The form is too long." }, { status: 413 });
  }
  let fields: unknown;
  try {
    const body = await request.text();
    if (body.length > 8192) return Response.json({ error: "The form is too long." }, { status: 413 });
    fields = JSON.parse(body);
  } catch {
    return Response.json({ error: "The form could not be read." }, { status: 400 });
  }
  if (!fields || typeof fields !== "object" || Array.isArray(fields)) {
    return Response.json({ error: "The form could not be read." }, { status: 400 });
  }
  return fields as Record<string, unknown>;
}

/** Trimmed string value of a field, or "" when missing or not a string. */
export const text = (fields: Record<string, unknown>, key: string) => (typeof fields[key] === "string" ? (fields[key] as string).trim() : "");
