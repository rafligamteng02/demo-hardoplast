import Link from "next/link";

import { saveNewsAction } from "@/app/admin/(protected)/news/actions";
import type { AdminArticle } from "@/lib/data/admin";

import { adminButtonClasses } from "./ui";

const input =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const label = "mb-1.5 block text-sm font-semibold text-brand-950";

function tr(article: AdminArticle | undefined, locale: "ID" | "EN") {
  return (
    article?.translations.find((item) => item.locale === locale) ??
    article?.translations[0]
  );
}

export function NewsForm({ article }: { article?: AdminArticle }) {
  const id = tr(article, "ID");
  const en = tr(article, "EN");

  return (
    <form action={saveNewsAction} className="space-y-6">
      {article ? <input type="hidden" name="id" value={article.id} /> : null}

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-extrabold text-brand-950">Dasar</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="slug" className={label}>
              Slug
            </label>
            <input
              id="slug"
              name="slug"
              required
              defaultValue={article?.slug}
              className={input}
            />
          </div>
          <div>
            <label htmlFor="date" className={label}>
              Tanggal
            </label>
            <input
              id="date"
              name="date"
              type="date"
              required
              defaultValue={
                article?.date.toISOString().slice(0, 10) ??
                new Date().toISOString().slice(0, 10)
              }
              className={input}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="image" className={label}>
              Gambar (path lokal)
            </label>
            <input
              id="image"
              name="image"
              required
              defaultValue={article?.image ?? "/images/news/commoplast.jpg"}
              className={input}
            />
          </div>
          <div>
            <label htmlFor="categoryId" className={label}>
              Kategori ID
            </label>
            <input
              id="categoryId"
              name="categoryId"
              required
              defaultValue={article?.categoryId}
              className={input}
            />
          </div>
          <div>
            <label htmlFor="categoryEn" className={label}>
              Category EN
            </label>
            <input
              id="categoryEn"
              name="categoryEn"
              required
              defaultValue={article?.categoryEn}
              className={input}
            />
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold text-brand-950">
            <input
              type="checkbox"
              name="published"
              defaultChecked={article?.published ?? true}
              className="h-4 w-4 rounded border-slate-300 text-brand-700"
            />
            Tampilkan di website
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-extrabold text-brand-950">Bahasa Indonesia</h2>
        <div className="mt-5 grid gap-4">
          <div>
            <label htmlFor="titleId" className={label}>
              Judul
            </label>
            <input
              id="titleId"
              name="titleId"
              required
              defaultValue={id?.title}
              className={input}
            />
          </div>
          <div>
            <label htmlFor="excerptId" className={label}>
              Ringkasan
            </label>
            <textarea
              id="excerptId"
              name="excerptId"
              required
              rows={3}
              defaultValue={id?.excerpt}
              className={input}
            />
          </div>
          <div>
            <label htmlFor="contentId" className={label}>
              Isi berita
            </label>
            <textarea
              id="contentId"
              name="contentId"
              required
              rows={10}
              defaultValue={id?.content}
              placeholder="Pisahkan paragraf dengan satu baris kosong."
              className={input}
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-extrabold text-brand-950">English</h2>
        <div className="mt-5 grid gap-4">
          <div>
            <label htmlFor="titleEn" className={label}>
              Title
            </label>
            <input
              id="titleEn"
              name="titleEn"
              required
              defaultValue={en?.title}
              className={input}
            />
          </div>
          <div>
            <label htmlFor="excerptEn" className={label}>
              Excerpt
            </label>
            <textarea
              id="excerptEn"
              name="excerptEn"
              required
              rows={3}
              defaultValue={en?.excerpt}
              className={input}
            />
          </div>
          <div>
            <label htmlFor="contentEn" className={label}>
              Content
            </label>
            <textarea
              id="contentEn"
              name="contentEn"
              required
              rows={10}
              defaultValue={en?.content}
              placeholder="Separate paragraphs with a blank line."
              className={input}
            />
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <button type="submit" className={adminButtonClasses()}>
          Simpan berita
        </button>
        <Link href="/admin/news" className={adminButtonClasses("secondary")}>
          Batal
        </Link>
      </div>
    </form>
  );
}
