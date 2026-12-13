import { PageHero, container } from "@/components/ui";
import Animations from "@/components/Animations";
import Gallery from "./Gallery";

export const metadata = { title: "Gallery", description: "Photos of classrooms, campus, hostel, sports and events at Nav Bharat Gurukul." };

export default function Page() {
  return (
    <>
      <PageHero note="Gallery" title="Moments from the Gurukul" text="Classrooms, laboratories, sports, hostel life and celebrations." />
      <section className={`${container} py-20`}>
        <Gallery />
      </section>
      <Animations />
    </>
  );
}
