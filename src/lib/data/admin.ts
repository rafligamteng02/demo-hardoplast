import "server-only";

import { InquiryStatus, Locale, Prisma } from "@prisma/client";

import { getPrisma } from "@/lib/db";

const productInclude = {
  translations: true,
  images: true,
  specs: true,
} satisfies Prisma.ProductInclude;

const newsInclude = {
  translations: true,
} satisfies Prisma.NewsArticleInclude;

export type AdminProduct = Prisma.ProductGetPayload<{
  include: typeof productInclude;
}>;

export type AdminArticle = Prisma.NewsArticleGetPayload<{
  include: typeof newsInclude;
}>;

export type GalleryInput = {
  url: string;
  altId: string;
  altEn: string;
};

export type SpecInput = {
  labelId: string;
  labelEn: string;
  valueId: string;
  valueEn: string;
};

export type ProductInput = {
  slug: string;
  image: string;
  published: boolean;
  sortOrder: number;
  badgesId: string[];
  badgesEn: string[];
  featuresId: string[];
  featuresEn: string[];
  appsId: string[];
  appsEn: string[];
  id: {
    name: string;
    category: string;
    tagline: string;
    description: string;
  };
  en: {
    name: string;
    category: string;
    tagline: string;
    description: string;
  };
  gallery: GalleryInput[];
  specs: SpecInput[];
};

export type NewsInput = {
  slug: string;
  date: Date;
  image: string;
  categoryId: string;
  categoryEn: string;
  published: boolean;
  id: {
    title: string;
    excerpt: string;
    content: string[];
  };
  en: {
    title: string;
    excerpt: string;
    content: string[];
  };
};

function productData(input: ProductInput) {
  const gallery = input.gallery.length
    ? input.gallery
    : [{ url: input.image, altId: input.id.name, altEn: input.en.name }];

  return {
    slug: input.slug,
    image: input.image || gallery[0]?.url || "",
    badgesId: input.badgesId,
    badgesEn: input.badgesEn,
    featuresId: input.featuresId,
    featuresEn: input.featuresEn,
    appsId: input.appsId,
    appsEn: input.appsEn,
    published: input.published,
    sortOrder: input.sortOrder,
    translations: {
      deleteMany: {},
      create: [
        { locale: Locale.ID, ...input.id },
        { locale: Locale.EN, ...input.en },
      ],
    },
    images: {
      deleteMany: {},
      create: gallery.map((image, index) => ({
        url: image.url,
        altId: image.altId,
        altEn: image.altEn,
        sortOrder: index,
      })),
    },
    specs: {
      deleteMany: {},
      create: input.specs.map((spec, index) => ({
        ...spec,
        sortOrder: index,
      })),
    },
  };
}

function newsData(input: NewsInput) {
  return {
    slug: input.slug,
    date: input.date,
    image: input.image,
    categoryId: input.categoryId,
    categoryEn: input.categoryEn,
    published: input.published,
    translations: {
      deleteMany: {},
      create: [
        {
          locale: Locale.ID,
          title: input.id.title,
          excerpt: input.id.excerpt,
          content: input.id.content.join("\n\n"),
        },
        {
          locale: Locale.EN,
          title: input.en.title,
          excerpt: input.en.excerpt,
          content: input.en.content.join("\n\n"),
        },
      ],
    },
  };
}

export async function getAdminProducts(): Promise<AdminProduct[]> {
  return getPrisma().product.findMany({
    include: productInclude,
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
}

export async function getAdminProduct(id: string): Promise<AdminProduct | null> {
  return getPrisma().product.findUnique({
    where: { id },
    include: productInclude,
  });
}

export async function createAdminProduct(input: ProductInput) {
  return getPrisma().product.create({
    data: productData(input),
  });
}

export async function updateAdminProduct(id: string, input: ProductInput) {
  return getPrisma().product.update({
    where: { id },
    data: productData(input),
  });
}

export async function deleteAdminProduct(id: string) {
  return getPrisma().product.delete({ where: { id } });
}

export async function getAdminArticles(): Promise<AdminArticle[]> {
  return getPrisma().newsArticle.findMany({
    include: newsInclude,
    orderBy: [{ date: "desc" }, { createdAt: "desc" }],
  });
}

export async function getAdminArticle(id: string): Promise<AdminArticle | null> {
  return getPrisma().newsArticle.findUnique({
    where: { id },
    include: newsInclude,
  });
}

export async function createAdminArticle(input: NewsInput) {
  return getPrisma().newsArticle.create({
    data: newsData(input),
  });
}

export async function updateAdminArticle(id: string, input: NewsInput) {
  return getPrisma().newsArticle.update({
    where: { id },
    data: newsData(input),
  });
}

export async function deleteAdminArticle(id: string) {
  return getPrisma().newsArticle.delete({ where: { id } });
}

export async function getAdminInquiries(status?: InquiryStatus) {
  return getPrisma().inquiry.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
  });
}

export async function updateInquiryStatus(id: string, status: InquiryStatus) {
  return getPrisma().inquiry.update({
    where: { id },
    data: { status },
  });
}

export async function getAdminStats() {
  const prisma = getPrisma();
  const [products, articles, inquiries, newInquiries] = await Promise.all([
    prisma.product.count(),
    prisma.newsArticle.count(),
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { status: "NEW" } }),
  ]);

  return { products, articles, inquiries, newInquiries };
}
