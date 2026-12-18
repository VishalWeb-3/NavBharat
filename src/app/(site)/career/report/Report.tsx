"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, Lock, CornerDownRight } from "lucide-react";
import { clusterNames, ranked, recommend, type Cluster } from "@/lib/assessment";
import { getResults, getStudent, type Result, type Student } from "@/lib/store";
import { Tag } from "@/components/ui";

const sample: Result = {
  id: 0,
  createdAt: "2026-12-01T00:00:00Z",
  cls: 10,
  scores: { engineering: 86, defence: 72, research: 64, creative: 48, business: 40, medicine: 35, law: 30, education: 28 },
};
const barTones = ["bg-green", "bg-blue", "bg-yellow", "bg-pink"];

export default function Report() {
  const [res, setRes] = useState<Result | null>(null);
  const [student, setStudent] = useState<Student | null>(null);

  // Logged out, or no results yet: show the sample so visitors can see what a report looks like.
  useEffect(() => {
    const id = Number(new URLSearchParams(window.location.search).get("id"));
    Promise.all([getResults(), getStudent()]).then(([results, s]) => {
      setRes(results.find((r) => r.id === id) ?? results[0] ?? sample);
      setStudent(s);
    });
  }, []);
  if (!res) return <p className="text-center text-muted">Loading report…</p>;

  const isSample = res === sample;
  const order = ranked(res.scores);
  const top = recommend(res.scores);
  const strengths = order.slice(0, 3).map(([c]) => c as Cluster);
  const growth = order.slice(-2).map(([c]) => c as Cluster);

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        {isSample ? <Tag tone="pink">Sample report — take the assessment to see yours</Tag> : <Tag tone="green">Your latest report</Tag>}
        <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-[4px] bg-ink px-5 py-3 font-medium text-white">
          <Download className="size-4" /> Download PDF
        </button>
      </div>

      <div className="rounded-[10px] bg-yellow p-7 md:p-10">
        <p className="font-hand text-[24px]">Career Discovery Report</p>
        <h1 className="mt-1 text-[36px] leading-tight font-bold md:text-[52px]">{student?.name ?? (isSample ? "Example Student" : "Student")}</h1>
        <p className="mt-2 text-[17px]">
          Class {res.cls} · {student?.school ?? "Nav Bharat Gurukul"} · {new Date(res.createdAt).toLocaleDateString("en-IN", { dateStyle: "long" })}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-[10px] border border-line p-7">
          <h2 className="text-[26px] font-semibold">Interest Analysis</h2>
          <div className="mt-6 space-y-4">
            {order.map(([c, v], i) => (
              <div key={c}>
                <div className="flex justify-between text-[15px] font-medium">
                  <span>{clusterNames[c]}</span>
                  <span>{v}%</span>
                </div>
                <div className="mt-1.5 h-3 rounded-full bg-line">
                  <div className={`h-full rounded-full ${barTones[Math.min(i, 3)]}`} style={{ width: `${v}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="space-y-6">
          <div className="rounded-[10px] bg-green p-7">
            <h2 className="text-[22px] font-semibold">Key Strengths</h2>
            <ul className="mt-3 space-y-1.5">{strengths.map((c) => <li key={c}>• {clusterNames[c]}</li>)}</ul>
          </div>
          <div className="rounded-[10px] bg-blue p-7">
            <h2 className="text-[22px] font-semibold">Areas to Explore & Grow</h2>
            <ul className="mt-3 space-y-1.5">{growth.map((c) => <li key={c}>• {clusterNames[c]}</li>)}</ul>
          </div>
        </section>
      </div>

      <section className="rounded-[10px] border border-line p-7">
        <h2 className="text-[26px] font-semibold">Your Top 3 Career Matches</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {top.map((c, i) => (
            <div key={c.title} className="rounded-[8px] bg-cream p-6">
              <span className="text-[14px] font-medium text-muted">#{i + 1} · {clusterNames[c.cluster]}</span>
              <h3 className="mt-2 text-[22px] font-semibold">{c.title}</h3>
              <p className="mt-2 text-[15px] text-[#484848]">{c.why}</p>
              <p className="mt-4 text-[14px] font-semibold">Key exams</p>
              <p className="text-[14px] text-[#484848]">{c.exams.join(", ")}</p>
              <p className="mt-3 text-[14px] font-semibold">Skills to build</p>
              <p className="text-[14px] text-[#484848]">{c.skills.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-[10px] border border-line p-7">
        <h2 className="text-[26px] font-semibold">Personalised Career Roadmap · {top[0].title}</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-5">
          {(
            [
              ["After Class 10", top[0].roadmap.after10],
              ["After Class 12", top[0].roadmap.after12],
              ["Graduation", top[0].roadmap.graduation],
              ["Certifications & Internships", top[0].roadmap.certifications],
              ["Career Opportunities", top[0].roadmap.opportunities],
            ] as const
          ).map(([t, d], i) => (
            <li key={t} className={`rounded-[8px] p-5 ${i ? "select-none blur-[5px]" : "bg-mint"} ${i ? "bg-cream" : ""}`}>
              <span className="text-[13px] font-bold">STEP {i + 1}</span>
              <p className="mt-1 font-semibold">{t}</p>
              <p className="mt-2 text-[14px] text-[#484848]">{d}</p>
            </li>
          ))}
        </ol>
        <div className="no-print absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 bg-gradient-to-t from-white via-white/90 to-transparent pt-24 pb-7 text-center">
          <Lock className="size-6" />
          <p className="max-w-md font-medium">The full roadmap is coming soon with Premium. Until then, you can request a counselling session from your dashboard.</p>
          <Link href="/career/dashboard" className="inline-flex items-center gap-2 rounded-[4px] bg-yellow px-5 py-3 font-medium">
            <CornerDownRight className="size-4" /> Request Counselling
          </Link>
        </div>
      </section>

      <p className="text-[14px] text-muted">
        This report is guidance based on your responses and is not a psychological diagnosis or a guarantee of success. Discuss it with your parents
        and a counsellor before making decisions.
      </p>
    </div>
  );
}
