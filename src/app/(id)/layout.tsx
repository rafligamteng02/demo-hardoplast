import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { RootShell } from "@/components/RootShell";
import { baseMetadata, baseViewport } from "@/lib/base-metadata";
import "../globals.css";

export const metadata: Metadata = baseMetadata("id");
export const viewport: Viewport = baseViewport;

export default function IdRootLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="id">{children}</RootShell>;
}
