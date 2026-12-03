"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import {
  createAdminProduct,
  deleteAdminProduct,
  getAdminProduct,
  updateAdminProduct,
  type ProductInput,
} from "@/lib/data/admin";
import { productFormSchema } from "@/lib/validation";

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "");
}

function lines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function gallery(value: string) {
  return lines(value)
    .map((line) => {
      const [url, altId, altEn] = line.split("|").map((part) => part.trim());
      return { url: url ?? "", altId: altId ?? "", altEn: altEn ?? "" };
    })
    .filter((item) => item.url);
}

function specs(value: string) {
  return lines(value).map((line) => {
    const [labelId, labelEn, valueId, valueEn] = line
      .split("|")
      .map((part) => part.trim());
    return {
      labelId: labelId ?? "",
      labelEn: labelEn ?? "",
      valueId: valueId ?? "",
      valueEn: valueEn ?? "",
    };
  });
}

function productInput(
  formData: FormData,
): { data: ProductInput } | { error: string } {
  const parsed = productFormSchema.safeParse({
    slug: text(formData, "slug"),
    image: text(formData, "image"),
    published: formData.get("published") === "on",
    sortOrder: Number(formData.get("sortOrder") || 0),
    nameId: text(formData, "nameId"),
    nameEn: text(formData, "nameEn"),
    categoryId: text(formData, "categoryId"),
    categoryEn: text(formData, "categoryEn"),
    taglineId: text(formData, "taglineId"),
    taglineEn: text(formData, "taglineEn"),
    descriptionId: text(formData, "descriptionId"),
    descriptionEn: text(formData, "descriptionEn"),
    badgesId: lines(text(formData, "badgesId")),
    badgesEn: lines(text(formData, "badgesEn")),
    featuresId: lines(text(formData, "featuresId")),
    featuresEn: lines(text(formData, "featuresEn")),
    appsId: lines(text(formData, "appsId")),
    appsEn: lines(text(formData, "appsEn")),
    gallery: gallery(text(formData, "gallery")),
    specs: specs(text(formData, "specs")),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Data produk tidak valid.",
    };
  }

  const data = parsed.data;

  return {
    data: {
      slug: data.slug,
      image: data.image,
      published: data.published,
      sortOrder: data.sortOrder,
      badgesId: data.badgesId,
      badgesEn: data.badgesEn,
      featuresId: data.featuresId,
      featuresEn: data.featuresEn,
      appsId: data.appsId,
      appsEn: data.appsEn,
      id: {
        name: data.nameId,
        category: data.categoryId,
        tagline: data.taglineId,
        description: data.descriptionId,
      },
      en: {
        name: data.nameEn,
        category: data.categoryEn,
        tagline: data.taglineEn,
        description: data.descriptionEn,
      },
      gallery: data.gallery,
      specs: data.specs,
    },
  };
}

function revalidateProducts(slugs: string[]) {
  revalidatePath("/");
  revalidatePath("/en");
  revalidatePath("/produk");
  revalidatePath("/en/products");
  revalidatePath("/admin/products");
  revalidatePath("/sitemap.xml");

  for (const slug of slugs) {
    revalidatePath(`/produk/${slug}`);
    revalidatePath(`/en/products/${slug}`);
  }
}

export async function saveProductAction(formData: FormData) {
  await requireAdmin();

  const id = text(formData, "id");
  const base = id ? `/admin/products/${id}/edit` : "/admin/products/new";
  const result = productInput(formData);

  if ("error" in result) {
    redirect(`${base}?error=${encodeURIComponent(result.error)}`);
  }

  const data = result.data;
  const old = id ? await getAdminProduct(id) : null;

  try {
    if (id) {
      await updateAdminProduct(id, data);
    } else {
      await createAdminProduct(data);
    }
  } catch (error) {
    console.error("Failed to save product", error);
    redirect(
      `${base}?error=${encodeURIComponent(
        "Produk gagal disimpan. Pastikan slug unik dan data valid.",
      )}`,
    );
  }

  revalidateProducts([data.slug, old?.slug ?? ""].filter(Boolean));
  redirect("/admin/products?saved=1");
}

export async function deleteProductAction(formData: FormData) {
  await requireAdmin();

  const id = text(formData, "id");
  if (!id) redirect("/admin/products?error=Produk tidak ditemukan.");

  const product = await getAdminProduct(id);

  try {
    await deleteAdminProduct(id);
  } catch (error) {
    console.error("Failed to delete product", error);
    redirect("/admin/products?error=Produk gagal dihapus.");
  }

  revalidateProducts(product ? [product.slug] : []);
  redirect("/admin/products?deleted=1");
}
