import Link from "next/link";

import { saveProductAction } from "@/app/admin/(protected)/products/actions";
import type { AdminProduct } from "@/lib/data/admin";

import { adminButtonClasses } from "./ui";

const input =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const label = "mb-1.5 block text-sm font-semibold text-brand-950";

function tr(product: AdminProduct | undefined, locale: "ID" | "EN") {
  return (
    product?.translations.find((item) => item.locale === locale) ??
    product?.translations[0]
  );
}

export function ProductForm({ product }: { product?: AdminProduct }) {
  const id = tr(product, "ID");
  const en = tr(product, "EN");
  const gallery =
    product?.images
      .slice()
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((image) =>
        [image.url, image.altId ?? "", image.altEn ?? ""].join(" | "),
      )
      .join("\n") ?? "";
  const specs =
    product?.specs
      .slice()
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((spec) =>
        [spec.labelId, spec.labelEn, spec.valueId, spec.valueEn].join(" | "),
      )
      .join("\n") ?? "";

  return (
    <form action={saveProductAction} className="space-y-6">
      {product ? <input type="hidden" name="id" value={product.id} /> : null}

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
              defaultValue={product?.slug}
              placeholder="bopp"
              className={input}
            />
          </div>
          <div>
            <label htmlFor="sortOrder" className={label}>
              Urutan
            </label>
            <input
              id="sortOrder"
              name="sortOrder"
              type="number"
              min={0}
              max={9999}
              defaultValue={product?.sortOrder ?? 0}
              className={input}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="image" className={label}>
              Gambar utama (path lokal)
            </label>
            <input
              id="image"
              name="image"
              required
              defaultValue={product?.image ?? "/images/products/woven-bag.jpg"}
              className={input}
            />
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold text-brand-950">
            <input
              type="checkbox"
              name="published"
              defaultChecked={product?.published ?? true}
              className="h-4 w-4 rounded border-slate-300 text-brand-700"
            />
            Tampilkan di website
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-extrabold text-brand-950">Bahasa Indonesia</h2>
        <div className="mt-5 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="nameId" className={label}>
                Nama
              </label>
              <input
                id="nameId"
                name="nameId"
                required
                defaultValue={id?.name}
                className={input}
              />
            </div>
            <div>
              <label htmlFor="categoryId" className={label}>
                Kategori
              </label>
              <input
                id="categoryId"
                name="categoryId"
                required
                defaultValue={id?.category}
                className={input}
              />
            </div>
          </div>
          <div>
            <label htmlFor="taglineId" className={label}>
              Tagline
            </label>
            <input
              id="taglineId"
              name="taglineId"
              required
              defaultValue={id?.tagline}
              className={input}
            />
          </div>
          <div>
            <label htmlFor="descriptionId" className={label}>
              Deskripsi
            </label>
            <textarea
              id="descriptionId"
              name="descriptionId"
              required
              rows={4}
              defaultValue={id?.description}
              className={input}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="badgesId" className={label}>
                Badges
              </label>
              <textarea
                id="badgesId"
                name="badgesId"
                rows={5}
                defaultValue={product?.badgesId.join("\n")}
                placeholder={"Satu per baris"}
                className={input}
              />
            </div>
            <div>
              <label htmlFor="featuresId" className={label}>
                Fitur
              </label>
              <textarea
                id="featuresId"
                name="featuresId"
                rows={5}
                defaultValue={product?.featuresId.join("\n")}
                placeholder={"Satu per baris"}
                className={input}
              />
            </div>
            <div>
              <label htmlFor="appsId" className={label}>
                Aplikasi
              </label>
              <textarea
                id="appsId"
                name="appsId"
                rows={5}
                defaultValue={product?.appsId.join("\n")}
                placeholder={"Satu per baris"}
                className={input}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-extrabold text-brand-950">English</h2>
        <div className="mt-5 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="nameEn" className={label}>
                Name
              </label>
              <input
                id="nameEn"
                name="nameEn"
                required
                defaultValue={en?.name}
                className={input}
              />
            </div>
            <div>
              <label htmlFor="categoryEn" className={label}>
                Category
              </label>
              <input
                id="categoryEn"
                name="categoryEn"
                required
                defaultValue={en?.category}
                className={input}
              />
            </div>
          </div>
          <div>
            <label htmlFor="taglineEn" className={label}>
              Tagline
            </label>
            <input
              id="taglineEn"
              name="taglineEn"
              required
              defaultValue={en?.tagline}
              className={input}
            />
          </div>
          <div>
            <label htmlFor="descriptionEn" className={label}>
              Description
            </label>
            <textarea
              id="descriptionEn"
              name="descriptionEn"
              required
              rows={4}
              defaultValue={en?.description}
              className={input}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="badgesEn" className={label}>
                Badges
              </label>
              <textarea
                id="badgesEn"
                name="badgesEn"
                rows={5}
                defaultValue={product?.badgesEn.join("\n")}
                placeholder={"One per line"}
                className={input}
              />
            </div>
            <div>
              <label htmlFor="featuresEn" className={label}>
                Features
              </label>
              <textarea
                id="featuresEn"
                name="featuresEn"
                rows={5}
                defaultValue={product?.featuresEn.join("\n")}
                placeholder={"One per line"}
                className={input}
              />
            </div>
            <div>
              <label htmlFor="appsEn" className={label}>
                Applications
              </label>
              <textarea
                id="appsEn"
                name="appsEn"
                rows={5}
                defaultValue={product?.appsEn.join("\n")}
                placeholder={"One per line"}
                className={input}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-extrabold text-brand-950">Galeri</h2>
        <p className="mt-1 text-sm text-slate-500">
          Satu baris per gambar: <code>path atau URL | alt ID | alt EN</code>.
          File lokal diletakkan di <code>public/images/products/&lt;slug&gt;/</code>.
        </p>
        <textarea
          id="gallery"
          name="gallery"
          rows={8}
          defaultValue={gallery}
          placeholder={"/images/products/bopp/01.jpg | Karung BOPP | BOPP bag"}
          className={`${input} mt-4 font-mono text-xs`}
        />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-extrabold text-brand-950">Spesifikasi</h2>
        <p className="mt-1 text-sm text-slate-500">
          Satu baris per spesifikasi:{" "}
          <code>label ID | label EN | nilai ID | nilai EN</code>.
        </p>
        <textarea
          id="specs"
          name="specs"
          rows={8}
          defaultValue={specs}
          placeholder={"Material | Material | Polypropylene | Polypropylene"}
          className={`${input} mt-4 font-mono text-xs`}
        />
      </section>

      <div className="flex flex-wrap gap-3">
        <button type="submit" className={adminButtonClasses()}>
          Simpan produk
        </button>
        <Link href="/admin/products" className={adminButtonClasses("secondary")}>
          Batal
        </Link>
      </div>
    </form>
  );
}
