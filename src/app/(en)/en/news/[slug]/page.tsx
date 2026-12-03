import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NewsArticlePage } from "@/components/pages/NewsArticlePage";
import {
  getArticle,
  getNews,
  getRelatedArticles,
} from "@/lib/data/news";
import { articleMetadata } from "@/lib/page-meta";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = true;
export const revalidate = 3600;

export async function generateStaticParams() {
  const news = await getNews();
  return news.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return await articleMetadata("en", slug);
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const [article, related] = await Promise.all([
    getArticle(slug),
    getRelatedArticles(slug),
  ]);
  if (!article) notFound();

  return <NewsArticlePage locale="en" article={article} related={related} />;
}
