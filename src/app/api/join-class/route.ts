import config from "@payload-config";
import { getPayload } from "payload";
import { classWindow } from "@/lib/class-time";
import { classRole } from "@/lib/live-classes";
import { roomPass } from "@/lib/realtime";
import { readFields } from "@/lib/request";

const refuse = (error: string, status: number) => Response.json({ error }, { status });

// Gives a student of the batch, or the teacher, a pass into the video room. Who they are comes from the login cookie.
export async function POST(request: Request) {
  const input = await readFields(request);
  if (input instanceof Response) return input;
  try {
    const payload = await getPayload({ config });
    const { user } = await payload.auth({ headers: request.headers });
    if (!user) return refuse("Log in to join the class.", 401);
    const cls = Number.isInteger(input.id) ? await payload.findByID({ collection: "live-classes", id: input.id as number, depth: 0, showHiddenFields: true, disableErrors: true }) : null;
    const role = cls && classRole(user, cls);
    if (!cls?.room || !role) return refuse("This class isn't open to your account.", 403);

    const { opens, ends, closes } = classWindow(cls.startsAt, cls.minutes);
    if (Date.now() < opens) return refuse("The class isn't open yet. You can join from 10 minutes before it starts.", 403);
    if (Date.now() >= ends) return refuse("This class has finished.", 403);

    const name = user.name || "Teacher";
    const token = await roomPass(cls.room, { id: `${role}-${user.id}`, name, teaches: role === "teacher" }, closes);
    if (role === "student") {
      const seat = { liveClass: cls.id, student: user.id as number };
      const { totalDocs } = await payload.count({ collection: "attendance", where: { liveClass: { equals: seat.liveClass }, student: { equals: seat.student } } });
      // A failed save must not keep a student out of class. Two tabs at once: the unique index refuses the second row.
      if (!totalDocs)
        await payload
          .create({ collection: "attendance", data: { ...seat, name }, overrideAccess: true })
          .catch((error) => console.error("Attendance not saved", error instanceof Error ? error.name : "Unknown error"));
    }
    return Response.json({ token, closes });
  } catch (error) {
    console.error("Could not join class", error instanceof Error ? error.message : "Unknown error");
    return refuse("The class could not be opened. Please try again.", 500);
  }
}
