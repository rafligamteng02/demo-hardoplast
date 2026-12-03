import Image from "next/image";
import {
  Award,
  CheckCircle2,
  Leaf,
  Recycle,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

import { CtaBand } from "../CtaBand";
import { PageHero } from "../PageHero";
import { Reveal } from "../Reveal";
import { Chip, Container, SectionHeading } from "../ui";

const pillarIcons: LucideIcon[] = [Leaf, Users, ShieldCheck];

export function SustainabilityPage({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t.sustainabilityPage.hero.eyebrow}
        title={t.sustainabilityPage.hero.title}
        description={t.sustainabilityPage.hero.description}
        image="/images/quality.jpg"
        crumb={t.nav.sustainability}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
              <Image
                src="/images/certs/proper.jpeg"
                alt={
                  locale === "id"
                    ? "Penghargaan PROPER Peringkat Biru"
                    : "PROPER Blue Rating award"
                }
                width={800}
                height={1000}
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-4 rounded-2xl bg-brand-700 px-5 py-4 text-white shadow-card">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-accent-300" aria-hidden />
                <span className="text-sm font-bold">PROPER</span>
              </div>
              <p className="mt-1 text-[11px] text-blue-100/80">
                {locale === "id" ? "Peringkat Biru KLHK" : "Blue Rating KLHK"}
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <SectionHeading
              eyebrow={t.sustainabilityPage.proper.eyebrow}
              title={t.sustainabilityPage.proper.title}
              description={t.sustainabilityPage.proper.description}
            />
            <ul className="mt-6 space-y-3">
              {t.sustainabilityPage.proper.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-brand-950/80">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow={t.sustainabilityPage.pillars.eyebrow}
            title={t.sustainabilityPage.pillars.title}
            description={t.sustainabilityPage.pillars.description}
            align="center"
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {t.sustainabilityPage.pillars.items.map((item, index) => {
              const Icon = pillarIcons[index] ?? Leaf;
              return (
                <Reveal key={item.title} delay={index * 80}>
                  <div className="h-full rounded-2xl border border-line bg-white p-7 shadow-soft">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="mt-5 text-xl font-bold text-brand-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow={t.sustainabilityPage.circular.eyebrow}
              title={t.sustainabilityPage.circular.title}
              description={t.sustainabilityPage.circular.description}
            />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {t.sustainabilityPage.circular.items.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-semibold text-brand-950/80"
                >
                  <Recycle className="h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                  {item}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="relative">
            <div className="overflow-hidden rounded-3xl border border-line shadow-card">
              <Image
                src="/images/technology-2.jpg"
                alt={
                  locale === "id"
                    ? "Teknologi produksi yang efisien"
                    : "Efficient production technology"
                }
                width={666}
                height={808}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/95 p-4 shadow-soft backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-white">
                  <Leaf className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-bold text-brand-950">
                    {locale === "id" ? "Efisiensi sumber daya" : "Resource efficiency"}
                  </p>
                  <p className="text-xs text-muted">
                    {locale === "id"
                      ? "Energi, material, dan limbah dikelola secara bertanggung jawab."
                      : "Energy, materials, and waste managed responsibly."}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-brand-950 py-16 text-white sm:py-20">
        <Image
          src="/images/news/tjsp.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/95 to-brand-900/70" />
        <Container className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <Chip tone="dark">TJSP Award</Chip>
            <h2 className="mt-4 max-w-2xl text-2xl font-extrabold tracking-tight text-balance sm:text-3xl">
              {locale === "id"
                ? "Juara 2 Kategori Bina Lingkungan pada TJSP Award."
                : "2nd Place in the Environmental Development Category at the TJSP Award."}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blue-100/70">
              {locale === "id"
                ? "Pengakuan atas program tanggung jawab sosial perusahaan yang berfokus pada lingkungan dan masyarakat sekitar area operasional."
                : "Recognition for corporate social responsibility programs focused on the environment and communities around our operations."}
            </p>
          </div>
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-white/5">
            <Award className="h-9 w-9 text-accent-400" aria-hidden />
          </div>
        </Container>
      </section>

      <CtaBand
        locale={locale}
        title={t.sustainabilityPage.cta.title}
        description={t.sustainabilityPage.cta.description}
      />
    </>
  );
}
