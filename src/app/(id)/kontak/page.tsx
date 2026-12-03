import type { Metadata } from "next";

import { ContactPage } from "@/components/pages/ContactPage";
import { contactMetadata } from "@/lib/page-meta";

export const metadata: Metadata = contactMetadata("id");

export default function Page() {
  return <ContactPage locale="id" />;
}
