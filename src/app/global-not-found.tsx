import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Home, SearchX } from "lucide-react";

import "./globals.css";

export const metadata: Metadata = {
  title: "404 — Halaman Tidak Ditemukan | PT Hardo Soloplast",
  description:
    "Halaman yang Anda cari tidak ditemukan. Kembali ke beranda atau jelajahi produk PT Hardo Soloplast.",
};

export default function GlobalNotFound() {
  return (
    <html lang="id" className="h-full">
      <body className="flex min-h-full flex-col bg-brand-950 text-white antialiased">
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 bg-weave opacity-30"
        />
        <div
          aria-hidden
          className="pointer-events-none fixed -left-24 top-1/4 h-80 w-80 rounded-full bg-brand-500/25 blur-3xl"
        />
        <main className="relative flex flex-1 items-center justify-center px-5 py-16">
          <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center shadow-2xl backdrop-blur sm:p-12">
            <Image
              src="/images/logo-hardo-white.png"
              alt="PT Hardo Soloplast"
              width={300}
              height={54}
              className="mx-auto h-9 w-auto"
              priority
            />
            <div className="mt-8 flex items-center justify-center gap-3">
              <SearchX className="h-6 w-6 text-accent-400" aria-hidden />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-300">
                Error 404
              </p>
            </div>
            <p className="mt-4 text-6xl font-extrabold tracking-tight text-white sm:text-7xl">
              404
            </p>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Halaman tidak ditemukan.
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-blue-100/70">
              Halaman yang Anda cari mungkin sudah dipindahkan atau tidak pernah
              ada. / The page you are looking for may have moved or never existed.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-500 px-5 py-3 text-sm font-bold text-brand-950 transition hover:bg-accent-400"
              >
                <Home className="h-4 w-4" aria-hidden />
                Beranda
              </Link>
              <Link
                href="/en"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:border-white/50 hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                English
              </Link>
            </div>
          </div>
        </main>
        <footer className="relative py-6 text-center text-xs text-blue-100/50">
          © 2026 PT Hardo Soloplast
        </footer>
      </body>
    </html>
  );
}
