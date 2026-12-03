import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ProductForm } from "@/components/admin/ProductForm";
import {
  AdminNotice,
  AdminPageHeader,
  adminButtonClasses,
} from "@/components/admin/ui";

export default async function NewProductPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Produk"
        title="Tambah produk"
        description="Isi konten ID dan EN, lalu atur galeri foto produk."
        action={
          <Link href="/admin/products" className={adminButtonClasses("secondary")}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Kembali
          </Link>
        }
      />
      {error ? <AdminNotice tone="error">{error}</AdminNotice> : null}
      <ProductForm />
    </div>
  );
}
