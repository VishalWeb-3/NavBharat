import config from "@payload-config";
import { getPayload, type ValidationError } from "payload";
import { isHuman, readFields, text } from "@/lib/request";
import { studentClasses } from "@/lib/students";

// Student sign-up. Payload's own create endpoint is closed to the public so every new account passes Turnstile here.
// The browser logs in through /api/student/students/login afterwards.
export async function POST(request: Request) {
  const input = await readFields(request);
  if (input instanceof Response) return input;
  const read = (key: string) => text(input, key);
  const mobile = read("mobile");
  const password = typeof input.password === "string" ? input.password : "";
  const cls = Number(read("cls"));

  if (!/^[6-9][0-9]{9}$/.test(mobile)) return Response.json({ error: "Enter a valid 10-digit mobile number." }, { status: 400 });
  if (password.length < 8) return Response.json({ error: "Use a password of at least 8 characters." }, { status: 400 });
  if (!studentClasses.includes(cls)) return Response.json({ error: "Choose your class." }, { status: 400 });
  // Every account therefore has this consent; createdAt is when it was given.
  if (read("consent") !== "yes") return Response.json({ error: "A parent or guardian must agree before you sign up." }, { status: 400 });

  try {
    if (!process.env.PAYLOAD_SECRET || !process.env.TURNSTILE_SECRET_KEY) {
      return Response.json({ error: "Sign-up is temporarily unavailable. Please try again later." }, { status: 503 });
    }
    if (!(await isHuman(read("cf-turnstile-response"), request.headers.get("cf-connecting-ip")))) {
      return Response.json({ error: "Please complete the security check and try again." }, { status: 403 });
    }
    const payload = await getPayload({ config });
    await payload.create({
      collection: "students",
      data: { username: mobile, email: read("email"), password, name: read("name"), cls, school: read("school") },
      overrideAccess: true,
    });
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    // By name: the production build holds two copies of Payload's error classes, so instanceof misses.
    if (error instanceof Error && error.name === "ValidationError") {
      const taken = (error as ValidationError).data.errors.some((e) => e.path === "email" || e.path === "username");
      return Response.json(
        { error: taken ? "An account with this mobile number or email already exists. Log in instead." : "Check the required fields." },
        { status: 400 },
      );
    }
    console.error("Failed to register student", error instanceof Error ? error.name : "Unknown error");
    return Response.json({ error: "Your account could not be created. Please try again." }, { status: 500 });
  }
}
