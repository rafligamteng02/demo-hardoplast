import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  ChevronRight,
  Mail,
  MessageCircle,
  Share2,
} from "lucide-react";

import { type NewsArticle } from "@/content/news";
import { ui } from "@/content/ui";
import { formatDate, type Locale } from "@/lib/i18n";
import { newsHref, routeHref } from "@/lib/routes";
import { site } from "@/lib/site";

import { LinkedinIcon } from "../BrandIcons";
import { CtaBand } from "../CtaBand";
import { NewsCard } from "../NewsCard";
import { Reveal } from "../Reveal";
import { ButtonLink, Chip, Container, SectionHeading } from "../ui";

export function NewsArticlePage({
  locale,
  article,
  related,
}: {
  locale: Locale;
  article: NewsArticle;
  related: NewsArticle[];
}) {
  const t = ui[locale];
  const url = new URL(newsHref(locale, article.slug), site.url).toString();
  const shareText = `${article.title[locale]} — ${url}`;
  const mailSubject = encodeURIComponent(article.title[locale]);
  const mailBody = encodeURIComponent(`${article.excerpt[locale]}\n\n${url}`);

  return (
    <>
      <article>
        <header className="bg-surface py-12 sm:py-16">
          <Container className="max-w-4xl">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
                <li>
                  <Link href={routeHref(locale, "home")} className="transition hover:text-brand-700">
                    {t.common.home}
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li>
                  <Link
                    href={routeHref(locale, "news")}
                    className="transition hover:text-brand-700"
                  >
                    {t.nav.news}
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li className="line-clamp-1 font-semibold text-brand-950/80">
                  {article.title[locale]}
                </li>
              </ol>
            </nav>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Chip tone="brand">{article.category[locale]}</Chip>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                <time dateTime={article.date}>{formatDate(locale, article.date)}</time>
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-brand-950 text-balance sm:text-4xl lg:text-5xl">
              {article.title[locale]}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              {article.excerpt[locale]}
            </p>
          </Container>
        </header>

        <div className="bg-white py-10 sm:py-12">
          <Container className="max-w-5xl">
            <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-soft">
              <Image
                src={article.image}
                alt={article.title[locale]}
                width={1200}
                height={675}
                sizes="(min-width: 1024px) 960px, 100vw"
                priority
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </Container>
        </div>

        <div className="bg-white pb-16 sm:pb-20">
          <Container className="max-w-3xl">
            <div className="prose-brand text-[17px]">
              {article.content[locale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-brand-950">
                <Share2 className="h-4 w-4 text-brand-700" aria-hidden />
                {t.newsPage.share}
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-800 transition hover:border-brand-200 hover:bg-brand-50"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  WhatsApp
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-800 transition hover:border-brand-200 hover:bg-brand-50"
                >
                  <LinkedinIcon className="h-4 w-4" aria-hidden />
                  LinkedIn
                </a>
                <a
                  href={`mailto:?subject=${mailSubject}&body=${mailBody}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-800 transition hover:border-brand-200 hover:bg-brand-50"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  Email
                </a>
              </div>
            </div>

            <ButtonLink
              href={routeHref(locale, "news")}
              variant="secondary"
              className="mt-8"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              {t.newsPage.back}
            </ButtonLink>
          </Container>
        </div>
      </article>

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={t.newsPage.latest}
            title={t.newsPage.related}
          />
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80}>
                <NewsCard article={item} locale={locale} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand locale={locale} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "NewsArticle",
                headline: article.title[locale],
                description: article.excerpt[locale],
                image: new URL(article.image, site.url).toString(),
                datePublished: article.date,
                dateModified: article.date,
                inLanguage: locale === "id" ? "id-ID" : "en-US",
                author: {
                  "@type": "Organization",
                  name: site.name,
                  url: site.url,
                },
                publisher: {
                  "@type": "Organization",
                  name: site.name,
                  logo: {
                    "@type": "ImageObject",
                    url: new URL("/images/logo-hardo.png", site.url).toString(),
                  },
                },
                mainEntityOfPage: url,
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: t.common.home,
                    item: new URL(routeHref(locale, "home"), site.url).toString(),
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: t.nav.news,
                    item: new URL(routeHref(locale, "news"), site.url).toString(),
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: article.title[locale],
                    item: url,
                  },
                ],
              },
            ],
          }),
        }}
      />
    </>
  );
}
