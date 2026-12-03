import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { routeHref } from "@/lib/routes";

import { Container, Eyebrow } from "./ui";

export function PageHero({
  locale,
  eyebrow,
  title,
  description,
  image,
  crumb,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  crumb: string;
}) {
  const t = ui[locale];

  return (
    <section className="relative isolate overflow-hidden bg-brand-950 text-white">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/95 to-brand-900/60"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-weave opacity-40"
      />
      <Container className="relative py-16 sm:py-20 lg:py-28">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-blue-100/60">
            <li>
              <Link
                href={routeHref(locale, "home")}
                className="transition hover:text-white"
              >
                {t.common.home}
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li className="font-semibold text-blue-100/90">{crumb}</li>
          </ol>
        </nav>
        <Eyebrow tone="dark">{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-blue-100/75 sm:text-lg">
          {description}
        </p>
      </Container>
    </section>
  );
}
