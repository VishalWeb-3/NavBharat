import { UserPlus, ClipboardList, FileText, Route } from "lucide-react";
import { Button, PageHero, SectionHead, Tag, container } from "@/components/ui";
import { DashboardMock, Pricing, Faq } from "@/components/sections";
import Animations from "@/components/Animations";
import { toneBg, type Tone } from "@/lib/content";

export const metadata = {
  title: "Career Counselling",
  description: "AI-assisted career discovery for Classes 8–12: assessment, career recommendations, PDF report and personalised roadmap.",
};

const steps: [typeof UserPlus, string, string, Tone][] = [
  [UserPlus, "Create your account", "Register with your name, class, school and mobile number.", "yellow"],
  [ClipboardList, "Take the assessment", "Fun, interactive questions on interests, strengths, values and goals.", "green"],
  [FileText, "Get your report", "See your interest areas, strengths and top career matches.", "blue"],
  [Route, "Follow your roadmap", "A step-by-step path from Class 9 to your dream career.", "pink"],
];

const reportItems = [
  "Student profile", "Interest analysis", "Strength analysis", "Suggested careers", "Why each career fits", "Required qualifications",
  "Entrance examinations", "Courses & colleges", "Career progression", "Skills required", "Future opportunities",
];

export default function Career() {
  return (
    <>
      <PageHero
        note="Confused About Your Future?"
        title="Discover the Right Career Path"
        text="An AI-assisted career discovery platform for students of Classes 8–12. Understand your interests and strengths, and get a personalised roadmap."
      >
        <Button href="/career/assessment">Start Your Career Assessment</Button>
        <Button href="/login" variant="dark">
          Student Login / Dashboard
        </Button>
      </PageHero>

      <section className={`${container} py-24`}>
        <SectionHead title="How It Works" note="4 easy steps" />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([Icon, t, d, tone]) => (
            <div key={t} data-reveal className={`rounded-[4px] p-7 ${toneBg[tone]}`}>
              <Icon className="size-10" strokeWidth={1.4} />
              <h3 className="mt-10 text-[22px] font-semibold">{t}</h3>
              <p className="mt-2 text-ink/80">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-cream py-24">
        <div className="grid-bg absolute inset-0" />
        <div className={`${container} relative`}>
          <SectionHead title="Your Personal Dashboard" note="Built for students" />
          <DashboardMock />
        </div>
      </section>

      <section className={`${container} py-24 text-center`}>
        <SectionHead title="What Your Report Covers" note="Downloadable PDF" />
        <div data-reveal className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          {reportItems.map((r, i) => (
            <Tag key={r} tone={(["yellow", "green", "blue", "pink", "mint"] as Tone[])[i % 5]}>
              {r}
            </Tag>
          ))}
        </div>
        <p data-reveal className="mx-auto mt-10 max-w-2xl text-[15px] text-muted">
          Our recommendations are guidance based on your responses. They are not a psychological diagnosis or a guarantee of success — they are a
          starting point for informed conversations with parents and counsellors.
        </p>
        <div className="mt-8">
          <Button href="/career/report" variant="dark">
            View a Sample Report
          </Button>
        </div>
      </section>

      <Pricing />
      <Faq />
      <Animations />
    </>
  );
}
