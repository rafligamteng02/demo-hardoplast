import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Product } from "@/content/products";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { productHref } from "@/lib/routes";

import { Chip } from "./ui";

export function ProductCard({
  product,
  locale,
  className,
}: {
  product: Product;
  locale: Locale;
  className?: string;
}) {
  const t = ui[locale];
  const image = product.images?.[0] ?? product.image;

  return (
    <Link
      href={productHref(locale, product.slug)}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card focus-visible:-translate-y-1 ${className ?? ""}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        <Image
          src={image}
          alt={product.name[locale]}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4">
          <Chip tone="brand">{product.category[locale]}</Chip>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold tracking-tight text-brand-950">
            {product.name[locale]}
          </h3>
          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {product.tagline[locale]}
        </p>
        <span className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
          {t.actions.seeProduct}
        </span>
      </div>
    </Link>
  );
}
