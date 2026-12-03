import "server-only";

import { Prisma, type Locale as DbLocale } from "@prisma/client";

import {
  getArticle as getStaticArticle,
  getRelatedArticles as getStaticRelatedArticles,
  news as staticNews,
  type NewsArticle,
} from "@/content/news";
import { hasDatabase, getPrisma } from "@/lib/db";

type NewsRecord = Prisma.NewsArticleGetPayload<{
  include: { translations: true };
}>;

function translation(
  translations: NewsRecord["translations"],
  locale: DbLocale,
) {
  return (
    translations.find((item) => item.locale === locale) ?? translations[0]
  );
}

function paragraphs(content: string): string[] {
  return content
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function toNews(record: NewsRecord): NewsArticle {
  const id = translation(record.translations, "ID");
  const en = translation(record.translations, "EN");

  return {
    slug: record.slug,
    title: {
      id: id?.title ?? record.slug,
      en: en?.title ?? id?.title ?? record.slug,
    },
    excerpt: {
      id: id?.excerpt ?? "",
      en: en?.excerpt ?? id?.excerpt ?? "",
    },
    category: { id: record.categoryId, en: record.categoryEn },
    date: record.date.toISOString().slice(0, 10),
    image: record.image,
    content: {
      id: paragraphs(id?.content ?? ""),
      en: paragraphs(en?.content ?? id?.content ?? ""),
    },
  };
}

function warn(error: unknown) {
  if (process.env.NODE_ENV !== "production") {
    console.warn("News database read failed; using static content.", error);
  }
}

export async function getNews(): Promise<NewsArticle[]> {
  if (!hasDatabase()) return staticNews;

  try {
    const rows = await getPrisma().newsArticle.findMany({
      where: { published: true },
      include: { translations: true },
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
    });

    return rows.map(toNews);
  } catch (error) {
    warn(error);
    return staticNews;
  }
}

export async function getArticle(
  slug: string,
): Promise<NewsArticle | undefined> {
  if (!hasDatabase()) return getStaticArticle(slug);

  try {
    const row = await getPrisma().newsArticle.findFirst({
      where: { slug, published: true },
      include: { translations: true },
    });

    return row ? toNews(row) : undefined;
  } catch (error) {
    warn(error);
    return getStaticArticle(slug);
  }
}

export async function getRelatedArticles(
  slug: string,
  limit = 2,
): Promise<NewsArticle[]> {
  if (!hasDatabase()) return getStaticRelatedArticles(slug, limit);

  const articles = await getNews();
  return articles.filter((article) => article.slug !== slug).slice(0, limit);
}
