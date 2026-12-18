import { PageHero, SectionHead, container } from "@/components/ui";
import { Faq } from "@/components/sections";
import EnquiryForm from "@/components/EnquiryForm";
import Animations from "@/components/Animations";
import { getSite } from "@/lib/site-data";
import { toneBg, type Tone } from "@/lib/content";

export const metadata = { title: "Admissions", description: "Apply for Class IX, Class XI, JEE and NDA programmes at Nav Bharat Gurukul." };

const steps: [string, string, Tone][] = [
  ["Submit Enquiry", "Fill in the online form below with student and parent details.", "yellow"],
  ["Counselling Call", "Our admissions team calls you to understand your child's goals.", "green"],
  ["Campus Visit & Assessment", "Visit the campus and take a short diagnostic assessment.", "blue"],
  ["Confirm Admission", "Complete documentation and fee formalities to secure the seat.", "pink"],
];

export default async function Admissions() {
  const { admissionYear } = await getSite();
  return (
    <>
      <PageHero
        note={`Admissions ${admissionYear}`}
        title="Begin Your Journey with Us"
        text="Admissions are open for Class IX and Class XI (Science), with integrated JEE and NDA preparation and residential options."
      />
      <section className={`${container} py-24`}>
        <SectionHead title="Admission Process" note="4 simple steps" />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d, tone], i) => (
            <div key={t} data-reveal className={`rounded-[4px] p-7 ${toneBg[tone]}`}>
              <span className="text-[48px] leading-none font-bold">0{i + 1}</span>
              <h3 className="mt-8 text-[22px] font-semibold">{t}</h3>
              <p className="mt-2 text-ink/80">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="apply" className="relative overflow-hidden bg-cream py-24">
        <div className="grid-bg absolute inset-0" />
        <div className="relative mx-auto max-w-[900px] px-5">
          <SectionHead title="Application Form" note="Takes 2 minutes" />
          <div data-reveal className="mt-12 rounded-[10px] bg-white p-6 shadow-sm md:p-10">
            <EnquiryForm full />
          </div>
        </div>
      </section>
      <Faq />
      <Animations />
    </>
  );
}
