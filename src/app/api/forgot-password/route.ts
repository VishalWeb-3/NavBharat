import config from "@payload-config";
import { after } from "next/server";
import { getPayload } from "payload";
import { emailFamily } from "@/lib/notify";
import { isHuman, readFields, text } from "@/lib/request";

// Emails a student a link to choose a new password. The answer is the same whether or not the number has an account.
export async function POST(request: Request) {
  const input = await readFields(request);
  if (input instanceof Response) return input;
  const mobile = text(input, "mobile");
  if (!/^[6-9][0-9]{9}$/.test(mobile)) return Response.json({ error: "Enter a valid 10-digit mobile number." }, { status: 400 });
  try {
    if (!process.env.EMAIL_FROM) return Response.json({ error: "Reset emails aren't available yet. Please contact the school." }, { status: 503 });
    if (!(await isHuman(text(input, "cf-turnstile-response"), request.headers.get("cf-connecting-ip")))) {
      return Response.json({ error: "Please complete the security check and try again." }, { status: 403 });
    }
    const { origin } = new URL(request.url);
    after(async () => {
      try {
        const payload = await getPayload({ config });
        const { docs: [student] } = await payload.find({ collection: "students", where: { username: { equals: mobile } }, limit: 1, depth: 0 });
        if (!student?.email) return;
        // Payload finds these accounts by username, which its types leave out.
        const data = { username: mobile } as unknown as { email: string };
        const token = await payload.forgotPassword({ collection: "students", data, disableEmail: true });
        await emailFamily(
          student.email,
          "Reset your Nav Bharat Gurukul password",
          // After "#", so the token never reaches server logs or analytics.
          `Hello ${student.name},\n\nOpen this link to choose a new password. It works for 1 hour:\n${origin}/reset-password#${token}\n\nIf you didn't ask for this, ignore this email. Your password stays the same.\n\nNav Bharat Gurukul`,
        );
      } catch (error) {
        console.error("Password reset email failed", error instanceof Error ? error.name : "Unknown error");
      }
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Password reset failed", error instanceof Error ? error.name : "Unknown error");
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
