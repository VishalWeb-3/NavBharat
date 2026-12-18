"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CornerDownRight } from "lucide-react";
import { profileQuestion, questionsFor, type Answers } from "@/lib/assessment";
import { getResults, getStudent, saveResult } from "@/lib/store";

const ratingLabels = ["Not at all", "A little", "Somewhat", "Mostly", "Totally me"];

export default function Assessment() {
  const router = useRouter();
  const [taker, setTaker] = useState<{ id: number; cls: number; attempt: number } | null>(null);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Questions depend on the student and their class, and change on a retake. Results are saved to the account, so log in first.
  useEffect(() => {
    Promise.all([getStudent(), getResults()]).then(([s, past]) => (s ? setTaker({ id: s.id, cls: s.cls, attempt: past.length }) : router.replace("/login?next=/career/assessment")));
  }, [router]);

  const track = taker ? (answers[profileQuestion(taker.cls).id] ?? 0) : 0;
  const qs = useMemo(() => (taker ? questionsFor(taker.cls, track, taker.id, taker.attempt) : []), [taker, track]);
  const q = qs[i];

  if (!taker) return <p className="text-center text-muted">Loading…</p>;

  const pick = (v: number) => {
    setAnswers((a) => ({ ...a, [q.id]: v }));
    if (i < qs.length - 1) setTimeout(() => setI((cur) => (cur === i ? i + 1 : cur)), 250);
  };

  const finish = async () => {
    setSaving(true);
    setError("");
    try {
      router.push(`/career/report?id=${await saveResult(Object.fromEntries(qs.map((x) => [x.id, answers[x.id]])))}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your answers could not be saved. Please try again.");
      setSaving(false);
    }
  };

  const done = qs.filter((x) => answers[x.id] !== undefined).length; // answers for another stream stay behind if the first answer changes
  const isLast = i === qs.length - 1;

  return (
    <div>
      <div className="flex items-center justify-between text-[15px] font-medium">
        <span className="rounded-full bg-cream px-3 py-1">{q.area}</span>
        <span>
          {i + 1} / {qs.length}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-green transition-all duration-500" style={{ width: `${(done / qs.length) * 100}%` }} />
      </div>

      <div key={q.id} className="animate-[fadeUp_.4s_ease]">
        {q.kind === "scenario" && <p className="mt-10 font-hand text-[24px]">Imagine this…</p>}
        <h2 className={`${q.kind === "scenario" ? "mt-1" : "mt-10"} text-[28px] leading-tight font-bold md:text-[40px]`}>{q.text}</h2>

        {q.kind === "rating" ? (
          <div className="mt-10 grid grid-cols-5 gap-2 md:gap-3">
            {ratingLabels.map((l, v) => (
              <button
                key={l}
                onClick={() => pick(v + 1)}
                className={`flex flex-col items-center gap-2 rounded-[6px] border px-1 py-5 text-[13px] font-medium transition hover:-translate-y-1 md:text-[15px] ${
                  answers[q.id] === v + 1 ? "border-ink bg-yellow" : "border-line bg-white"
                }`}
              >
                <span className="text-[28px] font-bold">{v + 1}</span>
                {l}
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-3 md:grid-cols-2">
            {q.options.map((o, v) => (
              <button
                key={o.label}
                onClick={() => pick(v)}
                className={`flex items-center gap-4 rounded-[6px] border p-5 text-left text-[17px] font-medium transition hover:-translate-y-1 ${
                  answers[q.id] === v ? "border-ink bg-yellow" : "border-line bg-white"
                }`}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cream font-bold">{"ABCD"[v]}</span>
                {o.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-10 flex items-center justify-between">
        <button disabled={i === 0} onClick={() => setI(i - 1)} className="inline-flex items-center gap-2 font-medium disabled:opacity-30">
          <ArrowLeft className="size-4" /> Back
        </button>
        {isLast ? (
          <button
            disabled={done < qs.length || saving}
            onClick={finish}
            className="inline-flex items-center gap-2 rounded-[4px] bg-ink px-6 py-3.5 font-medium text-white transition enabled:hover:-translate-y-0.5 disabled:opacity-40"
          >
            <CornerDownRight className="size-4" /> {saving ? "Saving…" : "See My Results"}
          </button>
        ) : (
          <button disabled={answers[q.id] === undefined} onClick={() => setI(i + 1)} className="inline-flex items-center gap-2 font-medium disabled:opacity-30">
            Next <ArrowRight className="size-4" />
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-6 rounded-[4px] bg-pink px-4 py-3 text-[15px]">
          {error}
        </p>
      )}
    </div>
  );
}
