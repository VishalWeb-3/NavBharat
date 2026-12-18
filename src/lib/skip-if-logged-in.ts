import config from "@payload-config";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import { studentHeaders } from "./student-login";

/** Sends a student who is already logged in to their dashboard, so a login link never looks like they were logged out. */
export async function skipIfLoggedIn() {
  const { user } = await (await getPayload({ config })).auth({ headers: studentHeaders(await headers()) });
  if (user?.collection === "students") redirect("/career/dashboard");
}
