import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui";
import Animations from "@/components/Animations";
import RichBody from "@/components/RichBody";
import { getPages } from "@/lib/site-data";

// Pages staff add in /admin → Pages, including Privacy Policy and Terms.
const find = async (params: PageProps<"/[slug]">["params"]) => {
  const { slug } = await params;
  return (await getPages()).find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/[slug]">) {
  const page = await find(params);
  return { title: page.title, description: page.description || undefined };
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const page = await find(params);
  return (
    <>
      <PageHero title={page.title} note={page.note ?? undefined} />
      <RichBody body={page.body} />
      <Animations />
    </>
  );
}
