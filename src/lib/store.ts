// Browser-side calls to the student API. Login sets an HTTP-only cookie, so these need no token handling.
// /api/student/* is Payload's API with the student's own login, kept apart from a staff login (see student-login.ts).
import type { Answers, Cluster } from "./assessment";
import type { CareerReport } from "./report";

export type Student = { id: number; name: string; cls: number; school: string; email: string; username: string; premium?: boolean | null };
export type Result = { id: number; createdAt: string; cls: number; scores: Record<Cluster, number> };

export type SessionRequest = { status: "new" | "scheduled" | "completed" | "cancelled"; scheduledAt?: string | null; mentorName?: string | null; link?: string | null };

const json = { "Content-Type": "application/json" };
const errorOf = async (res: Response) => {
  const body = (await res.json().catch(() => ({}))) as { error?: string; errors?: { message: string }[] };
  return body.error ?? body.errors?.[0]?.message ?? "Something went wrong. Please try again.";
};

/** The logged-in student, or null. */
export async function getStudent(): Promise<Student | null> {
  const res = await fetch("/api/student/students/me");
  return res.ok ? (((await res.json()) as { user: Student | null }).user ?? null) : null;
}

/** The logged-in student's results, newest first ([] when logged out). */
export async function getResults(): Promise<Result[]> {
  // shortcut: newest 50 only; add paging if a student ever takes more.
  const res = await fetch("/api/student/assessment-results?sort=-createdAt&limit=50&depth=0");
  return res.ok ? ((await res.json()) as { docs: Result[] }).docs : [];
}

/** Sends answers; the server scores them. Returns the saved result's id. */
export async function saveResult(answers: Answers): Promise<number> {
  const res = await fetch("/api/student/assessment-results?depth=0", { method: "POST", headers: json, body: JSON.stringify({ answers }) });
  if (!res.ok) throw new Error(await errorOf(res));
  return ((await res.json()) as { doc: Result }).doc.id;
}

/** The report with this id, or the newest. Null when logged out or there is none. Throws with a message to show on failure. */
export async function getReport(id?: number): Promise<CareerReport | null> {
  const res = await fetch("/api/career-report", { method: "POST", headers: json, body: JSON.stringify({ id }) });
  if (res.status === 401 || res.status === 404) return null;
  if (!res.ok) throw new Error(await errorOf(res));
  return (await res.json()) as CareerReport;
}

/** The student's latest mentor session, or null. */
export async function getSessionRequest(): Promise<SessionRequest | null> {
  const res = await fetch("/api/student/counselling-requests?sort=-createdAt&limit=1&depth=0");
  return res.ok ? (((await res.json()) as { docs: SessionRequest[] }).docs[0] ?? null) : null;
}

/** Asks for a 1-to-1 session. Throws with a message to show on failure. */
export async function requestSession(message: string) {
  const res = await fetch("/api/request-session", { method: "POST", headers: json, body: JSON.stringify({ message }) });
  if (!res.ok) throw new Error(await errorOf(res));
}

/** Logs in with mobile number and password, and returns the student. Throws with a message to show on failure. */
export async function login(mobile: string, password: string): Promise<Student> {
  const res = await fetch("/api/student/students/login", { method: "POST", headers: json, body: JSON.stringify({ username: mobile, password }) });
  if (!res.ok) throw new Error(res.status === 401 ? "Wrong mobile number or password." : await errorOf(res));
  return ((await res.json()) as { user: Student }).user;
}

/** Creates the account (with the form's Turnstile token), then logs in and returns the student. */
export async function register(fields: Record<string, FormDataEntryValue>): Promise<Student> {
  const res = await fetch("/api/register", { method: "POST", headers: json, body: JSON.stringify(fields) });
  if (!res.ok) throw new Error(await errorOf(res));
  return login(String(fields.mobile), String(fields.password));
}

/** Asks for a password reset email. Throws with a message to show on failure. */
export async function requestReset(fields: Record<string, FormDataEntryValue>) {
  const res = await fetch("/api/forgot-password", { method: "POST", headers: json, body: JSON.stringify(fields) });
  if (!res.ok) throw new Error(await errorOf(res));
}

/** Sets a new password with the token from the reset email, which also logs the student in. */
export async function resetPassword(token: string, password: string) {
  const res = await fetch("/api/student/students/reset-password", { method: "POST", headers: json, body: JSON.stringify({ token, password }) });
  if (!res.ok) throw new Error(res.status === 403 ? "This link has expired or was already used. Ask for a new one." : await errorOf(res));
}

export const logout = () => fetch("/api/student/students/logout", { method: "POST" });
