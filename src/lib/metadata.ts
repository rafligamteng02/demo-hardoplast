import type { Metadata } from "next";

import type { Locale } from "./i18n";
import { site } from "./site";

type BuildMetadataInput = {
  locale: Locale;
  title: string;
  description: string;
  idPath: string;
  enPath: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
};

export function buildMetadata({
  locale,
  title,
  description,
  idPath,
  enPath,
  image = "/images/hero-loom.jpg",
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  section,
  tags,
}: BuildMetadataInput): Metadata {
  const path = locale === "en" ? enPath : idPath;
  const canonical = new URL(path, site.url).toString();
  const imageUrl = new URL(image, site.url).toString();

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        "id-ID": idPath,
        en: enPath,
        "x-default": idPath,
      },
    },
    openGraph: {
      type,
      url: canonical,
      title,
      description,
      siteName: site.name,
      locale: locale === "id" ? "id_ID" : "en_US",
      images: [{ url: imageUrl, alt: title }],
      ...(type === "article"
        ? { publishedTime, modifiedTime, authors, section, tags }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
