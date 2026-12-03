import type { Metadata } from "next";

import { HomePage } from "@/components/pages/HomePage";
import { homeMetadata } from "@/lib/page-meta";

export const metadata: Metadata = homeMetadata("en");

export default function Page() {
  return <HomePage locale="en" />;
}
