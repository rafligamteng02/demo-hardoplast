import "server-only";

import { Prisma, type Locale as DbLocale } from "@prisma/client";

import {
  getRelatedProducts as getStaticRelatedProducts,
  getProduct as getStaticProduct,
  products as staticProducts,
  type Product,
} from "@/content/products";
import { galleryFor } from "@/content/product-gallery";
import { hasDatabase, getPrisma } from "@/lib/db";

type ProductRecord = Prisma.ProductGetPayload<{
  include: {
    translations: true;
    images: true;
    specs: true;
  };
}>;

function withGallery(product: Product): Product {
  return {
    ...product,
    images: product.images?.length
      ? product.images
      : galleryFor(product.slug, product.image),
  };
}

function staticProduct(product: Product): Product {
  return withGallery(product);
}

function translation(
  translations: ProductRecord["translations"],
  locale: DbLocale,
) {
  return (
    translations.find((item) => item.locale === locale) ?? translations[0]
  );
}

function toProduct(record: ProductRecord): Product {
  const id = translation(record.translations, "ID");
  const en = translation(record.translations, "EN");
  const images = record.images
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((image) => image.url);

  return {
    slug: record.slug,
    name: { id: id?.name ?? record.slug, en: en?.name ?? id?.name ?? record.slug },
    category: {
      id: id?.category ?? "",
      en: en?.category ?? id?.category ?? "",
    },
    tagline: {
      id: id?.tagline ?? "",
      en: en?.tagline ?? id?.tagline ?? "",
    },
    description: {
      id: id?.description ?? "",
      en: en?.description ?? id?.description ?? "",
    },
    image: record.image || images[0] || "",
    images: images.length ? images : [record.image].filter(Boolean),
    badges: { id: record.badgesId, en: record.badgesEn },
    features: { id: record.featuresId, en: record.featuresEn },
    applications: { id: record.appsId, en: record.appsEn },
    specs: record.specs
      .slice()
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((spec) => ({
        label: { id: spec.labelId, en: spec.labelEn },
        value: { id: spec.valueId, en: spec.valueEn },
      })),
  };
}

function warn(error: unknown) {
  if (process.env.NODE_ENV !== "production") {
    console.warn("Product database read failed; using static content.", error);
  }
}

export async function getProducts(): Promise<Product[]> {
  if (!hasDatabase()) return staticProducts.map(staticProduct);

  try {
    const rows = await getPrisma().product.findMany({
      where: { published: true },
      include: { translations: true, images: true, specs: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });

    return rows.map(toProduct);
  } catch (error) {
    warn(error);
    return staticProducts.map(staticProduct);
  }
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  if (!hasDatabase()) {
    const product = getStaticProduct(slug);
    return product ? staticProduct(product) : undefined;
  }

  try {
    const row = await getPrisma().product.findFirst({
      where: { slug, published: true },
      include: { translations: true, images: true, specs: true },
    });

    return row ? toProduct(row) : undefined;
  } catch (error) {
    warn(error);
    const product = getStaticProduct(slug);
    return product ? staticProduct(product) : undefined;
  }
}

export async function getRelatedProducts(
  slug: string,
  limit = 3,
): Promise<Product[]> {
  if (!hasDatabase()) {
    return getStaticRelatedProducts(slug, limit).map(staticProduct);
  }

  const products = await getProducts();
  return products.filter((product) => product.slug !== slug).slice(0, limit);
}
