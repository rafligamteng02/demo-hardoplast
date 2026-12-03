import { z } from "zod";

const imageSource = z
  .string()
  .trim()
  .min(1, "Image is required.")
  .refine(
    (value) =>
      value.startsWith("/images/") ||
      /^https:\/\/(www\.)?hardosoloplast\.com\//i.test(value),
    "Use a local /images/... path or a hardosoloplast.com URL.",
  );

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const inquirySchema = z.object({
  locale: z.enum(["id", "en"]),
  name: z.string().trim().min(2, "Name is required.").max(120),
  company: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().email("Enter a valid email.").max(200),
  phone: z.string().trim().max(60).optional().default(""),
  productSlug: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().min(5, "Message is required.").max(5000),
});

export const productFormSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens."),
  image: imageSource,
  published: z.boolean(),
  sortOrder: z.number().int().min(0).max(9999),
  nameId: z.string().trim().min(1).max(200),
  nameEn: z.string().trim().min(1).max(200),
  categoryId: z.string().trim().min(1).max(160),
  categoryEn: z.string().trim().min(1).max(160),
  taglineId: z.string().trim().min(1).max(300),
  taglineEn: z.string().trim().min(1).max(300),
  descriptionId: z.string().trim().min(1).max(4000),
  descriptionEn: z.string().trim().min(1).max(4000),
  badgesId: z.array(z.string().trim().min(1).max(160)).max(20),
  badgesEn: z.array(z.string().trim().min(1).max(160)).max(20),
  featuresId: z.array(z.string().trim().min(1).max(500)).max(30),
  featuresEn: z.array(z.string().trim().min(1).max(500)).max(30),
  appsId: z.array(z.string().trim().min(1).max(160)).max(30),
  appsEn: z.array(z.string().trim().min(1).max(160)).max(30),
  gallery: z
    .array(
      z.object({
        url: imageSource,
        altId: z.string().trim().max(200).default(""),
        altEn: z.string().trim().max(200).default(""),
      }),
    )
    .max(30),
  specs: z
    .array(
      z.object({
        labelId: z.string().trim().min(1).max(160),
        labelEn: z.string().trim().min(1).max(160),
        valueId: z.string().trim().min(1).max(300),
        valueEn: z.string().trim().min(1).max(300),
      }),
    )
    .max(40),
});

export const newsFormSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens."),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD."),
  image: imageSource,
  categoryId: z.string().trim().min(1).max(160),
  categoryEn: z.string().trim().min(1).max(160),
  published: z.boolean(),
  titleId: z.string().trim().min(3).max(300),
  titleEn: z.string().trim().min(3).max(300),
  excerptId: z.string().trim().min(10).max(1000),
  excerptEn: z.string().trim().min(10).max(1000),
  contentId: z.string().trim().min(20).max(30000),
  contentEn: z.string().trim().min(20).max(30000),
});
