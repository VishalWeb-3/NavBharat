import type { MetadataRoute } from "next";
import { getArticles, getPages, getProgrammes } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  if (!base) return []; // not launched yet, see the site layout
  const [programmes, articles, pages] = await Promise.all([getProgrammes(), getArticles(), getPages()]);
  const paths = [
    "/", "/about", "/admissions", "/campus", "/career", "/gallery", "/articles", "/contact",
    ...programmes.map((p) => `/${p.section}/${p.slug}`),
    ...articles.filter((a) => a.body).map((a) => `/articles/${a.slug}`),
    ...pages.map((p) => `/${p.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, base).href }));
}
