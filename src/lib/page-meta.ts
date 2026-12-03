import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getArticle } from "@/lib/data/news";
import { getProduct } from "@/lib/data/products";
import type { Locale } from "./i18n";
import { buildMetadata } from "./metadata";
import { site } from "./site";

export function homeMetadata(locale: Locale): Metadata {
  const isId = locale === "id";
  return buildMetadata({
    locale,
    title: isId
      ? "Karung Plastik & Kemasan Fleksibel Berkualitas Ekspor | PT Hardo Soloplast"
      : "PP Woven Bags, BOPP & Flexible Packaging Manufacturer",
    description: isId
      ? "Produsen karung anyaman PP, BOPP, karung semen, dan kemasan fleksibel untuk industri di 70+ negara. Kualitas ekspor sejak 1989."
      : "Manufacturer of PP woven bags, BOPP bags, cement sacks, and flexible packaging for industries in 70+ countries. Export quality since 1989.",
    idPath: "/",
    enPath: "/en",
    image: "/images/hero-loom.jpg",
  });
}

export function aboutMetadata(locale: Locale): Metadata {
  const isId = locale === "id";
  return buildMetadata({
    locale,
    title: isId
      ? "Tentang Kami — Produsen Karung PP Sejak 1989"
      : "About Us — PP Woven Bag Manufacturer Since 1989",
    description: isId
      ? "Perjalanan PT Hardo Soloplast dari Karanganyar ke pasar global: visi, misi, nilai BERDIRI TEGAR, sertifikasi, dan tonggak penting sejak 1989."
      : "PT Hardo Soloplast's journey from Karanganyar to global markets: vision, mission, BERDIRI TEGAR values, certifications, and milestones since 1989.",
    idPath: "/tentang-kami",
    enPath: "/en/about",
    image: "/images/about-home.jpg",
  });
}

export function productsMetadata(locale: Locale): Metadata {
  const isId = locale === "id";
  return buildMetadata({
    locale,
    title: isId
      ? "Produk Karung Plastik, BOPP & Kemasan Fleksibel"
      : "PP Woven Bags, BOPP & Flexible Packaging Products",
    description: isId
      ? "Jelajahi produk karung anyaman PP, karung laminasi BOPP, karung semen Ecopack, kemasan fleksibel, benang multifilament, dan karung transparan."
      : "Explore PP woven bags, BOPP laminated bags, Ecopack cement sacks, flexible packaging, multifilament yarn, and transparent bags.",
    idPath: "/produk",
    enPath: "/en/products",
    image: "/images/products/woven-bag.jpg",
  });
}

export async function productMetadata(
  locale: Locale,
  slug: string,
): Promise<Metadata> {
  const product = await getProduct(slug);
  if (!product) notFound();

  return buildMetadata({
    locale,
    title: product.name[locale],
    description: product.tagline[locale],
    idPath: `/produk/${product.slug}`,
    enPath: `/en/products/${product.slug}`,
    image: product.image,
  });
}

export function sustainabilityMetadata(locale: Locale): Metadata {
  const isId = locale === "id";
  return buildMetadata({
    locale,
    title: isId
      ? "Keberlanjutan & PROPER Biru"
      : "Sustainability & PROPER Blue Rating",
    description: isId
      ? "Komitmen lingkungan PT Hardo Soloplast: PROPER Biru KLHK, ekonomi sirkular, pengelolaan limbah, efisiensi energi, dan program TJSP."
      : "PT Hardo Soloplast's environmental commitment: PROPER Blue rating, circular economy, waste management, energy efficiency, and TJSP programs.",
    idPath: "/keberlanjutan",
    enPath: "/en/sustainability",
    image: "/images/quality.jpg",
  });
}

export function newsMetadata(locale: Locale): Metadata {
  const isId = locale === "id";
  return buildMetadata({
    locale,
    title: isId ? "Berita & Pembaruan" : "News & Updates",
    description: isId
      ? "Kabar terbaru PT Hardo Soloplast: partisipasi industri, penghargaan TJSP, Paramakarya Naker Award, dan perkembangan perusahaan."
      : "The latest from PT Hardo Soloplast: industry participation, TJSP awards, Paramakarya Naker Award, and company developments.",
    idPath: "/berita",
    enPath: "/en/news",
    image: "/images/news/commoplast.jpg",
  });
}

export async function articleMetadata(
  locale: Locale,
  slug: string,
): Promise<Metadata> {
  const article = await getArticle(slug);
  if (!article) notFound();

  return buildMetadata({
    locale,
    title: article.title[locale],
    description: article.excerpt[locale],
    idPath: `/berita/${article.slug}`,
    enPath: `/en/news/${article.slug}`,
    image: article.image,
    type: "article",
    publishedTime: article.date,
    modifiedTime: article.date,
    authors: [site.name],
    section: article.category[locale],
  });
}

export function contactMetadata(locale: Locale): Metadata {
  const isId = locale === "id";
  return buildMetadata({
    locale,
    title: isId
      ? "Kontak & Permintaan Penawaran"
      : "Contact & Request a Quote",
    description: isId
      ? "Hubungi PT Hardo Soloplast untuk pertanyaan produk, permintaan penawaran, sampel, dan kerja sama. Kantor pusat di Karanganyar, Jawa Tengah."
      : "Contact PT Hardo Soloplast for product questions, quotations, samples, and partnerships. Head office in Karanganyar, Central Java.",
    idPath: "/kontak",
    enPath: "/en/contact",
    image: "/images/building.jpg",
  });
}
