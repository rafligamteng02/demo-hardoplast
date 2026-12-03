import Image from "next/image";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Cpu,
  Factory,
  Globe2,
  Handshake,
  Leaf,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
  clients,
  processSteps,
  stats,
  testimonials,
  whyItems,
  type IconKey,
} from "@/content/company";
import type { NewsArticle } from "@/content/news";
import type { Product } from "@/content/products";
import { ui } from "@/content/ui";
import { getNews } from "@/lib/data/news";
import { getProducts } from "@/lib/data/products";
import type { Locale } from "@/lib/i18n";
import { routeHref } from "@/lib/routes";

import { CtaBand } from "../CtaBand";
import { LogoMarquee } from "../LogoMarquee";
import { NewsCard } from "../NewsCard";
import { ProductCard } from "../ProductCard";
import { Reveal } from "../Reveal";
import { StatCounter } from "../StatCounter";
import {
  ButtonLink,
  Chip,
  Container,
  SectionHeading,
} from "../ui";

const whyIcons: Record<IconKey, LucideIcon> = {
  technology: Cpu,
  quality: ShieldCheck,
  organization: Building2,
  partnership: Handshake,
  environment: Leaf,
  social: Users,
  governance: ShieldCheck,
};

export async function HomePage({ locale }: { locale: Locale }) {
  const [products, news] = await Promise.all([getProducts(), getNews()]);

  return (
    <>
      <Hero locale={locale} />
      <StatsBar locale={locale} />
      <AboutTeaser locale={locale} />
      <WhyChooseUs locale={locale} />
      <ProductsPreview locale={locale} products={products} />
      <ProcessSection locale={locale} />
      <SustainabilityTeaser locale={locale} />
      <GlobalReach locale={locale} />
      <ClientsSection locale={locale} />
      <Testimonials locale={locale} />
      <NewsPreview locale={locale} news={news} />
      <CtaBand locale={locale} />
    </>
  );
}

function Hero({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const words = t.home.hero.title.split(" ");
  const lastWord = words.pop();
  const rest = words.join(" ");

  return (
    <section className="relative isolate overflow-hidden bg-brand-950 text-white">
      <Image
        src="/images/hero-loom.jpg"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-950/95 to-brand-900/50"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-weave opacity-30"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl"
      />

      <Container className="relative grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
            </span>
            {t.home.hero.badge}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl xl:text-7xl">
            {rest}{" "}
            <span className="text-accent-400">{lastWord}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-blue-100/80 sm:text-lg">
            {t.home.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink
              href={routeHref(locale, "products")}
              variant="accent"
              size="lg"
            >
              {t.actions.viewProducts}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            <ButtonLink
              href={routeHref(locale, "contact")}
              variant="outlineLight"
              size="lg"
            >
              {t.actions.quote}
            </ButtonLink>
          </div>

          <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-blue-100/60">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" aria-hidden />
            {t.home.hero.note}
          </p>
        </div>

        <div className="relative hidden lg:block">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <Image
              src="/images/hero-slider.jpg"
              alt={
                locale === "id"
                  ? "Fasilitas produksi PT Hardo Soloplast"
                  : "PT Hardo Soloplast production facility"
              }
              width={900}
              height={675}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/50 to-transparent" />
          </div>

          <div className="absolute -bottom-7 -left-8 rounded-2xl bg-white p-5 shadow-card">
            <p className="text-3xl font-extrabold tracking-tight text-brand-950">
              35+
            </p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
              {locale === "id" ? "Tahun pengalaman" : "Years of experience"}
            </p>
          </div>

          <div className="absolute -right-5 top-6 rounded-2xl border border-white/15 bg-brand-800/85 px-4 py-3 text-white shadow-card backdrop-blur">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-accent-400" aria-hidden />
              <span className="text-xs font-bold uppercase tracking-[0.12em]">
                PROPER
              </span>
            </div>
            <p className="mt-1 text-[11px] text-blue-100/70">
              {locale === "id" ? "Peringkat Biru KLHK" : "Blue Rating KLHK"}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function StatsBar({ locale }: { locale: Locale }) {
  return (
    <section className="border-b border-line bg-white">
      <Container className="py-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCounter
              key={stat.label[locale]}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label[locale]}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

function AboutTeaser({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-line shadow-card">
            <Image
              src="/images/about-home.jpg"
              alt={
                locale === "id"
                  ? "Fasilitas produksi PT Hardo Soloplast"
                  : "PT Hardo Soloplast production facility"
              }
              width={900}
              height={675}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden w-44 overflow-hidden rounded-2xl border-4 border-white shadow-card sm:block lg:-right-8">
            <Image
              src="/images/warehouse.jpg"
              alt=""
              width={300}
              height={320}
              sizes="176px"
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-brand-800 shadow-soft backdrop-blur">
            <Factory className="h-3.5 w-3.5" aria-hidden />
            {t.common.since}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <SectionHeading
            eyebrow={t.home.about.eyebrow}
            title={t.home.about.title}
            description={t.home.about.description}
          />
          <ul className="mt-6 space-y-3">
            {t.home.about.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 text-sm text-brand-950/80">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                  aria-hidden
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <ButtonLink
            href={routeHref(locale, "about")}
            variant="secondary"
            size="md"
            className="mt-7"
          >
            {t.home.about.cta}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}

function WhyChooseUs({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <section className="relative overflow-hidden bg-surface py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid opacity-60"
      />
      <Container className="relative">
        <SectionHeading
          eyebrow={t.home.why.eyebrow}
          title={t.home.why.title}
          description={t.home.why.description}
          align="center"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyItems.map((item, index) => {
            const Icon = whyIcons[item.icon];
            return (
              <Reveal key={item.title[locale]} delay={index * 80}>
                <div className="group h-full rounded-2xl border border-line bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-brand-950">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description[locale]}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function ProductsPreview({
  locale,
  products,
}: {
  locale: Locale;
  products: Product[];
}) {
  const t = ui[locale];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={t.home.products.eyebrow}
            title={t.home.products.title}
            description={t.home.products.description}
          />
          <ButtonLink
            href={routeHref(locale, "products")}
            variant="secondary"
            className="shrink-0"
          >
            {t.actions.viewAll}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.slug} delay={index * 60}>
              <ProductCard product={product} locale={locale} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProcessSection({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <section className="bg-brand-950 py-16 text-white sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={t.home.process.eyebrow}
          title={t.home.process.title}
          description={t.home.process.description}
          tone="dark"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <Reveal key={step.title[locale]} delay={index * 70}>
              <div className="relative h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-accent-400/40 hover:bg-white/[0.07]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-500 text-sm font-extrabold text-brand-950">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Factory className="h-5 w-5 text-white/20" aria-hidden />
                </div>
                <h3 className="mt-4 text-base font-bold text-white">
                  {step.title[locale]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100/65">
                  {step.description[locale]}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function SustainabilityTeaser({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal className="order-2 lg:order-1">
          <SectionHeading
            eyebrow={t.home.sustainability.eyebrow}
            title={t.home.sustainability.title}
            description={t.home.sustainability.description}
          />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {t.home.sustainability.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-3 text-sm text-brand-950/80"
              >
                <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                {bullet}
              </li>
            ))}
          </ul>
          <ButtonLink
            href={routeHref(locale, "sustainability")}
            variant="secondary"
            className="mt-7"
          >
            {t.home.sustainability.cta}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </Reveal>

        <Reveal delay={100} className="order-1 lg:order-2">
          <div className="relative overflow-hidden rounded-3xl border border-line shadow-card">
            <Image
              src="/images/quality.jpg"
              alt={
                locale === "id"
                  ? "Pengendalian kualitas di fasilitas produksi"
                  : "Quality control at the production facility"
              }
              width={900}
              height={675}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-soft backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-white">
                  <Sparkles className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-bold text-brand-950">
                    {locale === "id" ? "Peringkat Biru PROPER" : "PROPER Blue Rating"}
                  </p>
                  <p className="text-xs text-muted">
                    {locale === "id"
                      ? "Kementerian Lingkungan Hidup dan Kehutanan"
                      : "Ministry of Environment and Forestry"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function GlobalReach({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <section className="relative isolate overflow-hidden bg-brand-900 py-16 text-white sm:py-20 lg:py-24">
      <Image
        src="/images/building.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-15"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-900/95 to-brand-800/80"
      />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <SectionHeading
            eyebrow={t.home.reach.eyebrow}
            title={t.home.reach.title}
            description={t.home.reach.description}
            tone="dark"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {t.home.reach.regions.map((region, index) => (
              <Reveal key={region.name} delay={index * 70}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur transition hover:border-accent-400/40 hover:bg-white/[0.08]">
                  <div className="flex items-center justify-between">
                    <Globe2 className="h-5 w-5 text-accent-400" aria-hidden />
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100/50">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{region.name}</h3>
                  <p className="mt-1 text-sm text-blue-100/65">{region.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function ClientsSection({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={t.home.clients.eyebrow}
            title={t.home.clients.title}
            description={t.home.clients.description}
          />
          <Chip tone="brand">{clients.length}+ {locale === "id" ? "mitra" : "partners"}</Chip>
        </div>
      </Container>
      <div className="mt-10">
        <LogoMarquee />
      </div>
    </section>
  );
}

function Testimonials({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={t.home.testimonials.eyebrow}
          title={t.home.testimonials.title}
          align="center"
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 80}>
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-soft">
                <Quote className="h-7 w-7 text-brand-200" aria-hidden />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-brand-950/80">
                  &ldquo;{item.quote[locale]}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <p className="text-sm font-bold text-brand-950">{item.name}</p>
                  <p className="text-xs text-muted">{item.role[locale]}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function NewsPreview({
  locale,
  news,
}: {
  locale: Locale;
  news: NewsArticle[];
}) {
  const t = ui[locale];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={t.home.news.eyebrow}
            title={t.home.news.title}
            description={t.home.news.description}
          />
          <ButtonLink
            href={routeHref(locale, "news")}
            variant="secondary"
            className="shrink-0"
          >
            {t.actions.viewAll}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {news.map((article, index) => (
            <Reveal key={article.slug} delay={index * 70}>
              <NewsCard article={article} locale={locale} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
