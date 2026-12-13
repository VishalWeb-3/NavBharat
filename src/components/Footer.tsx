import Link from "next/link";
import { Phone, MessageCircle, Mail, MapPin, CornerDownRight } from "lucide-react";
import { site } from "@/lib/content";
import { container } from "./ui";

const cols = [
  { title: "Institution", links: [["About Us", "/about"], ["Admissions", "/admissions"], ["Campus & Facilities", "/campus"], ["Gallery", "/gallery"], ["Contact Us", "/contact"]] },
  { title: "Programmes", links: [["Class IX", "/academics/class-ix"], ["Class XI", "/academics/class-xi"], ["JEE Preparation", "/exams/jee"], ["NDA Preparation", "/exams/nda"]] },
  { title: "Career", links: [["Career Counselling", "/career"], ["Take Assessment", "/career/assessment"], ["Student Login", "/login"], ["Sample Report", "/career/report"]] },
  { title: "Legal", links: [["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms"], ["Admin Login", "/admin"]] },
];

export default function Footer() {
  return (
    <footer className="bg-yellow pt-20 pb-8">
      <div className={`${container} grid gap-12 lg:grid-cols-[1.1fr_1.6fr]`}>
        <div>
          <h2 className="text-[32px] font-bold">Stay Updated</h2>
          <form className="mt-6 flex max-w-md gap-2" action="/contact">
            <input type="email" required placeholder="yourname@gmail.com" aria-label="Email" className="min-w-0 flex-1 rounded-[4px] bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-ink" />
            <button className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-medium text-white">
              <CornerDownRight className="size-4" /> Subscribe
            </button>
          </form>
          <div className="mt-10 space-y-3 text-[16px]">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:underline">
              <Phone className="size-4" /> {site.phone}
            </a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" className="flex items-center gap-3 hover:underline">
              <MessageCircle className="size-4" /> WhatsApp Enquiry
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:underline">
              <Mail className="size-4" /> {site.email}
            </a>
            <p className="flex items-center gap-3">
              <MapPin className="size-4" /> {site.address}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="text-[18px] font-semibold">{c.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-[15px] hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className={`${container} mt-16 flex flex-wrap justify-between gap-3 border-t border-ink/15 pt-6 text-[15px]`}>
        <p>© {2026} Nav Bharat Gurukul. All Rights Reserved.</p>
        <p>Knowledge · Discipline · Direction</p>
      </div>
    </footer>
  );
}
