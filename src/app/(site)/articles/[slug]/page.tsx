/* eslint-disable @next/next/no-img-element */
import { notFound } from "next/navigation";
import { Button, PageHero, container } from "@/components/ui";
import Animations from "@/components/Animations";
import RichBody from "@/components/RichBody";
import { articleDate, getArticles, photoUrl } from "@/lib/site-data";

const find = async (params: PageProps<"/articles/[slug]">["params"]) => {
  const { slug } = await params;
  const article = (await getArticles()).find((a) => a.slug === slug);
  return article?.body ? { ...article, body: article.body } : notFound();
};

export async function generateMetadata({ params }: PageProps<"/articles/[slug]">) {
  const article = await find(params);
  return { title: article.title, description: article.summary || undefined };
}

export default async function Page({ params }: PageProps<"/articles/[slug]">) {
  const article = await find(params);
  const image = photoUrl(article.photo, article.stockPhoto);
  return (
    <>
      <PageHero title={article.title} note={`${article.tag} · ${articleDate(article.publishedAt)}`} text={article.summary ?? undefined} />
      {image && (
        <div className={`${container} pt-20`}>
          <img src={image} alt="" className="aspect-[21/9] w-full rounded-[10px] object-cover" />
        </div>
      )}
      <RichBody body={article.body} />
      <div className="flex justify-center pb-24">
        <Button href="/articles" variant="dark">
          All Articles
        </Button>
      </div>
      <Animations />
    </>
  );
}
