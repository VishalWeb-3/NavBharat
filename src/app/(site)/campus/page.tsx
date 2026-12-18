/* eslint-disable @next/next/no-img-element */
import { img } from "@/lib/content";
import { getSite, photoUrl } from "@/lib/site-data";
import { Button, PageHero, container } from "@/components/ui";
import { Facilities, EnquiryCta } from "@/components/sections";
import Animations from "@/components/Animations";

export const metadata = { title: "Campus & Facilities", description: "Classrooms, laboratories, hostel, dining and sports at Nav Bharat Gurukul." };

export default async function Campus() {
  const { campusPhoto } = await getSite();
  return (
    <>
      <PageHero
        note="Campus & Facilities"
        title="A Campus Built for Focus"
        text="Safe, disciplined and inspiring — everything a student needs to learn, live and grow, in one place."
      >
        <Button href="/contact">Book a Campus Visit</Button>
      </PageHero>
      <section className={`${container} pt-20`}>
        <div data-reveal="scale" className="overflow-hidden rounded-[10px]">
          <img src={photoUrl(campusPhoto, img.campus)} alt="Nav Bharat Gurukul campus" className="aspect-[21/9] w-full object-cover" />
        </div>
      </section>
      <Facilities withImages />
      <EnquiryCta />
      <Animations />
    </>
  );
}
