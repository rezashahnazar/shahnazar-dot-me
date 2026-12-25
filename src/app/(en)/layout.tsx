import type { ReactNode } from "react";
import { Document } from "@/components/document";
import { en } from "@/content/en";
import { pageMetadata } from "@/content/metadata";

export { viewport } from "@/content/metadata";
export const metadata = pageMetadata(en);

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <Document content={en}>{children}</Document>;
}
