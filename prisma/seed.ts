import { readdirSync } from "node:fs";
import { join } from "node:path";

import { Locale, PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

import { news } from "../src/content/news";
import { products } from "../src/content/products";

const prisma = new PrismaClient();
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function galleryFor(slug: string, fallback: string): string[] {
  const directory = join(process.cwd(), "public", "images", "products", slug);

  try {
    const files = readdirSync(directory)
      .filter((file) =>
        imageExtensions.has(file.slice(file.lastIndexOf(".")).toLowerCase()),
      )
      .sort();

    if (files.length > 0) {
      return files.map((file) => `/images/products/${slug}/${file}`);
    }
  } catch {
    return [fallback];
  }

  return [fallback];
}

async function seedProducts() {
  for (const [index, product] of products.entries()) {
    const gallery = galleryFor(product.slug, product.image);
    const translations = {
      deleteMany: {},
      create: [
        {
          locale: Locale.ID,
          name: product.name.id,
          category: product.category.id,
          tagline: product.tagline.id,
          description: product.description.id,
        },
        {
          locale: Locale.EN,
          name: product.name.en,
          category: product.category.en,
          tagline: product.tagline.en,
          description: product.description.en,
        },
      ],
    };
    const images = {
      deleteMany: {},
      create: gallery.map((url, imageIndex) => ({
        url,
        altId:
          imageIndex === 0
            ? product.name.id
            : `${product.name.id} ${imageIndex + 1}`,
        altEn:
          imageIndex === 0
            ? product.name.en
            : `${product.name.en} ${imageIndex + 1}`,
        sortOrder: imageIndex,
      })),
    };
    const specs = {
      deleteMany: {},
      create: product.specs.map((spec, specIndex) => ({
        labelId: spec.label.id,
        labelEn: spec.label.en,
        valueId: spec.value.id,
        valueEn: spec.value.en,
        sortOrder: specIndex,
      })),
    };
    const data = {
      image: gallery[0] ?? product.image,
      badgesId: product.badges.id,
      badgesEn: product.badges.en,
      featuresId: product.features.id,
      featuresEn: product.features.en,
      appsId: product.applications.id,
      appsEn: product.applications.en,
      published: true,
      sortOrder: index,
      translations,
      images,
      specs,
    };

    const existing = await prisma.product.findUnique({
      where: { slug: product.slug },
      select: { id: true },
    });

    if (existing) {
      await prisma.product.update({
        where: { id: existing.id },
        data,
      });
    } else {
      await prisma.product.create({
        data: {
          slug: product.slug,
          ...data,
        },
      });
    }
  }
}

async function seedNews() {
  for (const article of news) {
    const translations = {
      deleteMany: {},
      create: [
        {
          locale: Locale.ID,
          title: article.title.id,
          excerpt: article.excerpt.id,
          content: article.content.id.join("\n\n"),
        },
        {
          locale: Locale.EN,
          title: article.title.en,
          excerpt: article.excerpt.en,
          content: article.content.en.join("\n\n"),
        },
      ],
    };
    const data = {
      date: new Date(article.date),
      image: article.image,
      categoryId: article.category.id,
      categoryEn: article.category.en,
      published: true,
      translations,
    };

    const existing = await prisma.newsArticle.findUnique({
      where: { slug: article.slug },
      select: { id: true },
    });

    if (existing) {
      await prisma.newsArticle.update({
        where: { id: existing.id },
        data,
      });
    } else {
      await prisma.newsArticle.create({
        data: {
          slug: article.slug,
          ...data,
        },
      });
    }
  }
}

async function seedAdmin() {
  const email = (
    process.env.SEED_ADMIN_EMAIL ?? "admin@hardosoloplast.com"
  ).toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD ?? "ChangeMe123!";
  const name = process.env.SEED_ADMIN_NAME ?? "Hardo Admin";
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.adminUser.upsert({
    where: { email },
    update: { name, passwordHash },
    create: { email, name, passwordHash },
  });

  console.log(`Admin ready: ${email}`);
}

async function main() {
  await seedProducts();
  await seedNews();
  await seedAdmin();
  console.log(`Seeded ${products.length} products and ${news.length} articles.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
