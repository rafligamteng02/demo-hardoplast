import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { type Product } from "@/content/products";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { productHref, routeHref } from "@/lib/routes";
import { site, whatsappLink } from "@/lib/site";

import { CtaBand } from "../CtaBand";
import { ProductCard } from "../ProductCard";
import { ProductGallery } from "../ProductGallery";
import { Reveal } from "../Reveal";
import { ButtonLink, Chip, Container, SectionHeading } from "../ui";

export function ProductDetailPage({
  locale,
  product,
  related,
}: {
  locale: Locale;
  product: Product;
  related: Product[];
}) {
  const t = ui[locale];
  const gallery = product.images?.length ? product.images : [product.image];
  const quoteMessage =
    locale === "id"
      ? `Halo PT Hardo Soloplast, saya ingin meminta penawaran untuk ${product.name.id}.`
      : `Hello PT Hardo Soloplast, I would like to request a quotation for ${product.name.en}.`;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-950 text-white">
        <Image
          src={gallery[0]}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/96 to-brand-900/70"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-weave opacity-30" />
        <Container className="relative grid gap-10 py-14 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs text-blue-100/60">
                <li>
                  <Link href={routeHref(locale, "home")} className="transition hover:text-white">
                    {t.common.home}
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li>
                  <Link
                    href={routeHref(locale, "products")}
                    className="transition hover:text-white"
                  >
                    {t.nav.products}
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li className="font-semibold text-blue-100/90">{product.name[locale]}</li>
              </ol>
            </nav>

            <div className="mt-6">
              <Chip tone="dark">{product.category[locale]}</Chip>
            </div>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {product.name[locale]}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-blue-100/75">
              {product.tagline[locale]}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {product.badges[locale].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-blue-100/85"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent-400" aria-hidden />
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={routeHref(locale, "contact")} variant="accent" size="lg">
                {t.actions.quote}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
              <ButtonLink
                href={whatsappLink(quoteMessage)}
                variant="outlineLight"
                size="lg"
                external
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {t.actions.whatsapp}
              </ButtonLink>
            </div>
          </div>

          <div className="relative">
            <ProductGallery
              images={gallery}
              name={product.name[locale]}
              locale={locale}
            />
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[1fr_360px]">
          <div className="space-y-12">
            <Reveal>
              <SectionHeading
                eyebrow={t.product.overview}
                title={product.name[locale]}
                description={product.description[locale]}
              />
            </Reveal>

            <Reveal>
              <h2 className="text-xl font-extrabold tracking-tight text-brand-950">
                {t.product.features}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {product.features[locale].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-sm leading-relaxed text-brand-950/80"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="text-xl font-extrabold tracking-tight text-brand-950">
                {t.product.applications}
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {product.applications[locale].map((application) => (
                  <Chip key={application} tone="brand">
                    {application}
                  </Chip>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <h2 className="text-xl font-extrabold tracking-tight text-brand-950">
                {t.product.specs}
              </h2>
              <dl className="mt-5 overflow-hidden rounded-2xl border border-line">
                {product.specs.map((spec, index) => (
                  <div
                    key={spec.label[locale]}
                    className={`grid gap-1 px-5 py-3.5 sm:grid-cols-[0.9fr_1.1fr] sm:items-center ${
                      index % 2 === 0 ? "bg-surface" : "bg-white"
                    }`}
                  >
                    <dt className="text-sm font-semibold text-brand-950/70">
                      {spec.label[locale]}
                    </dt>
                    <dd className="text-sm font-semibold text-brand-950">
                      {spec.value[locale]}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                {t.product.note}
              </p>
            </Reveal>
          </div>

          <Reveal className="lg:sticky lg:top-32">
            <div className="rounded-3xl border border-line bg-surface p-6 shadow-soft">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
                {t.contactPage.form.title}
              </p>
              <h2 className="mt-2 text-xl font-extrabold tracking-tight text-brand-950">
                {product.name[locale]}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {locale === "id"
                  ? "Dapatkan penawaran, sampel, atau konsultasi teknis untuk kebutuhan Anda."
                  : "Get a quotation, sample, or technical consultation for your requirements."}
              </p>
              <div className="mt-5 grid gap-2.5">
                <ButtonLink
                  href={whatsappLink(quoteMessage)}
                  variant="primary"
                  external
                  className="w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  {t.actions.whatsapp}
                </ButtonLink>
                <ButtonLink
                  href={`mailto:${site.emails.marketing}?subject=${encodeURIComponent(
                    `${product.name[locale]} — ${locale === "id" ? "Permintaan Penawaran" : "Quotation Request"}`,
                  )}`}
                  variant="secondary"
                  className="w-full"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  {t.actions.email}
                </ButtonLink>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-brand-800 transition hover:bg-white"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {site.phone}
                </a>
              </div>
              <div className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                <p className="font-semibold text-brand-950/80">
                  {locale === "id" ? "Jam operasional" : "Office hours"}
                </p>
                <p className="mt-1">
                  {locale === "id"
                    ? "Senin–Jumat, 08.00–16.00 WIB"
                    : "Monday–Friday, 08.00–16.00 WIB"}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow={t.common.products}
              title={t.product.related}
            />
            <ButtonLink href={routeHref(locale, "products")} variant="secondary">
              {t.actions.viewAll}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 70}>
                <ProductCard product={item} locale={locale} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        locale={locale}
        title={t.product.cta.title}
        description={t.product.cta.description}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Product",
                name: product.name[locale],
                description: product.description[locale],
                image: gallery.map((image) =>
                  new URL(image, site.url).toString(),
                ),
                category: product.category[locale],
                brand: { "@type": "Brand", name: "Hardo Soloplast" },
                manufacturer: {
                  "@type": "Organization",
                  name: site.name,
                  url: site.url,
                },
                url: new URL(productHref(locale, product.slug), site.url).toString(),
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
                    name: t.nav.products,
                    item: new URL(routeHref(locale, "products"), site.url).toString(),
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: product.name[locale],
                    item: new URL(productHref(locale, product.slug), site.url).toString(),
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
