/* eslint-disable @next/next/no-img-element */
import { Eye, Target, Sprout, Landmark } from "lucide-react";
import { img } from "@/lib/content";
import { Button, PageHero, SectionHead, container } from "@/components/ui";
import { AboutStats, WhyChoose, Testimonials, EnquiryCta } from "@/components/sections";
import Animations from "@/components/Animations";

export const metadata = { title: "About Us", description: "Vision, mission and educational philosophy of Nav Bharat Gurukul." };

const pillars = [
  { icon: Eye, title: "Our Vision", text: "To build disciplined, confident and capable young leaders rooted in Indian values and ready for a modern world.", tone: "bg-yellow" },
  { icon: Target, title: "Our Mission", text: "To deliver concept-based education, competitive-exam readiness and career clarity to every student — with individual attention.", tone: "bg-green" },
  { icon: Sprout, title: "Our Philosophy", text: "Knowledge, discipline and direction. We teach students how to think, how to live and where they are heading.", tone: "bg-blue" },
  { icon: Landmark, title: "Our Values", text: "Integrity, respect, hard work and service — the timeless ideals of the gurukul tradition.", tone: "bg-pink" },
];

export default function About() {
  return (
    <>
      <PageHero
        note="About Us"
        title="Where Tradition Meets Modern Learning"
        text="Nav Bharat Gurukul is an educational institution focused on academic excellence, personality development, discipline and competitive examination preparation."
      >
        <Button href="/admissions">Apply for Admission</Button>
      </PageHero>

      <section className={`${container} grid gap-5 py-24 md:grid-cols-2 lg:grid-cols-4`}>
        {pillars.map((p) => (
          <div key={p.title} data-reveal className={`rounded-[4px] p-7 ${p.tone}`}>
            <p.icon className="size-11" strokeWidth={1.4} />
            <h2 className="mt-10 text-[26px] font-semibold">{p.title}</h2>
            <p className="mt-3 text-[17px] text-ink/80">{p.text}</p>
          </div>
        ))}
      </section>

      <AboutStats />

      <section className={`${container} py-24`}>
        <SectionHead title="Life at the Gurukul" note="A day with us" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[img.classStudents, img.lab, img.track].map((src, i) => (
            <img key={src} data-reveal src={src} alt="" className={`w-full rounded-[4px] object-cover ${i === 1 ? "aspect-[3/4]" : "aspect-[3/4] md:mt-16"}`} />
          ))}
        </div>
      </section>

      <WhyChoose />
      <Testimonials />
      <div className="pt-24" />
      <EnquiryCta />
      <Animations />
    </>
  );
}
