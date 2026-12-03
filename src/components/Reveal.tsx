import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export function Reveal({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article";
}) {
  return <Tag className={cn("reveal", className)}>{children}</Tag>;
}
