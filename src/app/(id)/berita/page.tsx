import type { Metadata } from "next";

import { NewsPage } from "@/components/pages/NewsPage";
import { newsMetadata } from "@/lib/page-meta";

export const metadata: Metadata = newsMetadata("id");

export default function Page() {
  return <NewsPage locale="id" />;
}
