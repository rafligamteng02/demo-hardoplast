import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { NewsArticle } from "@/content/news";
import { ui } from "@/content/ui";
import { formatDate, type Locale } from "@/lib/i18n";
import { newsHref } from "@/lib/routes";

export function NewsCard({
  article,
  locale,
  featured = false,
}: {
  article: NewsArticle;
  locale: Locale;
  featured?: boolean;
}) {
  const t = ui[locale];

  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card ${
        featured ? "lg:grid lg:grid-cols-2 lg:items-stretch" : "flex h-full flex-col"
      }`}
    >
      <Link
        href={newsHref(locale, article.slug)}
        className={`relative block overflow-hidden bg-surface ${
          featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[360px]" : "aspect-[16/10]"
        }`}
        tabIndex={-1}
        aria-hidden
      >
        <Image
          src={article.image}
          alt=""
          fill
          sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-brand-950/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          {article.category[locale]}
        </span>
      </Link>
      <div className={`flex flex-1 flex-col p-5 sm:p-6 ${featured ? "lg:p-9" : ""}`}>
        <time
          dateTime={article.date}
          className="text-xs font-semibold uppercase tracking-wide text-muted"
        >
          {formatDate(locale, article.date)}
        </time>
        <h3
          className={`mt-2 font-bold tracking-tight text-brand-950 ${
            featured ? "text-2xl sm:text-3xl" : "text-lg"
          }`}
        >
          <Link
            href={newsHref(locale, article.slug)}
            className="transition hover:text-brand-700"
          >
            {article.title[locale]}
          </Link>
        </h3>
        <p
          className={`mt-3 flex-1 leading-relaxed text-muted ${
            featured ? "text-base" : "text-sm"
          }`}
        >
          {article.excerpt[locale]}
        </p>
        <Link
          href={newsHref(locale, article.slug)}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition hover:gap-2.5"
        >
          {t.actions.readMore}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
