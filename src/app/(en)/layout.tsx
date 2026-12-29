import type { ReactNode } from "react";
import { Document } from "@/components/document";
import { en } from "@/content/en";

export { metadata, viewport } from "@/content/metadata";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <Document content={en}>{children}</Document>;
}
