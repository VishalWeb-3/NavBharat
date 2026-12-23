"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "@/components/Link";
import { useRouter } from "next/navigation";
import { ClipboardList, FileText, Crown, Video, CornerDownRight, LogOut } from "lucide-react";
import { clusterNames, ranked } from "@/lib/assessment";
import { getResults, getSessionRequest, getStudent, logout, requestSession, type Result, type SessionRequest, type Student } from "@/lib/store";
import { inputCls } from "@/components/ui";

export default function Dashboard() {
  const router = useRouter();
  const [student, setStudent] = useState<Student | null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [session, setSession] = useState<SessionRequest | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [greet, setGreet] = useState("Welcome");

  useEffect(() => {
    getStudent().then((s) => (s ? setStudent(s) : router.replace("/login?next=/career/dashboard")));
    getResults().then(setResults);
    const h = new Date().getHours(); // client-only: avoids server/client time mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the clock is only read on the client
    setGreet(h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : "Good Evening");
  }, [router]);

  useEffect(() => {
    // Checked again while the page is open, so a meeting shows soon after staff schedule it. A failed check keeps what is on screen.
    const check = () => document.visibilityState === "visible" && getSessionRequest().then((s) => s && setSession(s)).catch(() => {});
    check();
    const timer = setInterval(check, 20_000);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);

  const askForSession = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = String(new FormData(event.currentTarget).get("message") ?? "");
    setSending(true);
    setError("");
    try {
      await requestSession(message);
      setSession({ status: "new" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your request could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  };

  if (!student) return <p className="text-center text-muted">Loading…</p>;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-hand text-[24px]">Student Dashboard</p>
          <h1 className="text-[36px] font-bold md:text-[48px]">
            Hi {student.name.split(" ")[0]}! {greet}!
          </h1>
          <p className="text-muted">
            Class {student.cls} · {student.school}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/career/assessment" className="inline-flex items-center gap-2 rounded-[4px] bg-yellow px-5 py-3.5 font-medium">
            <CornerDownRight className="size-4" /> {results.length ? "Retake Assessment" : "Start Assessment"}
          </Link>
          <button onClick={() => logout().then(() => router.push("/login"))} className="inline-flex items-center gap-2 rounded-[4px] border border-line bg-white px-5 py-3.5 font-medium transition hover:border-ink">
            <LogOut className="size-4" /> Log Out
          </button>
        </div>
      </div>

      <section className="mt-10 rounded-[10px] bg-cream p-6 md:p-8">
        <h2 className="flex items-center gap-3 text-[24px] font-semibold">
          <Video className="size-7" strokeWidth={1.5} /> 1-to-1 Mentor Session
        </h2>
        {session?.status === "scheduled" && session.scheduledAt ? (
          <div role="status" className="mt-4 flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="mb-2 font-medium">Your meeting has been scheduled ✓</p>
              <p className="text-[18px] font-medium">{new Date(session.scheduledAt).toLocaleString("en-IN", { dateStyle: "full", timeStyle: "short" })}</p>
              <p className="mt-1 text-[#484848]">With {session.mentorName ?? "your mentor"}, on Google Meet. Use your full name when you join.</p>
            </div>
            {session.link && (
              <a href={session.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-[4px] bg-ink px-5 py-3 font-medium text-white">
                <Video className="size-4" /> Join on Google Meet
              </a>
            )}
          </div>
        ) : session?.status === "new" ? (
          <p role="status" className="mt-4">
            <span className="font-medium">Request sent ✓</span> We&apos;ll choose a mentor and contact you on {student.username} to agree a time. The meeting link will appear here.
          </p>
        ) : (
          <form onSubmit={askForSession} className="mt-3">
            <p className="text-[#484848]">Meet a mentor on a private video call to talk about your report, studies or career.</p>
            <label htmlFor="message" className="mt-5 block text-[15px] font-medium">What would you like to talk about, and when are you free? (optional)</label>
            <textarea id="message" name="message" rows={3} maxLength={500} placeholder="e.g. Choosing between PCM and PCB. Free on weekdays after 5 pm." className={`${inputCls} mt-1.5`} />
            <button disabled={sending} className="mt-4 inline-flex items-center gap-2 rounded-[4px] bg-ink px-5 py-3 font-medium text-white disabled:opacity-60">
              <CornerDownRight className="size-4" /> {sending ? "Sending…" : "Request a Mentor Session"}
            </button>
          </form>
        )}
        {error && <p role="alert" className="mt-4 rounded-[4px] bg-pink px-4 py-3 text-[15px]">{error}</p>}
      </section>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="rounded-[4px] bg-green p-6">
          <ClipboardList className="size-8" strokeWidth={1.5} />
          <p className="mt-6 text-[40px] font-bold">{results.length}</p>
          <p>Assessments taken</p>
        </div>
        <div className="rounded-[4px] bg-blue p-6">
          <FileText className="size-8" strokeWidth={1.5} />
          <p className="mt-6 text-[22px] leading-tight font-semibold">{results[0] ? clusterNames[ranked(results[0].scores)[0][0]] : "—"}</p>
          <p className="mt-1">Top interest area</p>
        </div>
        <div className="rounded-[4px] bg-pink p-6">
          <Crown className="size-8" strokeWidth={1.5} />
          <p className="mt-6 text-[22px] font-semibold">{student.premium ? "Premium" : "Free Plan"}</p>
          {student.premium ? (
            <p className="mt-1">Your full report is open</p>
          ) : (
            <Link href="/career#plans" className="mt-1 inline-block underline">
              See Premium
            </Link>
          )}
        </div>
      </div>

      <section className="mt-8 rounded-[10px] border border-line p-6">
          <h2 className="text-[24px] font-semibold">Assessment History & Reports</h2>
          {results.length ? (
            <ul className="mt-4 divide-y divide-line">
              {results.map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-medium">{new Date(r.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</p>
                    <p className="text-[14px] text-muted">Top: {clusterNames[ranked(r.scores)[0][0]]}</p>
                  </div>
                  <Link href={`/career/report?id=${r.id}`} className="rounded-full bg-cream px-4 py-2 text-[14px] font-medium">
                    View Report
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-muted">No assessments yet. Take your first one — it takes about 10 minutes.</p>
          )}
      </section>
    </div>
  );
}
