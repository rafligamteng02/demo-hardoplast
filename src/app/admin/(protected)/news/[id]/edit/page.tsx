import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { NewsForm } from "@/components/admin/NewsForm";
import {
  AdminNotice,
  AdminPageHeader,
  adminButtonClasses,
} from "@/components/admin/ui";
import { hasDatabase } from "@/lib/db";
import { getAdminArticle } from "@/lib/data/admin";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({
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

  const article = await getAdminArticle(id).catch(() => null);
  if (!article) notFound();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Berita"
        title="Edit berita"
        description={`Mengubah ${article.slug}.`}
        action={
          <Link href="/admin/news" className={adminButtonClasses("secondary")}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Kembali
          </Link>
        }
      />
      {messages.error ? (
        <AdminNotice tone="error">{messages.error}</AdminNotice>
      ) : null}
      <NewsForm article={article} />
    </div>
  );
}
