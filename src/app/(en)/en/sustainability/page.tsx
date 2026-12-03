import type { Metadata } from "next";

import { SustainabilityPage } from "@/components/pages/SustainabilityPage";
import { sustainabilityMetadata } from "@/lib/page-meta";

export const metadata: Metadata = sustainabilityMetadata("en");

export default function Page() {
  return <SustainabilityPage locale="en" />;
}
