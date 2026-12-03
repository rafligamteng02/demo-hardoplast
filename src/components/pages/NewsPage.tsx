import { ui } from "@/content/ui";
import { getNews } from "@/lib/data/news";
import type { Locale } from "@/lib/i18n";

import { CtaBand } from "../CtaBand";
import { NewsCard } from "../NewsCard";
import { PageHero } from "../PageHero";
import { Reveal } from "../Reveal";
import { Container, SectionHeading } from "../ui";

export async function NewsPage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const news = await getNews();
  const [featured, ...rest] = news;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t.newsPage.hero.eyebrow}
        title={t.newsPage.hero.title}
        description={t.newsPage.hero.description}
        image="/images/news/commoplast.jpg"
        crumb={t.nav.news}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow={t.newsPage.latest}
            title={t.newsPage.all}
          />
          {featured ? (
            <Reveal className="mt-10">
              <NewsCard article={featured} locale={locale} featured />
            </Reveal>
          ) : null}

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {rest.map((article, index) => (
              <Reveal key={article.slug} delay={index * 80}>
                <NewsCard article={article} locale={locale} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
