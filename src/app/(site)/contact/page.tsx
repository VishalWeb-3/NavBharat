import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { getSite } from "@/lib/site-data";
import { PageHero, container } from "@/components/ui";
import EnquiryForm from "@/components/EnquiryForm";
import Animations from "@/components/Animations";

export const metadata = { title: "Contact Us", description: "Contact or visit Nav Bharat Gurukul, or send an admission enquiry." };

export default async function Contact() {
  const site = await getSite();
  const cards = [
    ...(site.phone ? [{ icon: Phone, title: "Call Us", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}`, tone: "bg-yellow" }] : []),
    ...(site.whatsapp ? [{ icon: MessageCircle, title: "WhatsApp", value: "Chat with admissions", href: `https://wa.me/${site.whatsapp}`, tone: "bg-green" }] : []),
    { icon: Mail, title: "Email", value: site.email, href: `mailto:${site.email}`, tone: "bg-blue" },
    { icon: MapPin, title: "Visit", value: site.address, href: "#map", tone: "bg-pink" },
  ];
  return (
    <>
      <PageHero note="Contact Us" title="We'd Love to Hear from You" text="Questions about admissions, programmes or career counselling? Reach out — we usually reply within a day." />
      <section className={`${container} grid gap-5 py-20 sm:grid-cols-[repeat(auto-fit,minmax(240px,1fr))]`}>
        {cards.map((c) => (
          <a key={c.title} data-reveal href={c.href} className={`rounded-[4px] p-6 transition hover:-translate-y-1 ${c.tone}`}>
            <c.icon className="size-9" strokeWidth={1.5} />
            <p className="mt-8 text-[22px] font-semibold">{c.title}</p>
            <p className="mt-1 break-words text-ink/80">{c.value}</p>
          </a>
        ))}
      </section>
      <section className={`${container} grid gap-8 pb-24 lg:grid-cols-2`}>
        <div data-reveal className="rounded-[10px] border border-line p-6 md:p-8">
          <h2 className="mb-6 text-[32px] font-bold">Admission Enquiry</h2>
          <EnquiryForm />
        </div>
        <iframe
          id="map"
          title="Campus location"
          data-reveal
          className="min-h-[420px] w-full rounded-[10px] border border-line"
          loading="lazy"
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}
        />
      </section>
      <Animations />
    </>
  );
}
