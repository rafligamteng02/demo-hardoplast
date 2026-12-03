import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { ui } from "@/content/ui";
import { getProducts } from "@/lib/data/products";
import type { Locale } from "@/lib/i18n";
import { site, whatsappLink } from "@/lib/site";

import { PageHero } from "../PageHero";
import { QuoteForm } from "../QuoteForm";
import { Reveal } from "../Reveal";
import { Container, SectionHeading } from "../ui";

export async function ContactPage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const products = await getProducts();
  const message =
    locale === "id"
      ? "Halo PT Hardo Soloplast, saya ingin bertanya tentang produk dan penawaran."
      : "Hello PT Hardo Soloplast, I would like to ask about products and quotations.";

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t.contactPage.hero.eyebrow}
        title={t.contactPage.hero.title}
        description={t.contactPage.hero.description}
        image="/images/building.jpg"
        crumb={t.nav.contact}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
              <SectionHeading
                eyebrow={t.contactPage.hero.eyebrow}
                title={t.contactPage.form.title}
                description={t.contactPage.form.description}
              />
              <div className="mt-7">
                <QuoteForm locale={locale} products={products} />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-brand-950">
                  {t.contactPage.info.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {t.contactPage.info.description}
                </p>
              </div>

              <a
                href={site.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-brand-200 hover:bg-brand-50"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 shadow-soft">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
                    {t.contactPage.cards.address}
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-brand-950/80">
                    {site.address.full}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                    {t.contactPage.map.open}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </span>
              </a>

              <a
                href={`tel:${site.phoneHref}`}
                className="group flex gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-brand-200 hover:bg-brand-50"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 shadow-soft">
                  <Phone className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
                    {t.contactPage.cards.phone}
                  </span>
                  <span className="mt-1.5 block text-sm font-semibold text-brand-950">
                    {site.phone}
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${site.emails.marketing}`}
                className="group flex gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-brand-200 hover:bg-brand-50"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 shadow-soft">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
                    {t.contactPage.cards.email}
                  </span>
                  <span className="mt-1.5 block break-all text-sm font-semibold text-brand-950">
                    {site.emails.marketing}
                  </span>
                </span>
              </a>

              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-4 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/10 p-5 transition hover:border-[#25D366]/50 hover:bg-[#25D366]/15"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-soft">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#128C4A]">
                    {t.contactPage.cards.whatsapp}
                  </span>
                  <span className="mt-1.5 block text-sm font-semibold text-brand-950">
                    {site.whatsappDisplay}
                  </span>
                  <span className="mt-1 block text-xs text-muted">
                    {locale === "id"
                      ? "Respons tercepat pada jam kerja."
                      : "Fastest response during office hours."}
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden />
                <div>
                  <p className="text-sm font-bold text-brand-950">
                    {locale === "id" ? "Jam operasional" : "Office hours"}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {locale === "id"
                      ? "Senin–Jumat, 08.00–16.00 WIB"
                      : "Monday–Friday, 08.00–16.00 WIB"}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={t.contactPage.map.title}
            title={t.contactPage.map.description}
          />
          <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
            <iframe
              src={site.mapEmbed}
              title={t.contactPage.map.title}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[360px] w-full border-0 sm:h-[440px]"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">{site.address.full}</p>
            <a
              href={site.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition hover:text-brand-900"
            >
              {t.contactPage.map.open}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
