"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CornerDownRight } from "lucide-react";
import { questionsFor, score, stageFor, type Answers } from "@/lib/assessment";
import { addResult, getStudent } from "@/lib/store";

const ratingLabels = ["Not at all", "A little", "Somewhat", "Mostly", "Totally me"];

export default function Assessment() {
  const router = useRouter();
  const [cls, setCls] = useState<number | null>(null);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  useEffect(() => {
    const s = getStudent();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
    if (s?.cls) setCls(s.cls);
  }, []);

  const qs = useMemo(() => (cls ? questionsFor(stageFor(cls)) : []), [cls]);
  const q = qs[i];

  if (!cls)
    return (
      <div className="text-center">
        <p className="font-hand text-[26px]">Let&apos;s begin!</p>
        <h2 className="mt-2 text-[36px] font-bold md:text-[48px]">Which class are you in?</h2>
        <p className="mt-3 text-muted">Questions adapt to your stage of education.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {[8, 9, 10, 11, 12].map((c) => (
            <button key={c} onClick={() => {
                setCls(c);
                setAnswers({});
                setI(0);
              }} className="size-24 rounded-[6px] border border-line bg-white text-[28px] font-bold transition hover:-translate-y-1 hover:bg-yellow">
              {c}
            </button>
          ))}
        </div>
      </div>
    );

  const pick = (v: number) => {
    setAnswers((a) => ({ ...a, [q.id]: v }));
    if (i < qs.length - 1) setTimeout(() => setI((cur) => (cur === i ? i + 1 : cur)), 250);
  };

  const finish = () => {
    addResult({ date: new Date().toISOString(), cls, scores: score(qs, answers) });
    router.push("/career/report");
  };

  const done = Object.keys(answers).length;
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
        <button onClick={() => (i ? setI(i - 1) : setCls(null))} className="inline-flex items-center gap-2 font-medium">
          <ArrowLeft className="size-4" /> Back
        </button>
        {isLast ? (
          <button
            disabled={done < qs.length}
            onClick={finish}
            className="inline-flex items-center gap-2 rounded-[4px] bg-ink px-6 py-3.5 font-medium text-white transition enabled:hover:-translate-y-0.5 disabled:opacity-40"
          >
            <CornerDownRight className="size-4" /> See My Results
          </button>
        ) : (
          <button disabled={answers[q.id] === undefined} onClick={() => setI(i + 1)} className="inline-flex items-center gap-2 font-medium disabled:opacity-30">
            Next <ArrowRight className="size-4" />
          </button>
        )}
      </div>
    </div>
  );
}
