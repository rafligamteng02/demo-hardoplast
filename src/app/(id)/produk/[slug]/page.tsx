import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetailPage } from "@/components/pages/ProductDetailPage";
import { getProduct, getProducts, getRelatedProducts } from "@/lib/data/products";
import { productMetadata } from "@/lib/page-meta";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = true;
export const revalidate = 3600;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return await productMetadata("id", slug);
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const [product, related] = await Promise.all([
    getProduct(slug),
    getRelatedProducts(slug),
  ]);
  if (!product) notFound();

  return (
    <ProductDetailPage locale="id" product={product} related={related} />
  );
}
