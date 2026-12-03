function numbered(slug: string, count: number, extension = "jpg"): string[] {
  return Array.from(
    { length: count },
    (_, index) =>
      `/images/products/${slug}/${String(index + 1).padStart(2, "0")}.${extension}`,
  );
}

export const productGalleries: Record<string, string[]> = {
  bopp: numbered("bopp", 5),
  "cement-bag": numbered("cement-bag", 5),
  "woven-bag": numbered("woven-bag", 11),
  "flexible-packaging": [
    ...numbered("flexible-packaging", 9, "png"),
    ...["10.jpg", "11.jpg", "12.jpg"].map(
      (file) => `/images/products/flexible-packaging/${file}`,
    ),
  ],
};

export function galleryFor(slug: string, fallback: string): string[] {
  return productGalleries[slug] ?? [fallback];
}
