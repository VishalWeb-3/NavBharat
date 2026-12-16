import { PageHero, container } from "@/components/ui";
import Animations from "@/components/Animations";
import { getGallery, photoUrl } from "@/lib/site-data";
import { youtubeId } from "@/lib/website";
import Gallery from "./Gallery";

export const metadata = { title: "Gallery", description: "Photos of classrooms, campus, hostel, sports and events at Nav Bharat Gurukul." };

export default async function Page() {
  const items = (await getGallery()).map((g) => ({
    id: g.id,
    category: g.category,
    alt: (typeof g.photo === "object" && g.photo?.alt) || g.category,
    src: photoUrl(g.photo, g.stockPhoto),
    video: g.video ? youtubeId(g.video) : undefined,
  }));
  return (
    <>
      <PageHero note="Gallery" title="Moments from the Gurukul" text="Classrooms, laboratories, sports, hostel life and celebrations." />
      <section className={`${container} py-20`}>
        <Gallery items={items} />
      </section>
      <Animations />
    </>
  );
}
