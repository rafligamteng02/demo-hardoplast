import type { Locale } from "./i18n";

export type RouteKey =
  | "home"
  | "about"
  | "products"
  | "sustainability"
  | "news"
  | "contact";

export const routes: Record<RouteKey, Record<Locale, string>> = {
  home: { id: "/", en: "/en" },
  about: { id: "/tentang-kami", en: "/en/about" },
  products: { id: "/produk", en: "/en/products" },
  sustainability: { id: "/keberlanjutan", en: "/en/sustainability" },
  news: { id: "/berita", en: "/en/news" },
  contact: { id: "/kontak", en: "/en/contact" },
};

export function routeHref(locale: Locale, key: RouteKey): string {
  return routes[key][locale];
}

export function productHref(locale: Locale, slug: string): string {
  return locale === "en" ? `/en/products/${slug}` : `/produk/${slug}`;
}

export function newsHref(locale: Locale, slug: string): string {
  return locale === "en" ? `/en/news/${slug}` : `/berita/${slug}`;
}

export function alternates(idPath: string, enPath: string) {
  return {
    "id-ID": idPath,
    en: enPath,
    "x-default": idPath,
  } as const;
}

const idToEn: Array<[string, string]> = [
  ["/tentang-kami", "/about"],
  ["/produk", "/products"],
  ["/keberlanjutan", "/sustainability"],
  ["/berita", "/news"],
  ["/kontak", "/contact"],
];

const enToId: Array<[string, string]> = [
  ["/about", "/tentang-kami"],
  ["/products", "/produk"],
  ["/sustainability", "/keberlanjutan"],
  ["/news", "/berita"],
  ["/contact", "/kontak"],
];

function matches(path: string, prefix: string): boolean {
  return path === prefix || path.startsWith(`${prefix}/`);
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const clean = pathname === "" ? "/" : pathname;

  if (target === "en") {
    if (clean === "/en" || clean.startsWith("/en/")) return clean;
    if (clean === "/") return "/en";

    for (const [from, to] of idToEn) {
      if (matches(clean, from)) {
        return `/en${to}${clean.slice(from.length)}`;
      }
    }
    return `/en${clean}`;
  }

  if (clean === "/") return "/";
  if (!clean.startsWith("/en")) return clean;
  if (clean === "/en") return "/";

  const rest = clean.slice(3) || "/";
  for (const [from, to] of enToId) {
    if (matches(rest, from)) {
      return `${to}${rest.slice(from.length)}`;
    }
  }
  return rest;
}
