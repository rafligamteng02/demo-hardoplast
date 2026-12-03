import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { RootShell } from "@/components/RootShell";
import { baseMetadata, baseViewport } from "@/lib/base-metadata";
import "../globals.css";

export const metadata: Metadata = baseMetadata("en");
export const viewport: Viewport = baseViewport;

export default function EnRootLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
