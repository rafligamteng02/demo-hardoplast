import Link from "next/link";
import {
  ArrowUpRight,
  FileText,
  Inbox,
  Package,
} from "lucide-react";

import {
  AdminCard,
  AdminNotice,
  AdminPageHeader,
  adminButtonClasses,
} from "@/components/admin/ui";
import { hasDatabase } from "@/lib/db";
import { getAdminInquiries, getAdminStats } from "@/lib/data/admin";

export const dynamic = "force-dynamic";

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export default async function AdminDashboardPage() {
  if (!hasDatabase()) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          eyebrow="Overview"
          title="Dashboard"
          description="Ringkasan konten dan inquiry dari website."
        />
        <AdminNotice tone="warning">
          Database belum dikonfigurasi. Isi <code>DATABASE_URL</code> dan{" "}
          <code>DIRECT_URL</code>, lalu jalankan <code>npm run db:migrate</code>{" "}
          dan <code>npm run db:seed</code>.
        </AdminNotice>
      </div>
    );
  }

  const [stats, recent] = await Promise.all([
    getAdminStats(),
    getAdminInquiries(),
  ]);
  const cards = [
    { label: "Produk", value: stats.products, icon: Package, href: "/admin/products" },
    { label: "Berita", value: stats.articles, icon: FileText, href: "/admin/news" },
    { label: "Inquiry", value: stats.inquiries, icon: Inbox, href: "/admin/inquiries" },
    {
      label: "Inquiry baru",
      value: stats.newInquiries,
      icon: Inbox,
      href: "/admin/inquiries",
    },
  ];

  return (
    <div className="space-y-7">
      <AdminPageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="Ringkasan konten dan inquiry dari website."
        action={
          <Link href="/admin/products/new" className={adminButtonClasses()}>
            Tambah produk
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-brand-600" />
              </div>
              <p className="mt-4 text-3xl font-extrabold tracking-tight text-brand-950">
                {card.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-500">
                {card.label}
              </p>
            </Link>
          );
        })}
      </div>

      <AdminCard>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-brand-950">
              Inquiry terbaru
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Permintaan penawaran yang masuk dari form kontak.
            </p>
          </div>
          <Link
            href="/admin/inquiries"
            className="text-sm font-bold text-brand-700 transition hover:text-brand-900"
          >
            Lihat semua
          </Link>
        </div>

        {recent.length === 0 ? (
          <p className="mt-5 rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
            Belum ada inquiry masuk.
          </p>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="pb-3 pr-4 font-semibold">Nama</th>
                  <th className="pb-3 pr-4 font-semibold">Produk</th>
                  <th className="pb-3 pr-4 font-semibold">Status</th>
                  <th className="pb-3 font-semibold">Masuk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recent.slice(0, 5).map((inquiry) => (
                  <tr key={inquiry.id}>
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-brand-950">{inquiry.name}</p>
                      <p className="text-xs text-slate-400">{inquiry.email}</p>
                    </td>
                    <td className="py-3 pr-4 text-slate-600">
                      {inquiry.productSlug || "Lainnya"}
                    </td>
                    <td className="py-3 pr-4">
                      <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700">
                        {inquiry.status}
                      </span>
                    </td>
                    <td className="py-3 text-slate-500">
                      {dateFormatter.format(inquiry.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminCard>
    </div>
  );
}
