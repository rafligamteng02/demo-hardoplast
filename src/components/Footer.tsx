import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { ui } from "@/content/ui";
import { getProducts } from "@/lib/data/products";
import type { Locale } from "@/lib/i18n";
import { productHref, routeHref, type RouteKey } from "@/lib/routes";
import { site } from "@/lib/site";

import { FacebookIcon, InstagramIcon } from "./BrandIcons";
import { Container } from "./ui";

const quickKeys: RouteKey[] = [
  "about",
  "products",
  "sustainability",
  "news",
  "contact",
];

export async function Footer({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const products = await getProducts();
  const year = 2026;

  return (
    <footer className="relative overflow-hidden bg-brand-950 text-blue-100/70">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-weave opacity-40"
      />
      <Container className="relative py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image
              src="/images/logo-hardo-white.png"
              alt="PT Hardo Soloplast"
              width={300}
              height={54}
              className="h-9 w-auto"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              {t.footer.tagline}
            </p>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-blue-100 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={site.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-blue-100 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
              >
                <FacebookIcon className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-white">
              {t.footer.quickLinks}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickKeys.map((key) => (
                <li key={key}>
                  <Link
                    href={routeHref(locale, key)}
                    className="transition hover:text-white"
                  >
                    {t.nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-white">
              {t.footer.products}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {products.slice(0, 6).map((product) => (
                <li key={product.slug}>
                  <Link
                    href={productHref(locale, product.slug)}
                    className="transition hover:text-white"
                  >
                    {product.name[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-white">
              {t.footer.contact}
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
                  aria-hidden
                />
                <span>{site.address.full}</span>
              </li>
              <li className="flex gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
                  aria-hidden
                />
                <a
                  href={`tel:${site.phoneHref}`}
                  className="transition hover:text-white"
                >
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
                  aria-hidden
                />
                <a
                  href={`mailto:${site.emails.marketing}`}
                  className="transition hover:text-white"
                >
                  {site.emails.marketing}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. {t.footer.rights}
          </p>
          <p className="max-w-xl text-blue-100/50">{t.footer.demo}</p>
          <Link
            href={routeHref(locale, "home")}
            className="text-blue-100/60 transition hover:text-white"
          >
            {t.footer.built}
          </Link>
        </div>
      </Container>
    </footer>
  );
}
