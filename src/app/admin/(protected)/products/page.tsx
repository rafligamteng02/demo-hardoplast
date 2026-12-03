import Image from "next/image";
import Link from "next/link";
import { Pencil, Plus, Trash2 } from "lucide-react";

import { deleteProductAction } from "@/app/admin/(protected)/products/actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import {
  AdminNotice,
  AdminPageHeader,
  adminButtonClasses,
} from "@/components/admin/ui";
import { hasDatabase } from "@/lib/db";
import { getAdminProducts, type AdminProduct } from "@/lib/data/admin";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string; deleted?: string }>;
}) {
  const messages = await searchParams;

  if (!hasDatabase()) {
    return (
      <div className="space-y-6">
        <AdminPageHeader title="Produk" />
        <AdminNotice tone="warning">
          Database belum dikonfigurasi. Set <code>DATABASE_URL</code> terlebih
          dahulu.
        </AdminNotice>
      </div>
    );
  }

  let products: AdminProduct[] = [];
  try {
    products = await getAdminProducts();
  } catch {
    return (
      <div className="space-y-6">
        <AdminPageHeader title="Produk" />
        <AdminNotice tone="error">
          Produk gagal dimuat. Periksa koneksi database dan migrasi.
        </AdminNotice>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Konten"
        title="Produk"
        description="Kelola produk, terjemahan, spesifikasi, dan galeri foto."
        action={
          <Link
            href="/admin/products/new"
            className={adminButtonClasses()}
          >
            <Plus className="h-4 w-4" aria-hidden />
            Tambah produk
          </Link>
        }
      />

      {messages.error ? (
        <AdminNotice tone="error">{messages.error}</AdminNotice>
      ) : null}
      {messages.saved ? (
        <AdminNotice tone="success">Produk berhasil disimpan.</AdminNotice>
      ) : null}
      {messages.deleted ? (
        <AdminNotice tone="success">Produk berhasil dihapus.</AdminNotice>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-3 font-semibold">Produk</th>
                <th className="px-5 py-3 font-semibold">Slug</th>
                <th className="px-5 py-3 font-semibold">Galeri</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((product) => {
                const id = product.translations.find(
                  (item) => item.locale === "ID",
                );
                const en = product.translations.find(
                  (item) => item.locale === "EN",
                );

                return (
                  <tr key={product.id} className="align-middle">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                          <Image
                            src={product.image}
                            alt=""
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-bold text-brand-950">
                            {id?.name ?? product.slug}
                          </p>
                          <p className="truncate text-xs text-slate-400">
                            {en?.name ?? id?.name}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-500">
                      {product.slug}
                    </td>
                    <td className="px-5 py-4 text-slate-500">
                      {product.images.length} foto
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                          product.published
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {product.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/products/${product.id}/edit`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold text-brand-700 transition hover:border-brand-200 hover:bg-brand-50"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden />
                          Edit
                        </Link>
                        <form action={deleteProductAction}>
                          <input type="hidden" name="id" value={product.id} />
                          <ConfirmButton
                            message={`Hapus produk ${id?.name ?? product.slug}?`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-red-100 px-3 py-1.5 text-xs font-bold text-red-600 transition hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden />
                            Hapus
                          </ConfirmButton>
                        </form>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {products.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-slate-500">
            Belum ada produk. Jalankan seed atau tambah produk baru.
          </p>
        ) : null}
      </div>
    </div>
  );
}
