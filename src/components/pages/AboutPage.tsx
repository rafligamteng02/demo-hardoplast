import Image from "next/image";
import {
  Award,
  BadgeCheck,
  CheckCircle2,
  Compass,
  Factory,
  ShieldCheck,
  Target,
} from "lucide-react";

import { awards, stats, timeline, values } from "@/content/company";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

import { CtaBand } from "../CtaBand";
import { PageHero } from "../PageHero";
import { Reveal } from "../Reveal";
import { StatCounter } from "../StatCounter";
import { Chip, Container, SectionHeading } from "../ui";

export function AboutPage({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t.about.hero.eyebrow}
        title={t.about.hero.title}
        description={t.about.hero.description}
        image="/images/about-home.jpg"
        crumb={t.nav.about}
      />
      <Story locale={locale} />
      <Purpose locale={locale} />
      <Values locale={locale} />
      <Timeline locale={locale} />
      <Awards locale={locale} />
      <Stats locale={locale} />
      <CtaBand locale={locale} />
    </>
  );
}

function Story({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-line shadow-card">
            <Image
              src="/images/about-2.jpg"
              alt={
                locale === "id"
                  ? "Aktivitas produksi PT Hardo Soloplast"
                  : "Production activity at PT Hardo Soloplast"
              }
              width={1181}
              height={546}
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-4 rounded-2xl bg-brand-700 px-6 py-5 text-white shadow-card lg:-right-6">
            <p className="text-4xl font-extrabold tracking-tight">1989</p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-100/80">
              {locale === "id" ? "Tahun berdiri" : "Founded"}
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <SectionHeading
            eyebrow={t.about.story.eyebrow}
            title={t.about.story.title}
          />
          <div className="prose-brand mt-6">
            {t.about.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-4">
              <Factory className="h-5 w-5 text-brand-700" aria-hidden />
              <p className="mt-3 text-sm font-bold text-brand-950">
                {locale === "id" ? "Fasilitas terintegrasi" : "Integrated facility"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {locale === "id"
                  ? "Dari ekstrusi benang hingga pengemasan akhir."
                  : "From yarn extrusion to final packing."}
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-4">
              <BadgeCheck className="h-5 w-5 text-brand-700" aria-hidden />
              <p className="mt-3 text-sm font-bold text-brand-950">
                {locale === "id" ? "Standar ekspor" : "Export standard"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {locale === "id"
                  ? "Kualitas konsisten untuk 70+ negara tujuan."
                  : "Consistent quality for 70+ destinations."}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function Purpose({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={locale === "id" ? "Visi & Misi" : "Vision & Mission"}
          title={locale === "id" ? "Arah dan komitmen kami." : "Our direction and commitment."}
          align="center"
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-white p-7 shadow-soft">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Compass className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-brand-950">
                {t.about.vision.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {t.about.vision.description}
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="h-full rounded-2xl border border-line bg-white p-7 shadow-soft">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Target className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-brand-950">
                {t.about.mission.title}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {t.about.mission.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="h-full rounded-2xl bg-brand-950 p-7 text-white shadow-card">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-accent-400">
                <ShieldCheck className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold">{t.about.quality.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-blue-100/70">
                {t.about.quality.description}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Values({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <section className="relative isolate overflow-hidden bg-brand-900 py-16 text-white sm:py-20 lg:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-weave opacity-40" />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <SectionHeading
            eyebrow={t.about.values.eyebrow}
            title={t.about.values.title}
            description={t.about.values.description}
            tone="dark"
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title[locale]} delay={index * 60}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-extrabold tracking-tight text-accent-400">
                      {value.letter}
                    </span>
                    <span className="text-[10px] font-bold text-white/25">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-white">
                    {value.title[locale]}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-blue-100/60">
                    {value.description[locale]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Timeline({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={t.about.timeline.eyebrow}
          title={t.about.timeline.title}
        />
        <ol className="relative mt-12 ml-2 space-y-8 border-l border-brand-200 pl-7 sm:ml-4 sm:pl-10">
          {timeline.map((item, index) => (
            <Reveal as="li" key={item.year} delay={index * 60} className="relative">
              <span className="absolute -left-[41px] top-1 flex h-7 w-7 items-center justify-center rounded-full border-4 border-white bg-brand-700 text-[9px] font-bold text-white shadow-soft sm:-left-[53px]">
                {index + 1}
              </span>
              <div className="rounded-2xl border border-line bg-white p-5 shadow-soft sm:p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-extrabold tracking-wide text-brand-700">
                    {item.year}
                  </span>
                  <h3 className="text-base font-bold text-brand-950">
                    {item.title[locale]}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description[locale]}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Awards({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={t.about.certs.eyebrow}
          title={t.about.certs.title}
          description={t.about.certs.description}
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {awards.map((award, index) => (
            <Reveal key={award.title[locale]} delay={index * 70}>
              <article className="h-full overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
                <div className="relative aspect-[16/10] bg-brand-100">
                  {award.image ? (
                    <Image
                      src={award.image}
                      alt={award.title[locale]}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-contain"
                    />
                  ) : null}
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-brand-700" aria-hidden />
                    <Chip tone="brand">
                      {locale === "id" ? "Penghargaan" : "Award"}
                    </Chip>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-brand-950">
                    {award.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {award.description[locale]}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Stats({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={t.about.stats.eyebrow}
          title={t.about.stats.title}
          align="center"
        />
        <div className="mt-10 grid grid-cols-2 gap-8 rounded-3xl border border-line bg-surface p-8 lg:grid-cols-4 lg:p-10">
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
