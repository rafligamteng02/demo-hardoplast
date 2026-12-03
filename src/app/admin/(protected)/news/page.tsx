import Image from "next/image";
import Link from "next/link";
import { Pencil, Plus, Trash2 } from "lucide-react";

import { deleteNewsAction } from "@/app/admin/(protected)/news/actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import {
  AdminNotice,
  AdminPageHeader,
  adminButtonClasses,
} from "@/components/admin/ui";
import { hasDatabase } from "@/lib/db";
import { getAdminArticles, type AdminArticle } from "@/lib/data/admin";

export const dynamic = "force-dynamic";

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export default async function AdminNewsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string; deleted?: string }>;
}) {
  const messages = await searchParams;

  if (!hasDatabase()) {
    return (
      <div className="space-y-6">
        <AdminPageHeader title="Berita" />
        <AdminNotice tone="warning">
          Database belum dikonfigurasi. Set <code>DATABASE_URL</code> terlebih
          dahulu.
        </AdminNotice>
      </div>
    );
  }

  let articles: AdminArticle[] = [];
  try {
    articles = await getAdminArticles();
  } catch {
    return (
      <div className="space-y-6">
        <AdminPageHeader title="Berita" />
        <AdminNotice tone="error">
          Berita gagal dimuat. Periksa koneksi database dan migrasi.
        </AdminNotice>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Konten"
        title="Berita"
        description="Kelola artikel berita dalam Bahasa Indonesia dan English."
        action={
          <Link href="/admin/news/new" className={adminButtonClasses()}>
            <Plus className="h-4 w-4" aria-hidden />
            Tambah berita
          </Link>
        }
      />

      {messages.error ? (
        <AdminNotice tone="error">{messages.error}</AdminNotice>
      ) : null}
      {messages.saved ? (
        <AdminNotice tone="success">Berita berhasil disimpan.</AdminNotice>
      ) : null}
      {messages.deleted ? (
        <AdminNotice tone="success">Berita berhasil dihapus.</AdminNotice>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-3 font-semibold">Berita</th>
                <th className="px-5 py-3 font-semibold">Tanggal</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {articles.map((article) => {
                const id = article.translations.find(
                  (item) => item.locale === "ID",
                );
                const en = article.translations.find(
                  (item) => item.locale === "EN",
                );

                return (
                  <tr key={article.id} className="align-middle">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                          <Image
                            src={article.image}
                            alt=""
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-bold text-brand-950">
                            {id?.title ?? article.slug}
                          </p>
                          <p className="truncate text-xs text-slate-400">
                            {en?.title ?? id?.title}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-500">
                      {dateFormatter.format(article.date)}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                          article.published
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {article.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/news/${article.id}/edit`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold text-brand-700 transition hover:border-brand-200 hover:bg-brand-50"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden />
                          Edit
                        </Link>
                        <form action={deleteNewsAction}>
                          <input type="hidden" name="id" value={article.id} />
                          <ConfirmButton
                            message={`Hapus berita ${id?.title ?? article.slug}?`}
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
        {articles.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-slate-500">
            Belum ada berita. Jalankan seed atau tambah berita baru.
          </p>
        ) : null}
      </div>
    </div>
  );
}
