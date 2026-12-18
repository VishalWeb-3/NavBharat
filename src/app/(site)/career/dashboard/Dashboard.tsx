"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ClipboardList, FileText, CalendarCheck, Crown, Video, CornerDownRight } from "lucide-react";
import { clusterNames, ranked } from "@/lib/assessment";
import { classWindow } from "@/lib/class-time";
import { getLiveClasses, getResults, getSessionRequest, getStudent, joinClass, logout, requestSession, type LiveClass, type Result, type SessionRequest, type Student } from "@/lib/store";

export default function Dashboard() {
  const router = useRouter();
  const [student, setStudent] = useState<Student | null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [session, setSession] = useState<SessionRequest | null>(null);
  const [classes, setClasses] = useState<LiveClass[]>([]);
  const [now, setNow] = useState(0);
  const [joining, setJoining] = useState(0); // id of the class being opened
  const [classError, setClassError] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [greet, setGreet] = useState("Welcome");

  useEffect(() => {
    getStudent().then((s) => (s ? setStudent(s) : router.replace("/login?next=/career/dashboard")));
    getResults().then(setResults);
    getSessionRequest().then(setSession);
    const refresh = () => getLiveClasses().then((c) => (setClasses(c), setNow(Date.now())));
    refresh();
    const timer = setInterval(refresh, 60_000); // so Join appears without reloading the page
    const h = new Date().getHours(); // client-only: avoids server/client time mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the clock is only read on the client
    setGreet(h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : "Good Evening");
    return () => clearInterval(timer);
  }, [router]);

  const askForSession = async () => {
    setSending(true);
    setError("");
    try {
      await requestSession();
      setSession({ status: "new" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your request could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const join = async (id: number) => {
    setJoining(id);
    setClassError("");
    try {
      window.location.assign(await joinClass(id));
    } catch (err) {
      setClassError(err instanceof Error ? err.message : "The class could not be opened. Please try again.");
    } finally {
      setJoining(0);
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
            Class {student.cls} · {student.school} ·{" "}
            <button onClick={() => logout().then(() => router.push("/login"))} className="underline">
              Log out
            </button>
          </p>
        </div>
        <Link href="/career/assessment" className="inline-flex items-center gap-2 rounded-[4px] bg-yellow px-5 py-3.5 font-medium">
          <CornerDownRight className="size-4" /> {results.length ? "Retake Assessment" : "Start Assessment"}
        </Link>
      </div>

      {student.batch && (
        <section className="mt-10 rounded-[10px] border border-line p-6">
          <h2 className="flex items-center gap-3 text-[24px] font-semibold">
            <Video className="size-7" strokeWidth={1.5} /> Live Classes
          </h2>
          {classes.length ? (
            <ul className="mt-4 divide-y divide-line">
              {classes.map((c) => (
                <li key={c.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-medium">{c.title}</p>
                    <p className="text-[14px] text-muted">
                      {new Date(c.startsAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} · {c.minutes} minutes
                    </p>
                  </div>
                  {now >= classWindow(c.startsAt, c.minutes).opens ? (
                    <button onClick={() => join(c.id)} disabled={joining > 0} className="rounded-[4px] bg-yellow px-5 py-2.5 font-medium disabled:opacity-60">
                      {joining === c.id ? "Opening…" : "Join Class"}
                    </button>
                  ) : (
                    <span className="text-[14px] text-muted">Opens 10 minutes before</span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-muted">No classes scheduled right now.</p>
          )}
          {classError && <p role="alert" className="mt-4 rounded-[4px] bg-pink px-4 py-3 text-[15px]">{classError}</p>}
          <p className="mt-4 text-[14px] text-muted">Classes open in Google Meet. Join with your full name, so the teacher knows who to let in.</p>
        </section>
      )}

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
              Upgrade to Premium
            </Link>
          )}
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <section className="rounded-[10px] border border-line p-6">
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
        <section className="rounded-[10px] bg-cream p-6">
          <CalendarCheck className="size-8" strokeWidth={1.5} />
          <h2 className="mt-4 text-[24px] font-semibold">1-to-1 Counselling</h2>
          <p className="mt-2 text-[#484848]">Talk to a career counsellor about your report and next steps.</p>
          {session?.status === "scheduled" && session.scheduledAt ? (
            <p className="mt-6 font-medium">
              Your session is on {new Date(session.scheduledAt).toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" })}.
            </p>
          ) : session?.status === "new" ? (
            <p role="status" className="mt-6 font-medium">
              Request sent ✓ We&apos;ll contact you on {student.username}.
            </p>
          ) : (
            <button
              onClick={askForSession}
              disabled={sending}
              className="mt-6 inline-flex items-center gap-2 rounded-[4px] bg-ink px-5 py-3 font-medium text-white disabled:opacity-60"
            >
              <CornerDownRight className="size-4" /> {sending ? "Sending…" : "Request a Session"}
            </button>
          )}
          {error && (
            <p role="alert" className="mt-4 rounded-[4px] bg-pink px-4 py-3 text-[15px]">
              {error}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
