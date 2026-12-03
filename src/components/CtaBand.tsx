import { MessageCircle, Phone } from "lucide-react";

import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { routeHref } from "@/lib/routes";
import { site, whatsappLink } from "@/lib/site";

import { ButtonLink, Container } from "./ui";

export function CtaBand({
  locale,
  title,
  description,
}: {
  locale: Locale;
  title?: string;
  description?: string;
}) {
  const t = ui[locale];
  const message =
    locale === "id"
      ? "Halo PT Hardo Soloplast, saya ingin meminta penawaran."
      : "Hello PT Hardo Soloplast, I would like to request a quotation.";

  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-weave opacity-50"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl"
      />
      <Container className="relative py-14 sm:py-16 lg:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_auto]">
          <div>
            <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
              {title ?? t.home.cta.title}
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-blue-100/75">
              {description ?? t.home.cta.description}
            </p>
            <a
              href={`tel:${site.phoneHref}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-300 transition hover:text-white"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {site.phone}
            </a>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <ButtonLink
              href={routeHref(locale, "contact")}
              variant="accent"
              size="lg"
            >
              {t.actions.quote}
            </ButtonLink>
            <ButtonLink
              href={whatsappLink(message)}
              variant="outlineLight"
              size="lg"
              external
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              {t.actions.whatsapp}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
