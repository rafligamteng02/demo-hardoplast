import type { MetadataRoute } from "next";

import { getNews } from "@/lib/data/news";
import { getProducts } from "@/lib/data/products";
import { alternates, newsHref, productHref, routes, type RouteKey } from "@/lib/routes";
import { site } from "@/lib/site";

export const revalidate = 3600;

const staticKeys: RouteKey[] = [
  "home",
  "about",
  "products",
  "sustainability",
  "news",
  "contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, news] = await Promise.all([getProducts(), getNews()]);
  const now = new Date();
  const staticEntries: MetadataRoute.Sitemap = staticKeys.flatMap((key) => {
    const idPath = routes[key].id;
    const enPath = routes[key].en;
    const languages = alternates(idPath, enPath);

    return [
      {
        url: new URL(idPath, site.url).toString(),
        lastModified: now,
        changeFrequency: key === "home" ? "weekly" : "monthly",
        priority: key === "home" ? 1 : 0.8,
        alternates: { languages },
      },
      {
        url: new URL(enPath, site.url).toString(),
        lastModified: now,
        changeFrequency: key === "home" ? "weekly" : "monthly",
        priority: key === "home" ? 1 : 0.8,
        alternates: { languages },
      },
    ];
  });

  const productEntries: MetadataRoute.Sitemap = products.flatMap((product) => {
    const idPath = productHref("id", product.slug);
    const enPath = productHref("en", product.slug);
    const languages = alternates(idPath, enPath);

    return [
      {
        url: new URL(idPath, site.url).toString(),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: { languages },
      },
      {
        url: new URL(enPath, site.url).toString(),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: { languages },
      },
    ];
  });

  const newsEntries: MetadataRoute.Sitemap = news.flatMap((article) => {
    const idPath = newsHref("id", article.slug);
    const enPath = newsHref("en", article.slug);
    const languages = alternates(idPath, enPath);
    const lastModified = new Date(article.date);

    return [
      {
        url: new URL(idPath, site.url).toString(),
        lastModified,
        changeFrequency: "yearly" as const,
        priority: 0.6,
        alternates: { languages },
      },
      {
        url: new URL(enPath, site.url).toString(),
        lastModified,
        changeFrequency: "yearly" as const,
        priority: 0.6,
        alternates: { languages },
      },
    ];
  });

  return [...staticEntries, ...productEntries, ...newsEntries];
}
