"use client";

import Image from "next/image";
import { useState } from "react";

import type { Locale } from "@/lib/i18n";

export function ProductGallery({
  images,
  name,
  locale,
}: {
  images: string[];
  name: string;
  locale: Locale;
}) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  if (!current) return null;

  return (
    <div>
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl">
        <Image
          src={current}
          alt={`${name} ${active + 1}`}
          width={900}
          height={675}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="aspect-[4/3] w-full object-cover"
          priority
        />
      </div>

      {images.length > 1 ? (
        <div
          className="mt-3 grid grid-cols-5 gap-2"
          aria-label={locale === "id" ? "Galeri produk" : "Product gallery"}
        >
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={
                locale === "id"
                  ? `Lihat foto ${index + 1}`
                  : `View photo ${index + 1}`
              }
              aria-current={index === active}
              className={`relative aspect-square overflow-hidden rounded-xl border-2 transition ${
                index === active
                  ? "border-accent-400"
                  : "border-white/15 opacity-70 hover:border-white/40 hover:opacity-100"
              }`}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 9vw, 18vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
