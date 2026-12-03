import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowUpRight,
  FileText,
  Inbox,
  LayoutDashboard,
  LogOut,
  Package,
} from "lucide-react";

import { logoutAction } from "@/app/admin/actions";
import type { AdminSession } from "@/lib/auth";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Produk", icon: Package },
  { href: "/admin/news", label: "Berita", icon: FileText },
  { href: "/admin/inquiries", label: "Inquiry", icon: Inbox },
];

export function AdminShell({
  session,
  children,
}: {
  session: AdminSession;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="bg-brand-950 text-blue-100/75 lg:sticky lg:top-0 lg:h-dvh">
        <div className="flex items-center justify-between px-5 py-5 lg:block">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-400">
              Hardo
            </p>
            <p className="mt-1 text-lg font-extrabold text-white">Admin Panel</p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-100/60 transition hover:text-white lg:hidden"
          >
            Website
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
        <nav aria-label="Navigasi admin" className="px-3 pb-4">
          <ul className="flex gap-1 overflow-x-auto lg:flex-col">
            {nav.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.href} className="shrink-0">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-white/10 hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="hidden border-t border-white/10 p-4 lg:block">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-blue-100/60 transition hover:text-white"
          >
            Lihat website
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
          <div className="mt-5 rounded-xl bg-white/[0.06] p-3">
            <p className="truncate text-sm font-bold text-white">{session.name}</p>
            <p className="mt-0.5 truncate text-xs text-blue-100/50">
              {session.email}
            </p>
            <form action={logoutAction} className="mt-3">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-100/70 transition hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden />
                Keluar
              </button>
            </form>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3 lg:hidden">
          <p className="truncate text-sm font-semibold text-slate-600">
            {session.email}
          </p>
          <form action={logoutAction}>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden />
              Keluar
            </button>
          </form>
        </div>
        <main className="p-5 sm:p-8 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
