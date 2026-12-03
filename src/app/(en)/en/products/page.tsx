import type { Metadata } from "next";

import { ProductsPage } from "@/components/pages/ProductsPage";
import { productsMetadata } from "@/lib/page-meta";

export const metadata: Metadata = productsMetadata("en");

export default function Page() {
  return <ProductsPage locale="en" />;
}
