import Link from "next/link";
import { InquiryStatus } from "@prisma/client";
import { Mail, Phone } from "lucide-react";

import { updateInquiryStatusAction } from "@/app/admin/(protected)/inquiries/actions";
import {
  AdminNotice,
  AdminPageHeader,
  adminButtonClasses,
} from "@/components/admin/ui";
import { hasDatabase } from "@/lib/db";
import { getAdminInquiries } from "@/lib/data/admin";

export const dynamic = "force-dynamic";

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const statusLabels: Record<InquiryStatus, string> = {
  NEW: "Baru",
  READ: "Dibaca",
  CONTACTED: "Dihubungi",
  CLOSED: "Selesai",
};

export default async function AdminInquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; error?: string; saved?: string }>;
}) {
  const messages = await searchParams;
  const status = Object.values(InquiryStatus).includes(
    messages.status as InquiryStatus,
  )
    ? (messages.status as InquiryStatus)
    : undefined;

  if (!hasDatabase()) {
    return (
      <div className="space-y-6">
        <AdminPageHeader title="Inquiry" />
        <AdminNotice tone="warning">
          Database belum dikonfigurasi. Set <code>DATABASE_URL</code> terlebih
          dahulu.
        </AdminNotice>
      </div>
    );
  }

  let inquiries: Awaited<ReturnType<typeof getAdminInquiries>> = [];
  try {
    inquiries = await getAdminInquiries(status);
  } catch {
    return (
      <div className="space-y-6">
        <AdminPageHeader title="Inquiry" />
        <AdminNotice tone="error">
          Inquiry gagal dimuat. Periksa koneksi database dan migrasi.
        </AdminNotice>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Leads"
        title="Inquiry"
        description="Permintaan penawaran yang masuk dari form kontak website."
      />

      {messages.error ? (
        <AdminNotice tone="error">{messages.error}</AdminNotice>
      ) : null}
      {messages.saved ? (
        <AdminNotice tone="success">Status inquiry diperbarui.</AdminNotice>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Link
          href="/admin/inquiries"
          className={adminButtonClasses(status ? "secondary" : "primary")}
        >
          Semua
        </Link>
        {Object.values(InquiryStatus).map((item) => (
          <Link
            key={item}
            href={`/admin/inquiries?status=${item}`}
            className={adminButtonClasses(status === item ? "primary" : "secondary")}
          >
            {statusLabels[item]}
          </Link>
        ))}
      </div>

      {inquiries.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          Belum ada inquiry pada filter ini.
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inquiry) => (
            <article
              key={inquiry.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-extrabold text-brand-950">
                      {inquiry.name}
                    </h2>
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700">
                      {statusLabels[inquiry.status]}
                    </span>
                    <span className="text-xs text-slate-400">
                      {dateFormatter.format(inquiry.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    {inquiry.company || "Tanpa perusahaan"} ·{" "}
                    {inquiry.productSlug || "Produk lainnya"} ·{" "}
                    {inquiry.locale === "ID" ? "ID" : "EN"}
                  </p>
                </div>

                <form
                  action={updateInquiryStatusAction}
                  className="flex items-center gap-2"
                >
                  <input type="hidden" name="id" value={inquiry.id} />
                  <select
                    name="status"
                    defaultValue={inquiry.status}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    {Object.values(InquiryStatus).map((item) => (
                      <option key={item} value={item}>
                        {statusLabels[item]}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="rounded-full bg-brand-800 px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-900"
                  >
                    Update
                  </button>
                </form>
              </div>

              <p className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
                {inquiry.message}
              </p>

              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <a
                  href={`mailto:${inquiry.email}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-brand-700 transition hover:text-brand-900"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  {inquiry.email}
                </a>
                {inquiry.phone ? (
                  <a
                    href={`tel:${inquiry.phone}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-brand-700 transition hover:text-brand-900"
                  >
                    <Phone className="h-4 w-4" aria-hidden />
                    {inquiry.phone}
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
