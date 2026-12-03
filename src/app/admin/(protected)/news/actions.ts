"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import {
  createAdminArticle,
  deleteAdminArticle,
  getAdminArticle,
  updateAdminArticle,
  type NewsInput,
} from "@/lib/data/admin";
import { newsFormSchema } from "@/lib/validation";

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "");
}

function paragraphs(value: string): string[] {
  return value
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function newsInput(formData: FormData): { data: NewsInput } | { error: string } {
  const parsed = newsFormSchema.safeParse({
    slug: text(formData, "slug"),
    date: text(formData, "date"),
    image: text(formData, "image"),
    categoryId: text(formData, "categoryId"),
    categoryEn: text(formData, "categoryEn"),
    published: formData.get("published") === "on",
    titleId: text(formData, "titleId"),
    titleEn: text(formData, "titleEn"),
    excerptId: text(formData, "excerptId"),
    excerptEn: text(formData, "excerptEn"),
    contentId: text(formData, "contentId"),
    contentEn: text(formData, "contentEn"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Data berita tidak valid.",
    };
  }

  const data = parsed.data;

  return {
    data: {
      slug: data.slug,
      date: new Date(`${data.date}T00:00:00.000Z`),
      image: data.image,
      categoryId: data.categoryId,
      categoryEn: data.categoryEn,
      published: data.published,
      id: {
        title: data.titleId,
        excerpt: data.excerptId,
        content: paragraphs(data.contentId),
      },
      en: {
        title: data.titleEn,
        excerpt: data.excerptEn,
        content: paragraphs(data.contentEn),
      },
    },
  };
}

function revalidateNews(slugs: string[]) {
  revalidatePath("/");
  revalidatePath("/en");
  revalidatePath("/berita");
  revalidatePath("/en/news");
  revalidatePath("/admin/news");
  revalidatePath("/sitemap.xml");

  for (const slug of slugs) {
    revalidatePath(`/berita/${slug}`);
    revalidatePath(`/en/news/${slug}`);
  }
}

export async function saveNewsAction(formData: FormData) {
  await requireAdmin();

  const id = text(formData, "id");
  const base = id ? `/admin/news/${id}/edit` : "/admin/news/new";
  const result = newsInput(formData);

  if ("error" in result) {
    redirect(`${base}?error=${encodeURIComponent(result.error)}`);
  }

  const data = result.data;
  const old = id ? await getAdminArticle(id) : null;

  try {
    if (id) {
      await updateAdminArticle(id, data);
    } else {
      await createAdminArticle(data);
    }
  } catch (error) {
    console.error("Failed to save article", error);
    redirect(
      `${base}?error=${encodeURIComponent(
        "Berita gagal disimpan. Pastikan slug unik dan data valid.",
      )}`,
    );
  }

  revalidateNews([data.slug, old?.slug ?? ""].filter(Boolean));
  redirect("/admin/news?saved=1");
}

export async function deleteNewsAction(formData: FormData) {
  await requireAdmin();

  const id = text(formData, "id");
  if (!id) redirect("/admin/news?error=Berita tidak ditemukan.");

  const article = await getAdminArticle(id);

  try {
    await deleteAdminArticle(id);
  } catch (error) {
    console.error("Failed to delete article", error);
    redirect("/admin/news?error=Berita gagal dihapus.");
  }

  revalidateNews(article ? [article.slug] : []);
  redirect("/admin/news?deleted=1");
}
