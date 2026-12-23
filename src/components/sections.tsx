/* eslint-disable @next/next/no-img-element -- shortcut: plain <img> for remote stock photos; switch to next/image once real assets are in the CMS */
import Link from "@/components/Link";
import {
  Award, BookOpenCheck, ChevronsDown, Compass, GraduationCap, Rocket, Plus, CornerDownRight, LayoutDashboard, ClipboardList, FileText, Route,
  CalendarCheck, Search, Bell, Cpu, Shield, HeartPulse, Briefcase, School, FlaskConical, BedDouble, UtensilsCrossed, Trophy, Library,
  MessageCircle, Phone, MapPin,
} from "lucide-react";
import {
  img, careerFeatures, plans, toneBg,
  type Tone,
} from "@/lib/content";
import { articleDate, getArticles, getFacilities, getFaqs, getHighlights, getProgrammes, getSite, getTestimonials, lines, photoUrl } from "@/lib/site-data";
import type { Article } from "@/payload-types";
import { Asterisk, Button, Flower, Logo, Note, SectionHead, Tag, container } from "./ui";
import Carousel from "./Carousel";
import EnquiryForm from "./EnquiryForm";

/* ---------------- Hero ---------------- */

function Doodle({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <div data-float className={`absolute hidden rounded-[10px] border border-ink/10 bg-white p-3 shadow-sm xl:block ${className}`}>
      {children}
    </div>
  );
}

/** Tricolour brush strokes with the 24-spoke Ashoka Chakra. */
function Tricolour({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 300 150" className={className} aria-hidden>
      <path d="M4 108C70 40 170 8 300 16v34C190 34 90 62 4 108z" fill="#ff9933" opacity="0.45" />
      <path d="M62 136C130 112 220 76 300 72v36C220 106 140 118 62 136z" fill="#2eb67d" opacity="0.45" />
      <g transform="translate(176 66)" stroke="#1d4ed8" opacity="0.6" fill="none">
        <circle r="23" strokeWidth="2.5" />
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d="M0 0V-22" strokeWidth="1" transform={`rotate(${i * 15})`} />
        ))}
      </g>
    </svg>
  );
}

const heroFeatures = [
  ["CBSE Academics", "blue", GraduationCap],
  ["JEE Foundation", "yellow", Trophy],
  ["NDA Foundation", "green", Shield],
  ["Career Counselling", "pink", Compass],
] as const;

export async function Hero() {
  const site = await getSite();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[700px] bg-gradient-to-b from-blue/25 to-transparent" />
      <div className="grid-bg absolute inset-x-0 top-0 h-[700px] [mask-image:linear-gradient(#000,transparent)]" />
      <Tricolour className="absolute top-[84px] -right-6 w-[190px] sm:w-[260px] lg:top-[96px] lg:right-0 lg:z-10 lg:w-[300px]" />

      <div className={`${container} relative grid items-center gap-12 pt-[116px] lg:grid-cols-[1.6fr_1fr] lg:pt-[120px]`}>
        <div data-hero className="relative z-10">
          {site.families && <p className="text-[16px] md:text-[20px]">Trusted by {site.families} families</p>}
          <h1 className="mt-4 text-[40px] leading-[1.08] font-bold sm:text-[60px] lg:text-[52px] xl:text-[66px]">
            Building
            <br />
            <span className="relative isolate inline-block whitespace-nowrap">
              <svg viewBox="0 0 400 80" preserveAspectRatio="none" className="absolute -inset-y-[2%] -right-[7%] -left-5 -z-10 h-[104%] w-[calc(107%+20px)]" fill="#ffde7b" aria-hidden>
                <path d="M0 7L388 3l-7 10 17 6-11 12 13 11-15 10 8 12-13 12L0 76z" />
              </svg>
              Future Leaders
            </span>
            <br />
            Through <br className="sm:hidden" />
            Knowledge,
            <br />
            Discipline &amp; <br className="sm:hidden" />
            Direction
          </h1>
          <div className="mt-5 h-1 w-20 rounded-full bg-[#ffb347]" />
          <p className="mt-5 max-w-[51%] text-[16px] text-[#484848] sm:max-w-[50%] md:text-[20px] lg:max-w-xl">{site.intro}</p>
          <ul className="mt-8 grid grid-cols-4 divide-x divide-line sm:max-w-xl">
            {heroFeatures.map(([label, tone, Icon]) => (
              <li key={label} className="flex flex-col items-center px-1 text-center text-[13px] leading-tight font-semibold sm:text-[15px]">
                <span className={`mb-2 grid size-12 place-items-center rounded-[4px] sm:size-14 ${toneBg[tone]}`}>
                  <Icon className="size-6 sm:size-7" strokeWidth={1.6} />
                </span>
                {label}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/admissions">Explore Admissions</Button>
            <Button href="/career" variant="dark">
              Start Career Discovery
            </Button>
          </div>
        </div>
        <div className="absolute top-[232px] right-0 w-[56%] max-w-[300px] lg:relative lg:top-0 lg:w-full lg:max-w-[440px] lg:justify-self-end">
          <div className="absolute -bottom-4 -left-4 hidden h-2/3 w-full rounded-[4px] bg-yellow lg:block" />
          <img src="/hero-students.webp" alt="Two students in school uniform looking ahead" width={768} height={1071} fetchPriority="high" className="hero-photo relative w-full lg:rounded-t-[220px] lg:rounded-b-[4px]" />
          <Doodle className="top-[12%] -left-12">
            <Rocket className="size-10 text-blue" strokeWidth={1.4} />
          </Doodle>
          <Doodle className="-right-6 bottom-[14%]">
            <BookOpenCheck className="size-9 text-green" strokeWidth={1.4} />
          </Doodle>
        </div>
      </div>

      <div className="relative mt-12 lg:mt-20">
        <p data-reveal className="flex items-center justify-center gap-3 px-5 font-hand text-[26px] leading-none whitespace-nowrap before:h-0.5 before:w-8 before:bg-[#ffb347] after:h-0.5 after:w-8 after:bg-[#ffb347] md:text-[40px]">
          Learn Today. Lead Tomorrow.
        </p>
        <img src={photoUrl(site.campusPhoto, img.campus)} alt="" loading="lazy" className="h-[220px] w-full object-cover [mask-image:linear-gradient(transparent,#000_35%)] md:h-[38vw] md:max-h-[640px]" />
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-12 w-full md:h-20" aria-hidden>
          <path d="M0 20C300 90 520 70 720 50S1180 10 1440 50V88H0z" fill="#ffde7b" />
          <path d="M0 38C300 102 520 84 720 64S1180 26 1440 66V90H0z" fill="#fff" />
        </svg>
        <a href="#highlights" aria-label="See more" className="absolute bottom-2 left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full border border-line bg-white shadow-sm transition hover:translate-y-1 md:bottom-4">
          <ChevronsDown className="size-6" />
        </a>
      </div>

      <div id="highlights" className={`${container} relative mt-10 grid scroll-mt-24 gap-5 md:grid-cols-[1fr_1.1fr_1fr]`}>
        <div className="grid gap-5">
          <div data-reveal className="relative flex min-h-[240px] flex-col justify-between rounded-[4px] bg-green p-6">
            <div className="flex items-center">
              {site.faculty ? <p className="text-[56px] leading-none font-bold">{site.faculty}</p> : <GraduationCap className="size-12" strokeWidth={1.4} />}
              <svg viewBox="0 0 60 60" className="ml-auto size-12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
                <path d="M50 6C46 30 30 44 10 48" />
                <path d="M18 40l-8 8 10 3" />
              </svg>
            </div>
            <p className="text-[26px] leading-tight font-semibold">Experienced Faculty &amp; Personal Mentors</p>
          </div>
          <div data-reveal className="flex min-h-[220px] flex-col justify-between rounded-[4px] bg-blue p-6">
            <Award className="size-12" strokeWidth={1.4} />
            <p className="text-[26px] leading-tight font-semibold">CBSE / NCERT Curriculum with Board Excellence</p>
          </div>
        </div>
        <div data-reveal="scale" className="group relative min-h-[420px] overflow-hidden rounded-[4px] border border-line">
          <img src={photoUrl(site.homePhoto, img.iit)} alt={site.homePhoto ? "" : "Main building of IIT Roorkee"} loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <p className="absolute right-6 bottom-6 left-6 text-[26px] leading-tight font-semibold text-white">Life at IITs</p>
        </div>
        <div data-reveal className="relative flex min-h-[420px] flex-col overflow-hidden rounded-[4px] bg-yellow p-6">
          <p className="text-[26px] leading-tight font-semibold">Life after NDA</p>
          <img src={photoUrl(site.studentPhoto, img.ima)} alt={site.studentPhoto ? "" : "Cadets marching in front of the Indian Military Academy building, Dehradun"} loading="lazy" className="-mx-6 mt-auto -mb-6 h-[330px] w-[calc(100%+3rem)] max-w-none rounded-t-[200px] object-cover" />
        </div>
      </div>
      {(!site.homePhoto || !site.studentPhoto) && (
        // The photos' licence requires this credit.
        <p className={`${container} mt-3 text-right text-[12px] text-muted`}>
          Photos, cropped:{" "}
          {!site.homePhoto && <a href="https://commons.wikimedia.org/wiki/File:Main(Administrative)Building_IIT-Roorkee.JPG" target="_blank" rel="noopener" className="underline">IIT Roorkee by Sidbij</a>}
          {!site.homePhoto && !site.studentPhoto && ", "}
          {!site.studentPhoto && <a href="https://commons.wikimedia.org/wiki/File:Indian_Military_Academy.jpg" target="_blank" rel="noopener" className="underline">IMA Dehradun by Rishi nda</a>}
          {" "}(<a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener" className="underline">CC BY-SA 4.0</a>)
        </p>
      )}
    </section>
  );
}

/* ---------------- Marquee ---------------- */

const offers: [string, Tone, React.ReactNode][] = [
  ["Class IX Foundation", "blue", <Asterisk key="a" className="size-7" />],
  ["Class XI Science", "yellow", <Flower key="b" className="size-7" color="#121212" />],
  ["JEE Preparation", "green", <Cpu key="c" className="size-7" />],
  ["NDA Preparation", "pink", <Shield key="d" className="size-7" />],
  ["Career Counselling", "blue", <Compass key="e" className="size-7" />],
  ["Residential Campus", "yellow", <School key="f" className="size-7" />],
];

export function OfferMarquee() {
  return (
    <section className="overflow-hidden py-24">
      <div className="flex justify-center">
        <Note flip>What We Offer!</Note>
      </div>
      <div className="mt-2 flex w-max marquee gap-4">
        {[...offers, ...offers].map(([label, tone, icon], i) => (
          <div key={i} className="flex items-center gap-2">
            <span className={`grid size-[60px] place-items-center rounded-[4px] ${toneBg[tone]}`}>{icon}</span>
            <span className={`rounded-[4px] px-5 py-2.5 text-[28px] font-semibold whitespace-nowrap md:text-[40px] ${toneBg[tone]}`}>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- About + stats ---------------- */

export async function AboutStats() {
  const site = await getSite();
  return (
    <section className={`${container} grid gap-12 py-16 lg:grid-cols-[1fr_2fr]`}>
      <div className="lg:sticky lg:top-32 lg:self-start">
        {site.families && (
          <p className="text-[20px] font-medium">Trusted by {site.families} families</p>
        )}
        <Note className="mt-10 ml-20 hidden lg:inline-flex" flip>
          About Nav Bharat Gurukul
        </Note>
      </div>
      <div>
        <p data-words className="text-[28px] leading-[1.25] font-semibold md:text-[40px]">
          {site.about}
        </p>
        <div className="mt-20 space-y-14">
          {site.stats?.map((s) => (
            <div key={s.id} data-reveal>
              <p className="text-[56px] leading-none font-bold md:text-[64px]">
                <span data-count={s.value}>{s.value}</span>
                {s.suffix}
              </p>
              <p className="mt-2 text-[20px]">{s.label}</p>
              <div className="relative mt-8 h-12">
                <div className="checker absolute inset-0 opacity-30" />
                <div data-bar={s.value} className="checker absolute inset-y-0 left-0" style={{ width: `${s.value}%` }}>
                  {photoUrl(s.photo, s.stockPhoto) && <img src={photoUrl(s.photo, s.stockPhoto)} alt="" loading="lazy" className="absolute -top-6 right-0 size-24 translate-x-1/2 rounded-[4px] object-cover shadow-lg" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Programme cards ---------------- */

export function CourseCard({
  who,
  title,
  text,
  image,
  tags,
  href,
  className = "",
}: {
  who: string;
  title: string;
  text: string;
  image?: string;
  tags: [string, Tone][];
  href: string;
  className?: string;
}) {
  return (
    <Link href={href} className={`group block rounded-[10px] border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[18px] font-medium">
          For: <span className="font-semibold">{who}</span>
        </p>
        <div className="flex gap-2">
          {tags.map(([t, tone]) => (
            <Tag key={t} tone={tone}>
              {t}
            </Tag>
          ))}
        </div>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-[180px_1fr]">
        <div className="aspect-square overflow-hidden rounded-[6px]">
          <img src={image} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-110" />
        </div>
        <div className="flex flex-col">
          <h3 className="text-[26px] leading-tight font-semibold">{title}</h3>
          <p className="mt-2 text-[17px] text-muted">{text}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-4 font-medium">
            <CornerDownRight className="size-4 transition group-hover:translate-x-1" /> Learn More
          </span>
        </div>
      </div>
    </Link>
  );
}

// Tag colours follow the card's position, so staff only type the words.
const cardTones: Tone[][] = [["blue", "yellow"], ["green", "pink"], ["yellow", "blue"], ["green", "pink"]];
const whyTones: Tone[][] = [["blue", "yellow"], ["green", "pink"], ["yellow", "green"], ["pink", "blue"], ["green", "yellow"], ["blue", "pink"]];
const tagged = (text: string, tones: Tone[]) => lines(text).map((t, i): [string, Tone] => [t, tones[i % tones.length]]);
export const programmeTags = (text: string, position: number) => tagged(text, cardTones[position % cardTones.length]);

export async function ProgrammeCarousel() {
  const programmes = await getProgrammes();
  return (
    <section className="relative overflow-hidden bg-cream py-24">
      <div className="grid-bg absolute inset-0" />
      <div className="relative">
        <Carousel
          head={
            <div data-reveal className="flex items-end gap-4">
              <h2 className="text-[34px] leading-none font-bold sm:text-[40px] md:text-[64px]">Our Programmes</h2>
              <Note className="hidden -translate-y-8 md:inline-flex" flip>
                Find Your Path
              </Note>
            </div>
          }
        >
          {programmes.map((p, i) => (
            <div key={p.slug} className="w-[86vw] shrink-0 snap-start sm:w-[560px]">
              <CourseCard who={p.audience} title={p.title} text={p.short} image={photoUrl(p.photo, p.stockPhoto)} tags={programmeTags(p.tags, i)} href={`/${p.section}/${p.slug}`} className="h-full" />
            </div>
          ))}
          <div className="w-[86vw] shrink-0 snap-start sm:w-[560px]">
            <CourseCard
              who="Class 8 – 12"
              title="Career Counselling"
              text="Discover your strengths and get a personalised career roadmap."
              image={img.studentLaptop}
              tags={[["Careers", "pink"], ["AI-assisted", "yellow"]]}
              href="/career"
              className="h-full"
            />
          </div>
        </Carousel>
        <div className="mt-12 flex justify-center">
          <Button href="/admissions" variant="dark">
            Explore Admissions
          </Button>
        </div>
      </div>
    </section>
  );
}

export async function WhyChoose() {
  const highlights = await getHighlights();
  if (!highlights.length) return null;
  return (
    <section className={`${container} py-28`}>
      <SectionHead title="Why Choose Nav Bharat Gurukul?" note="Our Promise" />
      <div className="mt-16 grid gap-5 lg:grid-cols-2">
        {highlights.map((w, i) => (
          <div key={w.id} data-reveal>
            <CourseCard who="Every Student" title={w.title} text={w.text} image={photoUrl(w.photo, w.stockPhoto)} tags={tagged(w.tags, whyTones[i % whyTones.length])} href="/about" className="h-full" />
          </div>
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <Button href="/about" variant="dark">
          Learn More About Us
        </Button>
      </div>
    </section>
  );
}

/* ---------------- Career platform ---------------- */

const clusters = [
  { name: "Engineering & Tech", icon: Cpu, tone: "blue" as Tone },
  { name: "Defence Services", icon: Shield, tone: "green" as Tone },
  { name: "Medicine & Health", icon: HeartPulse, tone: "pink" as Tone },
  { name: "Business & Commerce", icon: Briefcase, tone: "yellow" as Tone },
];

export function DashboardMock() {
  const side = [
    [LayoutDashboard, "Dashboard"],
    [ClipboardList, "Assessment"],
    [FileText, "My Reports"],
    [Route, "Roadmap"],
    [CalendarCheck, "Counselling"],
  ] as const;
  return (
    <div data-scrub-scale className="mx-auto mt-16 max-w-[1100px] overflow-hidden rounded-[10px] border border-ink shadow-2xl">
      <div className="grid md:grid-cols-[220px_1fr]">
        <aside className="hidden flex-col border-r border-line bg-white p-5 md:flex">
          <Logo />
          <nav className="mt-8 space-y-1">
            {side.map(([Icon, label], i) => (
              <div key={label} className={`flex items-center gap-3 rounded-[6px] px-3 py-2.5 text-[15px] ${i === 0 ? "bg-cream font-semibold" : "text-muted"}`}>
                <Icon className="size-4" /> {label}
              </div>
            ))}
          </nav>
          <div className="mt-auto flex items-center gap-2 pt-20 text-[14px] font-medium">
            <span className="grid size-8 place-items-center rounded-full bg-yellow">A</span> Example student
          </div>
        </aside>
        <div className="bg-cream p-5 md:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[24px] font-semibold">Hi there! Good Afternoon!</p>
              <p className="text-[15px] text-muted">Let&apos;s discover your future today.</p>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex items-center gap-2 rounded-[6px] border border-line bg-white px-3 py-2 text-[14px] text-muted">
                <Search className="size-4" /> Search careers
              </div>
              <span className="grid size-9 place-items-center rounded-[6px] border border-line bg-white">
                <Bell className="size-4" />
              </span>
            </div>
          </div>
          <p className="mt-6 text-[20px] font-semibold">Career Clusters</p>
          <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {clusters.map((c) => (
              <div key={c.name} className="rounded-[8px] bg-white p-4">
                <span className={`grid size-9 place-items-center rounded-[6px] ${toneBg[c.tone]}`}>
                  <c.icon className="size-5" />
                </span>
                <p className="mt-3 text-[15px] font-semibold">{c.name}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between">
            <p className="text-[20px] font-semibold">Your Top Matches</p>
            <span className="text-[14px] font-medium underline">View Report</span>
          </div>
          <div className="mt-3 grid gap-3 lg:grid-cols-2">
            {[
              { t: "Aerospace Engineer", m: 92, tags: [["Engineering", "blue"], ["Physics", "yellow"]], img: img.vr },
              { t: "Defence Officer (NDA)", m: 88, tags: [["Defence", "green"], ["Leadership", "pink"]], img: img.track },
            ].map((c) => (
              <div key={c.t} className="flex gap-4 rounded-[8px] bg-white p-4">
                <img src={c.img} alt="" loading="lazy" className="size-24 shrink-0 rounded-[6px] object-cover" />
                <div className="min-w-0">
                  <div className="flex flex-wrap gap-1.5">
                    {(c.tags as [string, Tone][]).map(([t, tone]) => (
                      <span key={t} className={`rounded-full px-2.5 py-0.5 text-[12px] font-medium ${toneBg[tone]}`}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-[17px] font-semibold">{c.t}</p>
                  <div className="mt-2 h-2 rounded-full bg-line">
                    <div className="h-full rounded-full bg-green" style={{ width: `${c.m}%` }} />
                  </div>
                  <p className="mt-1 text-[13px] text-muted">{c.m}% interest match</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CareerPlatform() {
  return (
    <section className={`${container} py-28`}>
      <div className="text-center">
        <SectionHead title="Discover the Right Career Path" note="Confused About Your Future?" noteSide="left" />
        <p data-reveal className="mx-auto mt-6 max-w-2xl text-[18px] text-muted md:text-[20px]">
          An AI-assisted career discovery platform for students of Classes 8–12 — interactive assessments, honest insights and a personalised roadmap
          for every recommended career.
        </p>
        <div data-reveal className="mt-8 flex flex-wrap justify-center gap-2">
          {careerFeatures.map((f, i) => (
            <Tag key={f} tone={(["yellow", "green", "blue", "pink", "mint"] as Tone[])[i]}>
              {f}
            </Tag>
          ))}
        </div>
      </div>
      <DashboardMock />
      <div className="mt-12 flex justify-center">
        <Button href="/career/assessment">Start Your Career Assessment</Button>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="plans" className={`${container} py-24`}>
      <SectionHead title="Career Counselling Plans" note="Start Free" />
      <div className="mx-auto mt-16 grid max-w-[1000px] gap-5 md:grid-cols-2">
        {plans.map((p, i) => (
          <div key={p.name} data-reveal className={`relative overflow-hidden rounded-[4px] p-8 md:p-10 ${toneBg[p.tone]}`}>
            <div className="grid-bg absolute inset-0 opacity-60" />
            <div className="relative">
              {i ? <Flower className="size-12" color="#121212" /> : <Asterisk className="size-12" />}
              <h3 className="mt-8 text-[32px] font-semibold">{p.name}</h3>
              <p className="mt-2 flex items-baseline gap-2">
                <span className="text-[48px] font-bold">{p.price}</span>
                <span className="text-muted">{p.period}</span>
              </p>
              <p className="mt-6 text-[18px] text-[#484848]">{p.text}</p>
              <Button href={p.href} variant={i ? "dark" : "white"} className="mt-8 w-full">
                {p.cta}
              </Button>
              <p className="mt-10 text-[20px] font-semibold">Includes:</p>
              <ul className="mt-4 space-y-3">
                {p.benefits.map((b) => (
                  <li key={b} className="flex gap-3 text-[17px]">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Facilities ---------------- */

const facilityIcons = { School, FlaskConical, BedDouble, UtensilsCrossed, Trophy, Library };

const facilityTones: Tone[] = ["yellow", "green", "pink", "blue", "cream", "mint"];

export async function Facilities({ withImages = false }: { withImages?: boolean }) {
  const facilities = await getFacilities();
  if (!facilities.length) return null;
  return (
    <section className={`${container} py-24`}>
      <SectionHead title="Campus & Hostel Facilities" note="Life at NBG" noteSide="left" />
      <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {facilities.map((f, i) => {
          const Icon = facilityIcons[f.icon];
          const image = photoUrl(f.photo, f.stockPhoto);
          return (
            <div key={f.id} data-reveal className={`overflow-hidden rounded-[4px] ${toneBg[facilityTones[i % facilityTones.length]]}`}>
              {withImages && image && <img src={image} alt={f.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />}
              <div className="p-7">
                <Icon className="size-11" strokeWidth={1.4} />
                <h3 className="mt-10 text-[24px] font-semibold">{f.title}</h3>
                <p className="mt-3 text-[16px] text-ink/80">{f.text}</p>
              </div>
            </div>
          );
        })}
      </div>
      {!withImages && (
        <div className="mt-12 flex justify-center">
          <Button href="/campus" variant="dark">
            Explore the Campus
          </Button>
        </div>
      )}
    </section>
  );
}

/* ---------------- Testimonials ---------------- */

export async function Testimonials() {
  const testimonials = await getTestimonials();
  if (!testimonials.length) return null;
  return (
    <section className="relative overflow-hidden bg-mint py-24">
      <div className="grid-bg absolute inset-0" />
      <div className="relative">
        <Carousel
          head={
            <div data-reveal className="flex items-end gap-4">
              <h2 className="text-[40px] leading-none font-bold md:text-[64px]">What Families Say</h2>
              <Note className="hidden -translate-y-8 md:inline-flex" flip>
                Trusted by Parents
              </Note>
            </div>
          }
        >
          {testimonials.map((t) => {
            const image = photoUrl(t.photo, t.stockPhoto);
            return (
              <figure key={t.id} className="group bg-ink relative aspect-[4/5] w-[78vw] shrink-0 snap-start overflow-hidden rounded-[4px] sm:w-[300px]">
                {image && <img src={image} alt={t.name} loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />}
                <div className={`absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 text-white ${image ? "transition duration-500 md:translate-y-6 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100" : ""}`}>
                  <blockquote className="text-[17px] leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-4">
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-[14px] text-white/75">{t.role}</p>
                  </figcaption>
                </div>
              </figure>
            );
          })}
        </Carousel>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

export async function Faq() {
  const [site, faqs] = await Promise.all([getSite(), getFaqs()]);
  return (
    <section className={`${container} py-24`}>
      <SectionHead title="Help & Answers Hub" note="Find the Answer" />
      <div className="mx-auto mt-14 max-w-[820px]">
        {faqs.map((f) => (
          <details key={f.id} data-reveal className="group border-b border-line py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[19px] font-medium [&::-webkit-details-marker]:hidden">
              {f.question}
              <Plus className="size-5 shrink-0 transition duration-300 group-open:rotate-45" />
            </summary>
            <p className="mt-3 pr-10 text-[17px] text-muted">{f.answer}</p>
          </details>
        ))}
        <div data-reveal className="relative mt-12 flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-[4px] bg-blue p-6">
          <svg className="absolute inset-0 size-full opacity-20" aria-hidden>
            <defs>
              <pattern id="stripes" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
                <rect width="24" height="60" fill="#fff" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#stripes)" />
          </svg>
          <div className="relative">
            <p className="text-[24px] font-semibold">Still Have Questions?</p>
          </div>
          <a
            href={site.whatsapp ? `https://wa.me/${site.whatsapp}` : "/contact"}
            target={site.whatsapp ? "_blank" : undefined}
            rel="noopener"
            className="relative inline-flex items-center gap-2 rounded-[4px] bg-ink px-5 py-3.5 font-medium text-white transition hover:-translate-y-0.5"
          >
            <MessageCircle className="size-4" /> {site.whatsapp ? "Chat on WhatsApp" : "Contact Us"}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Articles ---------------- */

export function ArticleCard({ article: a }: { article: Article }) {
  const image = photoUrl(a.photo, a.stockPhoto);
  const card = (
    <>
      <div className="aspect-[4/3] overflow-hidden rounded-[4px] bg-cream">
        {image && <img src={image} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />}
      </div>
      <div className="mt-4 flex items-center gap-3 text-[15px] text-muted">
        <Tag tone="yellow">{a.tag}</Tag>
        {articleDate(a.publishedAt)}
      </div>
      <h3 className="mt-3 text-[24px] leading-tight font-semibold group-hover:underline">{a.title}</h3>
    </>
  );
  return (
    <article data-reveal className="group">
      {a.body ? <Link href={`/articles/${a.slug}`}>{card}</Link> : card}
    </article>
  );
}

export async function Articles() {
  const articles = await getArticles();
  if (!articles.length) return null;
  return (
    <section className={`${container} py-24`}>
      <SectionHead title="Insights & Announcements" note="Latest from NBG" noteSide="left" />
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {articles.slice(0, 3).map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
      {articles.length > 3 && (
        <div className="mt-12 flex justify-center">
          <Button href="/articles" variant="dark">
            All Articles
          </Button>
        </div>
      )}
    </section>
  );
}

/* ---------------- Enquiry CTA ---------------- */

export async function EnquiryCta() {
  const site = await getSite();
  return (
    <section id="enquiry" className={`${container} pb-24`}>
      <div className="relative overflow-hidden rounded-[10px] bg-mint p-6 md:p-12">
        <div className="grid-bg absolute inset-0" />
        <Asterisk className="absolute top-10 right-10 size-16 text-green/50" />
        <Asterisk className="absolute bottom-10 left-[38%] size-12 text-green/40" />
        <div className="relative grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div data-reveal>
            {site.families && <Note>Trusted by {site.families} families</Note>}
            <h2 className="mt-2 text-[40px] leading-[1.05] font-bold md:text-[56px]">Admissions Open for {site.admissionYear}</h2>
            <p className="mt-5 text-[18px] text-[#484848]">Take the next step towards a disciplined, focused and successful future. Send an enquiry and our team will call you back.</p>
            <div className="mt-8 space-y-3 text-[17px]">
              {site.phone && (
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 font-medium hover:underline">
                  <Phone className="size-5" /> {site.phone}
                </a>
              )}
              {site.whatsapp && (
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" className="flex items-center gap-3 font-medium hover:underline">
                  <MessageCircle className="size-5" /> WhatsApp us
                </a>
              )}
              <p className="flex items-center gap-3">
                <MapPin className="size-5" /> {site.address}
              </p>
            </div>
          </div>
          <div data-reveal className="rounded-[8px] bg-white p-6 shadow-sm md:p-8">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
