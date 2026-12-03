"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";
import { locales, type Locale } from "@/lib/i18n";
import { switchLocalePath } from "@/lib/routes";

export function LanguageSwitcher({
  locale,
  tone = "light",
  className,
  onSelect,
}: {
  locale: Locale;
  tone?: "light" | "dark";
  className?: string;
  onSelect?: () => void;
}) {
  const pathname = usePathname() || "/";

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full p-0.5",
        tone === "dark"
          ? "border border-white/15 bg-white/5"
          : "border border-line bg-surface",
        className,
      )}
      aria-label="Language"
    >
      {locales.map((option) => {
        const active = option === locale;
        return (
          <Link
            key={option}
            href={switchLocalePath(pathname, option)}
            hrefLang={option}
            aria-current={active ? "true" : undefined}
            onClick={onSelect}
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide transition",
              active
                ? tone === "dark"
                  ? "bg-white text-brand-900"
                  : "bg-brand-700 text-white"
                : tone === "dark"
                  ? "text-blue-100/70 hover:text-white"
                  : "text-muted hover:text-brand-700",
            )}
          >
            {option}
          </Link>
        );
      })}
    </div>
  );
}
