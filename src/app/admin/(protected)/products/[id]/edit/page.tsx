import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { ProductForm } from "@/components/admin/ProductForm";
import {
  AdminNotice,
  AdminPageHeader,
  adminButtonClasses,
} from "@/components/admin/ui";
import { hasDatabase } from "@/lib/db";
import { getAdminProduct } from "@/lib/data/admin";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ id }, messages] = await Promise.all([params, searchParams]);

  if (!hasDatabase()) {
    return <AdminNotice tone="warning">Database belum dikonfigurasi.</AdminNotice>;
  }

  const product = await getAdminProduct(id).catch(() => null);
  if (!product) notFound();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Produk"
        title="Edit produk"
        description={`Mengubah ${product.slug}.`}
        action={
          <Link href="/admin/products" className={adminButtonClasses("secondary")}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Kembali
          </Link>
        }
      />
      {messages.error ? (
        <AdminNotice tone="error">{messages.error}</AdminNotice>
      ) : null}
      <ProductForm product={product} />
    </div>
  );
}
