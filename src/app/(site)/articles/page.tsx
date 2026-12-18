import { PageHero, container } from "@/components/ui";
import { ArticleCard } from "@/components/sections";
import Animations from "@/components/Animations";
import { getArticles } from "@/lib/site-data";

export const metadata = { title: "Articles & Announcements", description: "News, announcements and study advice from Nav Bharat Gurukul." };

export default async function Page() {
  const articles = await getArticles();
  return (
    <>
      <PageHero note="Latest from NBG" title="Articles & Announcements" />
      <section className={`${container} grid gap-x-6 gap-y-14 py-20 md:grid-cols-3`}>
        {articles.length ? articles.map((a) => <ArticleCard key={a.id} article={a} />) : <p className="text-muted">Nothing here yet. Please check back soon.</p>}
      </section>
      <Animations />
    </>
  );
}
