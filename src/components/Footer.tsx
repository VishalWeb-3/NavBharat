import Link from "@/components/Link";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { getPages, getProgrammes, getSite } from "@/lib/site-data";
import { container } from "./ui";

const [institution, career] = [
  { title: "Institution", links: [["About Us", "/about"], ["Admissions", "/admissions"], ["Campus & Facilities", "/campus"], ["Gallery", "/gallery"], ["Articles", "/articles"], ["Contact Us", "/contact"]] },
  { title: "Career", links: [["Career Counselling", "/career"], ["Take Assessment", "/career/assessment"], ["Student Login / Dashboard", "/login"], ["Sample Report", "/career/report"]] },
];

export default async function Footer() {
  const [site, programmes, pages] = await Promise.all([getSite(), getProgrammes(), getPages()]);
  const cols = [
    institution,
    { title: "Programmes", links: programmes.map((p) => [p.title, `/${p.section}/${p.slug}`]) },
    career,
    { title: "Information", links: [...pages.filter((p) => p.inFooter).map((p) => [p.title, `/${p.slug}`]), ["Admin Login", "/admin"]] },
  ];
  return (
    <footer className="bg-yellow pt-20 pb-8">
      <div className={`${container} grid gap-12 lg:grid-cols-[1.1fr_1.6fr]`}>
        <div>
          <h2 className="text-[32px] font-bold">Get in Touch</h2>
          <div className="mt-6 space-y-3 text-[16px]">
            {site.phone && (
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:underline">
                <Phone className="size-4" /> {site.phone}
              </a>
            )}
            {site.whatsapp && (
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" className="flex items-center gap-3 hover:underline">
                <MessageCircle className="size-4" /> WhatsApp Enquiry
              </a>
            )}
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
