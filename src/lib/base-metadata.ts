import type { Metadata, Viewport } from "next";

import type { Locale } from "./i18n";
import { site } from "./site";

export const baseViewport: Viewport = {
  themeColor: "#061a33",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export function baseMetadata(locale: Locale): Metadata {
  const isId = locale === "id";
  const title = isId
    ? "PT Hardo Soloplast — Produsen Karung PP & Kemasan Fleksibel"
    : "PT Hardo Soloplast — PP Woven Bag & Flexible Packaging Manufacturer";
  const description = isId
    ? "Produsen karung anyaman polypropylene, BOPP, dan kemasan fleksibel berkualitas ekspor sejak 1989. Melayani pelanggan di lebih dari 70 negara."
    : "Export-grade polypropylene woven bags, BOPP, and flexible packaging manufacturer since 1989. Serving customers in more than 70 countries.";

  return {
    metadataBase: new URL(site.url),
    title: {
      default: title,
      template: `%s | ${site.name}`,
    },
    description,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    category: isId ? "Manufaktur" : "Manufacturing",
    keywords: isId
      ? [
          "karung plastik",
          "karung anyaman PP",
          "karung BOPP",
          "karung semen",
          "kemasan fleksibel",
          "produsen karung Indonesia",
          "PT Hardo Soloplast",
        ]
      : [
          "PP woven bag",
          "BOPP laminated bag",
          "cement bag",
          "flexible packaging",
          "woven bag manufacturer Indonesia",
          "PT Hardo Soloplast",
        ],
    icons: {
      icon: [{ url: "/images/logo-hardo.png", sizes: "250x250", type: "image/png" }],
      apple: [{ url: "/images/logo-hardo.png", sizes: "250x250", type: "image/png" }],
    },
    manifest: "/manifest.webmanifest",
    formatDetection: {
      telephone: true,
      address: true,
      email: true,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: isId ? "id_ID" : "en_US",
      title,
      description,
      images: [{ url: "/images/hero-loom.jpg", alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero-loom.jpg"],
    },
  };
}
