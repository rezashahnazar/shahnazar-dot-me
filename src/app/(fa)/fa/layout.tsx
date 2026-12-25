import type { ReactNode } from "react";
import { Document } from "@/components/document";
import { fa } from "@/content/fa";
import { pageMetadata } from "@/content/metadata";
import { iranYekan } from "@/fonts/persian";

export { viewport } from "@/content/metadata";
export const metadata = pageMetadata(fa);

export default function PersianLayout({ children }: { children: ReactNode }) {
  return (
    <Document content={fa} fontClass={iranYekan.variable}>
      {children}
    </Document>
  );
}
