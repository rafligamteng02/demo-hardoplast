import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { NewsForm } from "@/components/admin/NewsForm";
import {
  AdminNotice,
  AdminPageHeader,
  adminButtonClasses,
} from "@/components/admin/ui";

export default async function NewArticlePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Berita"
        title="Tambah berita"
        description="Isi konten ID dan EN. Pisahkan paragraf dengan baris kosong."
        action={
          <Link href="/admin/news" className={adminButtonClasses("secondary")}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Kembali
          </Link>
        }
      />
      {error ? <AdminNotice tone="error">{error}</AdminNotice> : null}
      <NewsForm />
    </div>
  );
}
