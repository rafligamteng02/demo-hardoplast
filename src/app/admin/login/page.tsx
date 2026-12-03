import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, LockKeyhole, ShieldCheck } from "lucide-react";

import { getAdminSession } from "@/lib/auth";
import { hasDatabase } from "@/lib/db";

import { loginAction } from "../actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Login Admin",
};

const errors: Record<string, string> = {
  invalid: "Email atau password belum valid.",
  credentials: "Email atau password salah.",
  database: "Database belum dikonfigurasi. Set DATABASE_URL lalu jalankan migrasi.",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; loggedout?: string }>;
}) {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  const { error, loggedout } = await searchParams;
  const databaseReady = hasDatabase();

  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-brand-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Kembali ke website
        </Link>

        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/70 sm:p-9">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-950 text-white">
            <LockKeyhole className="h-5 w-5" aria-hidden />
          </span>
          <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-brand-950">
            Admin Hardo Soloplast
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Masuk untuk mengelola produk, berita, galeri foto, dan permintaan
            penawaran.
          </p>

          {!databaseReady ? (
            <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-800">
              Database belum dikonfigurasi. Salin <code>.env.example</code> ke{" "}
              <code>.env</code>, isi Neon, lalu jalankan{" "}
              <code>npm run db:migrate</code> dan <code>npm run db:seed</code>.
            </p>
          ) : null}

          {error ? (
            <p
              role="alert"
              className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {errors[error] ?? "Login gagal. Coba lagi."}
            </p>
          ) : null}

          {loggedout ? (
            <p className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              Anda sudah keluar dari admin.
            </p>
          ) : null}

          <form action={loginAction} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-semibold text-brand-950"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="username"
                required
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-semibold text-brand-950"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                minLength={8}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden />
              Masuk
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
