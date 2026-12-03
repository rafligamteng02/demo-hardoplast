"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mail, Menu, Phone, X } from "lucide-react";

import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";
import { routeHref, routes, type RouteKey } from "@/lib/routes";
import { site } from "@/lib/site";

import { FacebookIcon, InstagramIcon } from "./BrandIcons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ButtonLink, Container } from "./ui";

const navKeys: RouteKey[] = [
  "home",
  "about",
  "products",
  "sustainability",
  "news",
  "contact",
];

export function Header({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function isActive(key: RouteKey) {
    const href = routes[key][locale];
    if (key === "home") {
      return href === "/" ? pathname === "/" : pathname === href;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-brand-950 text-blue-100/80 md:block">
        <Container className="flex h-10 items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <a
              href={`tel:${site.phoneHref}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden />
              {site.phone}
            </a>
            <a
              href={`mailto:${site.emails.marketing}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden />
              {site.emails.marketing}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden lg:inline">
              {t.common.since} · Karanganyar, Indonesia
            </span>
            <span className="hidden h-3 w-px bg-white/20 lg:inline-block" />
            <div className="flex items-center gap-1">
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="rounded-full p-1 transition hover:bg-white/10 hover:text-white"
              >
                <InstagramIcon className="h-3.5 w-3.5" aria-hidden />
              </a>
              <a
                href={site.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="rounded-full p-1 transition hover:bg-white/10 hover:text-white"
              >
                <FacebookIcon className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          </div>
        </Container>
      </div>

      <div className="border-b border-line bg-white/95 backdrop-blur-md">
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <Link
            href={routeHref(locale, "home")}
            onClick={() => setOpen(false)}
            className="flex shrink-0 items-center gap-3"
          >
            <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-white ring-1 ring-line">
              <Image
                src="/images/logo-hardo.png"
                alt=""
                width={44}
                height={44}
                className="h-10 w-10 object-contain"
                loading="eager"
              />
            </span>
            <span className="leading-none">
              <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-brand-600">
                PT Hardo
              </span>
              <span className="mt-1 block text-lg font-extrabold tracking-tight text-brand-950">
                SOLOPLAST
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex"
          >
            {navKeys.map((key) => (
              <Link
                key={key}
                href={routeHref(locale, key)}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm font-semibold transition",
                  isActive(key)
                    ? "text-brand-700"
                    : "text-brand-950/70 hover:bg-brand-50 hover:text-brand-700",
                )}
                aria-current={isActive(key) ? "page" : undefined}
              >
                {t.nav[key]}
                {isActive(key) ? (
                  <span
                    aria-hidden
                    className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-brand-600"
                  />
                ) : null}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <LanguageSwitcher locale={locale} />
            <ButtonLink href={routeHref(locale, "contact")} size="sm">
              {t.actions.quote}
            </ButtonLink>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher locale={locale} onSelect={() => setOpen(false)} />
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.actions.closeMenu : t.actions.openMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-brand-900 transition hover:bg-brand-50"
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden />
              ) : (
                <Menu className="h-5 w-5" aria-hidden />
              )}
            </button>
          </div>
        </Container>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-line bg-white shadow-card md:max-h-[calc(100dvh-112px)] lg:hidden"
        >
          <Container className="py-4">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navKeys.map((key) => (
                <Link
                  key={key}
                  href={routeHref(locale, key)}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-base font-semibold transition",
                    isActive(key)
                      ? "bg-brand-50 text-brand-700"
                      : "text-brand-950/80 hover:bg-surface",
                  )}
                  aria-current={isActive(key) ? "page" : undefined}
                >
                  {t.nav[key]}
                </Link>
              ))}
            </nav>
            <div className="mt-4 grid gap-2">
              <ButtonLink
                href={routeHref(locale, "contact")}
                size="lg"
                onClick={() => setOpen(false)}
              >
                {t.actions.quote}
              </ButtonLink>
              <a
                href={`tel:${site.phoneHref}`}
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-4 py-3 text-sm font-semibold text-brand-800"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {site.phone}
              </a>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
