"use client";

import { useEffect, useState } from "react";
import Link from "@/components/Link";
import { Download, Lock, CornerDownRight } from "lucide-react";
import { clusterNames, ranked, recommend } from "@/lib/assessment";
import type { CareerReport, ReportCareer } from "@/lib/report";
import { getReport, getStudent, type Student } from "@/lib/store";
import { Tag } from "@/components/ui";

const scores = { engineering: 86, defence: 72, research: 64, creative: 48, business: 40, medicine: 35, law: 30, education: 28 };
const sample: CareerReport = { id: 0, createdAt: "2026-12-01T00:00:00Z", cls: 10, scores, premium: false, analysis: null, careers: recommend(scores) };
const barTones = ["bg-green", "bg-blue", "bg-yellow", "bg-pink"];
const premiumParts = ["Why each career fits you", "Subjects and qualifications", "Colleges and courses", "Career progression", "Full roadmap from your class onwards", "Your three-month skill plan"];

export default function Report() {
  const [report, setReport] = useState<CareerReport | null>(null);
  const [student, setStudent] = useState<Student | null>(null);
  const [error, setError] = useState("");

  // Logged out, or no results yet: show the sample so visitors can see what a report looks like.
  useEffect(() => {
    const id = Number(new URLSearchParams(window.location.search).get("id")) || undefined;
    getStudent()
      .then(async (s) => {
        setStudent(s);
        setReport((s && (await getReport(id))) ?? sample);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Your report could not be opened. Please try again."));
  }, []);
  if (error) return <p role="alert" className="rounded-[4px] bg-pink px-4 py-3 text-center">{error}</p>;
  if (!report) return <p role="status" className="text-center text-muted">{student ? "Preparing your report. The first time can take up to half a minute…" : "Loading report…"}</p>;

  const isSample = report === sample;
  const order = ranked(report.scores);
  const { analysis, careers, plan } = report;
  const strengths = analysis?.strengths ?? order.slice(0, 3).map(([c]) => clusterNames[c]);
  const growth = analysis?.improve ?? order.slice(-2).map(([c]) => clusterNames[c]);

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        {isSample ? <Tag tone="pink">Sample report — take the assessment to see yours</Tag> : <Tag tone="green">{report.premium ? "Premium report" : "Free report"}</Tag>}
        <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-[4px] bg-ink px-5 py-3 font-medium text-white">
          <Download className="size-4" /> Download PDF
        </button>
      </div>

      <div className="rounded-[10px] bg-yellow p-7 md:p-10">
        <p className="font-hand text-[24px]">Career Discovery Report</p>
        <h1 className="mt-1 text-[36px] leading-tight font-bold md:text-[52px]">{isSample ? "Example Student" : student?.name}</h1>
        <p className="mt-2 text-[17px]">
          Class {report.cls} · {(!isSample && student?.school) || "Nav Bharat Gurukul"} · {new Date(report.createdAt).toLocaleDateString("en-IN", { dateStyle: "long" })}
        </p>
        {analysis && <p className="mt-6 max-w-3xl text-[18px] leading-relaxed">{analysis.summary}</p>}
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
            <Bullets items={strengths} />
          </div>
          <div className="rounded-[10px] bg-blue p-7">
            <h2 className="text-[22px] font-semibold">Areas to Explore & Grow</h2>
            <Bullets items={growth} />
          </div>
        </section>
      </div>

      {report.premium ? (
        careers.map((c, i) => <FullCareer key={c.title} career={c} rank={i + 1} />)
      ) : (
        <section className="rounded-[10px] border border-line p-7">
          <h2 className="text-[26px] font-semibold">Your Top 3 Career Matches</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {careers.map((c, i) => (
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
      )}

      {plan && (
        <section className="rounded-[10px] bg-mint p-7">
          <h2 className="text-[26px] font-semibold">Your Three-Month Skill Plan</h2>
          <ol className="mt-5 space-y-3">
            {plan.map((step, i) => (
              <li key={step} className="flex gap-3 text-[16px]">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-[14px] font-bold">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>
      )}

      {!report.premium && (
        <section className="no-print rounded-[10px] bg-cream p-7 text-center md:p-10">
          <Lock className="mx-auto size-7" />
          <h2 className="mt-3 text-[26px] font-semibold">See the full report with Premium</h2>
          <ul className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2">
            {premiumParts.map((p) => (
              <li key={p} className="rounded-full bg-white px-4 py-2 text-[15px]">{p}</li>
            ))}
          </ul>
          <Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-[4px] bg-yellow px-5 py-3 font-medium">
            <CornerDownRight className="size-4" /> Ask About Premium
          </Link>
        </section>
      )}

      <p className="text-[14px] text-muted">
        {analysis && "The personal explanations are written by AI from your answers and may contain mistakes. "}
        This report is guidance based on your responses and is not a psychological diagnosis or a guarantee of success. Check exam rules, eligibility and
        colleges on their official websites, and discuss the report with your parents and a counsellor before making decisions.
      </p>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-5">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function FullCareer({ career: c, rank }: { career: ReportCareer; rank: number }) {
  const d = c.details;
  if (!d) return null;
  const facts = [
    ["Subjects after Class 10", d.stream], ["Required qualification", d.qualification], ["Entrance exams", c.exams.join(", ")],
    ["Colleges to look at", d.colleges.join("; ")], ["Skills to build", c.skills.join(", ")], ["Career progression", d.progression.join(" → ")],
    ["Future opportunities", d.future], ["Related careers", d.related.join(", ")],
  ];
  const steps = [
    ["Now, up to Class 10", d.roadmap.now], ["After Class 10", d.roadmap.after10], ["After Class 12", d.roadmap.after12],
    ["Graduation", d.roadmap.graduation], ["Certifications & Internships", d.roadmap.certifications], ["Where you could work", d.roadmap.opportunities],
  ];
  return (
    <section className="rounded-[10px] border border-line p-7">
      <span className="text-[14px] font-medium text-muted">#{rank} · {clusterNames[c.cluster]}</span>
      <h2 className="mt-1 text-[30px] leading-tight font-semibold">{c.title}</h2>
      <p className="mt-3 max-w-3xl text-[17px]">{c.reason ?? c.why}</p>
      <dl className="mt-7 grid gap-x-8 gap-y-5 md:grid-cols-2">
        {facts.map(([t, v]) => (
          <div key={t} className="border-t border-line pt-3">
            <dt className="text-[14px] font-semibold">{t}</dt>
            <dd className="mt-1 text-[15px] text-[#484848]">{v}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-9 text-[20px] font-semibold">Your roadmap</h3>
      <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map(([t, v], i) => (
          <li key={t} className={`break-inside-avoid rounded-[8px] p-5 ${i ? "bg-cream" : "bg-mint"}`}>
            <span className="text-[13px] font-bold">STEP {i + 1}</span>
            <p className="mt-1 font-semibold">{t}</p>
            <p className="mt-2 text-[14px] text-[#484848]">{v}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
