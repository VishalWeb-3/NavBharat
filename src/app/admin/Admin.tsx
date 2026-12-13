"use client";

import { useState } from "react";
import { LayoutDashboard, Inbox, Users, CalendarCheck, FileStack, Download } from "lucide-react";
import { Logo, inputCls } from "@/components/ui";

// shortcut: static mock data; these tables become Payload collections (enquiries, students, sessions) with role-based access.
type Role = "Administrator" | "Counsellor" | "Content Manager";
const statuses = ["New enquiry", "Contacted", "Counselling completed", "Application received", "Admission confirmed"];
const statusTone = ["bg-yellow", "bg-blue", "bg-pink", "bg-mint", "bg-green"];

const initialEnquiries = [
  { student: "Ishaan Gupta", parent: "Rakesh Gupta", mobile: "98290 11223", cls: "Class XI", programme: "JEE Preparation", residential: "Hostel", status: 0 },
  { student: "Ananya Rao", parent: "Meera Rao", mobile: "99280 44556", cls: "Class IX", programme: "CBSE Academics", residential: "Day scholar", status: 1 },
  { student: "Vihaan Singh", parent: "Col. A. Singh", mobile: "97720 78901", cls: "Class XI", programme: "NDA Preparation", residential: "Hostel", status: 2 },
  { student: "Diya Patel", parent: "Nirav Patel", mobile: "90010 33445", cls: "Class IX", programme: "JEE Foundation", residential: "Hostel", status: 3 },
  { student: "Kabir Jain", parent: "Pooja Jain", mobile: "94140 66778", cls: "Class XI", programme: "CBSE Academics", residential: "Day scholar", status: 4 },
];
const students = [
  { name: "Aarav Sharma", cls: 10, school: "DPS Jaipur", plan: "Premium", top: "Engineering & Technology", tests: 2 },
  { name: "Riya Mehta", cls: 9, school: "St. Xavier's", plan: "Free", top: "Design, Media & Creative Arts", tests: 1 },
  { name: "Karan Singh", cls: 12, school: "Nav Bharat Gurukul", plan: "Premium", top: "Defence & Uniformed Services", tests: 3 },
  { name: "Sara Khan", cls: 11, school: "KV No. 1", plan: "Free", top: "Medicine & Health Sciences", tests: 1 },
];
const sessions = [
  { name: "Aarav Sharma", when: "2026-12-16T16:00", counsellor: "Dr. Nidhi Arora", remark: "Discuss IIST vs IIT aerospace." },
  { name: "Karan Singh", when: "2026-12-18T11:30", counsellor: "Maj. (Retd.) R. Yadav", remark: "SSB preparation plan." },
];
const content = ["Pages", "Academic programmes", "Photos & videos", "Testimonials", "Blog & articles", "Announcements", "Pricing & paid features", "SEO settings"];

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, roles: ["Administrator", "Counsellor", "Content Manager"] },
  { id: "enquiries", label: "Admission Enquiries", icon: Inbox, roles: ["Administrator"] },
  { id: "students", label: "Career Students", icon: Users, roles: ["Administrator", "Counsellor"] },
  { id: "sessions", label: "Counselling Sessions", icon: CalendarCheck, roles: ["Administrator", "Counsellor"] },
  { id: "content", label: "Website Content", icon: FileStack, roles: ["Administrator", "Content Manager"] },
] as const;

const th = "px-4 py-3 text-left text-[13px] font-semibold uppercase tracking-wide text-muted";
const td = "px-4 py-3.5 text-[15px] border-t border-line";

export default function Admin() {
  const [role, setRole] = useState<Role>("Administrator");
  const [tab, setTab] = useState<string>("overview");
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const visible = tabs.filter((t) => (t.roles as readonly string[]).includes(role));
  const current = visible.some((t) => t.id === tab) ? tab : "overview";

  return (
    <div className="grid min-h-dvh bg-cream lg:grid-cols-[250px_1fr]">
      <aside className="flex flex-col gap-6 border-r border-line bg-white p-5">
        <Logo />
        <label className="text-[13px] font-medium text-muted">
          Signed in as
          <select value={role} onChange={(e) => setRole(e.target.value as Role)} className={`${inputCls} mt-1 py-2 text-[15px]`}>
            <option>Administrator</option>
            <option>Counsellor</option>
            <option>Content Manager</option>
          </select>
        </label>
        <nav className="flex gap-1 overflow-x-auto lg:flex-col">
          {visible.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-3 rounded-[6px] px-3 py-2.5 text-left text-[15px] whitespace-nowrap ${current === t.id ? "bg-cream font-semibold" : "text-muted hover:bg-cream/60"}`}
            >
              <t.icon className="size-4" /> {t.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 p-5 md:p-8">
        <h1 className="text-[32px] font-bold">{visible.find((t) => t.id === current)?.label}</h1>

        {current === "overview" && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["New enquiries", enquiries.filter((e) => e.status === 0).length, "bg-yellow"],
              ["Career students", students.length, "bg-green"],
              ["Premium users", students.filter((s) => s.plan === "Premium").length, "bg-pink"],
              ["Upcoming sessions", sessions.length, "bg-blue"],
            ].map(([l, v, tone]) => (
              <div key={l as string} className={`rounded-[4px] p-6 ${tone}`}>
                <p className="text-[44px] font-bold">{v}</p>
                <p>{l}</p>
              </div>
            ))}
          </div>
        )}

        {current === "enquiries" && (
          <div className="mt-6 overflow-x-auto rounded-[10px] bg-white">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr>
                  {["Student", "Parent", "Mobile", "Class", "Programme", "Residential", "Status"].map((h) => (
                    <th key={h} className={th}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {enquiries.map((e, i) => (
                  <tr key={e.student}>
                    <td className={`${td} font-medium`}>{e.student}</td>
                    <td className={td}>{e.parent}</td>
                    <td className={td}>{e.mobile}</td>
                    <td className={td}>{e.cls}</td>
                    <td className={td}>{e.programme}</td>
                    <td className={td}>{e.residential}</td>
                    <td className={td}>
                      <select
                        aria-label={`Status for ${e.student}`}
                        value={e.status}
                        onChange={(ev) => setEnquiries(enquiries.map((x, j) => (j === i ? { ...x, status: Number(ev.target.value) } : x)))}
                        className={`rounded-full px-3 py-1.5 text-[14px] font-medium outline-none ${statusTone[e.status]}`}
                      >
                        {statuses.map((s, v) => (
                          <option key={s} value={v}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {current === "students" && (
          <div className="mt-6 overflow-x-auto rounded-[10px] bg-white">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr>
                  {["Name", "Class", "School", "Plan", "Top interest", "Tests", "Report"].map((h) => (
                    <th key={h} className={th}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.name}>
                    <td className={`${td} font-medium`}>{s.name}</td>
                    <td className={td}>{s.cls}</td>
                    <td className={td}>{s.school}</td>
                    <td className={td}>
                      <span className={`rounded-full px-3 py-1 text-[13px] font-medium ${s.plan === "Premium" ? "bg-yellow" : "bg-line"}`}>{s.plan}</span>
                    </td>
                    <td className={td}>{s.top}</td>
                    <td className={td}>{s.tests}</td>
                    <td className={td}>
                      <a href="/career/report" className="inline-flex items-center gap-1 font-medium underline">
                        <Download className="size-4" /> PDF
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {current === "sessions" && (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {sessions.map((s) => (
              <div key={s.name} className="rounded-[10px] bg-white p-6">
                <p className="text-[20px] font-semibold">{s.name}</p>
                <p className="text-muted">with {s.counsellor}</p>
                <label className="mt-4 block text-[14px] font-medium">
                  Scheduled for
                  <input type="datetime-local" defaultValue={s.when} className={`${inputCls} mt-1`} />
                </label>
                <label className="mt-3 block text-[14px] font-medium">
                  Counsellor remarks
                  <textarea defaultValue={s.remark} rows={2} className={`${inputCls} mt-1`} />
                </label>
              </div>
            ))}
          </div>
        )}

        {current === "content" && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {content.map((c) => (
              <div key={c} className="rounded-[10px] bg-white p-6">
                <p className="text-[18px] font-semibold">{c}</p>
                <p className="mt-1 text-[14px] text-muted">Managed in the CMS</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
