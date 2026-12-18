/* eslint-disable @next/next/no-img-element */
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { toneBg, type Tone } from "@/lib/content";
import { getProgrammes, lines, photoUrl } from "@/lib/site-data";
import { Button, PageHero, SectionHead, Tag, container } from "./ui";
import { EnquiryCta, Faq, programmeTags } from "./sections";
import Animations from "./Animations";

export async function programmeMeta(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const p = (await getProgrammes()).find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.short } : {};
}

const tones: Tone[] = ["yellow", "green", "blue", "pink"];

export default async function ProgrammePage({ params, section }: { params: Promise<{ slug: string }>; section: "academics" | "exams" }) {
  const { slug } = await params;
  const programmes = await getProgrammes();
  const p = programmes.find((x) => x.slug === slug && x.section === section);
  if (!p) notFound();

  return (
    <>
      <PageHero title={p.title} note={`For ${p.audience}`} text={p.short}>
        <Button href="/admissions">Admission Enquiry</Button>
        <Button href="/career" variant="dark">
          Explore Your Career
        </Button>
      </PageHero>

      <section className={`${container} grid items-center gap-12 py-24 lg:grid-cols-2`}>
        <div data-reveal="left" className="overflow-hidden rounded-[4px]">
          <img src={photoUrl(p.photo, p.stockPhoto)} alt={p.title} className="aspect-[4/3] w-full object-cover" />
        </div>
        <div data-reveal="right">
          <div className="flex gap-2">
            {programmeTags(p.tags, programmes.indexOf(p)).map(([t, tone]) => (
              <Tag key={t} tone={tone}>
                {t}
              </Tag>
            ))}
          </div>
          <p className="mt-6 text-[24px] leading-snug font-semibold md:text-[28px]">{p.intro}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {lines(p.highlights).map((h) => (
              <li key={h} className="flex gap-2 text-[17px]">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green" /> {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {Boolean(p.structure?.length) && (
        <section className="relative overflow-hidden bg-cream py-24">
          <div className="grid-bg absolute inset-0" />
          <div className={`${container} relative`}>
            <SectionHead title="Course Structure" note="How it works" />
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {p.structure?.map((s, i) => (
                <div key={s.title} data-reveal className={`rounded-[4px] p-7 ${toneBg[tones[i % 4]]}`}>
                  <span className="text-[48px] leading-none font-bold">0{i + 1}</span>
                  <h3 className="mt-8 text-[24px] font-semibold">{s.title}</h3>
                  <p className="mt-2 text-[17px] text-ink/80">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={`${container} grid gap-5 py-24 md:grid-cols-3`}>
        {[
          { title: "Subjects Covered", items: lines(p.subjects) },
          { title: "Teaching Methodology", items: lines(p.method) },
          { title: "Mock Tests & Assessments", items: lines(p.assessment) },
          ...(p.extraTitle ? [{ title: p.extraTitle, items: lines(p.extraPoints) }] : []),
        ].map((b) => (
          <div key={b.title} data-reveal className="rounded-[10px] border border-line p-7">
            <h3 className="text-[24px] font-semibold">{b.title}</h3>
            <ul className="mt-5 space-y-3">
              {b.items.map((i) => (
                <li key={i} className="flex gap-3 text-[17px]">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" /> {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <Faq />
      <EnquiryCta />
      <Animations />
    </>
  );
}
