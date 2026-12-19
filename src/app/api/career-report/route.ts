import config from "@payload-config";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getPayload, type Payload } from "payload";
import type { AssessmentResult } from "@/payload-types";
import { AI_MODEL, aiInput, readAnalysis, type Analysis } from "@/lib/analysis";
import { recommend, type Answers, type Cluster } from "@/lib/assessment";
import { buildReport } from "@/lib/report";
import { readFields } from "@/lib/request";
import { studentHeaders } from "@/lib/student-login";

const AI_PER_DAY = 3; // per student, so one account can't use up the school's free daily allowance

// The logged-in student's report: the one with the given id, or the newest. The AI text is written on the first visit and kept.
export async function POST(request: Request) {
  const input = await readFields(request);
  if (input instanceof Response) return input;
  try {
    const payload = await getPayload({ config });
    const { user } = await payload.auth({ headers: studentHeaders(request.headers) });
    if (user?.collection !== "students") return Response.json({ error: "Log in to see your report." }, { status: 401 });

    const mine = { student: { equals: user.id } };
    const id = Number(input.id);
    const { docs: [result] } = await payload.find({
      collection: "assessment-results",
      where: id ? { ...mine, id: { equals: id } } : mine,
      sort: "-createdAt",
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });
    if (!result) return Response.json({ error: "No report yet." }, { status: 404 });

    const scores = result.scores as Record<Cluster, number>;
    const analysis = (result.analysis as Analysis | null | undefined) ?? (await analyse(payload, result, scores, user.id));
    return Response.json(buildReport({ id: result.id, createdAt: result.createdAt, cls: result.cls, scores }, analysis, Boolean(user.premium)));
  } catch (error) {
    console.error("Failed to build career report", error instanceof Error ? error.name : "Unknown error");
    return Response.json({ error: "Your report could not be opened. Please try again." }, { status: 500 });
  }
}

/** Null when the AI is unavailable or over a limit: the report then shows without its text, and the next visit tries again. */
async function analyse(payload: Payload, result: AssessmentResult, scores: Record<Cluster, number>, student: number): Promise<Analysis | null> {
  // shortcut: two visits at the same instant, or an unusable reply, aren't counted; check Cloudflare's Workers AI page if usage looks high.
  const { totalDocs } = await payload.count({
    collection: "assessment-results",
    where: { student: { equals: student }, analysis: { exists: true }, updatedAt: { greater_than: new Date(Date.now() - 86_400_000).toISOString() } },
    overrideAccess: true,
  });
  if (totalDocs >= AI_PER_DAY) return null;
  try {
    const { env } = await getCloudflareContext({ async: true });
    const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("AI took too long")), 40_000));
    const reply = await Promise.race([env.AI.run(AI_MODEL as never, aiInput(result.cls, result.answers as Answers, scores) as never), timeout]);
    const text = readAnalysis(reply);
    if (!text) {
      console.error("AI career analysis was unusable");
      return null;
    }
    const analysis = { ...text, careers: recommend(scores).map((c) => c.title) };
    await payload.update({ collection: "assessment-results", id: result.id, data: { analysis }, overrideAccess: true });
    return analysis;
  } catch (error) {
    console.error("AI career analysis failed", error instanceof Error ? error.message : "Unknown error");
    return null;
  }
}
