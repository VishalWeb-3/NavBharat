import config from "@payload-config";
import { after } from "next/server";
import { getPayload } from "payload";
import { openStatuses } from "@/lib/counselling";
import { notifyAdmissions } from "@/lib/notify";

// A logged-in student asks for a 1-to-1 session. Nothing is read from the body: the student comes from the login cookie.
export async function POST(request: Request) {
  try {
    const payload = await getPayload({ config });
    const { user } = await payload.auth({ headers: request.headers });
    if (user?.collection !== "students") return Response.json({ error: "Log in to request a session." }, { status: 401 });

    const open = await payload.count({
      collection: "counselling-requests",
      where: { student: { equals: user.id }, status: { in: openStatuses } },
    });
    // shortcut: two requests at the same instant could both pass; staff would see a duplicate row, nothing is lost.
    if (open.totalDocs) return Response.json({ error: "You already have an open session request." }, { status: 409 });

    const saved = await payload.create({
      collection: "counselling-requests",
      data: { student: user.id, status: "new" },
      overrideAccess: true,
    });
    // Runs after the response is sent; the request is already saved, so a failed email loses nothing.
    after(() =>
      notifyAdmissions(
        `New counselling request: ${user.name} (Class ${user.cls})`,
        [["Student", user.name], ["Class", user.cls], ["School", user.school], ["Mobile", user.username], ["Email", user.email]],
        new URL(`/admin/collections/counselling-requests/${saved.id}`, request.url).href,
      ),
    );
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to save counselling request", error instanceof Error ? error.name : "Unknown error");
    return Response.json({ error: "Your request could not be sent. Please try again." }, { status: 500 });
  }
}
