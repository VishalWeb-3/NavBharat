import { PageHero } from "@/components/ui";
import Animations from "@/components/Animations";

export const metadata = { title: "Terms & Conditions" };

// shortcut: placeholder legal text — replace with the institution's reviewed policy before launch.
export default function Page() {
  return (
    <>
      <PageHero title="Terms & Conditions" note="Last updated December 2026" />
      <article className="mx-auto max-w-3xl space-y-5 px-5 py-20 text-[17px] leading-relaxed text-[#484848]">
        <p>
          Nav Bharat Gurukul respects the privacy of students and parents. We collect only the information needed to process admission enquiries,
          deliver career assessments and communicate with you.
        </p>
        <p>
          Student assessment data is stored securely, is accessible only to authorised staff and counsellors, and is never sold or shared with third
          parties for marketing.
        </p>
        <p>For questions, contact us at admissions@navbharatgurukul.in.</p>
      </article>
      <Animations />
    </>
  );
}
